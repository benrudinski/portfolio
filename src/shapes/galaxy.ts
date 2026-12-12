import { gaussian, rng } from './util';

/**
 * A soft three-armed spiral galaxy (for the about section — astrophysics is on the
 * interests list). Warm core fading to lilac at the edges, per-particle colours.
 */
export function galaxyShape(n: number, seed = 8): { positions: Float32Array; colors: Float32Array } {
  const r = rng(seed);
  const positions = new Float32Array(n * 3);
  const colors = new Float32Array(n * 3);
  const core = [1.0, 0.86, 0.7];
  const edge = [0.72, 0.62, 1.0];
  const ARMS = 3;
  const TILT = 0.55; // squash vertically so it reads as a disc seen at an angle

  for (let i = 0; i < n; i++) {
    const inCore = r() < 0.18;
    let x: number;
    let y: number;
    let t: number;
    if (inCore) {
      const rad = Math.abs(gaussian(r)) * 0.7;
      const a = r() * Math.PI * 2;
      x = Math.cos(a) * rad;
      y = Math.sin(a) * rad;
      t = rad / 7;
    } else {
      const rad = 0.4 + Math.pow(r(), 0.75) * 6.6;
      const arm = Math.floor(r() * ARMS);
      const spread = gaussian(r) * (0.07 + rad * 0.022);
      const a = (arm / ARMS) * Math.PI * 2 + rad * 0.85 + spread;
      x = Math.cos(a) * rad + gaussian(r) * 0.06;
      y = Math.sin(a) * rad + gaussian(r) * 0.06;
      t = rad / 7;
    }
    positions[i * 3] = x;
    positions[i * 3 + 1] = y * TILT;
    positions[i * 3 + 2] = (r() - 0.5) * 0.3;
    const dim = inCore ? 1 : 0.75;
    for (let c = 0; c < 3; c++) colors[i * 3 + c] = (core[c] + (edge[c] - core[c]) * Math.min(1, t)) * dim;
  }
  return { positions, colors };
}
