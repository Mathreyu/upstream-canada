/**
 * Looks at the trip in a separate hidden browser with its own empty profile, and prints one line for each thing it looked at. Starts and stops its own dev server.
 *   node scripts/look.mjs shots --reach 1666,1701 --size 1280x800,375x812 [--lite] [--calm] [--cards] [--at 40,80] --out DIR
 *     every stop named, once per size: the view at the stop with its first card. --cards: every card. --at: also the river at these distances.
 *   node scripts/look.mjs walk --from 1640 [--to 1840] [--size 375x812]   by keyboard only, with reduced motion: from one stop to another
 *   node scripts/look.mjs steer --reach 1701,c3-1763 --size 375x812 --out DIR   plays the questions on the water: waits, steers with the arrow keys, and takes pictures on the way.
 *                              --by button, tap or drag answers in that way instead. walk --moving walks without reduced motion, in real time
 *   node scripts/look.mjs ride --reach 1639,c3-1774 --secs 1,3,5,7 --size 1280x800 --out DIR   paddles whole stretches in real time and takes a picture at each of those seconds
 *   node scripts/look.mjs title --size 320x640,812x375 --out DIR           the title card: a first visit, a saved trip, and the choice after "Start again"
 *   node scripts/look.mjs ending --guesses many|few|none [--trip short] --size 375x812 --out DIR   comes back to the end of a saved trip: the canoe comes to rest, then every card
 * --trip short: also for walk, travels the short trip.
 *   node scripts/look.mjs text [--size 375x812] --out DIR                 the text version
 * Each run has its own server and browser, so two sizes or two halves of a walk can run at the same time.
 * BROWSER=path chooses the browser. Only a Chromium one works.
 */
