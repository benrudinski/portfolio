import { PROFILE, PROJECTS, type Link } from './content';
import { real, STORIES, WALKTHROUGHS, type FigureStep } from './story';
import { buildWalkthrough } from './walkthrough';
import { buildEmbed } from './embed';


/** One figure state: while `trigger` is the active block, the figure in `slot` shows this. */
export interface Step {
  trigger: HTMLElement;
  /** The block whose bounds decide whether this step can be active at all. */
  section: HTMLElement;
  slot: HTMLElement;
  /** Where this step's caption is shown, if anywhere. */
  caption?: HTMLElement;
  fig: FigureStep;
  /** Project shape builder for kind 'shape'. */
  shape?: (n: number) => Float32Array;
  color: string;
  galaxy?: boolean;
  /** Activates once the trigger's top passes this fraction of the viewport height. */
  at: number;
  /** For projects with several figures: activates once this fraction of the article has been read. */
  frac?: number;
}

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const links = (ls: Link[]) =>
  ls
    .filter((l) => l.href)
    .map((l) => `<a href="${l.href}" ${l.href.startsWith('mailto:') ? '' : 'target="_blank" rel="noopener"'}>${l.label.toLowerCase()}</a>`)
    .join('');

/** A very dark background with a hint of the project's colour. */
function tint(hex: string, amount = 0.2) {
  const n = parseInt(hex.slice(1), 16);
  const mix = (c: number, base: number) => Math.round(base + (c - base) * amount);
  const [r, g, b] = [mix(n >> 16, 0x12), mix((n >> 8) & 255, 0x0f), mix(n & 255, 0x0d)];
  return `#${((r << 16) | (g << 8) | b).toString(16).padStart(6, '0')}`;
}

function el<K extends keyof HTMLElementTagNameMap>(tag: K, cls: string, inner = ''): HTMLElementTagNameMap[K] {
  const e = document.createElement(tag);
  e.className = cls;
  e.innerHTML = inner;
  return e;
}

