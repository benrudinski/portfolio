import { rng } from './util';
import { BACKTESTS } from '../data/marketBacktests';

/*
 * The bot's real backtests as particle lines: bankroll over time, one line per run,
 * with a dim $1,000 baseline. Labels come from equityOverlay() as sharp HTML.
 */

const lin = (hex: string) => {
  const v = parseInt(hex.slice(1), 16);
  return [(v >> 16) & 255, (v >> 8) & 255, v & 255].map((x) => {
    const c = x / 255;
    return c <= 0.04045 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4;
  });
};

const X0 = -6.2;
const X1 = 5.0;
const Y0 = -3.0;
const Y1 = 2.6;
const START = 1000;
const lo = Math.min(...BACKTESTS.flatMap((b) => b.equity), START) - 20;
const hi = Math.max(...BACKTESTS.flatMap((b) => b.equity), START) + 20;
const sy = (v: number) => Y0 + ((v - lo) / (hi - lo)) * (Y1 - Y0);
const sx = (t: number) => X0 + t * (X1 - X0);

export function equityChart(n: number) {
  const r = rng(61);
  const positions = new Float32Array(n * 3);
  const colors = new Float32Array(n * 3);
  const dim = lin('#f3ebe0').map((c) => c * 0.22);
  const nBase = Math.floor(n * 0.08);
  const per = Math.floor((n - nBase) / BACKTESTS.length);
  for (let i = 0; i < n; i++) {
    let x: number;
    let y: number;
    let c: number[];
    if (i < nBase) {
      const t = (Math.floor(r() * 45) * 2 + r()) / 90; // dashes only
      x = sx(t);
      y = sy(START) + (r() - 0.5) * 0.02;
      c = dim;
    } else {
      const k = Math.min(BACKTESTS.length - 1, Math.floor((i - nBase) / per));
      const b = BACKTESTS[k];
      const e = b.equity;
      const t = r();
      const f = t * (e.length - 1);
      const j = Math.floor(f);
      const v = e[j] + (e[Math.min(j + 1, e.length - 1)] - e[j]) * (f - j);
      x = sx(t);
      y = sy(v) + (r() - 0.5) * 0.06;
      c = lin(b.color);
    }
    positions[i * 3] = x;
    positions[i * 3 + 1] = y;
    positions[i * 3 + 2] = (r() - 0.5) * 0.12;
    colors.set(c, i * 3);
  }
  return { positions, colors };
}

export function equityOverlay() {
  const pos = (x: number, y: number) => `left:${(50 + (x / 17) * 100).toFixed(2)}%;top:${(50 - (y / 10.625) * 100).toFixed(2)}%`;
  let h = `<span class="fo-title" style="${pos(X0, 3.9)}">real backtests, $1,000 start</span>`;
  h += `<span class="fo-label fo-right" style="${pos(X0 - 0.2, sy(START))}">$1,000</span>`;
  // stack end labels so they never overlap
  const ends = BACKTESTS.map((b) => ({ b, y: sy(b.equity[b.equity.length - 1]) + 0.3 })).sort((a, b) => b.y - a.y);
  for (let i = 1; i < ends.length; i++) ends[i].y = Math.min(ends[i].y, ends[i - 1].y - 1.05);
  for (const { b, y } of ends) {
    const ret = b.equity[b.equity.length - 1] / START - 1;
    h += `<span class="fo-value" style="${pos(X1 + 0.2, y)};color:${b.color}">${ret >= 0 ? '+' : '−'}${Math.abs(ret * 100).toFixed(Math.abs(ret) < 0.01 ? 2 : 1)}%</span>`;
    h += `<span class="fo-label" style="${pos(X1 + 0.2, y - 0.42)}">${b.label}</span>`;
  }
  h += `<span class="fo-label" style="${pos(X0, Y0 - 0.6)}">each line is one run, hour by hour</span>`;
  return h;
}
