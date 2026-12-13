const VERT_SRC = `#version 300 es
precision highp float;
out vec2 vUv;
void main() {
  // Full-screen triangle without vertex buffers
  vec2 pos = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  vUv = pos;
  gl_Position = vec4(pos * 2.0 - 1.0, 0.0, 1.0);
}
`;

const MODES = ["Final", "Albedo", "Depth", "Normal", "Light", "Mat/AO", "Split"];
const TEMP_PRESETS = {
  warm: 0.72,
  neutral: 0.0,
  cool: -0.68,
};

const canvas = document.getElementById("glCanvas");
const stageWrap = document.getElementById("stageWrap");
const reticle = document.getElementById("lampReticle");
const splitHandle = document.getElementById("splitHandle");
const fpsReadout = document.getElementById("fpsReadout");
const lightReadout = document.getElementById("lightReadout");
const statusToast = document.getElementById("statusToast");

const editorDrawer = document.getElementById("editorDrawer");
const toggleEditorBtn = document.getElementById("toggleEditorBtn");
const glslSourceEl = document.getElementById("glslSource");
const compileBtn = document.getElementById("compileBtn");
const resetBtn = document.getElementById("resetBtn");
const shaderStatusEl = document.getElementById("shaderStatus");

const fileInput = document.getElementById("fileInput");
const loadImgBtn = document.getElementById("loadImgBtn");
const specimenLabel = document.getElementById("specimenLabel");

const gl = canvas.getContext("webgl2", {
  antialias: false,
  alpha: false,
  preserveDrawingBuffer: true,
});

if (!gl) {
  statusToast.textContent = "WebGL2 is unavailable in this browser.";
  throw new Error("WebGL2 unavailable");
}

gl.pixelStorei(gl.UNPACK_FLIP_Y_WEBGL, true);

const state = {
  mode: 0,
  reliefDepth: 0.85,
  lampZ: 0.42,
  shadowStrength: 0.82,
  specBoost: 0.75,
  lightTemp: TEMP_PRESETS.warm,
  splitX: 0.5,

  pointerActive: false,
  draggingSplit: false,
  targetLightX: 0.62,
  targetLightY: 0.66,
  lightX: 0.62,
  lightY: 0.66,
  tiltX: 0.0,
  tiltY: 0.0,

  program: null,
  uniforms: {},
  originalFragSource: "",
  textures: {},
  vao: gl.createVertexArray(),
};

function compileShader(type, source) {
  const shader = gl.createShader(type);
  gl.shaderSource(shader, source);
  gl.compileShader(shader);
  if (!gl.getShaderParameter(shader, gl.COMPILE_STATUS)) {
    const info = gl.getShaderInfoLog(shader) || "Shader compile error";
    gl.deleteShader(shader);
    throw new Error(info);
  }
  return shader;
}

function buildProgram(fragSource) {
  const vs = compileShader(gl.VERTEX_SHADER, VERT_SRC);
  let fs;
  try {
    fs = compileShader(gl.FRAGMENT_SHADER, fragSource);
  } catch (err) {
    gl.deleteShader(vs);
    throw err;
  }

  const prog = gl.createProgram();
  gl.attachShader(prog, vs);
  gl.attachShader(prog, fs);
  gl.linkProgram(prog);
  gl.deleteShader(vs);
  gl.deleteShader(fs);

  if (!gl.getProgramParameter(prog, gl.LINK_STATUS)) {
    const info = gl.getProgramInfoLog(prog) || "Program link error";
    gl.deleteProgram(prog);
    throw new Error(info);
  }

  const uniformNames = [
    "uAlbedo",
    "uDepth",
    "uNormal",
    "uMat",
    "uResolution",
    "uTime",
    "uLightPos",
    "uViewTilt",
    "uReliefDepth",
    "uShadowStrength",
    "uSpecBoost",
    "uLightTemp",
    "uMode",
    "uSplitX",
  ];
  const uniforms = {};
  for (const name of uniformNames) {
    uniforms[name] = gl.getUniformLocation(prog, name);
  }
  return { prog, uniforms };
}

