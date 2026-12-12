import { gaussian, rng, segmentSampler, type Seg } from './util';

/**
 * Admissions scatter: simulated applicants (academic index vs. test score).
 * Admitted = filled dots, rejected = hollow rings, with a dashed decision boundary.
 */
export function admissionsShape(n: number, seed = 5): Float32Array {
  const r = rng(seed);
  const APPLICANTS = 260;
  const R = 0.11;
  const apps: { x: number; y: number; admit: boolean }[] = [];
  for (let i = 0; i < APPLICANTS; i++) {
    const a = gaussian(r);
    const x = Math.max(-6.8, Math.min(6.8, a * 2.6));
    const y = Math.max(-3.3, Math.min(3.4, (a * 0.65 + gaussian(r) * 0.75) * 1.5));
    const z = 1.4 * (x / 2.6) + 1.1 * (y / 1.5) - 1.3;
    apps.push({ x, y, admit: r() < 1 / (1 + Math.exp(-z * 2.2)) });
  }

  // boundary: 1.4 x/2.6 + 1.1 y/1.5 = 1.3  →  y = (1.3 - 1.4 x / 2.6) * 1.5 / 1.1
  const by = (x: number) => ((1.3 - (1.4 * x) / 2.6) * 1.5) / 1.1;
  const boundary: Seg[] = [];
  for (let x = -1.2; x < 6.8; x += 0.32) {
    const x2 = x + 0.18;
    if (by(x) < 3.6 && by(x2) > -3.6) boundary.push([x, by(x), x2, by(x2)]);
  }
  const axes: Seg[] = [
    [-7.2, -3.7, 7.2, -3.7],
    [-7.2, -3.7, -7.2, 3.7],
  ];
  for (let x = -7.2; x <= 7.2; x += 1.8) axes.push([x, -3.7, x, -3.85]);

  const sB = segmentSampler(boundary);
  const sA = segmentSampler(axes);
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const pick = r();
    let x: number;
    let y: number;
    if (pick < 0.74) {
      const a = apps[Math.floor(r() * apps.length)];
      const ang = r() * Math.PI * 2;
      const rad = a.admit ? Math.sqrt(r()) * R : R * (0.85 + r() * 0.15);
      x = a.x + Math.cos(ang) * rad;
      y = a.y + Math.sin(ang) * rad;
    } else if (pick < 0.88) {
      [x, y] = sB(r);
    } else {
      [x, y] = sA(r);
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = (r() - 0.5) * 0.3;
  }
  return out;
}
