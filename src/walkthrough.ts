import type { Walkthrough } from './story';

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const isVideo = (src: string) => /\.(mp4|webm|mov)$/i.test(src);

/** "07-decisions.webp" → "decisions", used when a step doesn't name its tabs. */
const labelFrom = (src: string) =>
  src
    .split('/')
    .pop()!
    .replace(/\.\w+$/, '')
    .replace(/^\d+-/, '')
    .replace(/-/g, ' ');

/** A screenshot, or a screen recording (muted, plays only while its tab is showing). */
const media = (src: string, alt: string, eager: boolean, focus?: { zoom: number; x: number }) =>
  isVideo(src)
    ? `<video src="${src}" muted playsinline preload="${eager ? 'auto' : 'metadata'}" aria-label="${esc(alt)}"></video>`
    : `<img src="${src}" alt="${esc(alt)}" loading="${eager ? 'eager' : 'lazy'}" decoding="async" draggable="false"${
        focus ? ` data-zoom="${focus.zoom}" data-x="${focus.x}"` : ''
      }>`;

/**
 * A start-to-finish product walkthrough: a sticky browser window shows the real
 * screens while the steps scroll past beside it.
 *
 * - Each step can have several screens; they're tabs in the window, played one
 *   at a time (tall screens scroll down like a recording, then the next tab opens).
 * - A simulated calendar date in the window's title bar ticks forward with the steps.
 */