function setShaderStatus(ok, message) {
  shaderStatusEl.textContent = message;
  shaderStatusEl.classList.toggle("is-error", !ok);
  shaderStatusEl.classList.toggle("is-ok", ok);
}

function swapFragmentShader(source, silent = false) {
  try {
    const { prog, uniforms } = buildProgram(source);
    if (state.program) {
      gl.deleteProgram(state.program);
    }
    state.program = prog;
    state.uniforms = uniforms;
    if (!silent) {
      setShaderStatus(true, "Compiled cleanly · active on GPU");
    }
    return true;
  } catch (err) {
    setShaderStatus(false, err.message.trim());
    return false;
  }
}

function createTextureFromSource(source) {
  const tex = gl.createTexture();
  gl.bindTexture(gl.TEXTURE_2D, tex);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_S, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_WRAP_T, gl.CLAMP_TO_EDGE);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MIN_FILTER, gl.LINEAR);
  gl.texParameteri(gl.TEXTURE_2D, gl.TEXTURE_MAG_FILTER, gl.LINEAR);
  gl.texImage2D(gl.TEXTURE_2D, 0, gl.RGBA, gl.RGBA, gl.UNSIGNED_BYTE, source);
  return tex;
}

function loadImage(url) {
  return new Promise((resolve, reject) => {
    const img = new Image();
    img.onload = () => resolve(img);
    img.onerror = () => reject(new Error(`Failed to load ${url}`));
    img.src = url;
  });
}

function applyTextureSet(albedoSrc, depthSrc, normalSrc, matSrc) {
  for (const key of ["albedo", "depth", "normal", "mat"]) {
    if (state.textures[key]) {
      gl.deleteTexture(state.textures[key]);
    }
  }
  state.textures.albedo = createTextureFromSource(albedoSrc);
  state.textures.depth = createTextureFromSource(depthSrc);
  state.textures.normal = createTextureFromSource(normalSrc);
  state.textures.mat = createTextureFromSource(matSrc);
}

