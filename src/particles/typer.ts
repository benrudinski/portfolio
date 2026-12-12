import * as THREE from 'three';

/**
 * Screen-space particle "typewriter".
 *
 * Every particle is a speck of dust drifting across the viewport. When a heading
 * becomes active, particles burst out of whatever they were (the previous heading,
 * or dust) and fly straight into the new heading, which types itself in one
 * letter at a time. The previous heading's real text fades in as they leave.
 *
 * Each particle has two targets: A (where it is now: a glyph of the old heading,
 * or dust) and B (where it's going). A transition only starts from rest, so no
 * snapshotting is needed: when it ends, B is copied into A.
 *
 * World units are CSS pixels: x right, y up, (0, 0) at the viewport's top-left.
 */

const vertex = /* glsl */ `
attribute vec3 home;     // dust position, viewport-normalised, z = depth
attribute vec2 glyphA;   // current glyph, px from the old heading's top-left
attribute float inkA;    // 1 if this particle is part of the old heading
attribute vec2 glyphB;   // next glyph, px from the new heading's top-left
attribute float letterB; // its letter in the new heading (1e4 = goes back to dust)
attribute vec4 aRand;

uniform vec2 uView;
uniform vec2 uOriginA;   // old heading top-left, viewport px (y down)
uniform vec2 uOriginB;
uniform float uTyped;    // letters of the new heading typed so far
uniform float uMix;      // 0 → 1 for particles returning to dust
uniform float uBurst;    // how far particles scatter mid-flight, px
uniform float uTime;
uniform float uScroll;
uniform float uPixelRatio;
uniform float uInkSize;
uniform float uMotion;
uniform vec3 uInk;
uniform vec3 uDust;
uniform vec2 uMouse;
uniform float uRepelR;
uniform float uMouseStrength;
uniform vec2 uShockCenter;
uniform float uShockStart;
uniform float uShockR;

varying vec3 vCol;
varying float vA;

float ease(float x) { return x < 0.5 ? 4.0 * x * x * x : 1.0 - pow(-2.0 * x + 2.0, 3.0) / 2.0; }

void main() {
  // dust: wraps around the viewport, drifts, and slides with scroll at its own depth
  float depth = 0.25 + home.z;
  vec2 hp = vec2(
    fract(home.x + sin(uTime * 0.05 + aRand.y * 6.2831) * 0.015),
    fract(home.y - uScroll / uView.y * 0.18 * depth + uTime * 0.004 * depth)
  ) * uView;
  hp += vec2(sin(uTime * 0.4 + aRand.z * 20.0), cos(uTime * 0.33 + aRand.w * 20.0)) * 5.0 * uMotion;
  vec2 dust = vec2(hp.x, -hp.y);
  vec2 jitter = vec2(sin(uTime * 1.4 + aRand.y * 40.0), cos(uTime * 1.2 + aRand.z * 40.0)) * 0.6 * uMotion;

  vec2 pA = inkA > 0.5 ? vec2(uOriginA.x + glyphA.x, -(uOriginA.y + glyphA.y)) + jitter : dust;
  bool toInk = letterB < 9000.0;
  vec2 pB = toInk ? vec2(uOriginB.x + glyphB.x, -(uOriginB.y + glyphB.y)) + jitter : dust;

  float b = toInk
    ? clamp((uTyped - letterB - aRand.x * 0.7) / 0.9, 0.0, 1.0)
    : clamp((uMix - aRand.x * 0.4) / 0.6, 0.0, 1.0);
  float e = ease(b);
  vec2 p = mix(pA, pB, e);

  // scatter: each particle arcs out in its own direction before landing
  float flight = sin(3.14159265 * b);
  float ang = aRand.y * 6.2831 + uTime * (aRand.z - 0.5) * 0.8;
  p += vec2(cos(ang), sin(ang)) * flight * (0.25 + aRand.w) * uBurst * uMotion;

  // click shockwave
  float st = uTime - uShockStart;
  float heat = 0.0;
  if (st > 0.0 && st < 4.0) {
    vec2 d = p - uShockCenter;
    float wave = exp(-dot(d, d) / (uShockR * uShockR));
    float env = (1.0 - exp(-st * 16.0)) * exp(-st * 2.1);
    vec2 dir = normalize(d + (aRand.zw - 0.5) * uShockR * 0.35 + 1e-4);
    p += dir * env * wave * uShockR * (0.5 + aRand.x * 1.8) * uMotion;
    heat = env * wave;
  }

  // a moving cursor scatters nearby particles in their own directions
  vec2 d = p - uMouse;
  float force = exp(-dot(d, d) / (uRepelR * uRepelR)) * uMouseStrength;
  float ma = aRand.y * 6.2831 + uTime * (aRand.z - 0.5) * 3.0;
  vec2 dir = normalize(mix(normalize(d + 1e-5), vec2(cos(ma), sin(ma)), 0.7) + 1e-5);
  p += dir * force * uRepelR * (0.4 + aRand.x * 1.4);

  gl_Position = projectionMatrix * modelViewMatrix * vec4(p, 0.0, 1.0);

  float ink = mix(inkA, toInk ? 1.0 : 0.0, e);
  float size = mix(1.1 + home.z * 0.9, uInkSize, ink) * (0.6 + aRand.y * 0.8) * (1.0 + flight * 0.7 + heat * 0.5);
  gl_PointSize = size * uPixelRatio;
  vCol = mix(uDust, uInk, ink);
  vA = mix(0.16 + home.z * 0.3, 0.95, max(ink, flight * 0.6)) * (0.55 + 0.45 * aRand.z);
}
`;

