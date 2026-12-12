import { rng, type Seg } from './util';

/** Particle scenes for the College Admissions Simulator, with per-particle colours. */

type Shape = { positions: Float32Array; colors: Float32Array };

const lin = (hex: string): [number, number, number] => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  }) as [number, number, number];
};

const ADMIT = lin('#9be3b0');
const WAIT = lin('#ffd98a');
const DENY = lin('#f29a9a');
const INK = lin('#f3ebe0');

/** Weighted line sampler where every segment carries its own colour and density. */
function colouredSegments(parts: { seg: Seg; color: [number, number, number]; w: number }[]) {
  const cum: number[] = [];
  let total = 0;
  for (const p of parts) {
    const [x1, y1, x2, y2] = p.seg;
    total += (Math.hypot(x2 - x1, y2 - y1) || 1e-6) * p.w;
    cum.push(total);
  }
  return (r: () => number) => {
    const t = r() * total;
    let lo = 0;
    let hi = cum.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] < t) lo = mid + 1;
      else hi = mid;
    }
    const { seg, color } = parts[lo];
    const u = r();
    return { x: seg[0] + (seg[2] - seg[0]) * u, y: seg[1] + (seg[3] - seg[1]) * u, color };
  };
}

const rect = (x0: number, y0: number, x1: number, y1: number): Seg[] => [
  [x0, y0, x1, y0],
  [x1, y0, x1, y1],
  [x1, y1, x0, y1],
  [x0, y1, x0, y0],
];

/**
 * Forty envelopes, one per college on the simulator. Admitted ones are open with the
 * letter sliding out; waitlisted are amber; denied stay sealed and dim.
 */
export function envelopesShape(n: number, seed = 21): Shape {
  const r = rng(seed);
  const COLS = 8;
  const ROWS = 5;
  const W = 1.42;
  const H = 0.92;
  const gx = 15.2 / COLS;
  const gy = 8.6 / ROWS;
  const outcomes = [...Array(10).fill('a'), ...Array(6).fill('w'), ...Array(24).fill('d')];
  for (let i = outcomes.length - 1; i > 0; i--) {
    const j = Math.floor(r() * (i + 1));
    [outcomes[i], outcomes[j]] = [outcomes[j], outcomes[i]];
  }

  const parts: { seg: Seg; color: [number, number, number]; w: number }[] = [];
  outcomes.forEach((o, i) => {
    const cx = -7.6 + gx * ((i % COLS) + 0.5);
    const cy = 4.3 - gy * (Math.floor(i / COLS) + 0.5) - 0.15;
    const x0 = cx - W / 2;
    const x1 = cx + W / 2;
    const y0 = cy - H / 2;
    const y1 = cy + H / 2;
    const color = o === 'a' ? ADMIT : o === 'w' ? WAIT : DENY;
    const w = o === 'd' ? 0.55 : 1;
    for (const seg of rect(x0, y0, x1, y1)) parts.push({ seg, color, w });
    if (o === 'a') {
      // open flap + the letter sliding out of the top
      parts.push({ seg: [x0, y1, cx, y1 + 0.42], color, w }, { seg: [cx, y1 + 0.42, x1, y1], color, w });
      for (const seg of rect(x0 + 0.16, y1 - 0.2, x1 - 0.16, y1 + 0.62)) parts.push({ seg, color: INK, w: 0.9 });
      for (const ly of [0.42, 0.26, 0.1]) parts.push({ seg: [x0 + 0.32, y1 + ly, x1 - 0.32 - (ly === 0.1 ? 0.3 : 0), y1 + ly], color: INK, w: 0.6 });
    } else {
      // sealed flap
      parts.push({ seg: [x0, y1, cx, cy - 0.06], color, w }, { seg: [cx, cy - 0.06, x1, y1], color, w });
    }
  });

  const sample = colouredSegments(parts);
  const positions = new Float32Array(n * 3);
  const colors = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const p = sample(r);
    positions[i * 3] = p.x + (r() - 0.5) * 0.035;
    positions[i * 3 + 1] = p.y + (r() - 0.5) * 0.035;
    positions[i * 3 + 2] = (r() - 0.5) * 0.3;
    colors.set(p.color, i * 3);
  }
  return { positions, colors };
}
