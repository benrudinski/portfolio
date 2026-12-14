import { gaussian, rng } from './util';

/*
 * One hour of a bitcoin strike ladder, in particles.
 *
 * Each bar is a contract "BTC above K at the close", its height the market's price.
 * The yellow curve is the bot's probability for every strike. Where the two disagree
 * by more than the fees, a green (buy YES) or pink (buy NO) streak marks the trade.
 * Frames step through the hour as the price (blue line) wanders and the curve
 * tightens; the last frame is settlement: every bar goes to 1 or 0.
 *
 * Particle i plays the same role in every frame, so the morph moves each dot smoothly.
 */

const lin = (hex: string) => {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((x) => {
    const c = x / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
};
const scale = (c: number[], k: number) => c.map((v) => v * k);

const K = 15; // strikes
const X0 = -6.8;
const X1 = 6.8;
const Y0 = -3.3; // price 0
const H = 6.4; // price 0 -> 1
const BW = 0.46; // bar width
const STEPS = 6; // trading frames, then settlement
const xs = (k: number) => X0 + (k / (K - 1)) * (X1 - X0);
const ys = (p: number) => Y0 + p * H;

const C = {
  bar: lin('#f3ebe0'),
  model: lin('#ffe08a'),
  yes: lin('#9be7a8'),
  no: lin('#ffb3c6'),
  spot: lin('#8ec5ff'),
  axis: scale(lin('#f3ebe0'), 0.25),
};

const sig = (z: number) => 1 / (1 + Math.exp(-z));
const logit = (p: number) => Math.log(p / (1 - p));
// standard normal CDF (Abramowitz-Stegun)
const Phi = (z: number) => {
  const t = 1 / (1 + 0.2316419 * Math.abs(z));
  const d = 0.3989423 * Math.exp((-z * z) / 2);
  const p = d * t * (0.3193815 + t * (-0.3565638 + t * (1.781478 + t * (-1.821256 + t * 1.330274))));
  return z > 0 ? 1 - p : p;
};

let jit: Float32Array | null = null;
let jitN = -1;
function jitter(n: number) {
  if (jitN !== n) {
    const r = rng(91);
    jit = new Float32Array(n * 3).map(() => r());
    jitN = n;
  }
  return jit!;
}

const held = new Array(K).fill(0); // legs bought during the current run (+1 yes, -1 no)

export type LadderRun = { frames: { positions: Float32Array; colors: Float32Array }[]; holds: number[] };

export function ladderRun(n: number, run = 0): LadderRun {
  const r = rng(500 + run * 7919);
  const J = jitter(n);

  // price path in strike units: starts near the middle, random walk, settles somewhere
  let s = (K - 1) / 2 + gaussian(r) * 0.6;
  const path: number[] = [];
  for (let f = 0; f <= STEPS; f++) {
    path.push(s);
    s += gaussian(r) * 0.75;
  }
  const settle = path[STEPS];

  // particle roles (fixed across frames)
  const nBar = Math.floor(n * 0.42);
  const nCurve = Math.floor(n * 0.25);
  const nEdge = Math.floor(n * 0.15);
  const nSpot = Math.floor(n * 0.06);
  const cBar = nBar;
  const cCurve = cBar + nCurve;
  const cEdge = cCurve + nEdge;
  const cSpot = cEdge + nSpot;

  const frames: LadderRun['frames'] = [];
  for (let f = 0; f <= STEPS; f++) {
    const final = f === STEPS;
    const spot = path[f];
    const left = 1 - f / STEPS; // fraction of the hour remaining
    const sd = 2.6 * Math.sqrt(Math.max(left, 0.02));
    const pTrue = (k: number) => (final ? (settle > k ? 1 : 0) : 1 - Phi((k - spot) / sd));
    // the market: the truth with a longshot bias and some noise, in cents
    const pMkt = Array.from({ length: K }, (_, k) => {
      if (final) return pTrue(k);
      const p = Math.min(Math.max(pTrue(k), 0.005), 0.995);
      return Math.round(sig(0.72 * logit(p) + gaussian(r) * 0.18) * 100) / 100;
    });
    const pMod = (x: number) => (final ? (settle > x ? 1 : 0) : 1 - Phi((x - spot) / sd));
    // trades where the model clears the market by more than ~fees
    const trade = pMkt.map((m, k) => {
      const d = pMod(k) - m;
      if (final || m < 0.04 || m > 0.96 || Math.abs(d) < 0.05) return 0;
      return d > 0 ? 1 : -1;
    });
    // remember which legs were bought, to light them up at settlement
    if (!final) {
      for (let k = 0; k < K; k++) if (trade[k]) held[k] = trade[k];
    }

    const pos = new Float32Array(n * 3);
    const col = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const u = J[i * 3];
      const v = J[i * 3 + 1];
      const w = J[i * 3 + 2];
      let x: number;
      let y: number;
      let c: number[];
      if (i < cBar) {
        const k = i % K;
        const p = Math.max(pMkt[k], 0.012);
        x = xs(k) + (u - 0.5) * BW;
        y = Y0 + v * (ys(p) - Y0);
        let b = 0.62;
        if (final) {
          const won = held[k] ? (held[k] > 0) === settle > k : false;
          b = held[k] ? (won ? 1.1 : 0.25) : pMkt[k] > 0.5 ? 0.62 : 0.2;
          c = held[k] && won ? (held[k] > 0 ? C.yes : C.no) : C.bar;
          c = scale(c, b);
        } else c = scale(C.bar, b);
      } else if (i < cCurve) {
        const t = u * (K - 1 + 1.2) - 0.6;
        x = X0 + (t / (K - 1)) * (X1 - X0);
        y = ys(pMod(t)) + (v - 0.5) * 0.07;
        c = final ? scale(C.model, 0.35) : C.model;
      } else if (i < cEdge) {
        const k = i % K;
        const d = trade[k];
        if (d) {
          const a = pMkt[k];
          const b = pMod(k);
          x = xs(k) + (u - 0.5) * BW * 0.5;
          y = ys(a + (b - a) * v);
          c = scale(d > 0 ? C.yes : C.no, 1.4);
        } else {
          // idle: tuck into the curve near this strike
          const t = k + (u - 0.5) * 0.9;
          x = xs(0) + (t / (K - 1)) * (X1 - X0);
          y = ys(pMod(t)) + (v - 0.5) * 0.07;
          c = final ? scale(C.model, 0.35) : C.model;
        }
      } else if (i < cSpot) {
        const sx = xs(0) + ((final ? settle : spot) / (K - 1)) * (X1 - X0);
        const seg = Math.floor(v * 22);
        x = sx + (u - 0.5) * 0.05;
        y = Y0 - 0.25 + ((seg + w * 0.55) / 22) * (H + 0.6);
        c = final ? scale(C.spot, 1.5) : C.spot;
      } else {
        // axes: price 0 and 1 baselines
        const top = v < 0.35;
        x = X0 - 0.5 + u * (X1 - X0 + 1);
        y = top ? ys(1) + (w - 0.5) * 0.03 : Y0 - 0.12 + (w - 0.5) * 0.03;
        if (top && Math.floor(u * 70) % 2) y = Y0 - 0.12; // dashed top line
        c = C.axis;
      }
      pos[i * 3] = x;
      pos[i * 3 + 1] = y;
      pos[i * 3 + 2] = (w - 0.5) * 0.12;
      col.set(c, i * 3);
    }
    frames.push({ positions: pos, colors: col });
  }
  held.fill(0);
  return { frames, holds: [1.4, 0.9, 0.9, 0.9, 0.9, 0.9, 2.6] };
}


/** Sharp HTML labels for the ladder figure, in the same design coordinates. */
export function ladderOverlay() {
  const pos = (x: number, y: number) => `left:${(50 + (x / 17) * 100).toFixed(2)}%;top:${(50 - (y / 10.625) * 100).toFixed(2)}%`;
  let h = '';
  h += `<span class="fo-title" style="${pos(X0 - 0.5, 4.35)}">one hour of a bitcoin strike ladder</span>`;
  h += `<span class="fo-label" style="${pos(X0 - 0.5, 3.75)}"><b style="color:#f3ebe0">bars</b> market price &nbsp; <b style="color:#ffe08a">curve</b> model &nbsp; <b style="color:#9be7a8">buy yes</b> &nbsp; <b style="color:#ffb3c6">buy no</b> &nbsp; <b style="color:#8ec5ff">line</b> bitcoin</span>`;
  h += `<span class="fo-label fo-right" style="${pos(X0 - 0.7, ys(1))}">$1</span>`;
  h += `<span class="fo-label fo-right" style="${pos(X0 - 0.7, Y0 - 0.1)}">$0</span>`;
  h += `<span class="fo-label" style="${pos(X0 - 0.1, Y0 - 0.75)}">lower strikes</span>`;
  h += `<span class="fo-label fo-right" style="${pos(X1 + 0.3, Y0 - 0.75)}">higher strikes</span>`;
  return h;
}
