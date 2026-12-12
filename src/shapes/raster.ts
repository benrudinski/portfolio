import { gaussian, polylineToSegs, rng, segmentSampler, type Seg } from './util';

/**
 * Neural raster plot: rows of neurons, each spike a short vertical tick.
 * Neurons are sorted by preferred latency after a stimulus, so the population
 * fires as a diagonal "sequence" sweep. A PSTH (population rate) trace sits underneath.
 *
 * Later: swap the synthetic spikes for real data from the neural decoding project.
 */
export function rasterShape(n: number, seed = 3): Float32Array {
  const r = rng(seed);
  const NEURONS = 46;
  const T0 = -7;
  const T1 = 7;
  const STIM = -3.5;
  const yTop = 3.9;
  const yBot = -2.4;
  const rowH = (yTop - yBot) / (NEURONS - 1);

  const spikes: [number, number][] = [];
  const bins = new Float32Array(140);
  for (let k = 0; k < NEURONS; k++) {
    const latency = STIM + 0.4 + (k / NEURONS) * 8.5; // sequence
    const y = yTop - k * rowH;
    const base = 0.25 + r() * 0.45;
    // inhomogeneous Poisson via thinning
    const peak = 9;
    let t = T0;
    while (true) {
      t += -Math.log(Math.max(r(), 1e-9)) / peak;
      if (t > T1) break;
      const rate = base + 8.5 * Math.exp(-((t - latency) ** 2) / (2 * 0.35 ** 2));
      if (r() < rate / peak) {
        spikes.push([t, y]);
        bins[Math.min(bins.length - 1, Math.floor(((t - T0) / (T1 - T0)) * bins.length))]++;
      }
    }
  }

  // PSTH: smoothed spike count
  const smooth = Array.from(bins, (_, i) => {
    let s = 0;
    let w = 0;
    for (let j = -4; j <= 4; j++) {
      const v = bins[i + j];
      if (v === undefined) continue;
      const wt = Math.exp(-(j * j) / 8);
      s += v * wt;
      w += wt;
    }
    return s / w;
  });
  const max = Math.max(...smooth);
  const psth = polylineToSegs(
    smooth.map((v, i) => [T0 + ((i + 0.5) / bins.length) * (T1 - T0), -4 + (v / max) * 1.1]),
  );

  const axes: Seg[] = [
    [T0, -4.05, T1, -4.05],
    [T0 - 0.25, yBot - 0.2, T0 - 0.25, yTop + 0.2],
  ];
  // dashed stimulus-onset line
  for (let y = -4; y < yTop + 0.2; y += 0.3) axes.push([STIM, y, STIM, y + 0.15]);

  const sPsth = segmentSampler(psth);
  const sAxes = segmentSampler(axes);
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const pick = r();
    let x: number;
    let y: number;
    if (pick < 0.8) {
      const s = spikes[Math.floor(r() * spikes.length)];
      x = s[0] + gaussian(r) * 0.008;
      y = s[1] + (r() - 0.5) * rowH * 0.75;
    } else if (pick < 0.93) {
      [x, y] = sPsth(r);
    } else {
      [x, y] = sAxes(r);
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = (r() - 0.5) * 0.3;
  }
  return out;
}