function buildQuickClientMaps(img) {
  const maxDim = 768;
  const scale = Math.min(1, maxDim / Math.max(img.width, img.height));
  const w = Math.max(64, Math.round(img.width * scale));
  const h = Math.max(64, Math.round(img.height * scale));

  const srcCanvas = document.createElement("canvas");
  srcCanvas.width = w;
  srcCanvas.height = h;
  const sctx = srcCanvas.getContext("2d");
  sctx.drawImage(img, 0, 0, w, h);
  const srcData = sctx.getImageData(0, 0, w, h).data;

  // Compute smoothed luminance proxy for instant client-side preview
  const luma = new Float32Array(w * h);
  for (let i = 0; i < w * h; i++) {
    const o = i * 4;
    luma[i] = (0.2126 * srcData[o] + 0.7152 * srcData[o + 1] + 0.0722 * srcData[o + 2]) / 255;
  }

  // Fast separable 5-tap blur for cleaner heightfield & normals
  const blur = (arr) => {
    const tmp = new Float32Array(w * h);
    const out = new Float32Array(w * h);
    const k = [0.1, 0.2, 0.4, 0.2, 0.1];
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let s = 0;
        for (let d = -2; d <= 2; d++) {
          const sx = Math.min(w - 1, Math.max(0, x + d));
          s += arr[y * w + sx] * k[d + 2];
        }
        tmp[y * w + x] = s;
      }
    }
    for (let y = 0; y < h; y++) {
      for (let x = 0; x < w; x++) {
        let s = 0;
        for (let d = -2; d <= 2; d++) {
          const sy = Math.min(h - 1, Math.max(0, y + d));
          s += tmp[sy * w + x] * k[d + 2];
        }
        out[y * w + x] = s;
      }
    }
    return out;
  };

  const smoothH = blur(blur(luma));

  const makeCanvas = () => {
    const c = document.createElement("canvas");
    c.width = w;
    c.height = h;
    return c;
  };
  const depthC = makeCanvas();
  const normC = makeCanvas();
  const matC = makeCanvas();
  const dImg = depthC.getContext("2d").createImageData(w, h);
  const nImg = normC.getContext("2d").createImageData(w, h);
  const mImg = matC.getContext("2d").createImageData(w, h);

  const sampleH = (x, y) => {
    const cx = Math.min(w - 1, Math.max(0, x));
    const cy = Math.min(h - 1, Math.max(0, y));
    return smoothH[cy * w + cx];
  };

  for (let y = 0; y < h; y++) {
    for (let x = 0; x < w; x++) {
      const idx = y * w + x;
      const o = idx * 4;

      const hv = Math.round(smoothH[idx] * 255);
      dImg.data[o] = hv;
      dImg.data[o + 1] = hv;
      dImg.data[o + 2] = hv;
      dImg.data[o + 3] = 255;

      const dx = sampleH(x + 1, y) - sampleH(x - 1, y);
      const dyDown = sampleH(x, y + 1) - sampleH(x, y - 1);
      let nx = -dx * 5.0;
      let ny = dyDown * 5.0;
      let nz = 1.0;
      const inv = 1 / Math.hypot(nx, ny, nz);
      nImg.data[o] = Math.round((nx * inv * 0.5 + 0.5) * 255);
      nImg.data[o + 1] = Math.round((ny * inv * 0.5 + 0.5) * 255);
      nImg.data[o + 2] = Math.round((nz * inv * 0.5 + 0.5) * 255);
      nImg.data[o + 3] = 255;

      const r = srcData[o] / 255;
      const g = srcData[o + 1] / 255;
      const b = srcData[o + 2] / 255;
      const cmax = Math.max(r, g, b);
      const cmin = Math.min(r, g, b);
      const sat = (cmax - cmin) / (cmax + 1e-5);
      const warm = Math.max(0, Math.min(1, (r - b) * 1.6));
      const metal = Math.max(0, Math.min(1, warm * sat * 1.8));
      const gloss = Math.max(0.1, Math.min(0.92, 0.15 + 0.55 * warm * luma[idx] + 0.25 * metal));
      const ao = Math.max(0.2, Math.min(1.0, 0.65 + (luma[idx] - smoothH[idx]) * 2.5));

      mImg.data[o] = Math.round(metal * 255);
      mImg.data[o + 1] = Math.round(gloss * 255);
      mImg.data[o + 2] = Math.round(ao * 255);
      mImg.data[o + 3] = 255;
    }
  }

  depthC.getContext("2d").putImageData(dImg, 0, 0);
  normC.getContext("2d").putImageData(nImg, 0, 0);
  matC.getContext("2d").putImageData(mImg, 0, 0);
  return { srcCanvas, depthC, normC, matC };
}

function handleCustomFile(file) {
  if (!file || !file.type.startsWith("image/")) return;
  const reader = new FileReader();
  reader.onload = () => {
    const img = new Image();
    img.onload = () => {
      const maps = buildQuickClientMaps(img);
      applyTextureSet(maps.srcCanvas, maps.depthC, maps.normC, maps.matC);
      specimenLabel.textContent = `Custom · ${file.name}`;
      statusToast.textContent = `Loaded ${file.name} (quick browser map). For full ML depth: python3 extract_maps.py ${file.name}`;
    };
    img.src = reader.result;
  };
  reader.readAsDataURL(file);
}

function resizeCanvas() {
  const rect = stageWrap.getBoundingClientRect();
  const dpr = Math.min(window.devicePixelRatio || 1, 2);
  const targetW = Math.max(320, Math.round(rect.width * dpr));
  const targetH = Math.max(240, Math.round(rect.height * dpr));
  if (canvas.width !== targetW || canvas.height !== targetH) {
    canvas.width = targetW;
    canvas.height = targetH;
  }
}

