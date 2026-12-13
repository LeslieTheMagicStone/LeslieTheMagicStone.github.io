#!/usr/bin/env python3
"""Extract Depth Anything V2 depth, tangent-space normal, and material/AO maps.

Usage:
  uv run --with onnxruntime --with huggingface-hub --with pillow --with numpy --with scipy \
    python3 extract_maps.py assets/specimen-albedo.jpg --out-dir assets --prefix specimen --size 1024
"""

from __future__ import annotations

import argparse
from pathlib import Path

import numpy as np
import onnxruntime as ort
from huggingface_hub import hf_hub_download
from PIL import Image
from scipy.ndimage import gaussian_filter

IMAGENET_MEAN = np.array([0.485, 0.456, 0.406], dtype=np.float32)
IMAGENET_STD = np.array([0.229, 0.224, 0.225], dtype=np.float32)
MODEL_REPO = "onnx-community/depth-anything-v2-small"
MODEL_FILE = "onnx/model.onnx"


def load_depth_session() -> tuple[ort.InferenceSession, str, int, int]:
    """Download/cache the Depth Anything V2 Small ONNX model and inspect input tensor."""
    model_path = hf_hub_download(repo_id=MODEL_REPO, filename=MODEL_FILE)
    providers = [p for p in ("CoreMLExecutionProvider", "CPUExecutionProvider") if p in ort.get_available_providers()]
    if not providers:
        providers = ["CPUExecutionProvider"]
    session = ort.InferenceSession(model_path, providers=providers)
    inp = session.get_inputs()[0]
    shape = inp.shape
    in_h = shape[2] if len(shape) == 4 and isinstance(shape[2], int) else 518
    in_w = shape[3] if len(shape) == 4 and isinstance(shape[3], int) else 518
    return session, inp.name, in_h, in_w


def infer_depth(img_rgb: Image.Image, out_w: int, out_h: int) -> np.ndarray:
    """Run Depth Anything V2 inference and return normalized [0, 1] float32 depth (1 = high)."""
    session, input_name, in_h, in_w = load_depth_session()
    resized = img_rgb.resize((in_w, in_h), Image.Resampling.BICUBIC)
    arr = np.asarray(resized, dtype=np.float32) / 255.0
    arr = (arr - IMAGENET_MEAN) / IMAGENET_STD
    tensor = np.transpose(arr, (2, 0, 1))[None, ...].astype(np.float32)

    raw = session.run(None, {input_name: tensor})[0]
    depth = np.squeeze(raw).astype(np.float32)

    # Depth Anything V2 predicts relative inverse depth (higher = closer to camera).
    lo, hi = np.percentile(depth, [2.0, 98.0])
    if hi - lo < 1e-6:
        norm = np.zeros_like(depth, dtype=np.float32)
    else:
        norm = np.clip((depth - lo) / (hi - lo), 0.0, 1.0)

    depth_up = Image.fromarray(norm.astype(np.float32), mode="F").resize((out_w, out_h), Image.Resampling.BICUBIC)
    depth_f = np.asarray(depth_up, dtype=np.float32)
    depth_f = gaussian_filter(depth_f, sigma=1.2)
    return np.clip(depth_f, 0.0, 1.0)


def scharr_gradients(field: np.ndarray) -> tuple[np.ndarray, np.ndarray]:
    """Compute horizontal (right+) and vertical (down+) derivatives via 3x3 Scharr."""
    p = np.pad(field, 1, mode="edge")
    dx = (
        3.0 * (p[:-2, 2:] - p[:-2, :-2])
        + 10.0 * (p[1:-1, 2:] - p[1:-1, :-2])
        + 3.0 * (p[2:, 2:] - p[2:, :-2])
    ) / 32.0
    dy_down = (
        3.0 * (p[2:, :-2] - p[:-2, :-2])
        + 10.0 * (p[2:, 1:-1] - p[:-2, 1:-1])
        + 3.0 * (p[2:, 2:] - p[:-2, 2:])
    ) / 32.0
    return dx, dy_down


