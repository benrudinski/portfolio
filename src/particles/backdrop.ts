import * as THREE from 'three';

/*
 * A faint field of particles behind everything. Each section has its own pattern
 * (a lattice for admissions, pitch lines for the World Cup, map rings for RouteBuddy,
 * falling data for data science, a spiral for elburr, price tickers for the market
 * bot, a firing network for neural decoding...). As you scroll, the weights of the
 * patterns ease toward the section at the middle of the screen, so one pattern
 * flows into the next.
 */

export const PATTERNS = ['hero', 'admissions', 'worldcup', 'routebuddy', 'datascience', 'elburr', 'market', 'neural', 'about', 'hi'] as const;
const NP = PATTERNS.length;

const vert = /* glsl */ `
attribute vec4 seed;   // xyz random in [0,1), w = particle index
uniform vec2 uView;
uniform float uTime;
uniform float uScroll;
uniform float uPixelRatio;
uniform float uW[${NP}];
uniform vec4 uClear;      // the figure's box: centre x, centre y (px from top-left), half width, half height
uniform float uClearAmt;  // how visible the figure is (0..1)
uniform vec4 uClear2;     // the heading being typed, same layout (zero size = none)
varying float vBright;

const float TAU = 6.2831853;
float hash(float n) { return fract(sin(n * 12.9898) * 43758.5453); }

// every pattern returns xy in units of half the viewport height (x spans ±aspect),
// and writes a brightness into b
vec2 pat(int k, vec4 s, float t, float asp, out float b) {
  float id = s.w;
  b = 1.0;
  if (k == 0) {            // hero: slow drifting dust
    b = 0.18;
    return vec2((fract(s.x + t * 0.004) * 2.0 - 1.0) * asp * 1.05, fract(s.y + t * 0.006) * 2.2 - 1.1);
  }
  if (k == 1) {            // admissions: a gently waving lattice of applicants
    float cols = 44.0, rows = 26.0;
    float i = mod(id, cols), j = mod(floor(id / cols), rows);
    float x = ((i + 0.5) / cols * 2.0 - 1.0) * asp;
    float y = (j + 0.5) / rows * 2.0 - 1.0;
    float w = sin(x * 2.2 + t * 0.7) * 0.5 + 0.5;
    b = 0.35 + 0.9 * pow(w, 3.0);
    return vec2(x, y + 0.035 * sin(x * 3.0 + t * 0.8));
  }
  if (k == 2) {            // world cup: pitch lines rippling across
    float L = 13.0, line = mod(id, L);
    float u = fract(s.x + t * 0.01);
    float y = (line / (L - 1.0) * 2.0 - 1.0) * 0.95 + 0.07 * sin(u * 7.0 + t * 0.6 + line * 0.8);
    b = 0.5 + 0.6 * smoothstep(0.85, 1.0, sin(u * 9.0 - t * 1.2 + line));
    return vec2((u * 2.0 - 1.0) * asp * 1.05, y);
  }
  if (k == 3) {            // routebuddy: rings spreading out like a map ping
    float R = 9.0, ring = mod(id, R);
    float r = fract(ring / R + t * 0.025) * 1.9;
    float a = s.x * TAU;
    b = 0.25 + 0.9 * (1.0 - r / 1.9);
    return vec2(asp * 0.45 + cos(a) * r, -0.15 + sin(a) * r * 0.85);
  }
  if (k == 4) {            // data science: columns of data falling
    float C = 56.0, c = mod(id, C);
    float sp = 0.05 + 0.08 * hash(c);
    float drop = floor(s.y * 3.0), tail = fract(s.y * 3.0);   // 3 streaks per column
    float head = fract(drop / 3.0 + hash(c + 7.0) + t * sp);
    float y = 1.2 - head * 2.6 + tail * tail * 0.45;
    b = 1.3 * (1.0 - tail);
    return vec2(((c + 0.5) / C * 2.0 - 1.0) * asp, y);
  }
  if (k == 5) {            // elburr: a slow three-armed spiral
    float arm = mod(id, 3.0);
    float r = pow(s.x, 0.6) * 1.5;
    float a = r * 2.6 + arm * TAU / 3.0 + t * 0.05 + (s.y - 0.5) * 0.5 / (0.4 + r);
    b = 0.35 + 0.8 * (1.0 - s.x);
    return vec2(cos(a) * r * 1.25, sin(a) * r * 0.8);
  }
  if (k == 6) {            // market: price lines scrolling past like tickers
    float L = 7.0, line = mod(id, L);
    float u = fract(s.x - t * 0.015 * (1.0 + 0.3 * line / L));
    float x = (u * 2.0 - 1.0) * asp * 1.05;
    float y = (line / (L - 1.0) * 2.0 - 1.0) * 0.78
      + 0.12 * sin(u * 11.0 + line * 2.0) + 0.06 * sin(u * 31.0 + line * 5.0);
    b = 0.35 + 0.8 * smoothstep(0.6, 1.0, u);
    return vec2(x, y);
  }
  if (k == 7) {            // neural: a network of nodes with spikes travelling the links
    float GX = 11.0, GY = 7.0;
    float n = mod(id, GX * GY);
    float right = step(0.5, s.z);
    float n2 = right > 0.5 ? n + 1.0 : n + GX;
    if (mod(n, GX) == GX - 1.0 && right > 0.5) n2 = n - 1.0;
    if (n2 >= GX * GY) n2 = n - GX;
    vec2 pa = vec2((mod(n, GX) + 0.5 + (hash(n) - 0.5) * 0.7) / GX * 2.0 - 1.0, (floor(n / GX) + 0.5 + (hash(n + 50.0) - 0.5) * 0.7) / GY * 2.0 - 1.0);
    vec2 pb = vec2((mod(n2, GX) + 0.5 + (hash(n2) - 0.5) * 0.7) / GX * 2.0 - 1.0, (floor(n2 / GX) + 0.5 + (hash(n2 + 50.0) - 0.5) * 0.7) / GY * 2.0 - 1.0);
    pa += 0.02 * vec2(sin(t * 0.5 + n), cos(t * 0.4 + n));
    pb += 0.02 * vec2(sin(t * 0.5 + n2), cos(t * 0.4 + n2));
    float u = s.y < 0.18 ? 0.0 : s.y;        // some particles sit on the node itself
    vec2 p = mix(pa, pb, u);
    float pulse = fract(t * 0.35 + hash(n) * 3.0);
    b = u == 0.0 ? 1.1 : 0.25 + 1.4 * smoothstep(0.1, 0.0, abs(u - pulse));
    return vec2(p.x * asp, p.y);
  }
  if (k == 8) {            // about: tilted orbits
    float O = 5.0, o = mod(id, O);
    float a = s.x * TAU + t * (0.05 + 0.02 * o);
    float r = 0.35 + o * 0.17;
    float tilt = o * 0.6;
    vec2 p = vec2(cos(a) * r * 1.6, sin(a) * r * 0.45);
    b = 0.4 + 0.6 * (0.5 + 0.5 * sin(a));
    return vec2(p.x * cos(tilt) - p.y * sin(tilt), p.x * sin(tilt) + p.y * cos(tilt));
  }
  // hi: bubbles rising
  b = 0.4 + 0.6 * s.z;
  return vec2((s.x * 2.0 - 1.0) * asp + 0.05 * sin(t * 0.7 + s.z * 20.0), fract(s.y + t * (0.01 + 0.025 * s.z)) * 2.2 - 1.1);
}

void main() {
  float asp = uView.x / uView.y;
  vec2 q = vec2(0.0);
  float b = 0.0, wsum = 0.0;
  for (int k = 0; k < ${NP}; k++) {
    float w = uW[k];
    if (w < 0.002) continue;
    float bk;
    vec2 pk = pat(k, seed, uTime, asp, bk);
    q += pk * w;
    b += bk * w;
    wsum += w;
  }
  q /= max(wsum, 1e-4);
  b /= max(wsum, 1e-4);
  vec2 px = vec2(uView.x * 0.5 + q.x * uView.y * 0.5, -(uView.y * 0.5 - q.y * uView.y * 0.5));
  // stay out of the way of the particle figure: dim almost to nothing inside its box,
  // fading back in over a margin around it
  vec2 dd = abs(vec2(px.x, -px.y) - uClear.xy) / max(uClear.zw, vec2(1.0));
  float inBox = 1.0 - smoothstep(0.9, 1.35, max(dd.x, dd.y));
  vec2 d2 = abs(vec2(px.x, -px.y) - uClear2.xy) / max(uClear2.zw, vec2(1.0));
  float inHead = uClear2.z > 0.0 ? 1.0 - smoothstep(1.0, 1.6, max(d2.x, d2.y)) : 0.0;
  vBright = b * (1.0 - 0.92 * max(uClearAmt * inBox, inHead));
  gl_Position = projectionMatrix * modelViewMatrix * vec4(px, -1.0, 1.0);
  gl_PointSize = (2.4 + 2.0 * seed.z) * uPixelRatio;
}
`;

