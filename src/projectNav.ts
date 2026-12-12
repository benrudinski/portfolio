/**
 * Getting around the work section: a slim rail of project dots on the right (the one
 * you're reading is named, in its colour), "next up" links at the end of each project,
 * and j / k to jump forward and back. Every jump calls `onJump` so the particles can
 * burst and reform into the next project.
 */
export interface NavItem {
  id: string;
  title: string;
  color: string;
  el: HTMLElement;
  sub?: boolean;
}

export function buildProjectNav(items: NavItem[], work: HTMLElement, onJump: () => void) {
  const rail = document.createElement('nav');
  rail.className = 'proj-rail';
  rail.setAttribute('aria-label', 'Projects');
  rail.innerHTML = `
    <span class="proj-line" aria-hidden="true"><i></i></span>
    ${items
      .map(
        (it, i) => `<button type="button" class="proj${it.sub ? ' proj--sub' : ''}" data-jump="${it.id}" style="--accent:${it.color}">
          <span class="proj-name">${it.sub ? '↳ ' : ''}${it.title}</span>
          <span class="proj-dot" aria-hidden="true"></span>
          <span class="sr">${i + 1} of ${items.length}</span>
        </button>`,
      )
      .join('')}
    <span class="proj-keys" aria-hidden="true"><kbd>j</kbd><kbd>k</kbd></span>`;
  document.body.append(rail);

  const buttons = [...rail.querySelectorAll<HTMLElement>('.proj')];
  const fill = rail.querySelector<HTMLElement>('.proj-line i')!;
  let active = -1;

  /** Scroll so the project's title lands where the particles type it. */
  function jump(id: string) {
    const el = document.getElementById(id);
    if (!el) return;
    const title = el.querySelector<HTMLElement>('.type') ?? el;
    const top = window.scrollY + title.getBoundingClientRect().top - window.innerHeight * 0.3;
    window.scrollTo({ top, behavior: 'smooth' });
    onJump();
  }

  // rail buttons and every "next up" link
  document.addEventListener('click', (e) => {
    const a = (e.target as Element).closest<HTMLElement>('[data-jump]');
    if (!a) return;
    e.preventDefault();
    jump(a.dataset.jump!);
  });

  window.addEventListener('keydown', (e) => {
    if (e.metaKey || e.ctrlKey || e.altKey || (e.target as Element).closest('input, textarea')) return;
    const k = e.key.toLowerCase();
    if (k !== 'j' && k !== 'k') return;
    const inWork = work.getBoundingClientRect().top < window.innerHeight * 0.5;
    const next = k === 'j' ? (inWork ? active + 1 : 0) : active - 1;
    if (next >= 0 && next < items.length) jump(items[next].id);
    else if (k === 'j' && next >= items.length) jump('hi');
  });

  function update(H: number) {
    const w = work.getBoundingClientRect();
    rail.classList.toggle('on', w.top < H * 0.4 && w.bottom > H * 0.6);
    let a = 0;
    items.forEach((it, i) => {
      if (it.el.getBoundingClientRect().top < H * 0.5) a = i;
    });
    if (a !== active) {
      active = a;
      // "↳" stops only show while you're inside their project
      const group = (i: number) => {
        while (i > 0 && items[i].sub) i--;
        return i;
      };
      const g = group(a);
      buttons.forEach((b, i) => {
        b.classList.toggle('on', i === a);
        b.classList.toggle('past', i < a);
        if (items[i].sub) b.classList.toggle('hidden', group(i) !== g);
      });
      fill.style.transform = `scaleY(${items.length > 1 ? a / (items.length - 1) : 1})`;
      fill.style.background = items[a].color;
    }
  }

  return { update };
}
