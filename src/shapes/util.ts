/**
 * All shapes live in a shared "design space": roughly 16 units wide, 9 tall, centred on 0.
 * Each shape function returns a Float32Array of n * 3 (x, y, z) target positions.
 */

export type Seg = [x1: number, y1: number, x2: number, y2: number];

/** Deterministic PRNG so shapes look the same on every load. */
export function rng(seed: number) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export function gaussian(r: () => number) {
  const u = Math.max(r(), 1e-9);
  return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * r());
}

/** Picks a point on a set of line segments, weighted by segment length. */
export function segmentSampler(segs: Seg[]) {
  const cum: number[] = [];
  let total = 0;
  for (const [x1, y1, x2, y2] of segs) {
    total += Math.hypot(x2 - x1, y2 - y1) || 1e-6;
    cum.push(total);
  }
  return (r: () => number): [number, number] => {
    const target = r() * total;
    let lo = 0;
    let hi = cum.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] < target) lo = mid + 1;
      else hi = mid;
    }
    const [x1, y1, x2, y2] = segs[lo];
    const t = r();
    return [x1 + (x2 - x1) * t, y1 + (y2 - y1) * t];
  };
}

export function polylineToSegs(pts: [number, number][]): Seg[] {
  const out: Seg[] = [];
  for (let i = 1; i < pts.length; i++) out.push([pts[i - 1][0], pts[i - 1][1], pts[i][0], pts[i][1]]);
  return out;
}

/**
 * Orders points left-to-right (with a little noise) so that particle i in one shape and
 * particle i in the next are roughly in the same region: morphs read as a sweep, not chaos.
 */
export function sortForMorph(arr: Float32Array, seed: number, colors?: Float32Array): [Float32Array, Float32Array | undefined] {
  const r = rng(seed);
  const n = arr.length / 3;
  const idx = Array.from({ length: n }, (_, i) => i);
  const key = new Float32Array(n);
  for (let i = 0; i < n; i++) key[i] = arr[i * 3] + arr[i * 3 + 1] * 0.15 + (r() - 0.5) * 1.2;
  idx.sort((a, b) => key[a] - key[b]);
  const out = new Float32Array(arr.length);
  const outC = colors ? new Float32Array(colors.length) : undefined;
  idx.forEach((src, dst) => {
    for (let c = 0; c < 3; c++) {
      out[dst * 3 + c] = arr[src * 3 + c];
      if (outC) outC[dst * 3 + c] = colors![src * 3 + c];
    }
  });
  return [out, outC];
}