import { spawn } from 'node:child_process';
import { existsSync, mkdirSync, mkdtempSync, rmSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { join } from 'node:path';
import { createServer } from 'vite';
import { STOPS } from '../src/data/stops.js';

const [mode, ...rest] = process.argv.slice(2), opt = {};
rest.forEach((a, i) => { if (a.startsWith('--')) opt[a.slice(2)] = rest[i + 1] && !rest[i + 1].startsWith('--') ? rest[i + 1] : true; });
const browser = [process.env.BROWSER, '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome', '/Applications/Brave Browser.app/Contents/MacOS/Brave Browser', '/Applications/Chromium.app/Contents/MacOS/Chromium'].find((p) => p && existsSync(p));
if (!browser || !['shots', 'walk', 'steer', 'ride', 'title', 'ending', 'text'].includes(mode)) { console.error('Usage: see the top of scripts/look.mjs'); process.exit(2); }
const sizes = String(opt.size ?? '1280x800').split(',').map((s) => s.split('x').map(Number)), out = opt.out ?? '.'; mkdirSync(out, { recursive: true });
const server = await createServer({ server: { port: 0, host: '127.0.0.1', hmr: false, watch: null }, logLevel: 'error' }); await server.listen();
const base = `http://127.0.0.1:${server.httpServer.address().port}/`, profile = mkdtempSync(join(tmpdir(), 'look-'));
const proc = spawn(browser, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${profile}`, '--no-first-run', '--no-default-browser-check', '--disable-background-networking', '--disable-component-update', '--disable-sync', '--disable-extensions', '--mute-audio', '--use-angle=metal', '--hide-scrollbars', 'about:blank'], { stdio: ['ignore', 'ignore', 'pipe'] });
const wait = (ms) => new Promise((r) => setTimeout(r, ms));
let code = 0;
const timer = setTimeout(() => { console.error('Stopped after 4 minutes.'); done(1); }, 240000);
function done(c) { clearTimeout(timer); proc.kill(); server.close(); setTimeout(() => { try { rmSync(profile, { recursive: true, force: true }); } catch {} process.exit(c); }, 300); }
try {
  const port = await new Promise((ok, no) => { let t = ''; proc.stderr.on('data', (d) => { t += d; const m = t.match(/127\.0\.0\.1:(\d+)\/devtools/); if (m) ok(m[1]); }); proc.on('exit', () => no(new Error(`browser stopped: ${t.slice(-400)}`))); });
  const tab = (await (await fetch(`http://127.0.0.1:${port}/json`)).json()).find((t) => t.type === 'page');
  const ws = new WebSocket(tab.webSocketDebuggerUrl); await new Promise((r) => { ws.onopen = r; });
  let id = 0; const calls = new Map(), errors = [];
  ws.onmessage = ({ data }) => {
    const m = JSON.parse(data); if (m.id) { const c = calls.get(m.id); calls.delete(m.id); return m.error ? c.no(new Error(m.error.message)) : c.ok(m.result); }
    if (m.method === 'Runtime.exceptionThrown') errors.push(m.params.exceptionDetails.exception?.description ?? m.params.exceptionDetails.text);
    if (m.method === 'Runtime.consoleAPICalled' && ['error', 'warning'].includes(m.params.type)) errors.push(m.params.args.map((a) => a.value ?? a.description).join(' ').slice(0, 600));
  };
  const send = (method, params = {}) => new Promise((ok, no) => { calls.set(++id, { ok, no }); ws.send(JSON.stringify({ id, method, params })); });
  const js = async (e) => { const r = await send('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true }); if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description ?? r.exceptionDetails.text); return r.result.value; };
  const until = async (e, what, ms = 45000) => { const t = Date.now(); while (!(await js(e))) { if (Date.now() - t > ms) throw new Error(`waited too long for ${what}`); await wait(60); } };
  const key = async (k, c = k) => { const p = { key: k, code: c, windowsVirtualKeyCode: { Enter: 13, Tab: 9, ' ': 32 }[k] ?? 0, text: k === 'Enter' ? '\r' : undefined }; await send('Input.dispatchKeyEvent', { type: 'keyDown', ...p }); await send('Input.dispatchKeyEvent', { type: 'keyUp', ...p }); };
  const shot = async (name) => { const { data } = await send('Page.captureScreenshot', { format: 'jpeg', quality: 82 }); const f = join(out, `${name}.jpg`); writeFileSync(f, Buffer.from(data, 'base64')); return f; };
  await send('Page.enable'); await send('Runtime.enable');
  /** Gets in by the button of the trip asked for. */
  const getIn = opt.trip === 'short' ? '#start' : '#other';
  const open = async (w, h, extra = '', saved = null) => {
    await send('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: 1, mobile: w < 600 || h < 500 });
    await send('Storage.clearDataForOrigin', { origin: base.slice(0, -1), storageTypes: 'local_storage' }); // each size starts a new trip, not the one the last size saved
    if (saved) { await send('Page.navigate', { url: `${base}LICENSE` }); await wait(150); await js(`localStorage.setItem('upstream-trip', ${JSON.stringify(JSON.stringify(saved))})`); }
    await send('Page.navigate', { url: `${base}?${[opt.lite && 'lite', !opt.lite && 'full', (opt.calm || (mode === 'walk' && !opt.moving)) && 'calm', extra].filter(Boolean).join('&')}` });
    if (extra === 'text') return until("document.querySelector('.text-version')", 'the text version');
    await until("window.__trip && !document.querySelector('#start').disabled", 'the river');
  };
  /** What a visitor could not see: a card off the screen, text cut at the side, or a card that scrolls. */
  const CARD = `(() => { const t = document.querySelector('#talk'); if (t.hidden) return null; const b = t.getBoundingClientRect(); const c = t.querySelector('.catch')?.getBoundingClientRect(); return { onScreen: b.left >= 0 && b.right <= innerWidth + 1 && b.top >= 0 && b.bottom <= innerHeight + 1, scrolls: t.scrollHeight > t.clientHeight + 1, sideways: t.scrollWidth > t.clientWidth + 1, catchVisible: c ? c.bottom <= b.bottom + 1 : null, wide: document.documentElement.scrollWidth > innerWidth, focus: document.activeElement?.tagName, title: t.querySelector('h2')?.textContent.slice(0, 70) }; })()`;
  const G = "(() => { const g = __trip.get(); return { phase: g.phase, tris: g.tris, calls: g.calls, geometries: g.mem.geometries, textures: g.mem.textures }; })()";
  const report = [];
  if (mode === 'text') for (const [w, h] of sizes) { await open(w, h, 'text'); report.push({ size: `${w}x${h}`, wide: await js('document.documentElement.scrollWidth > innerWidth'), parts: await js("document.querySelectorAll('.era-text').length"), facts: await js("document.querySelectorAll('.text-version .fact').length"), file: opt.out && (await shot(`text-${w}x${h}`)) }); }
  if (mode === 'shots') {
    const names = String(opt.reach).split(','), at = opt.at ? String(opt.at).split(',').map(Number) : [];
    for (const [w, h] of sizes) {
      await open(w, h); await js("document.querySelector('" + getIn + "').click()"); await until("['travel', 'stop'].includes(document.body.dataset.phase)", 'the start');
      const all = await js('__trip.reaches');
      for (const name of names) {
        const i = all.indexOf(name); if (i < 0) throw new Error(`no stop with reach "${name}". There are: ${all.join(', ')}`);
        await js(`__trip.goTo(${i})`); await until(`__trip.get().phase !== 'mist' && __trip.get().i === ${i}`, `the mist before ${name}`);
        for (const s of at) { await js(`document.querySelector('#pause').textContent === 'Rest' && document.querySelector('#pause').click(); __trip.b.s = ${s}; __trip.b.v = 0`); await wait(1100); report.push({ size: `${w}x${h}`, reach: name, at: s, ...(await js(G)), file: await shot(`${name}-${w}x${h}-at${s}`) }); }
        await js("document.querySelector('#pause').textContent === 'Paddle' && document.querySelector('#pause').click(); if (__trip.get().phase !== 'ask') __trip.b.s = Math.max(__trip.b.s, __trip.stopAt() - 3)"); await wait(200);
        if ((await js('__trip.get().phase')) === 'ask') { await wait(opt.calm ? 300 : 2600); report.push({ size: `${w}x${h}`, reach: name, ...(await js(G)), card: await js(CARD), file: await shot(`${name}-${w}x${h}-ask`) }); await js("document.querySelector('#talk .skip').click()"); }
        await until("document.body.dataset.phase === 'stop'", `the stop at ${name}`); await wait(opt.calm ? 300 : 2400);
        for (let n = 0; n < (opt.cards ? 6 : 1); n++) {
          const g = await js(G); if (n && !['guess', 'first', 'second', 'third', 'end'].includes(g.phase)) break;
          report.push({ size: `${w}x${h}`, reach: name, ...g, card: await js(CARD), file: await shot(`${name}-${w}x${h}-${g.phase}`) });
          if (g.phase === 'end') break; await js("(document.querySelector('#talk .skip') ?? document.querySelector('#talk .go')).click()"); await wait(500);
        }
        await until("document.body.dataset.phase !== 'mist'", 'the mist');
      }
    }
  }
  if (mode === 'steer') for (const [w, h] of sizes) {
    await open(w, h); await js("document.querySelector('" + getIn + "').click()"); await until("document.body.dataset.phase === 'travel'", 'the start'); const all = await js('__trip.reaches'), hold = (type, k) => send('Input.dispatchKeyEvent', { type, key: k, code: k });
    for (const [n, name] of String(opt.reach).split(',').entries()) {
      const i = all.indexOf(name), lane = [0, 2, 1][n % 3]; await js(`__trip.goTo(${i})`); await until(`__trip.get().i === ${i} && __trip.get().phase === 'ask'`, `the question at ${name}`);
      await wait(4500); const still = await js('__trip.get()'), tag = `${name}-${w}x${h}`; await shot(`${tag}-1wait`); // nobody steers: the canoe must wait
      if (opt.by) { // --by button: Tab and Enter. --by tap: press the floating answer itself. --by drag: hold a finger at the side of the river
        const mouse = (type, x, y) => send('Input.dispatchMouseEvent', { type, x, y, button: 'left', buttons: type === 'mouseReleased' ? 0 : 1, clickCount: 1 });
        if (opt.by === 'button') { let hit = false; for (let t = 0; t < 14 && !hit; t++) { await key('Tab'); hit = await js(`document.activeElement?.matches('[data-pick="${lane}"]')`); } if (!hit) throw new Error('no answer reached by Tab'); await key('Enter'); }
        if (opt.by === 'tap') { const [x, y] = (await js('__trip.gates()'))[lane]; await mouse('mousePressed', x, y); await mouse('mouseReleased', x, y); }
        if (opt.by === 'drag') { const x = w * [0.12, 0.5, 0.88][lane], y = h * 0.4; await mouse('mousePressed', x, y); await wait(700); await mouse('mouseReleased', x, y); }
        await until("document.querySelector('#talk').hidden", 'the choice', 6000); await until("document.body.dataset.phase === 'stop'", 'the answer'); report.push(`${w}x${h} ${name} by ${opt.by}: wanted ${'ABC'[lane]}, got ${await js("document.querySelector('.said')?.textContent")}`); continue;
      }
      await hold('keyDown', lane === 2 ? 'ArrowRight' : 'ArrowLeft'); await wait(750); await hold('keyUp', lane === 2 ? 'ArrowRight' : 'ArrowLeft'); if (lane === 1) { await hold('keyDown', 'ArrowRight'); await wait(520); await hold('keyUp', 'ArrowRight'); }
      await wait(700); await shot(`${tag}-2ahead`); const picked = await js("document.querySelector('.ahead')?.textContent ?? null"); const t = Date.now(); await until("document.querySelector('#talk').hidden", 'the choice', 6000); await wait(1100); await shot(`${tag}-3through`);
      await until("document.body.dataset.phase === 'stop'", 'the answer'); const secs = (Date.now() - t) / 1000; await wait(1800); report.push({ size: `${w}x${h}`, reach: name, waited: still.phase === 'ask', at: Math.round(still.s), picked, secs, said: await js("document.querySelector('.said')?.textContent"), card: await js(CARD), file: await shot(`${tag}-4answer`) });
    }
  }
  if (mode === 'ride') for (const [w, h] of sizes) {
    await open(w, h); await js("document.querySelector('" + getIn + "').click()"); await until("document.body.dataset.phase === 'travel'", 'the start'); const all = await js('__trip.reaches');
    for (const name of String(opt.reach).split(',')) {
      const i = all.indexOf(name); if (i < 0) throw new Error(`no stop with reach "${name}"`); await js(`__trip.ride(${i})`); await until(`__trip.get().i === ${i} && ['travel', 'ask'].includes(__trip.get().phase)`, `the stretch at ${name}`); const t = Date.now();
      for (const n of String(opt.secs ?? '1,3,5,7').split(',').map(Number)) { await wait(Math.max(0, t + n * 1000 - Date.now())); const g = await js('__trip.get()'); report.push(`${w}x${h} ${name} ${n} s: ${g.phase} at ${Math.round(g.s)}, ${g.calls} calls, ${Math.round(g.tris / 1000)}k triangles, detail ${g.level}`); await shot(`ride-${name}-${w}x${h}-${n}`); }
    }
  }
  if (mode === 'title') {
    const saved = { version: 2, route: 'short', reach: 'c4-1867', ended: false, stickers: [], tiles: {}, guesses: {} };
    const FIT = "(() => { const all = [...document.querySelectorAll('#title > *, #title button')].filter((e) => e.checkVisibility()).map((e) => [e.id || e.className || e.tagName, e.getBoundingClientRect()]), out = all.filter(([, b]) => b.top < -1 || b.bottom > innerHeight + 1 || b.left < -1 || b.right > innerWidth + 1).map(([n]) => n); return { off: out, buttons: [...document.querySelectorAll('#title button')].filter((e) => e.checkVisibility()).map((e) => `${e.innerText.replace(/\\n/g, ' / ')} (${Math.round(e.getBoundingClientRect().height)})`) }; })()";
    for (const [w, h] of sizes) for (const [name, s] of [['first', null], ['saved', saved], ['ended', { ...saved, reach: 'c8-chilcotin', ended: true }]]) {
      await open(w, h, '', s); await wait(500); report.push({ size: `${w}x${h}`, name, ...(await js(FIT)), focus: await js('document.activeElement?.id'), file: await shot(`title-${w}x${h}-${name}`) });
      if (name === 'saved') { await js("document.querySelector('#other').click()"); await wait(200); report.push({ size: `${w}x${h}`, name: 'again', ...(await js(FIT)), focus: await js('document.activeElement?.id'), file: await shot(`title-${w}x${h}-again`) }); }
    }
  }
  if (mode === 'ending') for (const [w, h] of sizes) {
    const asked = STOPS.filter((s) => s.guess), n = { many: asked.length, few: 5, none: 0 }[opt.guesses ?? 'many'], some = asked.slice(0, n), full = opt.trip !== 'short', found = n ? STOPS.filter((s) => s.sticker).slice(0, full ? 14 : 2) : [];
    const guess = ({ guess: g }, i) => (i % 5 === 4 ? null : g.options ? g.options[(g.right + (i % 3 ? 0 : 1)) % 3] : i % 2 ? g.answer : g.start);
    await open(w, h, '', { version: 2, route: full ? 'full' : 'short', ended: true, reach: full ? STOPS.at(-1).reach : 'c8-chilcotin', stickers: found.map((s) => s.reach), tiles: n ? { 1535: ['Coda', 'Azista', 'Canisa'] } : {}, guesses: Object.fromEntries(some.map((s, i) => [s.reach, guess(s, i)])) });
    const tag = `end-${opt.guesses ?? 'many'}-${full ? 'full' : 'short'}-${w}x${h}`; await js("document.querySelector('#start').click()"); await until("['arrive', 'stop'].includes(document.body.dataset.phase)", 'the last river');
    if (!opt.calm) { await wait(2500); report.push({ size: `${w}x${h}`, phase: 'arrive', ...(await js(G)), file: await shot(`${tag}-0arrive`) }); await wait(4300); await shot(`${tag}-0rest`); }
    await until("!document.querySelector('#talk').hidden", 'the suitcase'); await wait(opt.calm ? 300 : 2400);
    for (let k = 1; k < 5; k++) {
      const g = await js(G); report.push({ size: `${w}x${h}`, ...g, card: await js(CARD), file: await shot(`${tag}-${k}${g.phase}`) });
      if (g.phase === 'recap') { await js("document.querySelectorAll('.recap details').forEach((d, i) => { d.open = i === 5; }); document.querySelector('.recap details[open]')?.scrollIntoView()"); await wait(250); await shot(`${tag}-${k}recap-open`); }
      if (await js("document.querySelector('#talk').scrollHeight > document.querySelector('#talk').clientHeight + 20")) { await js("document.querySelector('#talk').scrollTop = 99999"); await wait(200); await shot(`${tag}-${k}${g.phase}-low`); }
      if (g.phase === 'after') break; await js("document.querySelector('#talk .go').click()"); await wait(400);
    }
  }
  if (mode === 'walk') {
    const [w, h] = sizes[0]; await open(w, h); const all = await js('__trip.reaches'), a = opt.from ? all.indexOf(opt.from) : 0, z = opt.to ? all.indexOf(opt.to) : all.length - 1; if (a < 0 || z < a) throw new Error('unknown --from or --to');
    await js(`document.querySelector('${getIn}').focus()`); await key('Enter'); await until("document.body.dataset.phase !== 'title'", 'the start'); if (a) { await until("['stop', 'ask', 'travel'].includes(document.body.dataset.phase)", 'the first stretch'); await js(`__trip.goTo(${a})`); await wait(200); }
    for (let guard = 0; guard < 400; guard++) {
      const set = Date.now(); await until("['stop', 'ask'].includes(document.body.dataset.phase) && !document.querySelector('#talk').hidden", 'the next card'); const secs = (Date.now() - set) / 1000; const g = await js('__trip.get()'), card = await js(CARD), focus = await js("document.activeElement?.closest('#talk') !== null"); report.push(`${all[g.i]} ${g.phase}${secs > 1 ? ` after ${secs.toFixed(1)} s` : ''}${focus ? '' : ' FOCUS LOST'}${card.onScreen ? '' : ' OFF SCREEN'}`);
      const last = g.phase === 'after' || g.i >= z && z < all.length - 1 && (g.phase === 'end' || (g.phase === ['first', 'second', 'third'][(await js(`document.querySelector('#talk .go')?.textContent`)) === 'Next' ? 9 : ['first', 'second', 'third'].indexOf(g.phase)] && z < all.length - 1 && g.phase !== 'guess')); if (last) break;
      const before = await js("document.querySelector('#talk h2').textContent"); let hit = false;
      for (let t = 0; t < 14 && !hit; t++) { await key('Tab'); hit = await js("document.activeElement?.matches('#talk .go, #talk .picks button')"); } if (!hit) throw new Error(`no button reached by Tab on "${before}"`);
      await key('Enter'); await until(`(document.querySelector('#talk h2')?.textContent ?? '') !== ${JSON.stringify(before)}`, `the card after "${before}"`);
    }
  }
  for (const r of report) console.log(typeof r === 'string' ? r : JSON.stringify(r)); console.log(errors.length ? `ERRORS:\n${[...new Set(errors)].join('\n')}` : 'No console errors.'); if (errors.length) code = 1;
} catch (e) { console.error(e.message); code = 1; }
done(code);
