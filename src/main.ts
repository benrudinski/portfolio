import * as THREE from 'three';
import './style.css';
import { PARTICLE_COUNT } from './content';
import { ParticleMorph, type MorphTarget } from './morph/ParticleMorph';
import { buildPage, type Step } from './page';
import { buildProjectNav } from './projectNav';
import { buildResume, isResumeMode } from './resume';
import { ParticleTyper } from './particles/typer';
import { Backdrop } from './particles/backdrop';
import { galaxyShape } from './shapes/galaxy';
import { imageShape } from './shapes/image';
import { sortForMorph } from './shapes/util';

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const TYPER_COUNT = matchMedia('(pointer: coarse)').matches ? 9000 : 16000;

/** Builds the particle target for one figure step (design space: 16 × 9 around 0). */
async function buildTarget(step: Step, n: number, seed: number): Promise<MorphTarget> {
  let positions: Float32Array;
  let colors: Float32Array | undefined;
  if (step.galaxy) ({ positions, colors } = galaxyShape(n));
  else if (step.fig.kind === 'image' && step.fig.src) ({ positions, colors } = await imageShape(step.fig.src, n, step.fig.width ?? 14, 11, step.fig.width ? 'photo' : 'ui'));
  else if (step.fig.kind === 'custom' && step.fig.sequence) ({ positions, colors } = step.fig.sequence(n, 0).frames[0]);
  else if (step.fig.kind === 'custom' && step.fig.make) ({ positions, colors } = step.fig.make(n));
  else positions = step.shape!(n);
  const [pos, col] = step.fig.keepOrder ? [positions, colors] : sortForMorph(positions, seed, colors);
  const base = new THREE.Color(step.color);
  const c = col ?? new Float32Array(n * 3).map((_, k) => [base.r, base.g, base.b][k % 3]);
  if (step.galaxy) for (let k = 0; k < c.length; k++) c[k] *= 0.7;
  return { positions: pos, colors: c };
}

