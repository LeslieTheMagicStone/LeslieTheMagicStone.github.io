// HD-2D post stack: depth-of-field (tilt-shift feel) + bloom + grade, on plain three core.
import * as THREE from 'three';

const VERT = `varying vec2 vUv; void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`;

const BRIGHT = `
uniform sampler2D tColor; uniform vec2 texel; uniform float threshold; varying vec2 vUv;
void main(){
  vec3 c = vec3(0.0);
  c += texture2D(tColor, vUv + texel * vec2(-1.0, -1.0)).rgb;
  c += texture2D(tColor, vUv + texel * vec2( 1.0, -1.0)).rgb;
  c += texture2D(tColor, vUv + texel * vec2(-1.0,  1.0)).rgb;
  c += texture2D(tColor, vUv + texel * vec2( 1.0,  1.0)).rgb;
  c *= 0.25;
  float l = max(c.r, max(c.g, c.b));
  float k = smoothstep(threshold, threshold + 0.6, l);
  gl_FragColor = vec4(min(c * k, vec3(6.0)), 1.0);
}`;

const BLUR = `
uniform sampler2D tColor; uniform vec2 dir; varying vec2 vUv;
void main(){
  vec3 c = texture2D(tColor, vUv).rgb * 0.227;
  c += (texture2D(tColor, vUv + dir * 1.385).rgb + texture2D(tColor, vUv - dir * 1.385).rgb) * 0.316;
  c += (texture2D(tColor, vUv + dir * 3.231).rgb + texture2D(tColor, vUv - dir * 3.231).rgb) * 0.070;
  gl_FragColor = vec4(c, 1.0);
}`;

const FINAL = `
uniform sampler2D tColor; uniform sampler2D tDepth; uniform sampler2D tBloom;
uniform vec2 res; uniform float near; uniform float far;
uniform float focus; uniform float maxBlur; uniform float extraBlur;
uniform float bloom; uniform float time; uniform float fade;
varying vec2 vUv;
float viewZ(vec2 uv){
  float z = texture2D(tDepth, uv).x * 2.0 - 1.0;
  return 2.0 * near * far / ((far + near) - z * (far - near));
}
float coc(vec2 uv){
  float d = viewZ(uv) - focus;
  float c = d > 0.0 ? (d - 4.5) / 16.0 : (-d - 2.2) / 5.0;
  return clamp(max(c, extraBlur), 0.0, 1.0);
}
float hash(vec2 p){ return fract(sin(dot(p, vec2(12.9898, 78.233))) * 43758.5453); }
void main(){
  float c0 = coc(vUv);
  vec3 col;
  if (c0 < 0.02) {
    col = texture2D(tColor, vUv).rgb;
  } else {
    vec3 acc = vec3(0.0); float wsum = 0.0;
    float rot = hash(vUv * res) * 6.2831;
    for (int i = 0; i < 22; i++) {
      float fi = float(i);
      float r = sqrt((fi + 0.5) / 22.0);
      float a = fi * 2.39996 + rot;
      vec2 uv = vUv + vec2(cos(a), sin(a)) * r * c0 * maxBlur / res;
      float w = mix(0.12, 1.0, coc(uv));     // in-focus pixels barely bleed outward
      acc += texture2D(tColor, uv).rgb * w; wsum += w;
    }
    col = mix(texture2D(tColor, vUv).rgb, acc / wsum, smoothstep(0.02, 0.12, c0));
  }
  col += texture2D(tBloom, vUv).rgb * bloom;
  // filmic tone map + warm/cool split grade
  col *= 1.05;
  col = clamp((col * (2.51 * col + 0.03)) / (col * (2.43 * col + 0.59) + 0.14), 0.0, 1.0);
  float l = dot(col, vec3(0.299, 0.587, 0.114));
  col = mix(col, col * vec3(1.06, 1.0, 0.92), smoothstep(0.35, 0.9, l));
  col = mix(col, col * vec3(0.92, 0.97, 1.10), 1.0 - smoothstep(0.0, 0.35, l));
  col = pow(col, vec3(1.0 / 2.2));
  vec2 q = (vUv - 0.5) * vec2(1.15, 1.0);
  col *= 1.0 - 0.75 * pow(length(q), 2.6);
  col += (hash(vUv * res + time) - 0.5) * 0.022;
  gl_FragColor = vec4(col * fade, 1.0);
}`;

export function createPost(renderer, camera) {
  const quadCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2));
  quad.frustumCulled = false;
  const quadScene = new THREE.Scene();
  quadScene.add(quad);

  const rtOpts = { type: THREE.HalfFloatType, minFilter: THREE.LinearFilter, magFilter: THREE.LinearFilter };
  const main = new THREE.WebGLRenderTarget(4, 4, { ...rtOpts, depthBuffer: true });
  main.depthTexture = new THREE.DepthTexture(4, 4);
  const bA = new THREE.WebGLRenderTarget(4, 4, { ...rtOpts, depthBuffer: false });
  const bB = new THREE.WebGLRenderTarget(4, 4, { ...rtOpts, depthBuffer: false });

  const mk = (frag, uniforms) => new THREE.ShaderMaterial({
    vertexShader: VERT, fragmentShader: frag, uniforms, depthTest: false, depthWrite: false,
  });
  const bright = mk(BRIGHT, { tColor: { value: main.texture }, texel: { value: new THREE.Vector2() }, threshold: { value: 1.0 } });
  const blur = mk(BLUR, { tColor: { value: null }, dir: { value: new THREE.Vector2() } });
  const final = mk(FINAL, {
    tColor: { value: main.texture }, tDepth: { value: main.depthTexture }, tBloom: { value: bA.texture },
    res: { value: new THREE.Vector2() }, near: { value: camera.near }, far: { value: camera.far },
    focus: { value: 16 }, maxBlur: { value: 14 }, extraBlur: { value: 0 },
    bloom: { value: 0.55 }, time: { value: 0 }, fade: { value: 1 },
  });

  const pass = (mat, target) => { quad.material = mat; renderer.setRenderTarget(target); renderer.render(quadScene, quadCam); };

  return {
    uniforms: final.uniforms,
    setSize(w, h, dpr) {
      const W = Math.round(w * dpr), H = Math.round(h * dpr);
      main.setSize(W, H);
      const bw = Math.max(2, W >> 2), bh = Math.max(2, H >> 2);
      bA.setSize(bw, bh); bB.setSize(bw, bh);
      final.uniforms.res.value.set(W, H);
      final.uniforms.maxBlur.value = 9 * dpr * Math.max(0.6, Math.min(1.3, h / 800));
      bright.uniforms.texel.value.set(1 / W, 1 / H);
      this._b = [1 / bw, 1 / bh];
    },
    render(scene, t) {
      final.uniforms.time.value = t % 100;
      renderer.setRenderTarget(main);
      renderer.render(scene, camera);
      pass(bright, bA);
      for (const s of [1, 2.2]) {
        blur.uniforms.tColor.value = bA.texture; blur.uniforms.dir.value.set(this._b[0] * s, 0); pass(blur, bB);
        blur.uniforms.tColor.value = bB.texture; blur.uniforms.dir.value.set(0, this._b[1] * s); pass(blur, bA);
      }
      pass(final, null);
    },
  };
}
