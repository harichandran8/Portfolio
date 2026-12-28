export const vertex = /* glsl */ `
varying vec2 vUv;
void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }
`;

// Slow folds of violet light that bend toward the cursor.
export const fragment = /* glsl */ `
precision highp float;
uniform float uTime;
uniform vec2 uPointer;
uniform float uAspect;
varying vec2 vUv;

float hash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float noise(vec2 p) {
  vec2 i = floor(p), f = fract(p);
  vec2 u = f * f * (3.0 - 2.0 * f);
  return mix(mix(hash(i), hash(i + vec2(1.0, 0.0)), u.x), mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x), u.y);
}
float fbm(vec2 p) {
  float v = 0.0, a = 0.5;
  for (int i = 0; i < 4; i++) { v += a * noise(p); p *= 2.02; a *= 0.5; }
  return v;
}
void main() {
  vec2 p = vec2((vUv.x - 0.5) * uAspect, vUv.y - 0.5);
  vec2 m = vec2((uPointer.x - 0.5) * uAspect, uPointer.y - 0.5);
  float pull = exp(-3.5 * dot(p - m, p - m));
  p += (m - p) * pull * 0.22;
  float t = uTime * 0.045;
  vec2 q = vec2(fbm(p * 1.6 + t), fbm(p * 1.6 - t + 4.2));
  float f = fbm(p * 2.2 + q * 1.8);
  float folds = smoothstep(0.34, 0.74, f);
  float halo = exp(-2.4 * dot(p * vec2(0.8, 1.1), p * vec2(0.8, 1.1)));
  vec3 base = vec3(0.031, 0.031, 0.047);
  vec3 violet = vec3(0.36, 0.23, 0.86);
  vec3 blue = vec3(0.12, 0.38, 0.78);
  vec3 col = base + mix(violet, blue, q.y) * folds * halo * 1.05 + violet * halo * 0.24 + violet * pull * 0.12;
  col *= smoothstep(0.0, 0.3, vUv.y);
  col = max(col, base);
  col += (hash(vUv * 900.0) - 0.5) * 0.018;
  gl_FragColor = vec4(col, 1.0);
}
`;
