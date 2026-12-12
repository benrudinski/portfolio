import { gaussian, rng } from './util';

/** Data-science motif: a correlation-matrix heatmap beside a histogram. */
export function heatmapShape(n: number, seed = 7): Float32Array {
  const r = rng(seed);
  const K = 10;
  const cell = 0.72;
  const x0 = -7.3;
  const y0 = 3.6;
  const corr: number[][] = Array.from({ length: K }, () => new Array(K).fill(0));
  for (let i = 0; i < K; i++) {
    corr[i][i] = 1;
    for (let j = 0; j < i; j++) {
      const v = Math.max(0.05, Math.min(0.95, Math.abs(gaussian(r)) * 0.35 + (Math.abs(i - j) < 3 ? 0.3 : 0)));
      corr[i][j] = corr[j][i] = v;
    }
  }
  const cells: { x: number; y: number; w: number }[] = [];
  let totalW = 0;
  for (let i = 0; i < K; i++)
    for (let j = 0; j < K; j++) {
      cells.push({ x: x0 + j * cell, y: y0 - i * cell, w: corr[i][j] });
      totalW += corr[i][j];
    }

  const BARS = 18;
  const hx0 = 1.0;
  const hx1 = 7.3;
  const bw = (hx1 - hx0) / BARS;
  const heights = Array.from({ length: BARS }, (_, i) => {
    const t = (i - BARS * 0.42) / (BARS * 0.2);
    return 0.25 + 6.6 * Math.exp(-0.5 * t * t) * (1 + (r() - 0.5) * 0.18);
  });
  const totalH = heights.reduce((a, b) => a + b, 0);

  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    let x: number;
    let y: number;
    if (r() < 0.62) {
      let t = r() * totalW;
      let k = 0;
      while (t > cells[k].w && k < cells.length - 1) t -= cells[k++].w;
      const c = cells[k];
      x = c.x + 0.05 + r() * (cell - 0.1);
      y = c.y - 0.05 - r() * (cell - 0.1);
    } else {
      let t = r() * totalH;
      let k = 0;
      while (t > heights[k] && k < BARS - 1) t -= heights[k++];
      x = hx0 + k * bw + 0.04 + r() * (bw - 0.08);
      y = -3.6 + r() * heights[k];
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = (r() - 0.5) * 0.3;
  }
  return out;
}