function bindUI() {
  // Pass mode segmented tabs
  document.querySelectorAll("[data-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.mode = Number(btn.dataset.mode);
      document.querySelectorAll("[data-mode]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
        b.setAttribute("aria-pressed", b === btn ? "true" : "false");
      });
      splitHandle.hidden = state.mode !== 6;
      statusToast.textContent =
        state.mode === 6
          ? "Split mode: drag anywhere to slide divider, hover to orbit lamp."
          : `Pass · ${MODES[state.mode]}`;
    });
  });

  // Sliders
  const bindSlider = (id, outId, key, fmt = (v) => v.toFixed(2)) => {
    const input = document.getElementById(id);
    const out = document.getElementById(outId);
    const sync = () => {
      state[key] = parseFloat(input.value);
      out.textContent = fmt(state[key]);
    };
    input.addEventListener("input", sync);
    sync();
  };

  bindSlider("reliefSlider", "reliefVal", "reliefDepth");
  bindSlider("lampZSlider", "lampZVal", "lampZ");
  bindSlider("shadowSlider", "shadowVal", "shadowStrength");
  bindSlider("specSlider", "specVal", "specBoost");

  // Light warmth presets
  document.querySelectorAll("[data-temp]").forEach((btn) => {
    btn.addEventListener("click", () => {
      state.lightTemp = TEMP_PRESETS[btn.dataset.temp];
      document.querySelectorAll("[data-temp]").forEach((b) => {
        b.classList.toggle("is-active", b === btn);
      });
    });
  });

  // Pointer tracking with Y-flip for WebGL UV space
  const updateFromPointer = (clientX, clientY, isDown) => {
    const rect = stageWrap.getBoundingClientRect();
    const nx = Math.max(0.0, Math.min(1.0, (clientX - rect.left) / rect.width));
    const ny = Math.max(0.0, Math.min(1.0, 1.0 - (clientY - rect.top) / rect.height));
    if (state.mode === 6 && isDown) {
      state.splitX = nx;
      splitHandle.style.left = `${(nx * 100).toFixed(2)}%`;
    } else {
      state.targetLightX = nx;
      state.targetLightY = ny;
    }
  };

  stageWrap.addEventListener("pointerenter", (e) => {
    state.pointerActive = true;
    updateFromPointer(e.clientX, e.clientY, false);
  });

  stageWrap.addEventListener("pointermove", (e) => {
    state.pointerActive = true;
    updateFromPointer(e.clientX, e.clientY, state.draggingSplit);
  });

  stageWrap.addEventListener("pointerdown", (e) => {
    if (state.mode === 6) {
      state.draggingSplit = true;
      stageWrap.setPointerCapture(e.pointerId);
      updateFromPointer(e.clientX, e.clientY, true);
    }
  });

  stageWrap.addEventListener("pointerup", () => {
    state.draggingSplit = false;
  });

  stageWrap.addEventListener("pointerleave", () => {
    state.pointerActive = false;
    state.draggingSplit = false;
  });

  // Drag-and-drop custom image onto stage
  stageWrap.addEventListener("dragover", (e) => {
    e.preventDefault();
    stageWrap.classList.add("is-dragover");
  });
  stageWrap.addEventListener("dragleave", () => {
    stageWrap.classList.remove("is-dragover");
  });
  stageWrap.addEventListener("drop", (e) => {
    e.preventDefault();
    stageWrap.classList.remove("is-dragover");
    const file = e.dataTransfer?.files?.[0];
    if (file) handleCustomFile(file);
  });

  loadImgBtn.addEventListener("click", () => fileInput.click());
  fileInput.addEventListener("change", () => {
    if (fileInput.files?.[0]) handleCustomFile(fileInput.files[0]);
  });

  // Collapsible live GLSL editor
  toggleEditorBtn.addEventListener("click", () => {
    const open = editorDrawer.hidden;
    editorDrawer.hidden = !open;
    toggleEditorBtn.classList.toggle("is-active", open);
    toggleEditorBtn.setAttribute("aria-expanded", String(open));
  });

  compileBtn.addEventListener("click", () => {
    swapFragmentShader(glslSourceEl.value);
  });

  resetBtn.addEventListener("click", () => {
    glslSourceEl.value = state.originalFragSource;
    swapFragmentShader(state.originalFragSource);
  });

  glslSourceEl.addEventListener("keydown", (e) => {
    if ((e.metaKey || e.ctrlKey) && e.key === "Enter") {
      e.preventDefault();
      swapFragmentShader(glslSourceEl.value);
    }
  });
}

let frameCount = 0;
let lastFpsTime = performance.now();

