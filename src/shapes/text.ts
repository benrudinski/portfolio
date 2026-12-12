import { rng } from './util';

/** Rasterises text to an offscreen canvas and samples n points from the filled pixels. */
export const NAME_FONT = (px: number) => `italic 560 ${px}px Fraunces, Georgia, serif`;

export function textShape(text: string, n: number, seed = 1, font = NAME_FONT): Float32Array {
  const W = 2048;
  const H = 512;
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d', { willReadFrequently: true })!;

  let size = 320;
  g.font = font(size);
  const w = g.measureText(text).width;
  size = Math.min(size, (size * W * 0.88) / w); // italic overhang needs a little room
  g.font = font(size);
  g.textAlign = 'center';
  g.textBaseline = 'middle';
  g.fillStyle = '#fff';
  g.fillText(text, W / 2, H / 2);

  const data = g.getImageData(0, 0, W, H).data;
  const pixels: number[] = [];
  for (let y = 0; y < H; y += 2) {
    for (let x = 0; x < W; x += 2) {
      if (data[(y * W + x) * 4 + 3] > 128) pixels.push(x, y);
    }
  }

  const r = rng(seed);
  const out = new Float32Array(n * 3);
  const count = pixels.length / 2;
  const worldW = 16;
  const worldH = (worldW * H) / W;
  for (let i = 0; i < n; i++) {
    const k = Math.floor(r() * count) * 2;
    const px = pixels[k] + r() * 2;
    const py = pixels[k + 1] + r() * 2;
    out[i * 3] = (px / W - 0.5) * worldW;
    out[i * 3 + 1] = -(py / H - 0.5) * worldH;
    out[i * 3 + 2] = (r() - 0.5) * 0.4;
  }
  return out;
}