const frag = /* glsl */ `
uniform vec3 uColor;
uniform float uAlpha;
varying float vBright;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float d = length(c);
  if (d > 0.5) discard;
  float a = clamp(vBright * uAlpha * smoothstep(0.5, 0.15, d), 0.0, 0.8);
  gl_FragColor = vec4(uColor * a, a);
}
`;

export class Backdrop {
  points: THREE.Points;
  uniforms = {
    uView: { value: new THREE.Vector2(1, 1) },
    uTime: { value: 0 },
    uScroll: { value: 0 },
    uPixelRatio: { value: 1 },
    uW: { value: new Array(NP).fill(0).map((_, i) => (i === 0 ? 1 : 0)) },
    uColor: { value: new THREE.Color('#f6e7d7') },
    uAlpha: { value: 2.0 },
    uClear: { value: new THREE.Vector4(0, 0, 0, 0) },
    uClearAmt: { value: 0 },
    uClear2: { value: new THREE.Vector4(0, 0, 0, 0) },
  };
  private target = 0;
  private colorTarget = new THREE.Color('#f6e7d7');

  constructor(n: number) {
    const seed = new Float32Array(n * 4);
    for (let i = 0; i < n; i++) seed.set([Math.random(), Math.random(), Math.random(), i], i * 4);
    const geo = new THREE.BufferGeometry();
    geo.setAttribute('seed', new THREE.BufferAttribute(seed, 4));
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(n * 3), 3));
    const mat = new THREE.ShaderMaterial({
      vertexShader: vert,
      fragmentShader: frag,
      uniforms: this.uniforms,
      transparent: true,
      depthTest: false,
      depthWrite: false,
      // premultiplied "over": each dot is the section colour at partial opacity, so it
      // lightens the page background behind the canvas instead of covering it with dark
      blending: THREE.CustomBlending,
      blendSrc: THREE.OneFactor,
      blendDst: THREE.OneMinusSrcAlphaFactor,
      blendSrcAlpha: THREE.OneFactor,
      blendDstAlpha: THREE.OneMinusSrcAlphaFactor,
    });
    this.points = new THREE.Points(geo, mat);
    this.points.frustumCulled = false;
    this.points.renderOrder = -1;
  }

  set(pattern: string | undefined, accent: string | undefined) {
    const k = PATTERNS.indexOf((pattern ?? 'hero') as (typeof PATTERNS)[number]);
    this.target = k < 0 ? 0 : k;
    if (accent) this.colorTarget.set(accent);
  }

  update(t: number, dt: number) {
    const u = this.uniforms;
    u.uTime.value = t;
    // linear, so the old pattern is fully gone after ~1.3 s and the new one is crisp
    const step = dt / 1.3;
    const w = u.uW.value;
    for (let i = 0; i < NP; i++) {
      const d = (i === this.target ? 1 : 0) - w[i];
      w[i] += Math.max(-step, Math.min(step, d));
    }
    u.uColor.value.lerp(this.colorTarget, 1 - Math.exp(-dt * 2.5));
  }
}
