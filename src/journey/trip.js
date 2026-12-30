/**
 * The canoe trip: one reach at a time, a card at each stop, mist and a counting year between stops.
 * The rules it follows are in steps.js, the words in data/stops.js and chapters/, the two routes in data/route.js, the pictures in scenes.js, the cards at the end in ui/ending.js.
 */
import { THREE, clock, LITE, makeView } from './view.js';
import { ICON, answerTiles, makeCanoe, mix, smooth, stickOn } from './kit.js';
import { makeReach } from './land.js';
import { READING, calmEnough } from './pace.js';
import { EARLIER, LANES, SETTLE, answersAt, askAt, drive, laneOf, nextStep, safeDt, startAt, steerHint, steers, waitAt, wordAt } from './steps.js';
import { hush, setMood, setSound, setThin, sfx, soundOn, startSound } from './sound.js';
import { STOPS } from '../data/stops.js';
import { lengthOf, tripOf } from '../data/route.js';
import facts from '../data/facts.json';
import { STORY } from '../story.js';
import { clear, empty, furthest, load, save } from './progress.js';
import { chapterStart, endCard, firstCard, guessCard, laterCard } from '../ui/stopCards.js';
import { afterCard, arrival, bagCard, recap, recapCard } from '../ui/ending.js';
import { REACHES } from './scenes.js';
import closing from './reaches/closing.js';
import { addMoment } from './moments.js';

const $ = (s) => document.querySelector(s);
const el = (tag, props = {}, ...kids) => { const n = Object.assign(document.createElement(tag), props); n.append(...kids); return n; };
const fact = (id) => facts.find((f) => f.id === id);
/** The river at the end of the trip. It is no stop: it has no year and no fact. */
const CLOSING = { reach: 'closing', year: 'Today', place: 'A river in our time', chapter: 0 };
const icon = (k, w) => el('img', { alt: '', width: w, height: w, decoding: 'sync', src: ICON[k]().toDataURL() }); // sync: Safari otherwise shows a new sign before its picture

