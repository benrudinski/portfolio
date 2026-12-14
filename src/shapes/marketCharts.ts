import { rng, segmentSampler, type Seg } from './util';
import { HOLDOUT, RELIABILITY } from '../data/marketBacktests';

/* Two more figures for the prediction-market bot: how it works, and whether its
 * probabilities can be trusted. Labels are sharp HTML overlays in design coordinates. */

const lin = (hex: string) => {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((x) => {
    const c = x / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
};
const pos = (x: number, y: number) => `left:${(50 + (x / 17) * 100).toFixed(2)}%;top:${(50 - (y / 10.625) * 100).toFixed(2)}%`;

type Part = { w: number; color: number[]; sample: () => [number, number] };
function render(n: number, parts: Part[], seed: number) {
  const r = rng(seed);
  const total = parts.reduce((a, p) => a + p.w, 0);
  const positions = new Float32Array(n * 3);
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let t = r() * total;
    let k = 0;
    while (t > parts[k].w && k < parts.length - 1) t -= parts[k++].w;
    const [x, y] = parts[k].sample();
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = (r() - 0.5) * 0.12;
    colors.set(parts[k].color, i * 3);
  }
  return { positions, colors };
}

/* ---------- 1. the pipeline ---------- */

// a snake through a 2 x 3 grid: data at the top, orders at the bottom
const BOXES = [
  { x: -3.3, y: 2.6, t: 'market data', s: 'Kalshi + Coinbase', c: '#8ec5ff' },
  { x: 3.3, y: 2.6, t: 'volatility', s: 'robust EWMA / GARCH-t', c: '#f3ebe0' },
  { x: 3.3, y: 0.2, t: 'probability', s: 'fat tails, fit to outcomes', c: '#f3ebe0' },
  { x: -3.3, y: 0.2, t: 'blend with market', s: 'weights learned per hour', c: '#ffe08a' },
  { x: -3.3, y: -2.2, t: 'ladder Kelly', s: 'all strikes sized at once', c: '#f3ebe0' },
  { x: 3.3, y: -2.2, t: 'risk → orders', s: '2% per hour, kill switch', c: '#9be7a8' },
];
const BW = 5.4;
const BH = 1.55;

function box(cx: number, cy: number, w: number, h: number): Seg[] {
  const x0 = cx - w / 2, x1 = cx + w / 2, y0 = cy - h / 2, y1 = cy + h / 2;
  return [[x0, y0, x1, y0], [x1, y0, x1, y1], [x1, y1, x0, y1], [x0, y1, x0, y0]];
}
function arrow(x0: number, y0: number, x1: number, y1: number): Seg[] {
  const a = Math.atan2(y1 - y0, x1 - x0);
  const h = 0.22;
  return [
    [x0, y0, x1, y1],
    [x1, y1, x1 - h * Math.cos(a - 0.5), y1 - h * Math.sin(a - 0.5)],
    [x1, y1, x1 - h * Math.cos(a + 0.5), y1 - h * Math.sin(a + 0.5)],
  ];
}

export function pipelineDiagram(n: number) {
  const r = rng(71);
  const parts: Part[] = BOXES.map((b) => {
    const segs = box(b.x, b.y, BW, BH);
    const s = segmentSampler(segs);
    return { w: 2 * (BW + BH), color: lin(b.c), sample: () => { const [x, y] = s(r); return [x + (r() - 0.5) * 0.04, y + (r() - 0.5) * 0.04]; } };
  });
  const gx = BW / 2 + 0.12;
  const gy = BH / 2 + 0.1;
  const flow: Seg[] = [
    ...arrow(-3.3 + gx, 2.6, 3.3 - gx, 2.6),
    ...arrow(3.3, 2.6 - gy, 3.3, 0.2 + gy),
    ...arrow(3.3 - gx, 0.2, -3.3 + gx, 0.2),
    ...arrow(-3.3, 0.2 - gy, -3.3, -2.2 + gy),
    ...arrow(-3.3 + gx, -2.2, 3.3 - gx, -2.2),
  ];
  const sf = segmentSampler(flow);
  parts.push({ w: 9, color: lin('#f3ebe0').map((c) => c * 0.5), sample: () => sf(r) });
  // the learning loop: settled hours flow back into the blend (dashed, yellow)
  const L = -3.3 - gx - 0.35;
  const loop: Seg[] = [[3.3, -2.2 - gy, 3.3, -3.55], [3.3, -3.55, L, -3.55], [L, -3.55, L, 0.2], ...arrow(L, 0.2, -3.3 - gx, 0.2)];
  const sl = segmentSampler(loop);
  parts.push({
    w: 7,
    color: lin('#ffe08a').map((c) => c * 0.8),
    sample: () => {
      for (;;) {
        const [x, y] = sl(r);
        if (Math.floor((x + y) * 3.2) % 2 === 0) return [x, y];
      }
    },
  });
  return render(n, parts, 72);
}

export function pipelineOverlay() {
  let h = `<span class="fo-title" style="${pos(-6.6, 4.05)}">how it works</span>`;
  for (const b of BOXES) {
    h += `<span class="fo-label fo-center" style="${pos(b.x, b.y + 0.3)};color:${b.c}"><b>${b.t}</b></span>`;
    h += `<span class="fo-label fo-center fo-small" style="${pos(b.x, b.y - 0.3)}">${b.s}</span>`;
  }
  h += `<span class="fo-label fo-center fo-small" style="${pos(0, -3.95)};color:#ffe08a">every 12 settled hours: refit tails and blend</span>`;
  return h;
}

/* ---------- 2. calibration ---------- */

const C0 = -3.2; // plot square, bottom-left corner
const CS = 6.4; // side
const cx = (p: number) => -5.6 + p * CS;
const cy = (p: number) => C0 + p * CS;

export function calibrationChart(n: number) {
  const r = rng(81);
  const parts: Part[] = [];
  const dim = lin('#f3ebe0').map((c) => c * 0.22);
  // axes and the "perfect" diagonal
  const axes = segmentSampler([[cx(0), cy(0), cx(1), cy(0)], [cx(0), cy(0), cx(0), cy(1)]]);
  parts.push({ w: 3, color: dim, sample: () => axes(r) });
  parts.push({
    w: 3,
    color: lin('#f3ebe0').map((c) => c * 0.35),
    sample: () => { const t = (Math.floor(r() * 30) * 2 + r()) / 60; return [cx(t), cy(t)]; },
  });
  // one dot per bin: area grows with log(count); market hollow-ish cream, bot yellow
  const dot = (p: number, q: number, rad: number, color: string, ring: boolean): Part => ({
    w: rad * rad * 6,
    color: lin(color),
    sample: () => {
      const a = r() * Math.PI * 2;
      const d = ring ? rad * (0.8 + 0.2 * r()) : rad * Math.sqrt(r());
      return [cx(p) + Math.cos(a) * d, cy(q) + Math.sin(a) * d];
    },
  });
  for (const [p, q, m] of RELIABILITY.market) parts.push(dot(p, q, 0.2 + 0.03 * Math.log10(m), '#f3ebe0', true));
  for (const [p, q, m] of RELIABILITY.bot) parts.push(dot(p, q, 0.06 + 0.02 * Math.log10(m), '#ffe08a', false));
  // connect the bot's points
  const line = segmentSampler(RELIABILITY.bot.slice(1).map(([p, q], i): Seg => [cx(RELIABILITY.bot[i][0]), cy(RELIABILITY.bot[i][1]), cx(p), cy(q)]));
  parts.push({ w: 2.5, color: lin('#ffe08a').map((c) => c * 0.6), sample: () => line(r) });
  return render(n, parts, 82);
}

export function calibrationOverlay() {
  const pct = (v: number) => `${(v * 100).toFixed(0)}%`;
  const tx = cx(1) + 0.8;
  let h = `<span class="fo-title" style="${pos(cx(0), 4.55)}">does 30% mean 30%?</span>`;
  h += `<span class="fo-label fo-small" style="${pos(cx(0), 4.05)}">unseen hours, Nov 20–Dec 4, ${HOLDOUT.events} hours of quotes</span>`;
  for (const v of [0, 0.5, 1]) {
    h += `<span class="fo-label fo-right" style="${pos(cx(0) - 0.15, cy(v))}">${pct(v)}</span>`;
    if (v > 0) h += `<span class="fo-label fo-center" style="${pos(cx(v), cy(0) - 0.4)}">${pct(v)}</span>`;
  }
  h += `<span class="fo-label fo-center" style="${pos(cx(0.5), cy(0) - 0.85)}">predicted chance of YES</span>`;
  h += `<span class="fo-label fo-small" style="${pos(cx(0.04), cy(0.88))}">on the diagonal</span>`;
  h += `<span class="fo-label fo-small" style="${pos(cx(0.04), cy(0.88) - 0.42)}">= honest odds</span>`;
  const lines: [string, string, string][] = [
    ['fo-value', '#ffe08a', '● bot'],
    ['fo-label fo-small', '', `log loss ${HOLDOUT.oos_logloss_final.toFixed(4)}`],
    ['', '', ''],
    ['fo-value', '#f3ebe0', '○ market'],
    ['fo-label fo-small', '', `log loss ${HOLDOUT.oos_logloss_market.toFixed(4)}`],
    ['', '', ''],
    ['fo-label fo-small', '', 'bot more accurate in'],
    ['fo-label fo-small', '', `${pct(HOLDOUT.oos_prob_bot_better)} of resamples:`],
    ['fo-label fo-small', '#ffe08a', 'no measurable edge'],
  ];
  lines.forEach(([cls, color, text], i) => {
    if (text) h += `<span class="${cls}" style="${pos(tx, 2.2 - i * 0.5)}${color ? `;color:${color}` : ''}">${text}</span>`;
  });
  return h;
}
