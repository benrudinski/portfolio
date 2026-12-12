import { gaussian, polylineToSegs, rng, segmentSampler, type Seg } from './util';

/**
 * Prediction-market price chart: a YES-contract price (0–1) as candlesticks,
 * random-walking in logit space and drifting toward resolution, plus a moving average.
 *
 * Later: swap the synthetic walk for the bot's real price/trade history.
 */
export function marketShape(n: number, seed = 4): Float32Array {
  const r = rng(seed);
  const CANDLES = 56;
  const x0 = -7.2;
  const x1 = 7.2;
  const yLo = -3.6;
  const yHi = 3.6;
  const toY = (p: number) => yLo + p * (yHi - yLo);
  const sigmoid = (z: number) => 1 / (1 + Math.exp(-z));

  let z = -0.9;
  const closes: number[] = [];
  const candles: { x: number; o: number; c: number; h: number; l: number }[] = [];
  const cw = ((x1 - x0) / CANDLES) * 0.62;
  for (let i = 0; i < CANDLES; i++) {
    const o = sigmoid(z);
    z += 0.055 + gaussian(r) * 0.22;
    const c = sigmoid(z);
    const h = Math.max(o, c) + Math.abs(gaussian(r)) * 0.02;
    const l = Math.min(o, c) - Math.abs(gaussian(r)) * 0.02;
    candles.push({ x: x0 + ((i + 0.5) / CANDLES) * (x1 - x0), o, c, h, l });
    closes.push(c);
  }

  const wicks: Seg[] = candles.map((k) => [k.x, toY(k.l), k.x, toY(k.h)]);
  const ma = polylineToSegs(
    candles.map((k, i) => {
      const w = closes.slice(Math.max(0, i - 6), i + 1);
      return [k.x, toY(w.reduce((a, b) => a + b, 0) / w.length) + 0.25];
    }),
  );
  const grid: Seg[] = [];
  for (const p of [0, 0.5, 1]) {
    for (let x = x0; x < x1; x += 0.35) grid.push([x, toY(p), x + 0.12, toY(p)]);
  }

  const sWicks = segmentSampler(wicks);
  const sMa = segmentSampler(ma);
  const sGrid = segmentSampler(grid);
  // weight bodies by area so small candles don't get crowded
  const areas = candles.map((k) => Math.max(Math.abs(toY(k.c) - toY(k.o)), 0.06) * cw);
  const totalArea = areas.reduce((a, b) => a + b, 0);

  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const pick = r();
    let x: number;
    let y: number;
    if (pick < 0.6) {
      let t = r() * totalArea;
      let j = 0;
      while (t > areas[j] && j < areas.length - 1) t -= areas[j++];
      const k = candles[j];
      const a = toY(Math.min(k.o, k.c));
      const b = Math.max(toY(Math.max(k.o, k.c)), a + 0.06);
      x = k.x + (r() - 0.5) * cw;
      y = a + r() * (b - a);
    } else if (pick < 0.72) {
      [x, y] = sWicks(r);
    } else if (pick < 0.94) {
      [x, y] = sMa(r);
      y += gaussian(r) * 0.015;
    } else {
      [x, y] = sGrid(r);
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = (r() - 0.5) * 0.3;
  }
  return out;
}