const fragment = /* glsl */ `
varying vec3 vCol;
varying float vA;
void main() {
  vec2 c = gl_PointCoord - 0.5;
  float r = length(c);
  if (r > 0.5) discard;
  gl_FragColor = vec4(vCol * smoothstep(0.5, 0.05, r) * vA, 1.0);
}
`;

interface Glyphs {
  pts: Float32Array; // x, y px from the element's top-left
  letters: Float32Array;
  count: number;
  nLetters: number;
}

/** Rasterises an element's text exactly as CSS lays it out (single line) and samples points per letter. */
export function sampleHeading(el: HTMLElement, max: number): Glyphs {
  const cs = getComputedStyle(el);
  const rect = el.getBoundingClientRect();
  const text = el.textContent ?? '';
  const S = 2; // supersample
  const w = Math.ceil(rect.width);
  const h = Math.ceil(rect.height);
  // hidden (e.g. résumé mode): nothing to sample
  if (w < 1 || h < 1) return { pts: new Float32Array(0), letters: new Float32Array(0), count: 0, nLetters: 0 };
  const canvas = document.createElement('canvas');
  canvas.width = w * S;
  canvas.height = h * S;
  const g = canvas.getContext('2d', { willReadFrequently: true })!;
  g.scale(S, S);
  g.font = `${cs.fontStyle} ${cs.fontWeight} ${cs.fontSize} ${cs.fontFamily}`;
  if ('letterSpacing' in g) (g as CanvasRenderingContext2D & { letterSpacing: string }).letterSpacing = cs.letterSpacing === 'normal' ? '0px' : cs.letterSpacing;
  const m = g.measureText(text);
  const asc = m.fontBoundingBoxAscent ?? m.actualBoundingBoxAscent;
  const desc = m.fontBoundingBoxDescent ?? m.actualBoundingBoxDescent;
  const padL = parseFloat(cs.paddingLeft) || 0;
  const innerW = w - padL - (parseFloat(cs.paddingRight) || 0);
  const x0 = padL + (cs.textAlign === 'center' ? (innerW - m.width) / 2 : cs.textAlign === 'right' ? innerW - m.width : 0);
  const lineH = parseFloat(cs.lineHeight) || parseFloat(cs.fontSize) * 1.2;
  const padT = parseFloat(cs.paddingTop) || 0;
  const baseline = padT + (lineH - (asc + desc)) / 2 + asc;
  g.fillStyle = '#fff';
  g.textBaseline = 'alphabetic';
  g.fillText(text, x0, baseline);

  // right edge of each letter, so pixels can be assigned to letters
  const edges: number[] = [];
  for (let i = 1; i <= text.length; i++) edges.push(x0 + g.measureText(text.slice(0, i)).width);

  const data = g.getImageData(0, 0, w * S, h * S).data;
  const ink: number[] = [];
  for (let y = 0; y < h * S; y++) {
    for (let x = 0; x < w * S; x++) {
      if (data[(y * w * S + x) * 4 + 3] > 120) ink.push(x, y);
    }
  }
  const inkCount = ink.length / 2;
  // denser for small text so thin strokes still read as solid letters
  const fontPx = parseFloat(cs.fontSize);
  const pxPerParticle = fontPx < 80 ? 0.9 : 1.6;
  const count = Math.min(max, Math.round(inkCount / (S * S) / pxPerParticle));
  const pts = new Float32Array(count * 2);
  const letters = new Float32Array(count);
  for (let i = 0; i < count; i++) {
    const k = Math.floor(Math.random() * inkCount) * 2;
    const px = (ink[k] + Math.random()) / S;
    const py = (ink[k + 1] + Math.random()) / S;
    pts[i * 2] = px;
    pts[i * 2 + 1] = py;
    let li = edges.findIndex((e) => px < e);
    if (li < 0) li = text.length - 1;
    letters[i] = li;
  }
  return { pts, letters, count, nLetters: text.length };
}

