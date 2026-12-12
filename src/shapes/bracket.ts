import { rng, segmentSampler, type Seg } from './util';

/**
 * A 16-team knockout bracket: 8 slots per side converging through
 * R16 → QF → SF to a final in the centre, which holds a trophy ring.
 */
export function bracketShape(n: number, seed = 2): Float32Array {
  const lines: Seg[] = [];
  const bars: Seg[] = [];

  for (const dir of [-1, 1]) {
    let ys = Array.from({ length: 8 }, (_, i) => 3.6 - (i * 7.2) / 7);
    for (let round = 0; round < 4; round++) {
      const x = dir * (7.6 - round * 1.75);
      const xe = x - dir * 1.15;
      for (const y of ys) {
        // team "pill": a thick bar made of a few parallel lines
        for (const off of [-0.07, 0, 0.07]) bars.push([x, y + off, xe, y + off]);
      }
      if (ys.length === 1) {
        lines.push([xe, ys[0], dir * 1.05, ys[0]]);
        break;
      }
      const next: number[] = [];
      for (let i = 0; i < ys.length; i += 2) {
        const [a, b] = [ys[i], ys[i + 1]];
        const xm = xe - dir * 0.3;
        lines.push([xe, a, xm, a], [xe, b, xm, b], [xm, a, xm, b]);
        next.push((a + b) / 2);
        lines.push([xm, (a + b) / 2, x - dir * 1.75, (a + b) / 2]);
      }
      ys = next;
    }
  }

  // trophy ring + inner star
  const ring: Seg[] = [];
  const R = 0.95;
  for (let i = 0; i < 64; i++) {
    const a1 = (i / 64) * Math.PI * 2;
    const a2 = ((i + 1) / 64) * Math.PI * 2;
    ring.push([Math.cos(a1) * R, Math.sin(a1) * R, Math.cos(a2) * R, Math.sin(a2) * R]);
  }
  const star: [number, number][] = [];
  for (let i = 0; i <= 10; i++) {
    const a = Math.PI / 2 + (i * Math.PI) / 5;
    const rr = i % 2 === 0 ? 0.55 : 0.22;
    star.push([Math.cos(a) * rr, Math.sin(a) * rr]);
  }
  for (let i = 1; i < star.length; i++) ring.push([...star[i - 1], ...star[i]]);

  const r = rng(seed);
  const sBars = segmentSampler(bars);
  const sLines = segmentSampler(lines);
  const sRing = segmentSampler(ring);
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const pick = r();
    const [x, y] = pick < 0.5 ? sBars(r) : pick < 0.82 ? sLines(r) : sRing(r);
    out[i * 3] = x + (r() - 0.5) * 0.03;
    out[i * 3 + 1] = y + (r() - 0.5) * 0.03;
    out[i * 3 + 2] = (r() - 0.5) * 0.3;
  }
  return out;
}
