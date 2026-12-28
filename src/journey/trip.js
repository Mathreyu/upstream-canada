/**
 * The canoe trip: one reach at a time, a card at each stop, mist and a counting year between stops.
 * The rules it follows are in steps.js, the words in data/stops.js and chapters/, the pictures in scenes.js.
 */
import { THREE, clock, LITE, makeView } from './view.js';
import { ICON, makeCanoe, mix, smooth, stickOn } from './kit.js';
import { makeReach } from './land.js';
import { drive, nextStep, safeDt, wordAt } from './steps.js';
import { hush, setMood, setSound, setThin, sfx, soundOn, startSound } from './sound.js';
import { STOPS } from '../data/stops.js';
import facts from '../data/facts.json';
import { STORY } from '../story.js';
import { endCard, firstCard, guessCard, laterCard } from '../ui/stopCards.js';
import { REACHES } from './scenes.js';

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const fact = (id) => facts.find((f) => f.id === id);
const icon = (k, w) => el('img', { alt: '', width: w, src: ICON[k]().toDataURL() });

/** Returns null when this device cannot draw 3D. onLost runs when the picture fails later. onText opens the text version. */
export function makeTrip({ onLost, onText }) {
  const canvas = $('#river'), box = $('#talk'), dialog = $('#case');
  const calm = new URLSearchParams(location.search).has('calm') ? { matches: true } : matchMedia('(prefers-reduced-motion:reduce)');
  const view = makeView(canvas); if (!view) return null;
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); onLost(); });

  const canoe = stickOn(makeCanoe(), STOPS.flatMap((s) => s.sticker ?? [])), cam = view.camera;
  const b = { s: 4, lat: 0, v: 0, vx: 0 };
  const eye = new THREE.Vector3(), aim = new THREE.Vector3(), E = new THREE.Vector3(), A = new THREE.Vector3();
  const got = new Set(), tiles = new Map(STOPS.filter((s) => s.floating).map((s) => [s, new Set()])), keysDown = new Set();
  let here = STOPS[0]; // the stop whose reach is drawn: step moves on while the mist still shows the old one
  let R, step = { phase: 'title', i: 0 }, time = 0, stroke = 0, lift = 0, slide = 0, hold = 0, paused = false, fast = false, snap = true, raf = 0, last = 0;

  /* ---------- places ---------- */
  function enter(i, at = 0) {
    if (R) { R.scene.remove(canoe); R.free(); }
    here = STOPS[i]; R = makeReach(REACHES[here.reach]); R.scene.add(canoe); canoe.userData.lamp.intensity = R.lamp;
    Object.assign(b, { s: at, lat: 0, v: 0, vx: 0 }); snap = true; fast = false; paused = false; showPause();
    $('#year').textContent = STOPS[i].year; $('#place').textContent = STOPS[i].place; setMood(STOPS[i].reach); setThin(false); bag();
  }
  const phase = (p) => { document.body.dataset.phase = p; };
  function next() { step = nextStep(step, STOPS); ({ travel, guess, first, second, third, leave, mist, end })[step.phase]?.(); }

  /* ---------- cards ---------- */
  function show(node, name) {
    box.replaceChildren(node); box.hidden = false; box.scrollTop = 0; box.setAttribute('aria-label', name); node.querySelector('h2')?.focus({ preventScroll: true }); more();
  }
  /** Says so when part of a card is still below the button. */
  function more() { box.classList.toggle('more', box.scrollHeight - box.clientHeight - box.scrollTop > 12); }
  box.addEventListener('scroll', more, { passive: true }); addEventListener('resize', more);
  const close = () => { box.hidden = true; box.replaceChildren(); };
  let answer = null;
  function travel() { close(); phase('travel'); canvas.focus({ preventScroll: true }); const f = STOPS[step.i].floating; if (f?.toast && b.s < f.items[0].s && !calm.matches) toast(f.toast); }
  function guess() { phase('stop'); b.v = 0; const stop = STOPS[step.i]; show(guessCard(stop, (v) => { answer = v; sfx.reveal(); next(); }), 'Guess'); }
  /** Every card after the guess. The last one of a stop gives its sticker; on a quiet stop it thins the music. */
  function card(n) {
    const stop = STOPS[step.i], f = fact(stop.factIds[n]), final = n === stop.factIds.length - 1;
    const on = () => { if (final && stop.sticker) stick(stop.sticker); else sfx.tap(); next(); };
    if (stop.quiet && (final || !stop.guess)) setThin(true);
    if (n === 0) { if (!stop.guess) { phase('stop'); b.v = 0; answer = null; } show(firstCard(stop, answer, f, on), 'Answer'); } else { const line = [stop.second, stop.third][n - 1]; show(laterCard(stop, n, f, on), line); }
  }
  const first = () => card(0), second = () => card(1), third = () => card(2);
  function stick(k) { got.add(k); canoe.userData.stickers[k].visible = true; sfx.stick(); bag(); }
  let away = 0;
  function leave() { close(); phase('leave'); away = 0; canvas.focus({ preventScroll: true }); if (calm.matches) next(); }
  function mist() { roll(STOPS[step.i].year, step.i + 1, next); }
  function end() {
    phase('stop'); const { chapter, year } = STOPS[step.i], start = STOPS.findIndex((s) => s.chapter === chapter), to = (i) => { step = { phase: 'mist', i: i - 1 }; roll(year, i, next); };
    show(endCard({ chapter, stops: STOPS.filter((s) => s.chapter === chapter + 1), onNext: () => { sfx.tap(); next(); }, onAgain: () => to(start), onStart: () => to(0), onText }), `End of chapter ${chapter}`);
  }

  /** Mist closes, the year counts over, the next reach is built behind it, and the mist opens again. */
  function roll(from, to, then, at = 0) {
    close(); phase('mist'); const m = $('#mist'), o = $('#count'); m.classList.add('on'); sfx.mist(); o.textContent = from;
    const t0 = performance.now(), ms = calm.matches ? 200 : 1500;
    const count = () => {
      const k = Math.max(0, Math.min(1, (performance.now() - t0 - 400) / ms)); o.textContent = Math.round(mix(from, STOPS[to].year, smooth(0, 1, k)));
      if (k < 1) return void requestAnimationFrame(count);
      guard(() => enter(to, at)); setTimeout(() => { m.classList.remove('on'); then(); }, 350);
    };
    count();
  }
  function toast(...kids) { const p = el('p', {}, ...kids); $('#toasts').replaceChildren(p); clearTimeout(toast.k); toast.k = setTimeout(() => p.remove(), 3400); }

  /* ---------- the suitcase ---------- */
  const kinds = STOPS.filter((x) => x.sticker);
  /** The bar shows the stickers of the chapter you are in, so it stays narrow. The suitcase shows them all. */
  function bag() { $('#stickers').replaceChildren(...kinds.filter((x) => x.chapter === here.chapter).map((x) => (got.has(x.sticker) ? icon(x.sticker, 22) : el('i')))); $('#bag').setAttribute('aria-label', `Open my suitcase: ${got.size} of ${kinds.length} stickers`); }
  function openCase() {
    const stickers = kinds.map((x) => el('figure', {}, got.has(x.sticker) ? icon(x.sticker, 84) : el('i'), el('figcaption', { textContent: got.has(x.sticker) ? String(x.year) : 'Not yet' })));
    const lists = [...tiles].flatMap(([{ floating: f }, taken]) => {
      const found = f.items.filter((_, i) => taken.has(i));
      return [
        el('h3', { textContent: `${f.title} (${found.length} of ${f.items.length})` }),
        found.length ? el('ul', { className: 'words' }, ...found.map((w) => el('li', {}, icon(w.icon, 32), el('span', {}, el('b', { textContent: w.word }), ` ${w.means}`)))) : el('p', { textContent: f.none }),
        el('p', { className: 'small' }, `${f.note}Source: `, el('a', { href: f.source.url, target: '_blank', rel: 'noopener', textContent: f.source.name })),
      ];
    });
    const jump = (x, i) => { const twin = STOPS.some((o) => o !== x && o.year === x.year); const y = el('button', { type: 'button', textContent: twin ? `${x.year}, ${x.place}` : x.year }); y.setAttribute('aria-label', `Go to ${x.year}, ${x.place}`); y.onclick = () => { dialog.close(); goTo(i); }; return y; };
    const jumps = [...new Set(STOPS.map((x) => x.chapter))].flatMap((n) => [el('h4', { textContent: `Chapter ${n}: ${STORY.chapters[n - 1].title}` }), el('div', { className: 'picks' }, ...STOPS.map((x, i) => [x, i]).filter(([x]) => x.chapter === n).map(([x, i]) => jump(x, i)))]);
    dialog.replaceChildren(
      el('div', { className: 'top' }, el('h2', { textContent: 'My suitcase', tabIndex: -1 }), el('button', { type: 'button', className: 'link', textContent: 'Close', onclick: () => dialog.close() })), el('div', { className: 'case' }, ...stickers),
      ...lists, el('h3', { textContent: 'Go to a stop' }), ...jumps,
      el('div', { className: 'row' }, el('button', { type: 'button', className: 'go', textContent: 'Close', onclick: () => dialog.close() }), el('button', { type: 'button', className: 'link', textContent: 'Read it as text', onclick: () => { dialog.close(); onText(); } })),
    );
    dialog.showModal(); dialog.querySelector('h2').focus();
  }
  function goTo(i) { if (step.phase === 'mist') return; const from = STOPS[Math.max(0, step.i)].year; step = { phase: 'mist', i: i - 1 }; roll(from, i, next, REACHES[STOPS[i].reach].stop - 14); }

  /* ---------- controls ---------- */
  const DIR = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 };
  const showPause = () => { const p = $('#pause'); p.textContent = paused ? 'Paddle' : 'Rest'; };
  const rest = (p) => { paused = p; showPause(); };
  addEventListener('keydown', (e) => {
    if (step.phase !== 'travel' || dialog.open || document.body.dataset.view !== 'river' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (DIR[e.key]) { if (!e.repeat) b.vx += DIR[e.key] * 3; keysDown.add(e.key); e.preventDefault(); } // even a quick tap moves the canoe a little
    if (e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); rest(!paused); }
  });
  addEventListener('keyup', (e) => keysDown.delete(e.key)); addEventListener('blur', () => { keysDown.clear(); hold = 0; });
  const drag = (e) => { hold = Math.max(-1, Math.min(1, (e.clientX / innerWidth - 0.5) * 3.2)); };
  canvas.addEventListener('pointerdown', (e) => { canvas.setPointerCapture(e.pointerId); drag(e); canvas.onpointermove = drag; });
  for (const n of ['pointerup', 'pointercancel']) canvas.addEventListener(n, () => { hold = 0; canvas.onpointermove = null; });
  const showSound = () => { $('#sound').textContent = soundOn() ? 'Sound on' : 'Sound off'; };
  $('#pause').onclick = () => rest(!paused);
  $('#fast').onclick = () => { fast = true; rest(false); sfx.tap(); };
  $('#sound').onclick = () => { startSound(); setSound(!soundOn()); showSound(); };
  $('#bag').onclick = openCase;
  showSound();

  /* ---------- each frame ---------- */
  const short = () => innerHeight <= 500 && innerWidth > innerHeight;
  function camera(dt, x, z) {
    const tall = innerWidth < innerHeight, { from, look } = (tall && R.tall) || R.view, p = document.body.dataset.phase;
    if (p === 'stop') { E.set(x + from[0], from[1], z + from[2] * (tall ? 1.25 : 1)); A.set(x + look[0], look[1], z + look[2]); }
    else if (p === 'title') { const k = Math.sin(time * 0.16) * 1.4; E.set(x + (tall ? 1.6 : 3.6) + k * (tall ? 0.4 : 1), 2.7, z + (tall ? 11 : 9.2)); A.set(x + (tall ? 0.6 : -0.6), 2.9, z - 12); }
    else { E.set(mix(R.c(b.s) + b.lat * 0.8, x, 0.3), 5.4, z + (tall ? 12.5 : 10.4)); A.set(R.c(b.s + 14) + b.lat * 0.45, 1.5, z - 13); }
    const k = snap || calm.matches ? 1 : 1 - Math.exp(-dt * (p === 'stop' ? 1.7 : 3.2)); eye.lerp(E, k); aim.lerp(A, k); snap = false;
    cam.position.copy(eye); cam.position.y = Math.max(eye.y, R.height(eye.x, -eye.z) + 1.6); cam.lookAt(aim);
    const open = !box.hidden, ease = calm.matches ? 1 : Math.min(1, dt * 3);
    lift += ((open && !short() ? (tall ? 0.24 : 0.17) : 0) - lift) * ease; slide += ((open && short() ? 0.25 : 0) - slide) * ease;
  }
  function tick(dt) {
    if (!calm.matches) time += dt; clock.value = time;
    const on = step.phase === 'travel', dir = hold || Math.max(-1, Math.min(1, [...keysDown].reduce((a, k) => a + DIR[k], 0)));
    const speed = step.phase === 'title' ? 0.9 : step.phase === 'leave' ? 7 : 0;
    const there = drive(b, { go: on && !paused, goal: R.stop, dir, fast, speed, room: R.w(b.s) - 2.1, side: R.side, calm: calm.matches }, dt);
    if (step.phase === 'title' && b.s > 26) b.s = 26;
    if (step.phase === 'leave' && (away += dt) > 3) next(); else if (there && on && !paused) next();

    const x = R.c(b.s) + b.lat, z = -b.s, turn = (R.c(b.s + 2) - R.c(b.s - 2)) / 4 + b.vx * 0.045;
    canoe.position.set(x, 0.12 + Math.sin(time * 1.7) * 0.05, z); canoe.rotation.set(Math.sin(time * 1.1) * 0.012, -turn, -b.vx * 0.018 + Math.sin(time * 1.3) * 0.022);
    if (b.v > 1) { const p = stroke; stroke += dt * (fast ? 7 : 4.6); if (Math.floor(p / 6.283) !== Math.floor(stroke / 6.283)) sfx.paddle(); }
    const arm = canoe.userData.arm; arm.rotation.x = b.v > 1 ? Math.sin(stroke) * 0.55 : 0.5; arm.position.y = 0.72 + (b.v > 1 ? Math.max(0, Math.cos(stroke)) * 0.28 : 0.2);
    R.water.boat.value.set(x, z, -turn, smooth(0.8, 4, b.v));
    if (R.tiles) {
      const { items } = here.floating, taken = tiles.get(here), i = on ? wordAt(items, taken, b) : -1;
      if (i >= 0) { const w = items[i]; taken.add(i); sfx.word(taken.size - 1); toast(icon(w.icon, 40), el('span', {}, el('b', { textContent: w.word }), el('br'), w.means)); }
      R.tiles.forEach((t, k) => { t.visible = !taken.has(k); });
    }
    camera(dt, x, z);
    const ax = Math.round(x / 2) * 2, az = Math.round((z - 9) / 2) * 2; R.sun.target.position.set(ax, 0, az); R.sun.position.copy(R.sun.target.position).addScaledVector(R.sunAt, 3);
    for (const p of R.people) { p.rotation.y = Math.atan2(cam.position.x - p.position.x, cam.position.z - p.position.z); p.position.y = p.userData.y + Math.max(0, Math.sin(time * 2.2 + p.position.x * 3)) * 0.05; }
    for (const u of R.updates) u(time, cam.position, dt);
    view.draw(R, lift, aim, slide); $('#bar').style.width = `${Math.min(100, (b.s / R.stop) * 100)}%`;
  }
  const guard = (fn) => { try { fn(); } catch (e) { console.error(e); stop(); onLost(); } };
  function frame(now) {
    raf = requestAnimationFrame(frame); const ms = now - last; if (ms >= 0 && ms < 14) return; last = now; view.watch(ms);
    if (!dialog.open) guard(() => tick(safeDt(ms)));
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; hush(true); }
  function run() { if (raf) return; hush(false); last = performance.now(); raf = requestAnimationFrame(frame); }
  const size = () => { view.size(innerWidth, innerHeight); snap = true; };
  addEventListener('resize', size); document.addEventListener('visibilitychange', () => hush(document.hidden || !raf));

  enter(0, 6); size(); phase('title');
  if (import.meta.env.DEV) window.__trip = { tick, b, goTo, next, reaches: STOPS.map((s) => s.reach), stopAt: () => R.stop, get: () => ({ ...step, s: b.s, lat: b.lat, dom: document.body.dataset.phase, level: view.level, px: view.px, lite: LITE, calls: view.gl.info.render.calls, tris: view.gl.info.render.triangles, mem: { ...view.gl.info.memory } }) };
  return {
    run, stop,
    start() { startSound(); setMood(STOPS[0].reach); sfx.stick(); next(); toast('Your canoe paddles by itself. Steer to pick up the words.'); },
  };
}