export function buildPage(root: HTMLElement) {
  const r = PROFILE.resume;
  const resume = r.pdf ? `<a href="${r.pdf}" target="_blank" rel="noopener">résumé</a>` : '';
  const steps: Step[] = [];

  // ── top bar ──────────────────────────────────────────────────────────────────
  const top = el(
    'header',
    'top',
    `<a class="brand" href="#top">${PROFILE.name}</a>
     <nav><a href="#about">about</a><a href="#work">work</a><a href="#hi">say hi</a><a href="#resume" class="resume-link">résumé</a></nav>`,
  );

  // ── hero ─────────────────────────────────────────────────────────────────────
  const hero = el(
    'section',
    'hero',
    `<h1 class="type type--name">${PROFILE.name}</h1>
     <p class="intro">${PROFILE.intro.replace(' · ', '<br>')}</p>
     <nav class="start"><span>start here</span><a href="#about">about me</a><a href="#work">the work</a><a href="#hi">say hi</a><a href="#resume">one-page résumé</a></nav>`,
  );
  hero.id = 'top';
  hero.dataset.bg = '#17120f';
  hero.dataset.pattern = 'hero';
  hero.dataset.accent = '#f6e7d7';

  // ── work ─────────────────────────────────────────────────────────────────────
  const work = el('section', 'work');
  work.id = 'work';
  work.dataset.bg = '#15120f';
  work.dataset.pattern = 'hero';
  work.dataset.accent = '#f6e7d7';
  work.append(el('h2', 'type type--section', 'things i’ve built'));

  // Projects sit in a grid (sticky particle figure + scrolling stories). A project
  // with a full walkthrough breaks the grid: the walkthrough runs full width, then
  // a fresh grid (with its own figure) picks up the remaining projects.
  const newGrid = () => {
    const grid = el('div', 'work-grid');
    const figCol = el('div', 'figure-col', `<div class="figure"></div><p class="fig-caption"></p>`);
    const stories = el('div', 'stories');
    grid.append(figCol, stories);
    work.append(grid);
    return {
      grid,
      stories,
      slot: figCol.querySelector<HTMLElement>('.figure')!,
      caption: figCol.querySelector<HTMLElement>('.fig-caption')!,
    };
  };
  let g = newGrid();
  /** Every stop in the work section, in order: projects and walkthroughs. */
  const nav: { id: string; title: string; color: string; el: HTMLElement; sub?: boolean }[] = [];
  const walkthroughs: ReturnType<typeof buildWalkthrough>[] = [];

  PROJECTS.forEach((p, i) => {
    const s = STORIES[p.id];
    if (!s) return;
    const n = String(i + 1).padStart(2, '0');
    const points = s.points.filter((pt) => real(pt.h) && real(pt.p));
    const art = el(
      'article',
      `story${p.status === 'in progress' ? ' story--wip' : ''}`,
      `<p class="meta"><b>${n}</b>${real(s.meta) ? ` · ${esc(s.meta)}` : ''}</p>
       <h3 class="type type--project">${p.title.toLowerCase()}</h3>
       ${real(s.pitch) ? `<p class="pitch">${esc(s.pitch)}</p>` : ''}
       ${real(s.body) ? `<p class="body">${esc(s.body)}</p>` : ''}
       ${
         points.length
           ? `<ol class="points">${points
               .map((pt, k) => `<li><i>${String(k + 1).padStart(2, '0')}</i><div><b>${esc(pt.h)}</b><span>${esc(pt.p)}</span></div></li>`)
               .join('')}</ol>`
           : ''
       }
       ${p.links.some((l) => l.href) ? `<div class="links">${links(p.links)}</div>` : ''}`,
    );
    art.id = p.id;
    art.dataset.bg = tint(p.color);
    art.dataset.pattern = p.id;
    art.dataset.accent = p.color;
    art.style.setProperty('--accent', p.color);
    g.stories.append(art);

    // figure steps: with one figure it follows the article; with several they're paced
    // evenly through the article as you read it (and the article gets taller to fit)
    const nf = s.figures.length;
    if (nf > 2) art.style.minHeight = `${70 + nf * 45}vh`;
    s.figures.forEach((fig, k) => {
      steps.push({
        trigger: art,
        section: g.grid,
        slot: g.slot,
        caption: g.caption,
        fig,
        shape: p.shape,
        color: p.color,
        at: 0.62,
        frac: nf > 1 ? (k / nf) * 0.9 : 0,
      });
      if (fig.overlay) {
        const o = el('div', 'fig-overlay', fig.overlay);
        o.dataset.step = String(steps.length - 1);
        g.slot.append(o);
      }
    });
    nav.push({ id: p.id, title: p.title.toLowerCase(), color: p.color, el: art });

    if (s.embed) {
      const live = buildEmbed({ id: `${p.id}-live`, title: p.title, ...s.embed, accent: p.color, bg: tint(p.color, 0.15) });
      Object.assign(live.dataset, { pattern: p.id, accent: p.color });
      work.append(live);
      nav.push({ id: live.id, title: 'try it', color: p.color, el: live, sub: true });
      if (i < PROJECTS.length - 1) g = newGrid();
    }

    const w = WALKTHROUGHS[p.id];
    if (w) {
      const walk = buildWalkthrough(w, { id: `${p.id}-cycle`, accent: p.color, bg: tint(p.color, 0.15), url: 'collegeadmissionssimulator.com' });
      Object.assign(walk.root.dataset, { pattern: p.id, accent: p.color });
      work.append(walk.root);
      walkthroughs.push(walk);
      nav.push({ id: walk.root.id, title: 'the whole cycle', color: p.color, el: walk.root, sub: true });
      if (i < PROJECTS.length - 1) g = newGrid();
    }
  });

  // "next up" at the end of every project (and walkthrough): the next stop, in its colour
  nav.forEach((item, k) => {
    const next = nav[k + 1];
    const target = next ? { id: next.id, title: next.title, color: next.color } : { id: 'hi', title: 'say hi', color: '#ffcfa0' };
    const a = document.createElement('a');
    a.className = 'next-up';
    a.href = `#${target.id}`;
    a.dataset.jump = target.id;
    a.style.setProperty('--next', target.color);
    a.innerHTML = `<span>next up</span><b>${esc(target.title)}</b><i aria-hidden="true">→</i>`;
    (item.sub ? (item.el.querySelector('.walk-outro') ?? item.el.querySelector('.walk-grid') ?? item.el.querySelector('.window')!) : item.el).insertAdjacentElement('afterend', a);
  });

  // ── about ────────────────────────────────────────────────────────────────────
  const about = el(
    'section',
    'about',
    `<div class="about-text">
       <h2 class="type type--section">about</h2>
       ${PROFILE.bio.map((b) => `<p class="lead">${esc(b)}</p>`).join('')}
       <div class="cv">
         ${[
           ['experience', r.experience],
           ['education', r.education],
         ]
           .map(
             ([label, list]) => `<div class="cv-group"><p class="cv-label">${label}</p><div class="cv-rows">${(list as typeof r.experience)
               .map(
                 (e) => `<div class="cv-row">
                   <div class="line"><b>${esc(e.title)}</b><span class="lead" aria-hidden="true"></span><time>${esc(
                     e.when === 'now' ? 'present' : e.when.endsWith('–') ? `${e.when.slice(0, -1)} – present` : e.when,
                   )}</time></div>
                   <p class="role">${esc(e.role)}</p>
                 </div>`,
               )
               .join('')}</div></div>`,
           )
           .join('')}
       </div>
       <p class="aside">off the clock: ${esc(r.interests.toLowerCase())}.</p>
     </div>
     <div class="about-fig">
       <div class="figure">
         <div class="portrait">
           <img src="/me.jpg" alt="Ben Rudinski" draggable="false">
           <span class="glare" aria-hidden="true"></span>
         </div>
       </div>
     </div>`,
  );
  about.id = 'about';
  about.dataset.bg = '#231830';
  about.dataset.pattern = 'about';
  about.dataset.accent = '#e2c4ff';
  // the photo tilts toward the cursor, with a soft light sweep that follows it
  const portrait = about.querySelector<HTMLElement>('.portrait')!;
  portrait.addEventListener('pointermove', (e) => {
    const r = portrait.getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width;
    const y = (e.clientY - r.top) / r.height;
    portrait.style.setProperty('--rx', `${(0.5 - y) * 14}deg`);
    portrait.style.setProperty('--ry', `${(x - 0.5) * 16}deg`);
    portrait.style.setProperty('--gx', `${x * 100}%`);
    portrait.style.setProperty('--gy', `${y * 100}%`);
  });
  portrait.addEventListener('pointerleave', () => {
    portrait.style.setProperty('--rx', '0deg');
    portrait.style.setProperty('--ry', '0deg');
  });

  // ── say hi ───────────────────────────────────────────────────────────────────
  const hi = el(
    'section',
    'hi',
    `<h2 class="type type--section">say hi</h2>
     <a class="email" href="mailto:${PROFILE.email}">${PROFILE.email}</a>
     <div class="links">${links(PROFILE.links.filter((l) => !l.href.startsWith('mailto:')))}${resume}</div>`,
  );
  hi.id = 'hi';
  hi.dataset.bg = '#2a1a10';
  hi.dataset.pattern = 'hi';
  hi.dataset.accent = '#ffcfa0';

  root.append(top, hero, about, work, hi);

  return {
    steps,
    headings: [...root.querySelectorAll<HTMLElement>('.type')],
    tinted: [...root.querySelectorAll<HTMLElement>('[data-bg]')],
    walkthroughs,
    nav,
    work,
  };
}
