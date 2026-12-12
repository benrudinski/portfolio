import { rng, segmentSampler, type Seg } from './util';

/*
 * A random World Cup, played out in particles.
 *
 * 32 teams, each a little striped flag chip, start at the outside of a bracket (16 per
 * side). Every frame is one round: winners move one column inward and leave a trail in
 * their colours along the bracket, losers fade where they fell, and the last frame turns
 * the champion into a medal in the centre ring. Each call with a new `run` draws a new
 * set of teams and a new tournament.
 *
 * Particle i means the same thing in every frame (team t = i % 32 after the line
 * particles), so morphing frame → frame moves each team's dots, and nothing else.
 */

const lin = (hex: string) => {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((x) => {
    const c = x / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
};

// three-stripe flag palettes (generic tricolours and bicolours, read left to right)
const FLAGS = [
  ['#0055a4', '#f4f1ea', '#ef4135'], ['#009246', '#f4f1ea', '#ce2b37'], ['#000000', '#dd0000', '#ffce00'],
  ['#c60b1e', '#ffc400', '#c60b1e'], ['#009c3b', '#ffdf00', '#002776'], ['#74acdf', '#f4f1ea', '#74acdf'],
  ['#006847', '#f4f1ea', '#ce1126'], ['#ae1c28', '#f4f1ea', '#21468b'], ['#d52b1e', '#f4f1ea', '#d52b1e'],
  ['#046a38', '#da291c', '#046a38'], ['#ff8200', '#f4f1ea', '#009a44'], ['#002395', '#fecb00', '#ed2939'],
  ['#bc002d', '#f4f1ea', '#bc002d'], ['#cd2e3a', '#f4f1ea', '#0047a0'], ['#00843d', '#ffcd00', '#00843d'],
  ['#0038a8', '#f4f1ea', '#ce1126'], ['#e30a17', '#f4f1ea', '#e30a17'], ['#fcd116', '#003893', '#ce1126'],
  ['#006a4e', '#f42a41', '#006a4e'], ['#00966e', '#f4f1ea', '#d62612'], ['#0072c6', '#f4f1ea', '#0072c6'],
  ['#ffffff', '#d7141a', '#11457e'], ['#ed2939', '#f4f1ea', '#ed2939'], ['#009639', '#f4f1ea', '#009639'],
  ['#d21034', '#f4f1ea', '#00209f'], ['#ce1126', '#fcd116', '#009460'], ['#ff9933', '#f4f1ea', '#138808'],
  ['#0d5eaf', '#f4f1ea', '#0d5eaf'], ['#c8102e', '#012169', '#c8102e'], ['#7b3f00', '#ffd100', '#7b3f00'],
  ['#5eb6e4', '#f4f1ea', '#5eb6e4'], ['#e8112d', '#ffd700', '#e8112d'], ['#007a3d', '#000000', '#ce1126'],
  ['#3a75c4', '#f9dd16', '#3a75c4'], ['#da251d', '#ffff00', '#da251d'], ['#00247d', '#f4f1ea', '#cf142b'],
];

const TEAMS = 32;
const COLS = [7.4, 5.85, 4.4, 3.05, 1.9, 0]; // x of each round's column (|x|), last = centre
const PITCH = 0.6; // vertical spacing of the first column
const CHIP_W = 1.05;
const CHIP_H = 0.42;
const RING = 1.15;
const MEDAL = 0.8;

/** Slot centre for team-side index j (0..15) at column c. */
function slot(side: number, j: number, c: number): [number, number] {
  if (c >= 5) return [0, 0];
  const count = 16 >> c;
  const s = j >> c;
  return [side * COLS[c], ((count - 1) / 2 - s) * PITCH * (1 << c)];
}

/** Elbow path along the bracket from column c to column c + 1. */
function pathSegs(side: number, j: number, c: number): Seg[] {
  const [x0, y0] = slot(side, j, c);
  const [, y1] = slot(side, j, c + 1);
  if (c === 4) return [[x0, y0, side * RING, 0]];
  const xm = side * (COLS[c] - CHIP_W / 2 - 0.15);
  const xe = side * (COLS[c + 1] + CHIP_W / 2);
  return [
    [side * (COLS[c] - CHIP_W / 2), y0, xm, y0],
    [xm, y0, xm, y1],
    [xm, y1, xe, y1],
  ];
}

/** The fixed bracket: every connector, plus the centre ring. */
function bracketLines(): { lines: Seg[]; ring: Seg[] } {
  const lines: Seg[] = [];
  for (const side of [-1, 1]) for (let c = 0; c < 5; c++) for (let j = 0; j < 16; j += 1 << c) lines.push(...pathSegs(side, j, c));
  const ring: Seg[] = [];
  for (let i = 0; i < 72; i++) {
    const a = (i / 72) * Math.PI * 2;
    const b = ((i + 1) / 72) * Math.PI * 2;
    ring.push([Math.cos(a) * RING, Math.sin(a) * RING, Math.cos(b) * RING, Math.sin(b) * RING]);
  }
  return { lines, ring };
}

// Per-particle random numbers, fixed across frames and runs so dots don't jitter.
let cacheN = 0;
let jit: Float32Array = new Float32Array(0);
function jitter(n: number) {
  if (cacheN !== n) {
    const r = rng(77);
    jit = new Float32Array(n * 3).map(() => r());
    cacheN = n;
  }
  return jit;
}

export type Tournament = { frames: { positions: Float32Array; colors: Float32Array }[]; holds: number[] };

export function worldCupRun(n: number, run = 0): Tournament {
  const r = rng(1000 + run * 7919);
  const J = jitter(n);

  // teams: a flag each, and a hidden strength so favourites win a bit more often
  const pool = FLAGS.map((_, i) => i).sort(() => r() - 0.5);
  const flags = Array.from({ length: TEAMS }, (_, t) => FLAGS[pool[t % pool.length]].map(lin));
  const strength = Array.from({ length: TEAMS }, () => r());

  // play it: reach[t] = the furthest column team t got to (5 = champion)
  const reach = new Array(TEAMS).fill(0);
  let alive = Array.from({ length: TEAMS }, (_, t) => t);
  for (let round = 0; round < 5; round++) {
    const next: number[] = [];
    const key = (t: number) => (round === 4 ? 0 : (t < 16 ? 0 : 100) + ((t % 16) >> (round + 1)));
    const groups = new Map<number, number[]>();
    for (const t of alive) groups.set(key(t), [...(groups.get(key(t)) ?? []), t]);
    for (const [a, b] of groups.values()) {
      const pa = 0.5 + (strength[a] - strength[b]) * 0.45;
      const w = r() < pa ? a : b;
      reach[w] = round + 1;
      next.push(w);
    }
    alive = next;
  }
  const champ = alive[0];

  const { lines, ring } = bracketLines();
  const sLines = segmentSampler(lines);
  const sRing = segmentSampler(ring);
  const nLine = Math.floor(n * 0.11);
  const nRing = Math.floor(n * 0.04);
  const lineDim = lin('#f3ebe0').map((c) => c * 0.2);
  const gold = lin('#e9c46a');

  // fixed positions for the bracket's own dots (same every frame and run)
  const lr = rng(5);
  const linePos = new Float32Array((nLine + nRing) * 2);
  for (let i = 0; i < nLine + nRing; i++) {
    const [x, y] = i < nLine ? sLines(lr) : sRing(lr);
    linePos[i * 2] = x;
    linePos[i * 2 + 1] = y;
  }

  const frames: Tournament['frames'] = [];
  for (let f = 0; f <= 5; f++) {
    const positions = new Float32Array(n * 3);
    const colors = new Float32Array(n * 3);
    for (let i = 0; i < n; i++) {
      const i3 = i * 3;
      const [ja, jb, jc] = [J[i3], J[i3 + 1], J[i3 + 2]];
      if (i < nLine + nRing) {
        positions[i3] = linePos[i * 2];
        positions[i3 + 1] = linePos[i * 2 + 1];
        const isRing = i >= nLine;
        const c = isRing && f === 5 ? gold : isRing ? lineDim.map((v) => v * 1.6) : lineDim;
        colors.set(c, i3);
        continue;
      }
      const k = i - nLine - nRing;
      const t = k % TEAMS;
      const side = t < 16 ? -1 : 1;
      const j = t % 16;
      const col = Math.min(reach[t], f);
      const out = reach[t] < f; // knocked out before this frame
      const tag = Math.floor(k / TEAMS) % 8; // 0..4 → trail along column `tag`, else head
      const flag = flags[t];
      let x: number;
      let y: number;
      let bright: number;
      let stripe: number;
      if (tag < col && tag < 5) {
        // trail: this team's path from column `tag` to the next one
        const segs = pathSegs(side, j, tag);
        const s = segmentSampler(segs);
        const pr = rng(Math.floor(ja * 1e6));
        [x, y] = s(pr);
        y += (jb - 0.5) * 0.11;
        stripe = Math.min(2, Math.floor(jc * 3));
        bright = out ? 0.16 : 0.8;
      } else if (col === 5 && t === champ) {
        // champion: a striped medal in the ring
        const a = ja * Math.PI * 2;
        const rr = Math.sqrt(jb) * MEDAL;
        x = Math.cos(a) * rr;
        y = Math.sin(a) * rr;
        stripe = Math.min(2, Math.floor(((x / MEDAL + 1) / 2) * 3));
        bright = 1.7;
      } else {
        // head: the flag chip at the team's current slot
        const [sx, sy] = slot(side, j, col);
        x = sx + (ja - 0.5) * CHIP_W;
        y = sy + (jb - 0.5) * CHIP_H;
        stripe = Math.min(2, Math.floor(ja * 3));
        bright = out ? 0.2 : col > 0 ? 1.15 : 0.95;
      }
      positions[i3] = x;
      positions[i3 + 1] = y;
      positions[i3 + 2] = (jc - 0.5) * 0.2;
      const c = flag[stripe];
      colors[i3] = c[0] * bright;
      colors[i3 + 1] = c[1] * bright;
      colors[i3 + 2] = c[2] * bright;
    }
    frames.push({ positions, colors });
  }
  // seconds to hold each frame before the next round: the draw, four rounds, the final
  return { frames, holds: [1.3, 0.55, 0.55, 0.6, 0.8, 2.8] };
}