def compute_normal_map(depth: np.ndarray, albedo_f: np.ndarray) -> np.ndarray:
    """Fuse macro depth gradients with subtle denoised micro-relief into GL tangent normals."""
    macro_dx, macro_dy = scharr_gradients(depth)

    luma = 0.2126 * albedo_f[..., 0] + 0.7152 * albedo_f[..., 1] + 0.0722 * albedo_f[..., 2]
    luma_smooth = gaussian_filter(luma, sigma=0.75)
    micro_dx, micro_dy = scharr_gradients(luma_smooth)

    # OpenGL tangent space (+X right, +Y up): dH/dy_up = -dH/dy_down, so ny = +dH/dy_down.
    macro_strength = 6.5
    micro_strength = 1.3  # ~0.20 ratio vs macro relief
    nx = -(macro_dx * macro_strength + micro_dx * micro_strength)
    ny = macro_dy * macro_strength + micro_dy * micro_strength
    nz = np.ones_like(nx, dtype=np.float32)

    inv_len = 1.0 / np.sqrt(nx * nx + ny * ny + nz * nz + 1e-8)
    nx *= inv_len
    ny *= inv_len
    nz *= inv_len

    normal = np.stack([nx * 0.5 + 0.5, ny * 0.5 + 0.5, nz * 0.5 + 0.5], axis=-1)
    return np.clip(normal, 0.0, 1.0)


def compute_material_map(depth: np.ndarray, albedo_f: np.ndarray) -> np.ndarray:
    """Estimate R=metallic brass affinity, G=glossiness/amber sheen, B=cavity AO."""
    r, g, b = albedo_f[..., 0], albedo_f[..., 1], albedo_f[..., 2]
    cmax = np.maximum(np.maximum(r, g), b)
    cmin = np.minimum(np.minimum(r, g), b)
    delta = cmax - cmin + 1e-6
    sat = delta / (cmax + 1e-6)

    # Warm gold/amber/brass hue affinity (red-orange-yellow sector, avoiding green moss).
    warm_bias = np.clip((r - b) * 1.8, 0.0, 1.0) * np.clip((g - b * 0.85) * 1.4, 0.0, 1.0)
    not_moss = np.clip((r - g * 0.88) * 4.0 + 0.25, 0.0, 1.0)
    metallic = gaussian_filter(np.clip(warm_bias * sat * not_moss * 2.2, 0.0, 1.0), sigma=1.1)

    # Glossiness: luminous honey-amber + specular brass highlights; dark basalt & moss stay matte.
    luma = 0.2126 * r + 0.7152 * g + 0.0722 * b
    amber_glow = np.clip((r - b) * 1.6, 0.0, 1.0) * np.clip(luma * 1.4, 0.0, 1.0)
    gloss = gaussian_filter(np.clip(0.14 + 0.65 * amber_glow + 0.25 * metallic, 0.08, 0.95), sigma=1.0)

    # Cavity AO: local depth relative to neighborhood blur; bright = open, dark = recessed crease.
    local_mean = gaussian_filter(depth, sigma=14.0)
    cavity_delta = depth - local_mean
    ao = np.clip(0.78 + cavity_delta * 3.2, 0.15, 1.0)
    ao = gaussian_filter(ao, sigma=0.8)

    return np.stack([metallic, gloss, ao], axis=-1)


def main() -> None:
    parser = argparse.ArgumentParser(description="Extract 2.5D relief maps using Depth Anything V2.")
    parser.add_argument("input_image", type=Path, help="Path to source RGB specimen artwork.")
    parser.add_argument("--out-dir", type=Path, default=Path("assets"), help="Output directory.")
    parser.add_argument("--prefix", type=str, default="specimen", help="Output filename prefix.")
    parser.add_argument("--size", type=int, default=1024, help="Max output dimension in pixels.")
    args = parser.parse_args()

    img = Image.open(args.input_image).convert("RGB")
    w, h = img.size
    scale = min(1.0, args.size / max(w, h))
    out_w = max(64, int(round(w * scale)))
    out_h = max(64, int(round(h * scale)))
    img_out = img.resize((out_w, out_h), Image.Resampling.LANCZOS)
    albedo_f = np.asarray(img_out, dtype=np.float32) / 255.0

    depth = infer_depth(img, out_w, out_h)
    normal = compute_normal_map(depth, albedo_f)
    mat = compute_material_map(depth, albedo_f)

    args.out_dir.mkdir(parents=True, exist_ok=True)
    depth_path = args.out_dir / f"{args.prefix}-depth.png"
    normal_path = args.out_dir / f"{args.prefix}-normal.png"
    mat_path = args.out_dir / f"{args.prefix}-mat.png"

    Image.fromarray((depth * 255.0).round().astype(np.uint8), mode="L").save(depth_path, optimize=True)
    Image.fromarray((normal * 255.0).round().astype(np.uint8), mode="RGB").save(normal_path, optimize=True)
    Image.fromarray((mat * 255.0).round().astype(np.uint8), mode="RGB").save(mat_path, optimize=True)

    print(f"Saved {depth_path} ({out_w}x{out_h})")
    print(f"Saved {normal_path} ({out_w}x{out_h})")
    print(f"Saved {mat_path} ({out_w}x{out_h})")


if __name__ == "__main__":
    main()