async function main() {
  const page = buildPage(document.getElementById('page')!);
  document.body.append(buildResume());

  // Recruiter mode (#resume): plain résumé, no WebGL. Leaving it (any other link) starts the particles.
  const applyMode = () => {
    const on = isResumeMode();
    document.documentElement.classList.toggle('simple', on);
    if (on) window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', applyMode);
  applyMode();
  if (isResumeMode()) {
    await new Promise<void>((res) => {
      const check = () => !isResumeMode() && (window.removeEventListener('hashchange', check), res());
      window.addEventListener('hashchange', check);
    });
  }
  await document.fonts.ready;

  // ── renderer: one fixed full-screen canvas, world units = CSS px ─────────────
  const canvas = document.getElementById('scene') as HTMLCanvasElement;
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: false, alpha: true, powerPreference: 'high-performance' });
  const scene = new THREE.Scene();
  const camera = new THREE.OrthographicCamera(0, 1, 0, -1, -10, 10);

  const backdrop = new Backdrop(matchMedia('(pointer: coarse)').matches ? 2500 : 4500);
  scene.add(backdrop.points);
  const typer = new ParticleTyper(TYPER_COUNT);
  scene.add(typer.points);
  typer.onTake = (h) => h.classList.remove('solid');
  typer.onRelease = (h) => h.classList.add('solid');

  const n = PARTICLE_COUNT;
  const targets = await Promise.all(page.steps.map((s, i) => buildTarget(s, n, 10 + i)));
  const scatter = new Float32Array(n * 3).map((_, k) => (k % 3 === 2 ? 0 : (Math.random() - 0.5) * (k % 3 === 0 ? 30 : 18)));
  const figure = new ParticleMorph(targets, n, { from: scatter, delay: 0, duration: 1.6 });
  scene.add(figure.points);

  function resize() {
    const w = document.documentElement.clientWidth; // excludes the scrollbar, like the canvas
    const h = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio, 2);
    renderer.setPixelRatio(dpr);
    renderer.setSize(w, h, false);
    camera.right = w;
    camera.bottom = -h;
    camera.updateProjectionMatrix();
    typer.uniforms.uView.value.set(w, h);
    backdrop.uniforms.uView.value.set(w, h);
    backdrop.uniforms.uPixelRatio.value = dpr;
    typer.uniforms.uPixelRatio.value = dpr;
    figure.uniforms.uPixelRatio.value = dpr;
    typer.invalidate();
  }
  window.addEventListener('resize', resize);
  resize();

  // ── input ────────────────────────────────────────────────────────────────────
  const both = [typer.uniforms, figure.uniforms];
  let now = performance.now() / 1000;
  window.addEventListener('click', (e) => {
    if ((e.target as Element).closest('a, button')) return;
    for (const u of both) {
      u.uShockCenter.value.set(e.clientX, -e.clientY);
      u.uShockR.value = 230;
      u.uShockStart.value = now;
    }
  });

  // jumping between projects: the figure bursts outward from its centre, then reforms
  // into the next project as the page glides there
  const projectNav = buildProjectNav(page.nav, page.work, () => {
    const fu = figure.uniforms;
    fu.uShockCenter.value.copy(fu.uOrigin.value);
    fu.uShockR.value = 420;
    fu.uShockStart.value = now;
  });

  const pointer = { x: 0, y: 0, active: false, speed: 0 };
  let last = { x: 0, y: 0, t: 0 };
  window.addEventListener('pointermove', (e) => {
    const t = performance.now() / 1000;
    const v = Math.hypot(e.clientX - last.x, e.clientY - last.y) / Math.max(t - last.t, 1 / 240);
    if (t - last.t < 0.1) pointer.speed = Math.max(pointer.speed, Math.min(1, v / 900));
    last = { x: e.clientX, y: e.clientY, t };
    Object.assign(pointer, { x: e.clientX, y: e.clientY, active: e.pointerType === 'mouse' });
  });
  document.documentElement.addEventListener('pointerleave', () => (pointer.active = false));

  // ── which heading is being typed, which figure is showing ─────────────────────
  function activeHeading(H: number) {
    let best: HTMLElement | null = null;
    let bestD = Infinity;
    for (const h of page.headings) {
      const r = h.getBoundingClientRect();
      if (r.bottom < 0) {
        h.classList.add('solid'); // scrolled past without being typed
        continue;
      }
      if (r.top > H * 0.78) continue;
      const d = Math.abs(r.top - H * 0.28);
      if (d < bestD) {
        bestD = d;
        best = h;
      }
    }
    return best;
  }

  function activeStep(H: number) {
    let idx = -1;
    page.steps.forEach((s, i) => {
      const t = s.trigger.getBoundingClientRect();
      const sec = s.section.getBoundingClientRect();
      // how far through its article the reader is (0 at the top, 1 at the bottom)
      const read = (H * 0.5 - t.top) / Math.max(1, t.height);
      const reached = s.frac ? read >= s.frac : t.top < H * s.at;
      if (reached && sec.bottom > H * 0.35 && sec.top < H * 0.75) idx = i;
    });
    return idx;
  }

  const slotCentre = (slot: HTMLElement) => {
    const r = slot.getBoundingClientRect();
    return { x: r.left + r.width / 2, y: -(r.top + r.height / 2), unit: Math.min(r.width / 17, r.height / 10) };
  };

  let shownStep = 0;
  type Seq = { make: NonNullable<Step['fig']['sequence']>; run: number; idx: number; frames: MorphTarget[]; holds: number[]; next: number };
  let seq: Seq | null = null;
  let fromSlot: HTMLElement = page.steps[0].slot;
  let slotT0 = -10;
  let alpha = 0;
  let captionStep = -1;
  let prev = now;
  const mouse = new THREE.Vector2(1e5, 1e5);
  const root = document.documentElement;
  const bg = new THREE.Color(page.tinted[0].dataset.bg!);
  const bgTarget = new THREE.Color();
  const wash = new THREE.Color('#f6e7d7');
  const washTarget = new THREE.Color();
  let washX = 18;
  let washY = 12;

  function frame(ms: number) {
    now = ms / 1000;
    const dt = Math.min(now - prev, 0.1);
    prev = now;
    const H = window.innerHeight;
    if (document.documentElement.classList.contains('simple')) {
      requestAnimationFrame(frame); // recruiter mode: draw nothing
      return;
    }

    // background: the tint of whatever section (or project) is at the middle of the screen
    let cur = page.tinted[0];
    let curIdx = 0;
    page.tinted.forEach((t, i) => {
      const r = t.getBoundingClientRect();
      if (r.top <= H / 2 && r.bottom >= H / 2) [cur, curIdx] = [t, i];
    });
    bgTarget.set(cur.dataset.bg!);
    const kb = 1 - Math.exp(-dt * 2.5);
    bg.lerp(bgTarget, kb);
    root.style.setProperty('--bg-live', `#${bg.getHexString()}`);
    // a soft wash of the section's colour, drifting to the other side for each new section
    washTarget.set(cur.dataset.accent ?? '#f6e7d7');
    wash.lerp(washTarget, kb);
    washX += ((curIdx % 2 ? 82 : 18) - washX) * kb;
    washY += ((curIdx % 3) * 22 + 12 - washY) * kb;
    root.style.setProperty('--wash', `rgba(${(wash.r * 255) | 0},${(wash.g * 255) | 0},${(wash.b * 255) | 0},0.16)`);
    root.style.setProperty('--wash-x', `${washX.toFixed(1)}%`);
    root.style.setProperty('--wash-y', `${washY.toFixed(1)}%`);
    backdrop.set(cur.dataset.pattern, cur.dataset.accent);
    backdrop.update(now, dt);

    // typing
    const head = activeHeading(H);
    typer.focus(head);
    const hr = head?.getBoundingClientRect();
    if (hr) backdrop.uniforms.uClear2.value.set(hr.left + hr.width / 2, hr.top + hr.height / 2, hr.width / 2 + 20, hr.height / 2 + 12);
    else backdrop.uniforms.uClear2.value.set(0, 0, 0, 0);
    typer.update(now, dt, window.scrollY);

    // figure
    const a = activeStep(H);
    if (a >= 0 && a !== shownStep) {
      if (page.steps[a].slot !== page.steps[shownStep].slot) {
        fromSlot = page.steps[shownStep].slot;
        slotT0 = now;
      }
      shownStep = a;
      figure.setTarget(a);
      const sq = page.steps[a].fig.sequence;
      seq = sq ? { make: sq, run: 0, idx: 0, ...sq(n, 0), next: now + 1.6 } : null;
      if (seq) seq.next += seq.holds[0];
      // sharp text overlays belong to one scene each
      document.querySelectorAll<HTMLElement>('.fig-overlay').forEach((o) => o.classList.toggle('on', Number(o.dataset.step) === a));
    }
    alpha += ((a >= 0 ? 1 : 0) - alpha) * (1 - Math.exp(-dt * 4));
    const to = slotCentre(page.steps[shownStep].slot);
    // keep the background pattern out of the figure's area
    const sr = page.steps[shownStep].slot.getBoundingClientRect();
    backdrop.uniforms.uClear.value.set(sr.left + sr.width / 2, sr.top + sr.height / 2, sr.width / 2, sr.height / 2);
    backdrop.uniforms.uClearAmt.value = alpha;
    const k = ease(Math.min(1, (now - slotT0) / 1.1));
    const from = k < 1 ? slotCentre(fromSlot) : to;
    const fu = figure.uniforms;
    fu.uOrigin.value.set(from.x + (to.x - from.x) * k, from.y + (to.y - from.y) * k);
    fu.uPxPerUnit.value = from.unit + (to.unit - from.unit) * k;
    // the portrait needs bigger, brighter dots to read as a face
    const photo = !!page.steps[shownStep].fig.width;
    fu.uSize.value += ((photo ? 3.6 : 2.1) - fu.uSize.value) * (1 - Math.exp(-dt * 3));
    fu.uBrightness.value = (photo ? 1.05 : 0.85) * alpha;
    // animated scenes: step through their frames (a new run each loop), with a calm morph
    if (seq && now >= seq.next) {
      seq.idx++;
      if (seq.idx >= seq.frames.length) {
        seq.run++;
        Object.assign(seq, seq.make(n, seq.run), { idx: 0 });
      }
      const dur = seq.idx === 0 ? 1.2 : 0.8;
      figure.play(seq.frames[seq.idx], dur);
      seq.next = now + dur + seq.holds[seq.idx];
    }
    fu.uAmp.value = seq ? 0.35 : 1.8; // a big scatter between shapes, a light one inside a scene
    figure.update(now);

    const cap = page.steps[a]?.caption;
    if (a >= 0 && a !== captionStep && cap) {
      captionStep = a;
      cap.classList.remove('in');
      void cap.offsetWidth;
      cap.textContent = page.steps[a].fig.caption;
      cap.classList.add('in');
    }

    for (const w of page.walkthroughs) w.update(H);
    projectNav.update(H);

    // cursor
    if (pointer.active) mouse.lerp(new THREE.Vector2(pointer.x, -pointer.y), 1 - Math.exp(-dt * 18));
    const want = pointer.active ? pointer.speed : 0;
    for (const u of both) {
      u.uMouse.value.copy(mouse);
      u.uMouseStrength.value += (want - u.uMouseStrength.value) * (want > u.uMouseStrength.value ? 1 - Math.exp(-dt * 14) : 1 - Math.exp(-dt * 2.2));
    }
    figure.uniforms.uRepelR.value = 95;
    pointer.speed *= Math.exp(-dt * 5);

    renderer.render(scene, camera);
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
}

main();
