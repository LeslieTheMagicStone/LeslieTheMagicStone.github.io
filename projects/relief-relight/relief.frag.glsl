#version 300 es
precision highp float;

in vec2 vUv;
out vec4 fragColor;

uniform sampler2D uAlbedo;
uniform sampler2D uDepth;
uniform sampler2D uNormal;
uniform sampler2D uMat;       // R: metallic brass, G: gloss/amber, B: cavity AO

uniform vec2  uResolution;
uniform float uTime;
uniform vec3  uLightPos;      // xy in [0..1], z = lamp height
uniform vec2  uViewTilt;      // subtle cursor parallax vector
uniform float uReliefDepth;   // parallax + shadow elevation scale
uniform float uShadowStrength;
uniform float uSpecBoost;
uniform float uLightTemp;     // -1 cool moonlit .. 0 neutral .. +1 warm candle
uniform int   uMode;          // 0 Final | 1 Albedo | 2 Depth | 3 Normal | 4 Light | 5 Mat/AO | 6 Split
uniform float uSplitX;

// Border-safe edge fade so steep parallax never tears at canvas edges
float borderMask(vec2 uv) {
  vec2 d = min(uv, 1.0 - uv);
  return smoothstep(0.0, 0.032, min(d.x, d.y));
}

// 24-layer Steep Parallax Occlusion Mapping + 5-step binary refinement
vec2 steepParallax(vec2 uv, vec2 viewDir, out float outHeight) {
  float edge = borderMask(uv);
  float scale = uReliefDepth * 0.055 * edge;
  vec2 delta = viewDir * scale;

  const int STEPS = 24;
  float layerStep = 1.0 / float(STEPS);
  float curLayer = 1.0; // Start at highest elevation (1.0 = closest, 0.0 = deepest)
  vec2  curUv = uv + delta * 0.5;
  vec2  uvStep = delta * layerStep;

  float sampledH = texture(uDepth, clamp(curUv, 0.001, 0.999)).r;
  for (int i = 0; i < STEPS; i++) {
    if (sampledH >= curLayer) break;
    curUv -= uvStep;
    curLayer -= layerStep;
    sampledH = texture(uDepth, clamp(curUv, 0.001, 0.999)).r;
  }

  // Binary search refinement between previous and current layer
  vec2 prevUv = curUv + uvStep;
  float prevLayer = curLayer + layerStep;
  for (int j = 0; j < 5; j++) {
    vec2 midUv = 0.5 * (curUv + prevUv);
    float midLayer = 0.5 * (curLayer + prevLayer);
    float midH = texture(uDepth, clamp(midUv, 0.001, 0.999)).r;
    if (midH >= midLayer) {
      prevUv = midUv;
      prevLayer = midLayer;
    } else {
      curUv = midUv;
      curLayer = midLayer;
    }
  }

  vec2 finalUv = clamp(0.5 * (curUv + prevUv), 0.001, 0.999);
  outHeight = texture(uDepth, finalUv).r;
  return finalUv;
}

// 28-step soft raymarched self-shadowing across the ML heightfield
float heightfieldShadow(vec2 uv, float height0, vec3 lightDir) {
  if (uShadowStrength <= 0.001) return 1.0;

  vec2 rayDir = normalize(lightDir.xy + vec2(1e-5)) * (uReliefDepth * 0.14);
  float slopeZ = max(lightDir.z, 0.16) * (0.28 / max(uReliefDepth, 0.15));

  const int S_STEPS = 28;
  float minVisibility = 1.0;

  for (int i = 1; i <= S_STEPS; i++) {
    float t = float(i) / float(S_STEPS);
    vec2 sampleUv = uv + rayDir * t;
    if (sampleUv.x < 0.0 || sampleUv.x > 1.0 || sampleUv.y < 0.0 || sampleUv.y > 1.0) {
      break;
    }
    float rayH = height0 + t * slopeZ;
    if (rayH > 1.02) break;

    float occH = texture(uDepth, sampleUv).r;
    float diff = occH - rayH;
    if (diff > 0.002) {
      // Soft penumbra: occlusion closer to surface casts crisper shadow
      float penumbra = clamp(1.0 - diff * (7.5 / (0.35 + t)), 0.0, 1.0);
      minVisibility = min(minVisibility, penumbra);
    }
  }

  return mix(1.0, minVisibility, clamp(uShadowStrength, 0.0, 1.0));
}