export function buildWalkthrough(w: Walkthrough, opts: { id: string; accent: string; bg: string; url: string }) {
  const root = document.createElement('section');
  root.className = 'walk';
  root.id = opts.id;
  root.dataset.bg = opts.bg;
  root.style.setProperty('--accent', opts.accent);
  root.innerHTML = `
    <div class="walk-head">
      <h3 class="type type--section">${esc(w.title)}</h3>
      ${w.intro.map((p) => `<p class="walk-intro">${esc(p)}</p>`).join('')}
    </div>
    <div class="walk-grid">
      <div class="walk-stage">
        <div class="window">
          <div class="window-bar">
            <span class="dots"><i></i><i></i><i></i></span>
            <div class="tabs" role="tablist"></div>
            <span class="sim-date"><small>simulated date</small><b>${esc(w.steps[0].date)}</b></span>
          </div>
          <div class="window-url"><span>${esc(opts.url)}</span></div>
          <div class="window-body">
            ${w.steps
              .map(
                (s, i) => `<div class="shot${i === 0 ? ' on' : ''}" data-i="${i}">
                  ${s.imgs
                    .map((src, k) => `<div class="page${k === 0 ? ' on' : ''}">${media(src, `${s.title}, screen ${k + 1}`, i < 2, k === 0 ? s.focus : undefined)}</div>`)
                    .join('')}
                </div>`,
              )
              .join('')}
          </div>
        </div>
        <div class="walk-progress" aria-hidden="true">${w.steps.map((_, i) => `<i class="${i === 0 ? 'on' : ''}"></i>`).join('')}</div>
      </div>
      <ol class="walk-steps">
        ${w.steps
          .map(
            (s, i) => `<li data-i="${i}" class="${i === 0 ? 'on' : ''}">
              <span class="n">${String(i + 1).padStart(2, '0')}</span>
              <div><h4>${esc(s.title)}</h4><p>${esc(s.body)}</p></div>
            </li>`,
          )
          .join('')}
      </ol>
    </div>
    ${w.outro ? `<p class="walk-outro">${esc(w.outro)}</p>` : ''}`;

  const items = [...root.querySelectorAll<HTMLElement>('.walk-steps li')];
  const shots = [...root.querySelectorAll<HTMLElement>('.shot')];
  const ticks = [...root.querySelectorAll<HTMLElement>('.walk-progress i')];
  const date = root.querySelector<HTMLElement>('.sim-date b')!;
  const body = root.querySelector<HTMLElement>('.window-body')!;
  const tabs = root.querySelector<HTMLElement>('.tabs')!;
  let current = -1;
  let page = 0;
  let pan: Animation | null = null;
  let timer = 0;

  const pagesOf = (i: number) => [...shots[i].querySelectorAll<HTMLElement>('.page')];

  function renderTabs(i: number) {
    const s = w.steps[i];
    tabs.innerHTML = s.imgs
      .map((src, k) => `<button type="button" role="tab" class="tab" data-k="${k}">${esc(s.labels?.[k] ?? labelFrom(src))}<i></i></button>`)
      .join('');
  }

  /** Move the tab highlight + its countdown line. */
  function markTab(k: number, ms: number | null) {
    tabs.querySelectorAll<HTMLElement>('.tab').forEach((t, j) => {
      t.classList.toggle('on', j === k);
      t.classList.remove('timing');
    });
    const t = tabs.children[k] as HTMLElement | undefined;
    if (t && ms) {
      t.style.setProperty('--ms', `${ms}ms`);
      void t.offsetWidth;
      t.classList.add('timing');
    }
  }

  /**
   * Shows one screen of step i. Full width, never cropped: if it's taller than the
   * window it scrolls down (and, on single-screen steps, back up on a loop); if it's
   * shorter it sits centred. On multi-screen steps the next tab opens afterwards.
   */
  function show(i: number, k: number) {
    clearTimeout(timer);
    pan?.cancel();
    pan = null;
    page = k;
    const pages = pagesOf(i);
    const multi = pages.length > 1;
    pages.forEach((p, j) => p.classList.toggle('on', j === k));
    shots.forEach((s, si) =>
      s.querySelectorAll('video').forEach((v) => {
        const live = si === i && v.closest('.page') === pages[k];
        if (live) {
          v.currentTime = 0;
          v.loop = !multi;
          v.play().catch(() => {});
        } else v.pause();
      }),
    );

    const next = () => multi && current === i && show(i, (k + 1) % pages.length);
    const m = pages[k].firstElementChild as HTMLImageElement | HTMLVideoElement;

    if (m instanceof HTMLVideoElement) {
      const go = () => {
        if (current !== i || page !== k) return;
        const ms = (m.duration || 6) * 1000;
        markTab(k, multi ? ms : null);
        if (multi) timer = window.setTimeout(next, ms);
      };
      if (m.readyState >= 1) go();
      else m.addEventListener('loadedmetadata', go, { once: true });
      return;
    }

    const fit = () => {
      if (current !== i || page !== k) return;
      // Never draw a screen bigger than its real pixels (that's what makes screenshots
      // look soft). A focused screen zooms in on one column, but only as far as that allows.
      const bw = body.clientWidth;
      const maxW = m.naturalWidth / Math.max(1, window.devicePixelRatio);
      if (m.dataset.zoom) {
        const z = Math.max(1, Math.min(Number(m.dataset.zoom), maxW / bw));
        m.style.width = `${z * bw}px`;
        m.style.left = `${(0.5 - Number(m.dataset.x) * z) * bw}px`;
      } else if (maxW < bw) {
        m.style.width = `${maxW}px`;
        m.style.left = `${(bw - maxW) / 2}px`;
      } else {
        m.style.width = '';
        m.style.left = '';
      }
      const over = m.offsetHeight - body.clientHeight;
      if (over <= 2) {
        m.style.transform = `translateY(${Math.max(0, -over / 2)}px)`;
        markTab(k, multi ? 4200 : null);
        if (multi) timer = window.setTimeout(next, 4200);
        return;
      }
      m.style.transform = '';
      const sweep = Math.max(3500, over * 22);
      pan = m.animate([{ transform: 'translateY(0)' }, { transform: `translateY(${-over}px)` }], {
        duration: sweep,
        delay: 900,
        endDelay: 900,
        direction: multi ? 'normal' : 'alternate',
        iterations: multi ? 1 : Infinity,
        easing: 'ease-in-out',
        fill: 'forwards',
      });
      const total = sweep + 1800;
      markTab(k, multi ? total : null);
      if (multi) timer = window.setTimeout(next, total);
    };
    if (m.complete && m.naturalHeight) fit();
    else m.addEventListener('load', fit, { once: true });
  }

  tabs.addEventListener('click', (e) => {
    const b = (e.target as Element).closest<HTMLElement>('.tab');
    if (b && current >= 0) show(current, Number(b.dataset.k));
  });

  /** Call every frame (cheap): switches the step when a new one crosses the reading line. */
  function update(H: number) {
    let nextStep = 0;
    items.forEach((li, i) => {
      if (li.getBoundingClientRect().top < H * 0.55) nextStep = i;
    });
    if (nextStep === current) return;
    current = nextStep;
    renderTabs(nextStep);
    show(nextStep, 0);
    items.forEach((li, i) => li.classList.toggle('on', i === nextStep));
    shots.forEach((s, i) => s.classList.toggle('on', i === nextStep));
    ticks.forEach((t, i) => t.classList.toggle('on', i <= nextStep));
    date.classList.remove('flip');
    void date.offsetWidth;
    date.textContent = w.steps[nextStep].date;
    date.classList.add('flip');
  }

  window.addEventListener('resize', () => current >= 0 && show(current, page));

  return { root, update };
}
