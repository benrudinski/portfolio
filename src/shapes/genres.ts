import { gaussian, rng } from './util';

/**
 * Music genre classification (GTZAN): the same particles, one colour per genre, shown
 * first as the overlapping hand-engineered feature space and then as the CNN's tight,
 * separated embedding clusters (silhouette −0.108 → 0.277 in the report).
 *
 * Particle i always belongs to genre i % 10 in both shapes, so on the morph every
 * particle flies from its genre's blob to its genre's cluster. Don't sort these.
 */

export const GENRES = ['blues', 'classical', 'country', 'disco', 'hiphop', 'jazz', 'metal', 'pop', 'reggae', 'rock'];
const PALETTE = ['#8fb8ff', '#f3ebe0', '#ffcfa0', '#ff9fd2', '#ffe08a', '#c9a6ff', '#ff8f8f', '#9be3e0', '#b4f0a0', '#d9b08c'];

const lin = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
};
const COLORS = PALETTE.map(lin);

type Blob = { x: number; y: number; sx: number; sy: number };

function cloud(n: number, blobs: Blob[], seed: number, tail: number) {
  const r = rng(seed);
  const positions = new Float32Array(n * 3);
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const g = i % 10;
    const b = blobs[g];
    // a few stragglers far from their genre, like real projections have
    const spread = r() < tail ? 2.6 : 1;
    positions[i * 3] = b.x + gaussian(r) * b.sx * spread;
    positions[i * 3 + 1] = b.y + gaussian(r) * b.sy * spread;
    positions[i * 3 + 2] = (r() - 0.5) * 0.3;
    colors.set(COLORS[g], i * 3);
  }
  return { positions, colors };
}

/** 57 hand-engineered features: genres pile on top of each other; metal, classical and hip-hop stand apart a little. */
export function featureSpace(n: number) {
  const blobs: Blob[] = [
    { x: -0.6, y: 0.3, sx: 1.5, sy: 1.0 }, // blues
    { x: -3.6, y: -1.6, sx: 1.0, sy: 0.8 }, // classical
    { x: 0.2, y: 0.6, sx: 1.6, sy: 1.1 }, // country
    { x: 0.9, y: 0.1, sx: 1.5, sy: 1.0 }, // disco
    { x: 2.6, y: 1.6, sx: 1.3, sy: 0.9 }, // hiphop
    { x: -1.9, y: -0.6, sx: 1.4, sy: 1.1 }, // jazz
    { x: 3.2, y: -1.3, sx: 1.1, sy: 0.9 }, // metal
    { x: 1.6, y: 1.4, sx: 1.4, sy: 1.0 }, // pop
    { x: 0.4, y: -0.4, sx: 1.5, sy: 1.1 }, // reggae
    { x: 0.7, y: -0.9, sx: 1.6, sy: 1.0 }, // rock
  ];
  return cloud(n, blobs, 31, 0.08);
}

/** ResNet18's 512-d embeddings: each genre pulls into its own cluster (pop and rock stay loosest). */
export function embeddingSpace(n: number) {
  const blobs: Blob[] = [
    { x: -1.4, y: 1.9, sx: 0.42, sy: 0.32 }, // blues
    { x: -6.0, y: 0.9, sx: 0.4, sy: 0.3 }, // classical
    { x: 0.5, y: 0.4, sx: 0.5, sy: 0.36 }, // country
    { x: 2.3, y: 2.3, sx: 0.42, sy: 0.32 }, // disco
    { x: 5.6, y: 0.4, sx: 0.45, sy: 0.32 }, // hiphop
    { x: -3.6, y: -1.4, sx: 0.4, sy: 0.3 }, // jazz
    { x: 0.3, y: 3.5, sx: 0.36, sy: 0.28 }, // metal
    { x: 3.7, y: -1.9, sx: 0.85, sy: 0.55 }, // pop
    { x: -0.6, y: -2.7, sx: 0.48, sy: 0.34 }, // reggae
    { x: 1.0, y: -0.9, sx: 0.8, sy: 0.55 }, // rock
  ];
  return cloud(n, blobs, 31, 0.03);
}