// Physically-inspired GGX microfacet specular term
float ggxSpecular(vec3 N, vec3 V, vec3 L, float roughness) {
  vec3 H = normalize(V + L);
  float NdotH = max(dot(N, H), 0.0);
  float a = max(roughness * roughness, 0.025);
  float a2 = a * a;
  float denom = NdotH * NdotH * (a2 - 1.0) + 1.0;
  float D = a2 / (3.14159265 * denom * denom + 1e-5);
  return D * 0.28;
}

vec3 lampColor(float temp) {
  vec3 cool = vec3(0.76, 0.87, 1.05);
  vec3 neut = vec3(1.02, 0.98, 0.93);
  vec3 warm = vec3(1.16, 0.86, 0.62);
  return temp >= 0.0 ? mix(neut, warm, temp) : mix(neut, cool, -temp);
}

vec3 filmicToneMap(vec3 x) {
  vec3 a = x * (x + 0.0245786) - 0.000090537;
  vec3 b = x * (0.983729 * x + 0.4329510) + 0.238081;
  return clamp(a / b, 0.0, 1.0);
}

vec3 renderRelit(vec2 uv, float height, out float outLightOnly) {
  vec3 albedo = texture(uAlbedo, uv).rgb;
  vec3 nTex   = texture(uNormal, uv).xyz * 2.0 - 1.0;
  vec3 mat    = texture(uMat, uv).rgb; // r=metal, g=gloss, b=ao

  float metallic = mat.r;
  float gloss    = mat.g;
  float cavityAO = mat.b;

  // Perturb normal strength subtly with relief depth for crisp sculpting
  vec3 N = normalize(vec3(nTex.xy * (0.75 + 0.65 * uReliefDepth), max(nTex.z, 0.15)));
  vec3 V = normalize(vec3(-uViewTilt * 0.35, 1.0));

  // Aspect-corrected 3D vector from surface point to point lamp
  float aspect = uResolution.x / max(uResolution.y, 1.0);
  vec3 surfPos = vec3(uv.x * aspect, uv.y, height * 0.12 * uReliefDepth);
  vec3 lampPos = vec3(uLightPos.x * aspect, uLightPos.y, 0.14 + uLightPos.z * 0.65);
  vec3 toLight = lampPos - surfPos;
  float dist   = length(toLight);
  vec3 L       = toLight / max(dist, 1e-4);

  // Inverse-square + soft museum gallery falloff
  float atten = 1.65 / (0.45 + 1.35 * dist * dist);

  // Heightfield raymarched self-shadow
  float shadow = heightfieldShadow(uv, height, L);

  // Diffuse: blend crisp Lambert with slight wrap so basalt shadows keep texture
  float NdotL = max(dot(N, L), 0.0);
  float wrapL = max((dot(N, L) + 0.22) / 1.22, 0.0);
  float diffuse = mix(NdotL, wrapL, 0.28) * shadow * atten;

  // Specular: brass metal tints specular by albedo; amber glaze gives crisp dielectric sheen
  float roughness = clamp(0.82 - gloss * 0.64, 0.10, 0.88);
  float spec = ggxSpecular(N, V, L, roughness) * (0.35 + 1.35 * uSpecBoost) * shadow * atten;
  vec3 specTint = mix(vec3(1.0, 0.96, 0.90), albedo * 1.35 + vec3(0.25, 0.18, 0.08), metallic);

  // Warm amber subsurface transmission in recessed translucent resin pools
  float backGlow = pow(max(dot(V, -L + N * 0.35), 0.0), 2.5) * gloss * (1.0 - height * 0.65);
  vec3 sssTint = vec3(0.95, 0.48, 0.14) * backGlow * atten * 0.65;

  // Subtle Fresnel rim highlight along steep ridges
  float fresnel = pow(1.0 - max(dot(N, V), 0.0), 3.2) * (0.14 + 0.30 * gloss);

  vec3 lCol = lampColor(uLightTemp);
  vec3 ambientCol = mix(vec3(0.09, 0.095, 0.115), vec3(0.11, 0.095, 0.08), 0.5 + 0.5 * uLightTemp);

  // Convert albedo slightly toward linear before shading
  vec3 linAlbedo = pow(albedo, vec3(1.15));
  vec3 diffColor = linAlbedo * (1.0 - 0.55 * metallic);

  vec3 lit =
    diffColor * (ambientCol * cavityAO + lCol * diffuse * (0.55 + 0.45 * cavityAO)) +
    specTint * lCol * spec +
    sssTint * lCol +
    lCol * fresnel * (0.35 + 0.65 * shadow) * cavityAO * 0.45;

  // Clay / light-only pass for TA debugging
  outLightOnly = clamp(
    0.16 * cavityAO +
    diffuse * (0.55 + 0.45 * cavityAO) * 0.72 +
    spec * 0.35 +
    fresnel * 0.22,
    0.0,
    1.0
  );

  // Subtle warm gallery vignette
  vec2 vigUv = vUv - 0.5;
  float vig = 1.0 - dot(vigUv, vigUv) * 0.24;
  return filmicToneMap(lit * vig * 1.12);
}