export class ParticleTyper {
  readonly points: THREE.Points;
  readonly material: THREE.ShaderMaterial;
  private readonly glyphA: THREE.BufferAttribute;
  private readonly inkA: THREE.BufferAttribute;
  private readonly glyphB: THREE.BufferAttribute;
  private readonly letterB: THREE.BufferAttribute;
  /** The heading the particles currently hold (A) and the one they're forming (B). */
  private held: HTMLElement | null = null;
  private target: HTMLElement | null = null;
  private pending: HTMLElement | null | undefined = undefined;
  private moving = false;
  private typed = 0;
  private mix = 2;
  private nLetters = 0;
  private rate = 14;
  private cache = new WeakMap<HTMLElement, { glyphs: Glyphs; w: number; h: number }>();
  /** Called when a heading is handed back to the DOM (so its real text can fade in) or taken. */
  onRelease: (el: HTMLElement) => void = () => {};
  onTake: (el: HTMLElement) => void = () => {};

  constructor(private readonly count: number) {
    const geo = new THREE.BufferGeometry();
    const home = new Float32Array(count * 3);
    const rand = new Float32Array(count * 4);
    for (let i = 0; i < count; i++) {
      home[i * 3] = Math.random();
      home[i * 3 + 1] = Math.random();
      home[i * 3 + 2] = Math.random() ** 2;
    }
    for (let i = 0; i < rand.length; i++) rand[i] = Math.random();
    const dyn = (arr: Float32Array, size: number) => new THREE.BufferAttribute(arr, size).setUsage(THREE.DynamicDrawUsage);
    this.glyphA = dyn(new Float32Array(count * 2), 2);
    this.inkA = dyn(new Float32Array(count), 1);
    this.glyphB = dyn(new Float32Array(count * 2), 2);
    this.letterB = dyn(new Float32Array(count).fill(1e4), 1);
    geo.setAttribute('position', new THREE.BufferAttribute(new Float32Array(count * 3), 3));
    geo.setAttribute('home', new THREE.BufferAttribute(home, 3));
    geo.setAttribute('glyphA', this.glyphA);
    geo.setAttribute('inkA', this.inkA);
    geo.setAttribute('glyphB', this.glyphB);
    geo.setAttribute('letterB', this.letterB);
    geo.setAttribute('aRand', new THREE.BufferAttribute(rand, 4));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 1e6);