/*
 * Two charts side by side, from the report. The particles draw only the bars and
 * axis lines; the text is real HTML laid over them (chartsOverlay), so it stays sharp.
 * Coordinates are design units in the 17 × 10.625 figure frame.
 */
const ACC = [
  { name: 'logistic regression', acc: 66.4, color: '#b8ab9b' },
  { name: 'random forest', acc: 70.0, color: '#d9cbb8' },
  { name: 'ResNet18 CNN', acc: 78.1, color: '#ffb3c6' },
];
const GAIN = [
  { name: 'jazz', d: 25.3 },
  { name: 'country', d: 16.8 },
  { name: 'metal', d: 14.0 },
  { name: 'blues', d: 14.0 },
  { name: 'pop', d: -1.3 },
];
const A = { x0: -7.7, per: 0.062, rows: [2.3, 0.5, -1.3], h: 0.62 }; // accuracy: 100% = 6.2 units
const G = { zero: 3.4, per: 0.16, rows: [2.6, 1.3, 0, -1.3, -2.6], h: 0.5 }; // recall gain: +1 pt = 0.16 units

export function accuracyBars(n: number) {
  const r = rng(33);
  const dim = lin('#f3ebe0').map((c) => c * 0.3);
  type Part = { w: number; color: number[]; sample: () => [number, number] };
  const parts: Part[] = [];
  ACC.forEach((m, k) => {
    const len = m.acc * A.per;
    const y = A.rows[k];
    parts.push({ w: len * A.h, color: lin(m.color), sample: () => [A.x0 + r() * len, y - A.h / 2 + r() * A.h] });
  });
  GAIN.forEach((g, k) => {
    const len = g.d * G.per;
    const y = G.rows[k];
    const from = Math.min(G.zero, G.zero + len);
    const w = Math.abs(len);
    parts.push({ w: w * G.h, color: lin(g.d >= 0 ? '#ffb3c6' : '#b8ab9b'), sample: () => [from + r() * w, y - G.h / 2 + r() * G.h] });
  });
  // axis lines: 0% for accuracy, zero for the gains
  parts.push({ w: 0.12, color: dim, sample: () => [A.x0, -2.0 + r() * 5.0] });
  parts.push({ w: 0.14, color: dim, sample: () => [G.zero, -3.2 + r() * 6.4] });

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
    positions[i * 3 + 2] = (r() - 0.5) * 0.15;
    colors.set(parts[k].color, i * 3);
  }
  return { positions, colors };
}

/** Sharp HTML labels for accuracyBars, positioned in the same design coordinates. */
export function chartsOverlay() {
  const pos = (x: number, y: number) => `left:${(50 + (x / 17) * 100).toFixed(2)}%;top:${(50 - (y / 10.625) * 100).toFixed(2)}%`;
  let h = '';
  h += `<span class="fo-title" style="${pos(A.x0, 3.6)}">test accuracy</span>`;
  ACC.forEach((m, k) => {
    const y = A.rows[k];
    h += `<span class="fo-label" style="${pos(A.x0, y + 0.62)}">${m.name}</span>`;
    h += `<span class="fo-value" style="${pos(A.x0 + m.acc * A.per + 0.18, y)};color:${m.color}">${m.acc.toFixed(1)}%</span>`;
  });
  h += `<span class="fo-title" style="${pos(0.6, 3.6)}">CNN recall gain over logistic regression</span>`;
  GAIN.forEach((g, k) => {
    const y = G.rows[k];
    h += `<span class="fo-label fo-right" style="${pos(G.zero - (g.d < 0 ? 0.45 : 0.2), y)}">${g.name}</span>`;
    const x = g.d >= 0 ? G.zero + g.d * G.per + 0.18 : G.zero + 0.18;
    h += `<span class="fo-value" style="${pos(x, y)};color:${g.d >= 0 ? '#ffb3c6' : '#b8ab9b'}">${g.d >= 0 ? '+' : '−'}${Math.abs(g.d).toFixed(1)}</span>`;
  });
  return h;
}