void main() {
  float height = 0.0;
  vec2 pUv = steepParallax(vUv, uViewTilt, height);

  float lightOnly = 0.0;
  vec3 relit = renderRelit(pUv, height, lightOnly);

  if (uMode == 0) {
    fragColor = vec4(relit, 1.0);
    return;
  }

  if (uMode == 1) {
    // Raw AI output without parallax or relighting
    fragColor = vec4(texture(uAlbedo, vUv).rgb, 1.0);
    return;
  }

  if (uMode == 2) {
    // Topographic Depth Inspector with subtle isolines
    float d = texture(uDepth, pUv).r;
    float iso = smoothstep(0.06, 0.0, abs(fract(d * 18.0) - 0.5));
    vec3 col = mix(vec3(0.08, 0.08, 0.09), vec3(0.95, 0.92, 0.86), d);
    col = mix(col, vec3(0.85, 0.47, 0.34), iso * 0.45);
    fragColor = vec4(col, 1.0);
    return;
  }

  if (uMode == 3) {
    // Tangent-Space Normal Map
    fragColor = vec4(texture(uNormal, pUv).rgb, 1.0);
    return;
  }

  if (uMode == 4) {
    // Clay Light + Raymarched Heightfield Shadows
    vec3 clay = vec3(0.94, 0.91, 0.86) * lightOnly;
    fragColor = vec4(filmicToneMap(clay), 1.0);
    return;
  }

  if (uMode == 5) {
    // Material Channels (R = Brass Metal, G = Amber Gloss, B = Cavity AO)
    fragColor = vec4(texture(uMat, pUv).rgb, 1.0);
    return;
  }

  // uMode == 6: Split Before/After (Left = Raw AI Image, Right = 2.5D GLSL Relit)
  vec3 flatRaw = texture(uAlbedo, vUv).rgb;
  float distLine = abs(vUv.x - uSplitX) * uResolution.x;
  vec3 splitCol = vUv.x < uSplitX ? flatRaw : relit;
  float hairline = 1.0 - smoothstep(0.5, 1.6, distLine);
  splitCol = mix(splitCol, vec3(0.85, 0.47, 0.34), hairline * 0.95);
  fragColor = vec4(splitCol, 1.0);
}