    this.material = new THREE.ShaderMaterial({
      vertexShader: vertex,
      fragmentShader: fragment,
      transparent: true,
      depthWrite: false,
      depthTest: false,
      blending: THREE.AdditiveBlending,
      uniforms: {
        uView: { value: new THREE.Vector2(1, 1) },
        uOriginA: { value: new THREE.Vector2() },
        uOriginB: { value: new THREE.Vector2() },
        uTyped: { value: 1e4 },
        uMix: { value: 2 },
        uBurst: { value: 170 },
        uTime: { value: 0 },
        uScroll: { value: 0 },
        uPixelRatio: { value: 1 },
        uInkSize: { value: 2 },
        uMotion: { value: matchMedia('(prefers-reduced-motion: reduce)').matches ? 0.15 : 1 },
        uInk: { value: new THREE.Color('#f6e7d7') },
        uDust: { value: new THREE.Color('#bfae9c') },
        uMouse: { value: new THREE.Vector2(1e5, 1e5) },
        uRepelR: { value: 90 },
        uMouseStrength: { value: 0 },
        uShockCenter: { value: new THREE.Vector2(1e5, 1e5) },
        uShockStart: { value: -100 },
        uShockR: { value: 230 },
      },
    });
    this.points = new THREE.Points(geo, this.material);
    this.points.frustumCulled = false;
  }

  get uniforms() {
    return this.material.uniforms;
  }

  /** Ask the typer to form `el` (or go back to dust). Safe to call every frame. */
  focus(el: HTMLElement | null) {
    const goal = this.pending !== undefined ? this.pending : this.target;
    if (el === goal) return;
    if (this.moving) this.pending = el; // start once the current flight lands
    else this.start(el);
  }

  /** Forget cached glyphs (fonts/layout changed) and re-form the current heading in place. */
  invalidate() {
    this.cache = new WeakMap();
    const el = this.target;
    if (!el) return;
    this.held = null;
    this.target = null;
    this.inkA.array.fill(0);
    this.inkA.needsUpdate = true;
    this.start(el);
  }

  private glyphsFor(el: HTMLElement) {
    const r = el.getBoundingClientRect();
    const c = this.cache.get(el);
    if (c && Math.abs(c.w - r.width) < 1 && Math.abs(c.h - r.height) < 1) return c.glyphs;
    const glyphs = sampleHeading(el, this.count - 2500); // always keep some dust
    if (glyphs.count) this.cache.set(el, { glyphs, w: r.width, h: r.height });
    return glyphs;
  }

  private start(el: HTMLElement | null) {
    this.pending = undefined;
    if (this.held) this.onRelease(this.held);
    this.target = el;
    const gB = this.glyphB.array as Float32Array;
    const lB = this.letterB.array as Float32Array;
    lB.fill(1e4);
    this.nLetters = 0;
    if (el) {
      const gl = this.glyphsFor(el);
      // spread the new heading's particles across the pool (offset each time) so they
      // come from everywhere: some from the old heading, some from the dust
      const stride = this.count / Math.max(1, gl.count);
      const offset = Math.floor(Math.random() * stride);
      for (let i = 0; i < gl.count; i++) {
        const k = Math.min(this.count - 1, Math.floor(i * stride) + offset);
        gB[k * 2] = gl.pts[i * 2];
        gB[k * 2 + 1] = gl.pts[i * 2 + 1];
        lB[k] = gl.letters[i];
      }
      this.nLetters = gl.nLetters;
      this.rate = Math.min(30, Math.max(11, gl.nLetters / 1.0));
      const fs = parseFloat(getComputedStyle(el).fontSize);
      this.uniforms.uInkSize.value = Math.min(3.2, Math.max(1.9, fs / 38));
      this.onTake(el);
    }
    this.glyphB.needsUpdate = true;
    this.letterB.needsUpdate = true;
    this.typed = -2.2; // a beat of pure scatter before the first letter lands
    this.mix = -0.15;
    this.moving = true;
  }

  /** The flight has landed: B becomes the new resting state A. */
  private land() {
    const gA = this.glyphA.array as Float32Array;
    const iA = this.inkA.array as Float32Array;
    const gB = this.glyphB.array as Float32Array;
    const lB = this.letterB.array as Float32Array;
    for (let k = 0; k < this.count; k++) {
      iA[k] = lB[k] < 9000 ? 1 : 0;
      gA[k * 2] = gB[k * 2];
      gA[k * 2 + 1] = gB[k * 2 + 1];
    }
    this.glyphA.needsUpdate = true;
    this.inkA.needsUpdate = true;
    this.held = this.target;
    this.moving = false;
    if (this.pending !== undefined) this.start(this.pending);
  }

  update(time: number, dt: number, scrollY: number) {
    const u = this.uniforms;
    u.uTime.value = time;
    u.uScroll.value = scrollY;
    if (this.moving) {
      const hurry = this.pending !== undefined ? 2.2 : 1; // catch up if the reader is scrolling fast
      this.typed += this.rate * dt * hurry;
      this.mix += 1.1 * dt * hurry;
      if (this.typed > this.nLetters + 2 && this.mix > 1.5) {
        this.typed = 1e4;
        this.mix = 2;
        this.land();
      }
    }
    u.uTyped.value = this.typed;
    u.uMix.value = this.mix;
    if (this.held) {
      const r = this.held.getBoundingClientRect();
      u.uOriginA.value.set(r.left, r.top);
    }
    if (this.target) {
      const r = this.target.getBoundingClientRect();
      u.uOriginB.value.set(r.left, r.top);
    }
  }
}