function render(now) {
  resizeCanvas();

  if (!state.pointerActive) {
    const t = now * 0.00055;
    state.targetLightX = 0.5 + Math.cos(t) * 0.24;
    state.targetLightY = 0.52 + Math.sin(t * 1.3) * 0.20;
  }

  state.lightX += (state.targetLightX - state.lightX) * 0.14;
  state.lightY += (state.targetLightY - state.lightY) * 0.14;
  state.tiltX = (state.lightX - 0.5) * 1.35;
  state.tiltY = (state.lightY - 0.5) * 1.35;

  // Update CSS lamp reticle
  reticle.style.left = `${(state.lightX * 100).toFixed(2)}%`;
  reticle.style.top = `${((1.0 - state.lightY) * 100).toFixed(2)}%`;
  reticle.style.opacity = state.mode === 1 || state.mode === 3 || state.mode === 5 ? "0.25" : "0.85";

  lightReadout.textContent = `L(${state.lightX.toFixed(2)}, ${state.lightY.toFixed(2)}, ${state.lampZ.toFixed(2)})`;

  frameCount++;
  if (now - lastFpsTime >= 500) {
    const fps = Math.round((frameCount * 1000) / (now - lastFpsTime));
    fpsReadout.textContent = `${fps} FPS`;
    frameCount = 0;
    lastFpsTime = now;
  }

  if (state.program && state.textures.albedo) {
    gl.viewport(0, 0, canvas.width, canvas.height);
    gl.useProgram(state.program);

    const u = state.uniforms;
    const bindTex = (unit, tex, loc) => {
      gl.activeTexture(gl.TEXTURE0 + unit);
      gl.bindTexture(gl.TEXTURE_2D, tex);
      if (loc) gl.uniform1i(loc, unit);
    };

    bindTex(0, state.textures.albedo, u.uAlbedo);
    bindTex(1, state.textures.depth, u.uDepth);
    bindTex(2, state.textures.normal, u.uNormal);
    bindTex(3, state.textures.mat, u.uMat);

    if (u.uResolution) gl.uniform2f(u.uResolution, canvas.width, canvas.height);
    if (u.uTime) gl.uniform1f(u.uTime, now * 0.001);
    if (u.uLightPos) gl.uniform3f(u.uLightPos, state.lightX, state.lightY, state.lampZ);
    if (u.uViewTilt) gl.uniform2f(u.uViewTilt, state.tiltX, state.tiltY);
    if (u.uReliefDepth) gl.uniform1f(u.uReliefDepth, state.reliefDepth);
    if (u.uShadowStrength) gl.uniform1f(u.uShadowStrength, state.shadowStrength);
    if (u.uSpecBoost) gl.uniform1f(u.uSpecBoost, state.specBoost);
    if (u.uLightTemp) gl.uniform1f(u.uLightTemp, state.lightTemp);
    if (u.uMode) gl.uniform1i(u.uMode, state.mode);
    if (u.uSplitX) gl.uniform1f(u.uSplitX, state.splitX);

    gl.bindVertexArray(state.vao);
    gl.drawArrays(gl.TRIANGLES, 0, 3);
  }

  requestAnimationFrame(render);
}

async function init() {
  bindUI();
  try {
    const [fragRes, albedoImg, depthImg, normalImg, matImg] = await Promise.all([
      fetch("./relief.frag.glsl"),
      loadImage("./assets/specimen-albedo.jpg"),
      loadImage("./assets/specimen-depth.png"),
      loadImage("./assets/specimen-normal.png"),
      loadImage("./assets/specimen-mat.png"),
    ]);
    if (!fragRes.ok) throw new Error(`HTTP ${fragRes.status} loading relief.frag.glsl`);
    const fragText = await fragRes.text();
    state.originalFragSource = fragText;
    glslSourceEl.value = fragText;
    swapFragmentShader(fragText);
    applyTextureSet(albedoImg, depthImg, normalImg, matImg);
    statusToast.textContent = "Depth Anything V2 + Scharr normals active · move cursor to relight.";
    requestAnimationFrame(render);
  } catch (err) {
    statusToast.textContent = `Init failed: ${err.message}`;
    setShaderStatus(false, err.message);
  }
}

init();
