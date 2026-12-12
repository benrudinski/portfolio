import { PROFILE, PROJECTS } from './content';
import { real, STORIES } from './story';

/**
 * Recruiter mode: the whole site as a plain, fast, printable one-page résumé,
 * built from the same content. No WebGL. Open with #resume, leave with any other link.
 */

const esc = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
const titleCase = (s: string) => s.replace(/\b\w/g, (c) => c.toUpperCase());
/** "2026–" → "2026 – present", "now" → "present". */
const when = (w: string) => (w === 'now' ? 'present' : w.endsWith('–') ? `${w.slice(0, -1)} – present` : w);

const entry = (name: string, date: string, role?: string, detail?: string) => `
  <div class="entry">
    <div class="line"><b>${name}</b><span class="lead" aria-hidden="true"></span><time>${esc(date)}</time></div>
    ${role ? `<p class="role">${role}</p>` : ''}
    ${detail ? `<p class="detail">${detail}</p>` : ''}
  </div>`;

export function buildResume(): HTMLElement {
  const r = PROFILE.resume;
  const links = PROFILE.links.filter((l) => l.href);
  const projects = PROJECTS.map((p) => ({ p, s: STORIES[p.id] })).filter(({ s }) => s && (real(s.pitch) || real(s.body)));

  const root = document.createElement('article');
  root.className = 'resume';
  root.setAttribute('aria-label', 'One-page résumé');
  root.innerHTML = `
    <div class="resume-bar">
      <a href="#top">← back to site</a>
      <span>
        <button type="button" data-print>print</button>
        ${r.pdf ? `<a href="${r.pdf}" target="_blank" rel="noopener">pdf</a>` : ''}
      </span>
    </div>

    <header>
      <div>
        <h1>${titleCase(PROFILE.name)}</h1>
        <p class="sub">Economics &amp; Data Science, University of Chicago</p>
      </div>
      <p class="contact">${links
        .map((l) => `<a href="${l.href}">${l.href.startsWith('mailto:') ? esc(PROFILE.email) : esc(l.href.replace(/^https?:\/\/(www\.)?/, ''))}</a>`)
        .join('')}<span>New York, NY</span></p>
    </header>

    <section>
      <h2>Experience</h2>
      <div class="entries">
        ${r.experience.map((e) => entry(esc(e.title), when(e.when), esc(e.role), e.detail ? esc(e.detail) : '')).join('')}
      </div>
    </section>

    <section>
      <h2>Projects</h2>
      <div class="entries">
        ${projects
          .map(({ p, s }) => {
            const link = p.links.find((l) => l.href);
            const year = real(s.meta) ? ((s.meta.match(/\d{4}(–\d{2,4})?/) ?? [''])[0] as string) : '';
            const text = [real(s.pitch) ? s.pitch : '', real(s.body) ? s.body : ''].filter(Boolean).join(' ');
            return entry(
              esc(p.title),
              p.status === 'in progress' ? 'in progress' : year,
              undefined,
              `${esc(text)}${link ? ` <a href="${link.href}">${esc(link.href.replace(/^https?:\/\/(www\.)?/, ''))}</a>` : ''}`,
            );
          })
          .join('')}
      </div>
    </section>

    <section>
      <h2>Education</h2>
      <div class="entries">
        ${r.education.map((e) => entry(esc(e.title), when(e.when), undefined, esc(e.detail))).join('')}
        <p class="plain"><b>Activities</b> · ${esc(r.activities)}</p>
      </div>
    </section>

    <section>
      <h2>Skills</h2>
      <div class="entries">
        <p class="plain"><b>Languages</b> · ${esc(r.skills)}</p>
        <p class="plain"><b>Interests</b> · ${esc(r.interests)}</p>
      </div>
    </section>`;

  root.querySelector('[data-print]')!.addEventListener('click', () => window.print());
  return root;
}

/** Recruiter mode is on while the URL hash is #resume. */
export const isResumeMode = () => location.hash === '#resume';