/** Returns null when this device cannot draw 3D. onLost runs when the picture fails later. onText opens the text version. */
export function makeTrip({ onLost, onText }) {
  const canvas = $('#river'), box = $('#talk'), dialog = $('#case');
  const calm = new URLSearchParams(location.search).has('calm') ? { matches: true } : matchMedia('(prefers-reduced-motion:reduce)');
  const view = makeView(canvas); if (!view) return null;
  canvas.addEventListener('webglcontextlost', (e) => { e.preventDefault(); stop(); onLost(); });

  const canoe = stickOn(makeCanoe(), STOPS.flatMap((s) => s.sticker ?? [])), cam = view.camera;
  const b = { s: 4, lat: 0, v: 0, vx: 0 };
  const eye = new THREE.Vector3(), aim = new THREE.Vector3(), E = new THREE.Vector3(), A = new THREE.Vector3();
  const saved = load(STOPS), tiles = new Map(STOPS.filter((s) => s.floating).map((s) => [s.reach, new Set()])), floats = (reach) => STOPS.find((s) => s.reach === reach).floating, keysDown = new Set();
  const got = new Set(), guesses = new Map(saved.guesses); // guesses: reach → the answer chosen, or null when skipped
  for (const s of STOPS) if (saved.stickers.has(s.reach)) { got.add(s.sticker); canoe.userData.stickers[s.sticker].visible = true; }
  for (const [reach, taken] of tiles) floats(reach).items.forEach((w, i) => { if (saved.tiles.get(reach)?.has(w.word)) taken.add(i); });
  let { route, ended, reach: reached } = saved, stops = tripOf(route, STOPS, reached), riding = false, introduce = null; // stops: the trip being travelled. introduce: words that go on the next card, when there is no stretch to show them on
  const keep = () => save({ route, ended, reach: reached, stickers: new Set(STOPS.filter((s) => got.has(s.sticker)).map((s) => s.reach)), tiles: new Map([...tiles].filter(([, t]) => t.size).map(([k, t]) => [k, new Set([...t].map((i) => floats(k).items[i].word))])), guesses }, STOPS);
  const arrived = (i) => { reached = furthest(STOPS, reached, STOPS.findIndex((s) => s.reach === stops[i].reach)); keep(); };
  const uncaption = () => $('#intro').replaceChildren();
  let here = stops[0]; // the stop whose reach is drawn: step moves on while the mist still shows the old one
  let R, step = { phase: 'title', i: 0 }, time = 0, stroke = 0, lift = 0, slide = 0, hold = 0, paused = false, fast = false, snap = true, raf = 0, last = 0, from = 0;
  let ask = null; // while a question floats on the river: { gates, lane, moved, held, pick }. pick: the chosen lane, or null for "show me"; undefined until then

  /* ---------- places ---------- */
  /** i: the stop, or -1 for the river at the end. */
  function enter(i, at = 0) {
    if (R) { R.scene.remove(canoe); R.free(view.keep); }
    here = stops[i] ?? CLOSING; $('#hud').classList.toggle('last', i < 0); R = makeReach(REACHES[here.reach] ?? closing); if (!calm.matches) addMoment(here.reach, R); R.scene.add(canoe); canoe.userData.lamp.intensity = R.lamp;
    ask = null; from = at; Object.assign(b, { s: at, lat: 0, v: 0, vx: 0 }); snap = true; fast = false; paused = false; showPause();
    $('#year').textContent = here.year; $('#place').textContent = here.place; setMood(here.reach); setThin(false); bag();
    if (riding && i >= 0) arrived(i);
  }
  let since = 0; // when the current phase began
  const phase = (p) => { if (document.body.dataset.phase !== p) since = performance.now(); document.body.dataset.phase = p; };
  function next() { step = nextStep(step, stops, !calm.matches, { light: route === 'short', recap: guesses.size > 0 }); ({ travel, ask: question, guess, first, second, third, leave, mist, end, close: toEnd, arrive, bag: bagged, recap: recapped, after })[step.phase]?.(); }

  /* ---------- cards ---------- */
  function show(node, name) {
    uncaption(); if (introduce) { node.prepend(el('div', { id: 'chapter-start' }, ...introduce)); node.querySelector('h2').setAttribute('aria-describedby', 'chapter-start'); introduce = null; }
    box.replaceChildren(node); box.hidden = false; box.scrollTop = 0; box.setAttribute('aria-label', name); node.querySelector('h2')?.focus({ preventScroll: true }); more();
  }
  /** Says so when part of a card is still below the button. */
  function more() { box.classList.toggle('more', box.scrollHeight - box.clientHeight - box.scrollTop > 12); }
  box.addEventListener('scroll', more, { passive: true }); addEventListener('resize', more);
  const close = () => { box.hidden = true; box.replaceChildren(); };
  let answer = null;
  function travel() { close(); phase('travel'); canvas.focus({ preventScroll: true }); const f = stops[step.i].floating; if (f?.toast && b.s < f.items[0].s && !calm.matches) toast(f.toast); }
  function guess() { phase('stop'); b.v = 0; show(guessCard(stops[step.i], (v) => { guessed(v); sfx.reveal(); next(); }), 'Guess'); arrived(step.i); }
  function guessed(v) { answer = v; guesses.set(stops[step.i].reach, v); keep(); }
  /** The question on the water: the canoe waits in front of three answers until the visitor steers into one, or presses one. */
  function question() {
    phase('ask'); const stop = stops[step.i]; ask = { gates: answerTiles(R, answersAt(R.stop), LANES), lane: 1, moved: false, held: 0, pick: undefined };
    show(guessCard(stop, choose, { steer: true }), 'Guess'); arrived(step.i); ask.up = box.offsetHeight > innerHeight * 0.55; // a tall card: lift the picture so the canoe stays in sight
  }
  function choose(v) { if (!ask || ask.pick !== undefined) return; ask.pick = v; ask.held = 0; guessed(v); close(); canvas.focus({ preventScroll: true }); if (v === null) ask.gates.forEach((g) => { g.visible = false; }); else { ask.lane = v; sfx.word(v); } }
  /** One frame of the question. Returns true when the canoe is at the stop. */
  function answering(dt, dir, room) {
    const gate = answersAt(R.stop), wait = waitAt(R.stop), done = ask.pick !== undefined;
    if (done) {
      const to = ask.pick === null || b.s > gate ? 0 : Math.max(-1, Math.min(1, (LANES[ask.pick] - b.lat) * 0.8));
      if (b.s > gate - 0.6 && ask.gates[0].visible) { ask.gates.forEach((g) => { g.visible = false; }); sfx.reveal(); }
      return drive(b, { go: true, goal: R.stop, dir: to, fast: ask.pick === null, room, side: R.side, free: b.s < gate }, dt);
    }
    drive(b, { go: true, goal: wait, dir, room, free: true }, dt); b.lat = Math.max(-5.2, Math.min(5.2, b.lat));
    if (dir) { ask.moved = true; ask.held = 0; } else if (ask.moved && b.s > wait - 2) ask.held += dt;
    const lane = laneOf(b.lat); if (lane !== ask.lane) { ask.lane = lane; ask.held = 0; if (ask.moved) sfx.tap(); }
    box.querySelectorAll('[data-pick]').forEach((n, i) => { const mine = ask.moved && i === ask.lane; n.classList.toggle('ahead', mine); n.style.setProperty('--fill', mine ? Math.min(1, ask.held / SETTLE) : 0); });
    if (ask.held >= SETTLE) choose(ask.lane);
    return false;
  }
  /** Every card after the guess. The last one of a stop gives its sticker; on a quiet stop it thins the music. */
  function card(n) {
    const stop = stops[step.i], f = fact(stop.factIds[n]), final = n === stop.factIds.length - 1;
    const on = () => { if (final && stop.sticker) stick(stop.sticker); else sfx.tap(); next(); };
    if (stop.quiet && (final || !stop.guess)) setThin(true);
    if (n === 0) { ask = null; phase('stop'); b.v = 0; if (!stop.guess) answer = null; show(firstCard(stop, answer, f, on), 'Answer'); arrived(step.i); } else { const line = [stop.second, stop.third][n - 1]; show(laterCard(stop, n, f, on), line); }
  }
  const first = () => card(0), second = () => card(1), third = () => card(2);
  function stick(k) { got.add(k); canoe.userData.stickers[k].visible = true; sfx.stick(); bag(); keep(); }
  let away = 0, rested = 0; // seconds since the canoe paddled off, or came to rest at the end
  function leave() { close(); phase('leave'); away = 0; canvas.focus({ preventScroll: true }); if (calm.matches) next(); }
  function mist() { const from = stops[step.i], to = stops[step.i + 1], fresh = route === 'short' && to.chapter !== from.chapter; roll(from.year, step.i + 1, next, { at: setOff(step.i + 1) - (fresh && steers(to) ? EARLIER : 0), line: fresh ? chapterStart(to.chapter) : null }); }
  function end() {
    phase('stop'); const { chapter, year } = stops[step.i], start = stops.findIndex((s) => s.chapter === chapter);
    show(endCard({ chapter, stops: stops.filter((s) => s.chapter === chapter + 1), onNext: () => { sfx.tap(); next(); }, onAgain: () => { step = { phase: 'mist', i: start - 1 }; roll(year, start, next); }, onText }), `End of chapter ${chapter}`);
  }

  /* ---------- the end of the trip ---------- */
  function toEnd() { ended = true; keep(); roll(stops[step.i].year, -1, next, { line: arrival() }); }
  function arrive() { phase('arrive'); rested = 0; canvas.focus({ preventScroll: true }); }
  function bagged() { phase('stop'); b.v = 0; show(bagCard([el('div', { className: 'case' }, ...stickers('')), ...[...tiles].filter(([, t]) => t.size).flatMap(words)], () => { sfx.tap(); next(); }), 'Your suitcase'); }
  function recapped() { show(recapCard(recap(guesses, STOPS), () => { sfx.tap(); next(); }), 'Your guesses'); }
  function after() { show(afterCard({ route, length: lengthOf('full', STOPS), onFull: () => again('full'), onAgain: () => again(route), onText }), 'The end of the trip'); }
  /** From the first stop again. The suitcase and the guesses stay. */
  function again(way) { const { year } = stops.at(-1); route = way; ended = false; reached = null; stops = tripOf(route, STOPS); step = { phase: 'mist', i: -1 }; sfx.tap(); roll(year, 0, next, { line: chapterStart(stops[0].chapter) }); }

  /** Mist closes, the year counts over, the next reach is built behind it, and the mist opens again. to: a stop, or -1 for the end. line: words that stay over the mist and the river until the next card. */
  function roll(year, to, then, { at = setOff(to), line = null } = {}) {
    close(); uncaption(); phase('mist'); const m = $('#mist'), o = $('#count'), goal = stops[to]?.year; m.classList.add('on'); sfx.mist(); o.textContent = year;
    introduce = line && calm.matches ? line : null; if (line && !calm.matches) $('#intro').replaceChildren(...line);
    const t0 = performance.now(), ms = calm.matches ? 200 : 1500;
    const count = () => {
      const k = Math.max(0, Math.min(1, (performance.now() - t0 - 400) / ms)); o.textContent = goal ? Math.round(mix(year, goal, smooth(0, 1, k))) : k < 0.4 ? year : CLOSING.year;
      if (k < 1) return void requestAnimationFrame(count);
      guard(() => enter(to, at)); setTimeout(() => { m.classList.remove('on'); then(); }, 350);
    };
    count();
  }
  function toast(node, ms = 3400) { const p = el('p', {}, ...[node].flat()); $('#toasts').replaceChildren(p); clearTimeout(toast.k); toast.k = setTimeout(() => p.remove(), ms); }
  const setOff = (i) => (stops[i] ? startAt(stops[i], REACHES[stops[i].reach].stop) : closing.stop - 34);

  /* ---------- the suitcase ---------- */
  /** The stickers of this trip, and any others already found. */
  const kinds = () => STOPS.filter((x) => x.sticker && (got.has(x.sticker) || stops.some((s) => s.reach === x.reach)));
  /** The bar shows the stickers of the chapter you are in, so it stays narrow. The suitcase shows them all. */
  function bag() { const mine = kinds().filter((x) => x.chapter === here.chapter); $('#stickers').replaceChildren(...mine.map((x) => (got.has(x.sticker) ? icon(x.sticker, 22) : el('i')))); $('#bag').classList.toggle('bare', !mine.length); $('#bag').setAttribute('aria-label', `Open my suitcase: ${got.size} of ${kinds().length} stickers`); }
  /** missing: what an empty place says. */
  const stickers = (missing) => kinds().map((x) => el('figure', {}, got.has(x.sticker) ? icon(x.sticker, 84) : el('i'), el('figcaption', { textContent: got.has(x.sticker) ? `${x.stickerName}, ${x.year}` : missing || x.year })));
  function words([reach, taken]) {
    const f = floats(reach), found = f.items.filter((_, i) => taken.has(i));
    return [
      el('h3', { textContent: `${f.title} (${found.length} of ${f.items.length})` }),
      found.length ? el('ul', { className: 'words' }, ...found.map((w) => el('li', {}, icon(w.icon, 32), el('span', {}, el('b', { textContent: w.word }), ` ${w.means}`)))) : el('p', { textContent: f.none }),
      el('p', { className: 'small' }, `${f.note}Source: `, el('a', { href: f.source.url, target: '_blank', rel: 'noopener', textContent: f.source.name })),
    ];
  }
  function openCase() {
    const lists = [...tiles].filter(([reach, t]) => t.size || stops.some((s) => s.reach === reach)).flatMap(words);
    const jump = (x) => { const twin = STOPS.some((o) => o !== x && o.year === x.year); const y = el('button', { type: 'button', textContent: twin ? `${x.year}, ${x.place}` : x.year }); y.setAttribute('aria-label', `Go to ${x.year}, ${x.place}`); y.onclick = () => { dialog.close(); goTo(x.reach); }; return y; };
    const jumps = [...new Set(STOPS.map((x) => x.chapter))].flatMap((n) => [el('h4', { textContent: `Chapter ${n}: ${STORY.chapters[n - 1].title}` }), el('div', { className: 'picks' }, ...STOPS.filter((x) => x.chapter === n).map(jump))]);
    dialog.replaceChildren(
      el('div', { className: 'top' }, el('h2', { textContent: 'My suitcase', tabIndex: -1 }), el('button', { type: 'button', className: 'link', textContent: 'Close', onclick: () => dialog.close() })), el('div', { className: 'case' }, ...stickers('Not yet')),
      ...lists, el('h3', { textContent: 'Go to a stop' }), ...(route === 'short' ? [el('p', { textContent: 'You can go to any stop. Your short trip then goes on from there.' })] : []), ...jumps,
      el('div', { className: 'row' }, el('button', { type: 'button', className: 'go', textContent: 'Close', onclick: () => dialog.close() }), el('button', { type: 'button', className: 'link', textContent: 'Read it as text', onclick: () => { dialog.close(); onText(); } })),
    );
    dialog.showModal(); dialog.querySelector('h2').focus();
  }
  /** Jumps to any stop. One outside the short trip is added to it, and the trip goes on from there. */
  function goTo(reach, at) {
    if (step.phase === 'mist' || step.phase === 'close') return; const { year } = stops[Math.max(0, step.i)]; stops = tripOf(route, STOPS, reach);
    const i = stops.findIndex((s) => s.reach === reach), goal = REACHES[reach].stop; step = { phase: 'mist', i: i - 1 }; roll(year, i, next, { at: at ?? (!calm.matches && steers(stops[i]) ? waitAt(goal) - 10 : goal - 14) });
  }

  /* ---------- controls ---------- */
  const DIR = { ArrowLeft: -1, a: -1, ArrowRight: 1, d: 1 };
  const showPause = () => { const p = $('#pause'); p.textContent = paused ? 'Paddle' : 'Rest'; };
  const rest = (p) => { paused = p; showPause(); };
  addEventListener('keydown', (e) => {
    if (!['travel', 'ask'].includes(step.phase) || dialog.open || document.body.dataset.view !== 'river' || e.ctrlKey || e.metaKey || e.altKey) return;
    if (DIR[e.key]) { if (!e.repeat) b.vx += DIR[e.key] * 3; keysDown.add(e.key); e.preventDefault(); } // even a quick tap moves the canoe a little
    if (step.phase === 'ask') { if (e.key === 'ArrowUp') { e.preventDefault(); choose(ask.lane); } return; }
    if (e.key === ' ' && !e.target.closest('button, a')) { e.preventDefault(); rest(!paused); }
  });
  addEventListener('keyup', (e) => keysDown.delete(e.key)); addEventListener('blur', () => { keysDown.clear(); hold = 0; });
  const drag = (e) => { hold = Math.max(-1, Math.min(1, (e.clientX / innerWidth - 0.5) * 3.2)); };
  /** The answer under the pointer, or -1. */
  const pressed = (e) => { if (step.phase !== 'ask' || ask?.pick !== undefined) return -1; const near = ask.gates.map((g) => { const v = g.position.clone().project(cam); return Math.hypot(((v.x + 1) / 2) * innerWidth - e.clientX, ((1 - v.y) / 2) * innerHeight - e.clientY); }), i = near.indexOf(Math.min(...near)); return near[i] < Math.max(34, innerWidth * 0.045) ? i : -1; };
  canvas.addEventListener('pointerdown', (e) => { const i = pressed(e); if (i >= 0) return choose(i); canvas.setPointerCapture(e.pointerId); drag(e); canvas.onpointermove = drag; });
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
    else if (p === 'title') { const k = Math.sin(time * 0.16) * 1.4; E.set(x + (tall ? 1.6 : 3.6) + k * (tall ? 0.4 : 1), 2.7, z + (tall ? 11 : 9.2)); A.set(x + (tall ? 0.6 : -0.6), tall ? 0.8 : 1.5, z - 12); } // aimed low, so the canoe stays above the title's buttons
    else { E.set(mix(R.c(b.s) + b.lat * 0.8, x, 0.3), 5.4, z + (tall ? 12.5 : 10.4)); A.set(R.c(b.s + 14) + b.lat * 0.45, 1.5, z - 13); }
    const k = snap || calm.matches ? 1 : 1 - Math.exp(-dt * (p === 'stop' ? 1.7 : 3.2)); eye.lerp(E, k); aim.lerp(A, k); snap = false;
    cam.position.copy(eye); cam.position.y = Math.max(eye.y, R.height(eye.x, -eye.z) + 1.6); cam.lookAt(aim);
    const open = !box.hidden, ease = calm.matches ? 1 : Math.min(1, dt * 3);
    lift += ((open && !short() ? (tall ? (ask?.up ? 0.33 : 0.24) : 0.17) : 0) - lift) * ease; slide += ((open && short() ? 0.25 : 0) - slide) * ease;
  }
  function tick(dt) {
    if (!calm.matches) time += dt; clock.value = time;
    const on = step.phase === 'travel', asked = step.phase === 'ask' && ask, dir = hold || Math.max(-1, Math.min(1, [...keysDown].reduce((a, k) => a + DIR[k], 0)));
    const speed = step.phase === 'title' ? 0.9 : step.phase === 'leave' ? 7 : 0;
    const room = R.w(b.s) - 2.1, wet = on && !calm.matches && steers(here), ending = step.phase === 'arrive', told = $('#intro').childElementCount > 0 && here.chapter > 1; // wet: a question will be asked on the water. told: a new chapter's line is up, so the question waits a little
    const there = asked ? answering(dt, dir, room) : drive(b, { go: (on && !paused) || ending, goal: wet ? waitAt(R.stop) : R.stop, dir: ending ? 0 : dir, fast, speed, room, side: R.side, calm: calm.matches, free: wet }, dt) || (wet && b.s >= (told ? waitAt(R.stop) - 2 : askAt(here, R.stop)));
    if (step.phase === 'title' && b.s > 26) b.s = 26;
    if (step.phase === 'leave' && (away += dt) > 3) next(); else if (there && (asked || (on && !paused) || (ending && (calm.matches || (rested += dt) > 3.2)))) next();

    const x = R.c(b.s) + b.lat, z = -b.s, turn = (R.c(b.s + 2) - R.c(b.s - 2)) / 4 + b.vx * 0.045;
    canoe.position.set(x, 0.12 + Math.sin(time * 1.7) * 0.05, z); canoe.rotation.set(Math.sin(time * 1.1) * 0.012, -turn, -b.vx * 0.018 + Math.sin(time * 1.3) * 0.022);
    if (b.v > 1) { const p = stroke; stroke += dt * (fast ? 7 : 4.6); if (Math.floor(p / 6.283) !== Math.floor(stroke / 6.283)) sfx.paddle(); }
    const arm = canoe.userData.arm; arm.rotation.x = b.v > 1 ? Math.sin(stroke) * 0.55 : 0.5; arm.position.y = 0.72 + (b.v > 1 ? Math.max(0, Math.cos(stroke)) * 0.28 : 0.2);
    R.water.boat.value.set(x, z, -turn, smooth(0.8, 4, b.v));
    if (R.tiles) {
      const { items } = here.floating, taken = tiles.get(here.reach), i = on ? wordAt(items, taken, b) : -1;
      if (i >= 0) { const w = items[i]; taken.add(i); keep(); sfx.word(taken.size - 1); toast([icon(w.icon, 40), el('span', {}, el('b', { textContent: w.word }), el('br'), w.means)]); }
      R.tiles.forEach((t, k) => { t.visible = !taken.has(k); });
    }
    if (asked) asked.gates.forEach((g, i) => { const k = asked.moved && i === asked.lane ? 1.62 : 1.35; g.scale.setScalar(mix(g.scale.x, k, Math.min(1, dt * 8))); });
    camera(dt, x, z);
    const ax = Math.round(x / 2) * 2, az = Math.round((z - 9) / 2) * 2; R.sun.target.position.set(ax, 0, az); R.sun.position.copy(R.sun.target.position).addScaledVector(R.sunAt, 3);
    for (const p of R.people) { p.rotation.y = Math.atan2(cam.position.x - p.position.x, cam.position.z - p.position.z); p.position.y = p.userData.y + Math.max(0, Math.sin(time * 2.2 + p.position.x * 3)) * 0.05; }
    for (const u of R.updates) u(time, cam.position, dt, b);
    view.draw(R, lift, aim, slide); $('#bar').style.width = `${Math.min(100, ((b.s - from) / (R.stop - from)) * 100)}%`;
  }
  const guard = (fn) => { try { fn(); } catch (e) { console.error(e); stop(); onLost(); } };
  function frame(now) {
    raf = requestAnimationFrame(frame); const ms = now - last, easy = calmEnough({ lite: LITE, phase: document.body.dataset.phase, since: now - since });
    if (ms >= 0 && ms < (easy ? 1000 / READING - 3 : 14)) return; last = now; if (!easy) view.watch(ms);
    if (!dialog.open) guard(() => tick(safeDt(ms)));
  }
  function stop() { cancelAnimationFrame(raf); raf = 0; hush(true); }
  function run() { if (raf) return; hush(false); last = performance.now(); raf = requestAnimationFrame(frame); }
  const size = () => { view.size(innerWidth, innerHeight); snap = true; };
  addEventListener('resize', size); document.addEventListener('visibilitychange', () => hush(document.hidden || !raf));

  enter(0, 6); size(); phase('title');
  if (import.meta.env.DEV) window.__trip = { ride: (i) => goTo(STOPS[i].reach, startAt(STOPS[i], REACHES[STOPS[i].reach].stop)), gates: () => ask?.gates.map((g) => { const v = g.position.clone().project(cam); return [((v.x + 1) / 2) * innerWidth, ((1 - v.y) / 2) * innerHeight]; }), tick, b, goTo: (i) => goTo(STOPS[i].reach), next, route: () => ({ route, ended, reached, stops: stops.map((s) => s.reach) }), reaches: STOPS.map((s) => s.reach), stopAt: () => R.stop, reach: () => R, camera: cam, get: () => ({ ...step, i: STOPS.findIndex((s) => s.reach === stops[step.i]?.reach), s: b.s, lat: b.lat, dom: document.body.dataset.phase, level: view.level, px: view.px, lite: LITE, calls: view.gl.info.render.calls, tris: view.gl.info.render.triangles, mem: { ...view.gl.info.memory } }) };
  return {
    run, stop,
    /** Gets in: where the saved trip was, also at its end, or from the first stop. fresh: forget the saved trip first and travel this route. */
    start({ route: way = route, fresh = false } = {}) {
      if (fresh) { clear(); ({ reach: reached, ended } = empty()); route = way; stops = tripOf(route, STOPS); got.clear(); guesses.clear(); tiles.forEach((t) => t.clear()); Object.values(canoe.userData.stickers).forEach((m) => { m.visible = false; }); bag(); }
      const i = Math.max(0, stops.findIndex((s) => s.reach === reached));
      startSound(); setMood(stops[i].reach); sfx.stick(); riding = true;
      if (ended) { step = { phase: 'close', i: stops.length - 1 }; return toEnd(); }
      if (i) { step = { phase: 'mist', i: i - 1 }; return roll(stops[0].year, i, next); }
      if (calm.matches) introduce = chapterStart(); else $('#intro').replaceChildren(...chapterStart());
      next();
      // the steering line is not for reduced motion: there the canoe goes straight to each stop and cannot be steered
      if (!calm.matches) toast(steerHint(matchMedia('(pointer: coarse)').matches), 6500);
    },
  };
}
