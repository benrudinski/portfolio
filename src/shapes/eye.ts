import { rng, segmentSampler, type Seg } from './util';

/*
 * ELBURR, drawn as the app it lives in: one window with a title bar, a log sidebar,
 * a message input, and the assistant in the main pane. friendlyShape is how it starts
 * (a calm blue assistant mark, green logs); eyeShape is where it ends (a red slit-pupil
 * eye, logs turning to warnings). Same window in both, so only the occupant changes.
 */
const lin = (hex: string) => {
  const n = parseInt(hex.slice(1), 16);
  return [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => {
    const c = v / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
};
const dimmed = (hex: string, k: number) => lin(hex).map((c) => c * k);

const X0 = -7.4;
const X1 = 7.4;
const Y0 = -4.2;
const Y1 = 4.2;
const RAD = 0.35; // corner radius
const BAR = 0.75; // title bar height
const SIDE = X0 + 4.3; // sidebar divider
const CX = (SIDE + X1) / 2; // centre of the main pane
const CY = 0.45;

/** Rounded rectangle as short segments. */
function roundRect(x0: number, y0: number, x1: number, y1: number, rad: number): Seg[] {
  const segs: Seg[] = [
    [x0 + rad, y0, x1 - rad, y0],
    [x1, y0 + rad, x1, y1 - rad],
    [x1 - rad, y1, x0 + rad, y1],
    [x0, y1 - rad, x0, y0 + rad],
  ];
  const corners = [
    [x1 - rad, y0 + rad, -Math.PI / 2],
    [x1 - rad, y1 - rad, 0],
    [x0 + rad, y1 - rad, Math.PI / 2],
    [x0 + rad, y0 + rad, Math.PI],
  ];
  for (const [cx, cy, a0] of corners) {
    for (let i = 0; i < 8; i++) {
      const a = a0 + (Math.PI / 2) * (i / 8);
      const b = a0 + (Math.PI / 2) * ((i + 1) / 8);
      segs.push([cx + Math.cos(a) * rad, cy + Math.sin(a) * rad, cx + Math.cos(b) * rad, cy + Math.sin(b) * rad]);
    }
  }
  return segs;
}

/** Log rows in the sidebar: evenly spaced, lengths vary like real lines of text. */
const ROWS = Array.from({ length: 11 }, (_, i) => {
  const y = Y1 - BAR - 0.65 - i * 0.6;
  const len = 1.2 + (((i * 53) % 17) / 17) * 2.0;
  return { y, len, warn: [3, 6, 7, 9].includes(i) };
});

type Part = { w: number; color: number[]; sample: () => [number, number] };

/** The shared window: frame, title bar, sidebar, log rows, input field. */
function windowParts(r: () => number, evil: boolean): Part[] {
  const frameC = dimmed('#8b949e', 0.55);
  const okC = dimmed('#3fb950', 0.75);
  const warnC = dimmed(evil ? '#ff6b6b' : '#3fb950', evil ? 0.9 : 0.75);
  const chrome = segmentSampler([
    ...roundRect(X0, Y0, X1, Y1, RAD),
    [X0, Y1 - BAR, X1, Y1 - BAR],
    [SIDE, Y1 - BAR, SIDE, Y0],
  ]);
  const input = segmentSampler(roundRect(SIDE + 0.6, Y0 + 0.45, X1 - 0.6, Y0 + 1.2, 0.37));
  const parts: Part[] = [
    { w: 3.2, color: frameC, sample: () => chrome(r) },
    { w: 0.9, color: frameC, sample: () => input(r) },
  ];
  // window buttons
  [X0 + 0.5, X0 + 0.9, X0 + 1.3].forEach((x) =>
    parts.push({
      w: 0.08,
      color: frameC,
      sample: () => {
        const a = r() * Math.PI * 2;
        const rr = Math.sqrt(r()) * 0.11;
        return [x + Math.cos(a) * rr, Y1 - BAR / 2 + Math.sin(a) * rr];
      },
    }),
  );
  // log rows: a short timestamp block, then the message
  for (const row of ROWS) {
    const c = row.warn ? warnC : okC;
    parts.push({ w: 0.12, color: frameC, sample: () => [X0 + 0.45 + r() * 0.45, row.y + (r() - 0.5) * 0.13] });
    parts.push({ w: row.len * 0.11, color: c, sample: () => [X0 + 1.05 + r() * row.len, row.y + (r() - 0.5) * 0.13] });
  }
  return parts;
}

function bake(n: number, r: () => number, parts: Part[]) {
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
    positions[i * 3 + 2] = (r() - 0.5) * 0.25;
    colors.set(parts[k].color, i * 3);
  }
  return { positions, colors };
}

/** The start: a calm assistant mark (a ring with two capsule eyes) in blue. */
export function friendlyShape(n: number, seed = 42) {
  const r = rng(seed);
  const blue = lin('#79c0ff');
  const soft = dimmed('#79c0ff', 0.35);
  const parts = windowParts(r, false);
  const R = 2.05;
  parts.push({
    w: 6,
    color: blue,
    sample: () => {
      const a = r() * Math.PI * 2;
      const rr = R + (r() - 0.5) * 0.16;
      return [CX + Math.cos(a) * rr, CY + Math.sin(a) * rr];
    },
  });
  // faint halo outside the ring
  parts.push({
    w: 1.5,
    color: soft,
    sample: () => {
      const a = r() * Math.PI * 2;
      const rr = R + 0.25 + r() * r() * 0.6;
      return [CX + Math.cos(a) * rr, CY + Math.sin(a) * rr];
    },
  });
  for (const dx of [-0.6, 0.6]) {
    parts.push({
      w: 2.2,
      color: blue,
      sample: () => {
        // capsule: a vertical bar with round ends (rejection sampled)
        for (;;) {
          const x = (r() - 0.5) * 0.4;
          const y = (r() - 0.5) * 1.5;
          const cap = Math.abs(y) - 0.55;
          if (cap <= 0 || x * x + cap * cap <= 0.04) return [CX + dx + x, CY + 0.05 + y];
        }
      },
    });
  }
  return bake(n, r, parts);
}

/** The end: the same window, now holding a red almond eye with a slit pupil. */
export function eyeShape(n: number, seed = 41) {
  const r = rng(seed);
  const red = lin('#ff6b6b');
  const iris = lin('#ffb0a8');
  const parts = windowParts(r, true);
  const W = 3.3;
  const Hh = 1.75;
  const almond: Seg[] = [];
  for (const s of [1, -1]) {
    for (let i = 0; i < 60; i++) {
      const t0 = -1 + (2 * i) / 60;
      const t1 = -1 + (2 * (i + 1)) / 60;
      almond.push([CX + t0 * W, CY + s * Hh * (1 - t0 * t0) ** 1.1, CX + t1 * W, CY + s * Hh * (1 - t1 * t1) ** 1.1]);
    }
  }
  const sAlmond = segmentSampler(almond);
  parts.push({ w: 5, color: red, sample: () => sAlmond(r) });
  parts.push({
    w: 6,
    color: iris,
    sample: () => {
      const a = r() * Math.PI * 2;
      const rr = 0.85 + Math.sqrt(r()) * 0.6;
      return [CX + Math.cos(a) * rr, CY + Math.sin(a) * rr];
    },
  });
  parts.push({
    w: 1.2,
    color: red,
    sample: () => {
      const t = r() * 2 - 1;
      const w = 0.2 * (1 - t * t);
      return [CX + (r() - 0.5) * 2 * w, CY + t * 0.85];
    },
  });
  return bake(n, r, parts);
}
