import { gaussian, rng, segmentSampler, type Seg } from './util';

/*
 * Visuals for the neural decoding plan. All three are schematic or simulated until
 * the real Steinmetz et al. (2019) data is in, and their labels say so.
 *
 * 1. brainRun: a mouse brain (side view) with three Neuropixels probes. The probes go
 *    in, then regions light up in the order a visual choice travels.
 * 2. decodeRun: a spike raster filling in behind a scanning cursor, with a decoder's
 *    running P(turn right) underneath committing to a choice. Alternates left / right.
 * 3. trajectoryRun: population activity as one line per trial, starting together and
 *    splitting into left and right branches as the choice forms, slowly rotating.
 *
 * Each returns frames for a sequence; particle i plays the same role in every frame.
 */

type Frames = { frames: { positions: Float32Array; colors: Float32Array }[]; holds: number[] };

const lin = (hex: string) => {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((x) => {
    const c = x / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
};
const scale = (c: number[], k: number) => c.map((v) => v * k);
const mix = (a: number[], b: number[], t: number) => a.map((v, i) => v + (b[i] - v) * t);
const smooth = (a: number, b: number, x: number) => {
  const t = Math.min(1, Math.max(0, (x - a) / (b - a)));
  return t * t * (3 - 2 * t);
};
const pos = (x: number, y: number) => `left:${(50 + (x / 17) * 100).toFixed(2)}%;top:${(50 - (y / 10.625) * 100).toFixed(2)}%`;

const LAV = lin('#d6bcff');
const BLUE = lin('#8ec5ff');
const PINK = lin('#ffb3c6');

const jitCache = new Map<string, Float32Array>();
function jitter(n: number, seed: number) {
  const key = `${n}:${seed}`;
  let j = jitCache.get(key);
  if (!j) {
    const r = rng(seed);
    j = new Float32Array(n * 4).map(() => r());
    jitCache.set(key, j);
  }
  return j;
}

/* ------------------------------------------------------------------ 1. brain */

// mouse brain, side view, nose to the left (design units)
const CTRL: [number, number][] = [
  [-6.3, 0.0], [-6.7, 0.8], [-6.2, 1.5], [-5.3, 1.4], [-4.6, 2.1], [-3.0, 2.9], [-1.0, 3.2], [1.0, 3.1],
  [2.8, 2.7], [3.9, 2.1], [4.6, 2.3], [5.4, 1.9], [5.9, 1.1], [5.8, 0.2], [5.2, -0.4], [4.8, -1.1],
  [5.0, -2.2], [4.2, -2.4], [3.5, -1.4], [2.0, -1.7], [0.0, -2.0], [-2.0, -1.7], [-3.8, -1.1], [-5.0, -0.6], [-5.7, -0.5],
];
const OUTLINE: [number, number][] = (() => {
  const out: [number, number][] = [];
  const m = CTRL.length;
  for (let i = 0; i < m; i++) {
    const p0 = CTRL[(i - 1 + m) % m], p1 = CTRL[i], p2 = CTRL[(i + 1) % m], p3 = CTRL[(i + 2) % m];
    for (let k = 0; k < 8; k++) {
      const t = k / 8, t2 = t * t, t3 = t2 * t;
      const f = (a: number, b: number, c: number, d: number) => 0.5 * (2 * b + (-a + c) * t + (2 * a - 5 * b + 4 * c - d) * t2 + (-a + 3 * b - 3 * c + d) * t3);
      out.push([f(p0[0], p1[0], p2[0], p3[0]), f(p0[1], p1[1], p2[1], p3[1]) - 0.4]);
    }
  }
  return out;
})();
const inside = (x: number, y: number) => {
  let c = false;
  for (let i = 0, j = OUTLINE.length - 1; i < OUTLINE.length; j = i++) {
    const [xi, yi] = OUTLINE[i], [xj, yj] = OUTLINE[j];
    if (yi > y !== yj > y && x < ((xj - xi) * (y - yi)) / (yj - yi) + xi) c = !c;
  }
  return c;
};

// stage: when the region lights up (2 = stimulus arrives ... 5 = movement)
const REGIONS = [
  { name: 'visual cortex', x: 2.5, y: 1.9, rx: 1.0, ry: 0.42, c: '#8ec5ff', stage: 2 },
  { name: 'thalamus', x: 0.5, y: -0.2, rx: 0.85, ry: 0.5, c: '#ffe08a', stage: 3 },
  { name: 'midbrain', x: 2.5, y: -0.3, rx: 0.7, ry: 0.48, c: '#ffb3c6', stage: 3 },
  { name: 'striatum', x: -1.7, y: 0.2, rx: 0.95, ry: 0.58, c: '#9be7a8', stage: 4 },
  { name: 'motor cortex', x: -1.9, y: 2.15, rx: 1.0, ry: 0.4, c: '#f6a96b', stage: 5 },
];
const PROBES: Seg[] = [
  [2.85, 3.75, 2.3, -0.9],
  [0.25, 3.75, 0.65, -0.9],
  [-2.35, 3.75, -1.6, -0.4],
];

function brightness(stage: number, f: number) {
  if (f < stage) return 0.16;
  if (f === stage) return 1.6;
  return f === 5 && stage === 5 ? 1.6 : 0.55;
}

export function brainRun(n: number): Frames {
  const J = jitter(n, 401);
  const outSeg = segmentSampler(OUTLINE.map((p, i): Seg => [p[0], p[1], OUTLINE[(i + 1) % OUTLINE.length][0], OUTLINE[(i + 1) % OUTLINE.length][1]]));
  const r0 = rng(402);
  const outlinePts = Array.from({ length: 4000 }, () => outSeg(r0));
  const fillPts: [number, number][] = [];
  while (fillPts.length < 3000) {
    const x = -6.8 + r0() * 12.8, y = -2.9 + r0() * 6.2;
    if (inside(x, y)) fillPts.push([x, y]);
  }
  const nOut = Math.floor(n * 0.26), nFill = Math.floor(n * 0.1), nReg = Math.floor(n * 0.34), nProbe = Math.floor(n * 0.12);
  const cFill = nOut + nFill, cReg = cFill + nReg, cProbe = cReg + nProbe;
  const regW = REGIONS.map((g) => g.rx * g.ry);
  const regTot = regW.reduce((a, b) => a + b, 0);
  const pickRegion = (u: number) => {
    let t = u * regTot, k = 0;
    while (t > regW[k] && k < REGIONS.length - 1) t -= regW[k++];
    return k;
  };
  const frames: Frames['frames'] = [];
  for (let f = 0; f <= 5; f++) {
    const positions = new Float32Array(n * 3);
    const colors = new Float32Array(n * 3);
    const flick = rng(900 + f);
    for (let i = 0; i < n; i++) {
      const a = J[i * 4], b = J[i * 4 + 1], c = J[i * 4 + 2], d = J[i * 4 + 3];
      let x: number, y: number, col: number[];
      if (i < nOut) {
        [x, y] = outlinePts[Math.floor(a * outlinePts.length)];
        col = scale(LAV, 0.85);
      } else if (i < cFill) {
        [x, y] = fillPts[Math.floor(a * fillPts.length)];
        col = scale(LAV, 0.12);
      } else if (i < cReg) {
        const g = REGIONS[pickRegion(a)];
        const th = b * Math.PI * 2, rr = Math.sqrt(c);
        x = g.x + Math.cos(th) * g.rx * rr;
        y = g.y + Math.sin(th) * g.ry * rr;
        const br = brightness(g.stage, f) * (f >= 2 && d < 0.3 ? 1.4 : 1);
        col = scale(lin(g.c), br);
      } else if (i < cProbe) {
        const [x0, y0, x1, y1] = PROBES[Math.floor(a * 3)];
        const reach = f === 0 ? 0.1 : 1; // frame 0: short stubs above the brain, then inserted
        x = x0 + (x1 - x0) * b * reach + (c - 0.5) * 0.06;
        y = y0 + (y1 - y0) * b * reach;
        col = scale(lin('#e8e6f2'), 0.75);
      } else {
        // recording sites: dots hugging each shank inside the brain, flashing with nearby regions
        const p = PROBES[Math.floor(a * 3)];
        const t = 0.25 + b * 0.75;
        x = p[0] + (p[2] - p[0]) * t + (c - 0.5) * 0.5;
        y = p[1] + (p[3] - p[1]) * t;
        let near = -1, best = 1e9;
        REGIONS.forEach((g, k) => {
          const dd = ((x - g.x) / g.rx) ** 2 + ((y - g.y) / g.ry) ** 2;
          if (dd < best) [best, near] = [dd, k];
        });
        const g = REGIONS[near];
        const on = f >= 1 && best < 2.2 && f === g.stage && flick() < 0.7;
        col = on ? scale(lin('#ffffff'), 1.6) : scale(LAV, f === 0 ? 0.0 : 0.3);
        if (f === 0) [x, y] = [p[0] + (p[2] - p[0]) * t * 0.1, p[1] + (p[3] - p[1]) * t * 0.1];
      }
      positions[i * 3] = x + gaussian(flick) * 0.005;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = (d - 0.5) * 0.15;
      colors.set(col, i * 3);
    }
    frames.push({ positions, colors });
  }
  return { frames, holds: [1.1, 1.0, 0.9, 0.9, 0.9, 1.6] };
}

export function brainOverlay() {
  let h = `<span class="fo-title" style="${pos(-6.6, 4.9)}">three Neuropixels probes in a mouse brain</span>`;
  h += `<span class="fo-label fo-small" style="${pos(-6.6, 4.4)}">schematic · regions light up in the order a choice travels</span>`;
  const lab: Record<string, [number, number, string]> = {
    'visual cortex': [4.2, 2.75, ''],
    thalamus: [0.5, -1.15, 'fo-center'],
    midbrain: [3.4, -1.25, ''],
    striatum: [-3.0, -0.65, 'fo-center'],
    'motor cortex': [-4.6, 2.85, ''],
  };
  for (const g of REGIONS) {
    const [x, y, cls] = lab[g.name];
    h += `<span class="fo-label fo-small ${cls}" style="${pos(x, y)};color:${g.c}">${g.name}</span>`;
  }
  h += `<span class="fo-label fo-small fo-center" style="${pos(0, -3.6)}">stimulus → visual cortex → thalamus, midbrain → striatum → motor cortex → wheel turn</span>`;
  return h;
}

/* ------------------------------------------------------------------ 2. decoder */

const RX0 = -6.6, RX1 = 6.6; // raster x range
const ROWS = 30, BINS = 60, STIM_BIN = 14;
const RY_TOP = 4.0, RY_BOT = 0.5;
const rowY = (k: number) => RY_TOP - (k / (ROWS - 1)) * (RY_TOP - RY_BOT);
const binX = (t: number) => RX0 + (t / BINS) * (RX1 - RX0);
const PY_MID = -2.0, PY_AMP = 1.45; // readout panel
const pY = (p: number) => PY_MID + (p - 0.5) * 2 * PY_AMP;

export function decodeRun(n: number, run = 0): Frames {
  const r = rng(700 + run * 131);
  const right = run % 2 === 0;
  // half the neurons prefer right turns; after the stimulus the preferred group ramps up
  const spikes: [number, number][] = [];
  const ev = new Float32Array(BINS + 1);
  let e = 0;
  for (let t = 0; t < BINS; t++) {
    let step = 0;
    for (let k = 0; k < ROWS; k++) {
      const prefRight = k % 2 === 0;
      let rate = 0.1 + (t > STIM_BIN ? 0.1 : 0);
      if (t > STIM_BIN + 4 && prefRight === right) rate += 0.5 * smooth(STIM_BIN + 4, BINS - 14, t);
      if (r() < rate) {
        spikes.push([k, t + r() * 0.8]);
        step += prefRight ? 0.16 : -0.16;
      }
    }
    e = e * 0.97 + step;
    ev[t + 1] = e;
  }
  const prob = (t: number) => {
    const j = Math.min(BINS, Math.max(0, t));
    const lo = Math.floor(j), hi = Math.min(BINS, lo + 1);
    const v = ev[lo] + (ev[hi] - ev[lo]) * (j - lo);
    return 1 / (1 + Math.exp(-v));
  };
  const J = jitter(n, 701);
  const nSp = Math.floor(n * 0.5), nRead = Math.floor(n * 0.24), nAxis = Math.floor(n * 0.08);
  const cRead = nSp + nRead, cAxis = cRead + nAxis;
  const CUR = [0, 12, 24, 36, 48, 60];
  const frames: Frames['frames'] = [];
  for (const cur of CUR) {
    const positions = new Float32Array(n * 3);
    const colors = new Float32Array(n * 3);
    const cx = binX(cur);
    for (let i = 0; i < n; i++) {
      const a = J[i * 4], b = J[i * 4 + 1], c = J[i * 4 + 2], d = J[i * 4 + 3];
      let x: number, y: number, col: number[];
      if (i < nSp) {
        const [k, t] = spikes[Math.floor(a * spikes.length)];
        const prefRight = k % 2 === 0;
        if (t <= cur) {
          x = binX(t) + (b - 0.5) * 0.05;
          y = rowY(k) + (c - 0.5) * 0.1;
          const fresh = cur - t < 6 ? 1.5 : 0.85;
          col = scale(t > STIM_BIN + 6 ? (prefRight ? BLUE : PINK) : LAV, fresh);
        } else {
          // not yet recorded: gathers on the scanning cursor
          x = cx + (b - 0.5) * 0.08;
          y = rowY(k) + (c - 0.5) * 0.12;
          col = scale(LAV, 0.35);
        }
      } else if (i < cRead) {
        const t = a * BINS;
        const tt = Math.min(t, cur);
        const p = prob(tt);
        x = binX(tt);
        y = pY(p) + (b - 0.5) * 0.06;
        const side = p >= 0.5 ? BLUE : PINK;
        col = mix(LAV, side, Math.min(1, Math.abs(p - 0.5) * 2.2));
        if (t > cur) col = scale(col, 1.6); // the tip glows
      } else if (i < cAxis) {
        if (a < 0.45) {
          x = RX0 + b * (RX1 - RX0); // readout midline, dashed
          if (Math.floor(b * 80) % 2) x = RX0 + (Math.floor(b * 40) * 2 / 80) * (RX1 - RX0);
          y = pY(0.5);
          col = scale(LAV, 0.22);
        } else if (a < 0.7) {
          x = binX(STIM_BIN);
          y = RY_BOT - 0.3 + b * (RY_TOP - RY_BOT + 0.6);
          if (Math.floor(b * 30) % 2) y = RY_BOT - 0.3 + (Math.floor(b * 15) * 2 / 30) * (RY_TOP - RY_BOT + 0.6);
          col = scale(lin('#ffe08a'), 0.5);
        } else {
          x = RX0 - 0.15;
          y = pY(0) + b * (pY(1) - pY(0));
          col = scale(LAV, 0.25);
        }
      } else {
        // the cursor itself
        x = cx + (b - 0.5) * 0.04;
        y = pY(0) - 0.2 + c * (RY_TOP - pY(0) + 0.4);
        col = scale(lin('#ffffff'), cur === 0 || cur === BINS ? 0.1 : 0.32);
      }
      positions[i * 3] = x;
      positions[i * 3 + 1] = y;
      positions[i * 3 + 2] = (d - 0.5) * 0.12;
      colors.set(col, i * 3);
    }
    frames.push({ positions, colors });
  }
  return { frames, holds: [0.9, 0.75, 0.75, 0.75, 0.75, 2.0] };
}

export function decodeOverlay() {
  let h = `<span class="fo-title" style="${pos(RX0, 5.05)}">a decoder reading spikes as they arrive</span>`;
  h += `<span class="fo-label fo-small" style="${pos(RX0, 4.58)}">simulated · <b style="color:#8ec5ff">right-turn neurons</b> &nbsp; <b style="color:#ffb3c6">left-turn neurons</b></span>`;
  h += `<span class="fo-label fo-small fo-right" style="${pos(RX0 - 0.25, (RY_TOP + RY_BOT) / 2)}">30 neurons</span>`;
  h += `<span class="fo-label fo-small fo-center" style="${pos(binX(STIM_BIN), RY_BOT - 0.6)};color:#ffe08a">stimulus</span>`;
  h += `<span class="fo-label fo-small fo-right" style="${pos(RX0 - 0.35, pY(1))};color:#8ec5ff">right</span>`;
  h += `<span class="fo-label fo-small fo-right" style="${pos(RX0 - 0.35, pY(0))};color:#ffb3c6">left</span>`;
  h += `<span class="fo-label fo-small" style="${pos(RX0, pY(0) - 0.5)}">decoder’s running guess: P(turn right)</span>`;
  return h;
}

/* ------------------------------------------------------------------ 3. trajectories */

const TRIALS = 26;
const TF = [0.08, 0.28, 0.46, 0.64, 0.82, 1.0];
const ANG = (f: number) => -0.55 + f * 0.14;

function traj(i: number, t: number, noise: number[]) {
  const s = i % 2 === 0 ? 1 : -1; // right : left
  const sp = smooth(0.25, 1, t);
  const X = -4.6 + 8.4 * t;
  const Y = s * 2.7 * sp + (noise[0] * 0.35 + noise[1] * 0.25 * t) * (0.6 + sp);
  const Z = 1.6 * Math.sin(Math.PI * 1.1 * t) + noise[2] * 0.4 + s * 0.8 * sp;
  return [X, Y, Z];
}
function project([X, Y, Z]: number[], th: number) {
  const x = X * Math.cos(th) + Z * Math.sin(th);
  const z = -X * Math.sin(th) + Z * Math.cos(th);
  const persp = 1 / (1 + z * 0.04);
  return [x * persp, (Y - 0.4) * persp + z * 0.18, z];
}

export function trajectoryRun(n: number, run = 0): Frames {
  const r = rng(800 + run * 97);
  const noise = Array.from({ length: TRIALS }, () => [gaussian(r), gaussian(r), gaussian(r)]);
  const J = jitter(n, 801);
  const nLine = Math.floor(n * 0.82), nTip = Math.floor(n * 0.1);
  const cTip = nLine + nTip;
  const frames: Frames['frames'] = [];
  TF.forEach((T, f) => {
    const th = ANG(f);
    const positions = new Float32Array(n * 3);
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const a = J[i * 4], b = J[i * 4 + 1], c = J[i * 4 + 2], d = J[i * 4 + 3];
      let p: number[], col: number[];
      if (i < cTip) {
        const k = Math.floor(a * TRIALS);
        const side = k % 2 === 0 ? BLUE : PINK;
        const t = i < nLine ? Math.min(b, T) : T;
        p = project(traj(k, t, noise[k]), th);
        if (i >= nLine) {
          const ang = c * Math.PI * 2, rr = Math.sqrt(d) * 0.13;
          p = [p[0] + Math.cos(ang) * rr, p[1] + Math.sin(ang) * rr, p[2]];
        }
        const br = i >= nLine ? 1.7 : b > T ? 1.4 : 0.5 + 0.6 * (t / T);
        col = scale(mix(LAV, side, smooth(0.25, 0.8, t)), br);
      } else {
        // the decoder's boundary: a dashed line between the branches, fading in
        const t = 0.35 + b * 0.65;
        const q = project([-4.6 + 8.4 * t, 0, 1.6 * Math.sin(Math.PI * 1.1 * t)], th);
        p = Math.floor(b * 60) % 2 ? q : project([-4.6 + 8.4 * (0.35 + (Math.floor(b * 30) * 2 / 60) * 0.65), 0, 1.6 * Math.sin(Math.PI * 1.1 * t)], th);
        col = scale(lin('#ffe08a'), 0.15 + 0.6 * smooth(0.3, 1, T));
      }
      positions[i * 3] = p[0];
      positions[i * 3 + 1] = p[1];
      positions[i * 3 + 2] = p[2] * 0.15;
      colors.set(col, i * 3);
    }
    frames.push({ positions, colors });
  });
  return { frames, holds: [0.9, 0.7, 0.7, 0.7, 0.7, 2.2] };
}

export function trajectoryOverlay() {
  const th = ANG(5);
  const zero = [0, 0, 0];
  const endR = project(traj(0, 1, zero), th);
  const endL = project(traj(1, 1, zero), th);
  const start = project(traj(0, 0, zero), th);
  let h = `<span class="fo-title" style="${pos(-6.6, 4.6)}">population activity, one line per trial</span>`;
  h += `<span class="fo-label fo-small" style="${pos(-6.6, 4.1)}">schematic · thousands of neurons squeezed into 3 dimensions</span>`;
  h += `<span class="fo-label fo-small fo-right" style="${pos(start[0] - 0.35, start[1])}">stimulus</span>`;
  h += `<span class="fo-value" style="${pos(endR[0] + 0.45, endR[1] + 0.2)};color:#8ec5ff">right turns</span>`;
  h += `<span class="fo-value" style="${pos(endL[0] + 0.45, endL[1] - 0.2)};color:#ffb3c6">left turns</span>`;
  h += `<span class="fo-label fo-small" style="${pos(endR[0] + 0.45, (endR[1] + endL[1]) / 2)};color:#ffe08a">decoder’s boundary</span>`;
  h += `<span class="fo-label fo-small fo-center" style="${pos(0, -5.0)}">the earlier the branches separate, the earlier the choice can be read</span>`;
  return h;
}
