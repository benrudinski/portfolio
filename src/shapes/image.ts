import { rng } from './util';

/**
 * Turns an image into particles: samples n pixels (weighted toward brighter, more
 * colourful areas so detail survives) and gives each particle that pixel's colour.
 * The result is `width` world units wide, centred on 0.
 */
export async function imageShape(
  src: string,
  n: number,
  width = 15,
  seed = 11,
  /** 'photo' keeps the picture's own brightness (for portraits); 'ui' darkens it for screenshots. */
  tone: 'ui' | 'photo' = 'ui',
): Promise<{ positions: Float32Array; colors: Float32Array }> {
  const img = new Image();
  img.src = src;
  await img.decode();

  const W = 480;
  const H = Math.round((W * img.naturalHeight) / img.naturalWidth);
  const canvas = document.createElement('canvas');
  canvas.width = W;
  canvas.height = H;
  const g = canvas.getContext('2d', { willReadFrequently: true })!;
  g.drawImage(img, 0, 0, W, H);
  const data = g.getImageData(0, 0, W, H).data;

  // cumulative weights: every pixel can be picked, brighter / more saturated ones more often
  const cum = new Float32Array(W * H);
  let total = 0;
  for (let i = 0; i < W * H; i++) {
    const R = data[i * 4] / 255;
    const G = data[i * 4 + 1] / 255;
    const B = data[i * 4 + 2] / 255;
    const max = Math.max(R, G, B);
    const sat = max - Math.min(R, G, B);
    total += 0.25 + max * 0.6 + sat * 0.8;
    cum[i] = total;
  }

  const r = rng(seed);
  const positions = new Float32Array(n * 3);
  const colors = new Float32Array(n * 3);
  const scale = width / W;
  for (let i = 0; i < n; i++) {
    const t = r() * total;
    let lo = 0;
    let hi = cum.length - 1;
    while (lo < hi) {
      const mid = (lo + hi) >> 1;
      if (cum[mid] < t) lo = mid + 1;
      else hi = mid;
    }
    const px = lo % W;
    const py = Math.floor(lo / W);
    positions[i * 3] = (px + r() - W / 2) * scale;
    positions[i * 3 + 1] = -(py + r() - H / 2) * scale;
    positions[i * 3 + 2] = (r() - 0.5) * 0.2;
    // sRGB → roughly linear, slightly lifted so dark UI still shows up as particles
    for (let c = 0; c < 3; c++) {
      const v = data[lo * 4 + c] / 255;
      colors[i * 3 + c] = tone === 'photo' ? 0.05 + Math.pow(v, 1.15) * 1.05 : 0.08 + Math.pow(v, 2.0) * 0.95;
    }
  }
  return { positions, colors };
}
