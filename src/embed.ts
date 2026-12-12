/**
 * A live copy of one of the apps, in a browser window on the page. The iframe only
 * loads when the visitor clicks, so a map or a game never hijacks page scrolling or
 * slows down the rest of the site.
 */
const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

export function buildEmbed(opts: { id: string; title: string; src: string; label: string; url: string; accent: string; bg: string }) {
  const root = document.createElement('section');
  root.className = 'live';
  root.id = opts.id;
  root.dataset.bg = opts.bg;
  root.style.setProperty('--accent', opts.accent);
  root.innerHTML = `
    <div class="window window--live">
      <div class="window-bar">
        <span class="dots"><i></i><i></i><i></i></span>
        <div class="tabs"><span class="tab on">${esc(opts.label)}</span></div>
        <a class="live-open" href="${opts.src}" target="_blank" rel="noopener">open in a new tab ↗</a>
      </div>
      <div class="window-url"><span>${esc(opts.url)}</span></div>
      <div class="live-body">
        <button type="button" class="live-start">
          <b>▶ open ${esc(opts.title)} here</b>
          <span>runs right on this page</span>
        </button>
      </div>
    </div>`;

  const body = root.querySelector<HTMLElement>('.live-body')!;
  root.querySelector('.live-start')!.addEventListener('click', () => {
    const f = document.createElement('iframe');
    f.src = opts.src;
    f.title = opts.title;
    f.allow = 'geolocation; clipboard-write';
    f.loading = 'eager';
    body.replaceChildren(f);
    root.classList.add('on');
    f.focus();
  });
  return root;
}
