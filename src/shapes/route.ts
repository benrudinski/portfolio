import { polylineToSegs, rng, segmentSampler, type Seg } from './util';

/** Street map: a faint grid, a river, and a bold route between two pins. */
export function routeShape(n: number, seed = 6): Float32Array {
  const r = rng(seed);
  const streets: Seg[] = [];
  const xs: number[] = [];
  const ys: number[] = [];
  for (let x = -7.2; x <= 7.21; x += 1.2 + r() * 0.5) xs.push(x);
  for (let y = -3.8; y <= 3.81; y += 0.9 + r() * 0.5) ys.push(y);
  for (const x of xs) streets.push([x, -3.9, x + 0.25, 3.9]);
  for (const y of ys) streets.push([-7.4, y, 7.4, y - 0.2]);
  const sx = (x: number, y: number) => x + ((y + 3.9) / 7.8) * 0.25; // follow slanted avenues
  const sy = (x: number, y: number) => y - ((x + 7.4) / 14.8) * 0.2;

  const river: [number, number][] = [];
  for (let x = -7.4; x <= 7.4; x += 0.2) river.push([x, -2.6 + Math.sin(x * 0.55) * 0.9 + x * 0.12]);

  // manhattan route along the grid
  const path: [number, number][] = [];
  let xi = 1;
  let yi = 0;
  const pt = () => {
    const x = xs[xi];
    const y = ys[yi];
    return [sx(x, y), sy(x, y)] as [number, number];
  };
  path.push(pt());
  const moves = ['y', 'x', 'x', 'y', 'y', 'x', 'x', 'y', 'x', 'y', 'x', 'x'];
  for (const m of moves) {
    if (m === 'x' && xi < xs.length - 2) xi++;
    else if (yi < ys.length - 1) yi++;
    path.push(pt());
  }
  const routeSegs = polylineToSegs(path);
  const start = path[0];
  const end = path[path.length - 1];

  const sS = segmentSampler(streets);
  const sR = segmentSampler(polylineToSegs(river));
  const sRoute = segmentSampler(routeSegs);
  const out = new Float32Array(n * 3);
  for (let i = 0; i < n; i++) {
    const pick = r();
    let x: number;
    let y: number;
    if (pick < 0.3) {
      [x, y] = sS(r);
    } else if (pick < 0.42) {
      [x, y] = sR(r);
      y += (r() - 0.5) * 0.35;
    } else if (pick < 0.86) {
      [x, y] = sRoute(r);
      x += (r() - 0.5) * 0.12;
      y += (r() - 0.5) * 0.12;
    } else {
      const c = r() < 0.5 ? start : end;
      const ang = r() * Math.PI * 2;
      const rad = r() < 0.55 ? 0.45 + (r() - 0.5) * 0.06 : Math.sqrt(r()) * 0.16;
      x = c[0] + Math.cos(ang) * rad;
      y = c[1] + Math.sin(ang) * rad;
    }
    out[i * 3] = x;
    out[i * 3 + 1] = y;
    out[i * 3 + 2] = (r() - 0.5) * 0.3;
  }
  return out;
}
