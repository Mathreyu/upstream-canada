/** All sound is made in code while the page runs. No recordings, no borrowed melodies, no imitation of any nation's music. */
let ac,
  out,
  music,
  amb,
  echo,
  on = true,
  mood = null,
  timer = 0,
  beat = 0,
  next = 0;
const hz = (m) => 440 * 2 ** ((m - 69) / 12);
try {
  on = localStorage.getItem('upstream-sound') !== 'off';
} catch {}
export const soundOn = () => on;
export function startSound() {
  if (ac) {
    ac.resume();
    return;
  }
  try {
    ac = new (window.AudioContext || window.webkitAudioContext)();
  } catch {
    return;
  }
  out = ac.createGain();
  out.gain.value = on ? 0.8 : 0;
  const comp = ac.createDynamicsCompressor();
  out.connect(comp).connect(ac.destination);
  music = ac.createGain();
  music.gain.value = 0.5;
  music.connect(out);
  amb = ac.createGain();
  amb.gain.value = 0.55;
  amb.connect(out);
  echo = ac.createDelay(1);
  echo.delayTime.value = 0.36;
  const fb = ac.createGain();
  fb.gain.value = 0.34;
  const lp = ac.createBiquadFilter();
  lp.frequency.value = 1700;
  echo.connect(lp).connect(fb).connect(echo);
  fb.connect(out);
  /* water: soft noise that swells */
  const n = ac.createBufferSource();
  n.buffer = noise();
  n.loop = true;
  const f = ac.createBiquadFilter();
  f.type = 'lowpass';
  f.frequency.value = 520;
  const g = ac.createGain();
  g.gain.value = 0.16;
  const lfo = ac.createOscillator(),
    lg = ac.createGain();
  lfo.frequency.value = 0.23;
  lg.gain.value = 0.06;
  lfo.connect(lg).connect(g.gain);
  lfo.start();
  n.connect(f).connect(g).connect(amb);
  n.start();
  timer = setInterval(tick, 60);
  next = ac.currentTime + 0.1;
}
let buf;
const noise = () => {
  if (buf) return buf;
  buf = ac.createBuffer(1, ac.sampleRate * 2, ac.sampleRate);
  const d = buf.getChannelData(0);
  for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
  return buf;
};
export function setSound(v) {
  on = v;
  try {
    localStorage.setItem('upstream-sound', v ? 'on' : 'off');
  } catch {}
  if (ac) {
    ac.resume();
    out.gain.setTargetAtTime(v ? 0.8 : 0, ac.currentTime, 0.05);
  }
}
export function hush(v) {
  if (ac) v ? ac.suspend() : ac.resume();
}
/** One note, and one puff of filtered noise. Chapters build their own small sounds from these two; `quiet` sends a note to the channel of small sounds. */
export function tone(f, t, { type = 'triangle', a = 0.01, d = 0.8, g = 0.2, quiet, to = quiet ? amb : music, wet = 0.4, bend } = {}) {
  const o = ac.createOscillator(),
    v = ac.createGain();
  o.type = type;
  o.frequency.setValueAtTime(f, t);
  if (bend) for (const [k, q] of bend) o.frequency.linearRampToValueAtTime(q, t + k);
  v.gain.setValueAtTime(0, t);
  v.gain.linearRampToValueAtTime(g, t + a);
  v.gain.exponentialRampToValueAtTime(0.0005, t + a + d);
  o.connect(v).connect(to);
  if (wet) {
    const w = ac.createGain();
    w.gain.value = wet;
    v.connect(w).connect(echo);
  }
  o.start(t);
  o.stop(t + a + d + 0.05);
}
export function burst(t, { f = 900, to = 400, q = 1, d = 0.2, g = 0.2 } = {}) {
  const n = ac.createBufferSource();
  n.buffer = noise();
  const b = ac.createBiquadFilter();
  b.type = 'bandpass';
  b.Q.value = q;
  b.frequency.setValueAtTime(f, t);
  b.frequency.exponentialRampToValueAtTime(to, t + d);
  const v = ac.createGain();
  v.gain.setValueAtTime(g, t);
  v.gain.exponentialRampToValueAtTime(0.001, t + d);
  n.connect(b).connect(v).connect(amb);
  n.start(t, Math.random());
  n.stop(t + d);
}
/** pace: seconds per beat. line: which note of the chord to play on each beat. air: small sounds of the place. */
export const MOOD = {
  1535: { pace: 0.27, chords: [[50, 57, 62, 66, 69], [47, 54, 59, 62, 66], [43, 55, 59, 62, 67], [45, 57, 61, 64, 69]], line: [2, 4, 3, null, 4, 3, 2, null], voice: 'triangle', air: (t, n) => n % 72 === 30 && loon(t) },
  1639: { pace: 0.36, chords: [[41, 53, 57, 60, 65], [46, 53, 58, 62, 65], [38, 53, 57, 62, 65], [48, 55, 60, 64, 67]], line: [1, null, 2, 3, null, 4, null, 2], voice: 'triangle', air: (t, n) => n % 4 < 3 && cricket(t) },
  today: { pace: 0.25, chords: [[48, 60, 64, 67, 72], [53, 60, 65, 69, 72], [45, 57, 64, 69, 72], [43, 59, 62, 67, 74]], line: [1, 3, 2, 4, null, 3, 4, null], voice: 'triangle', air: (t, n) => (n % 23 === 5 || n % 37 === 11) && bird(t, n % 3) },
  1640: { pace: 0.52, chords: [[38, 50, 57, 62, 65], [46, 53, 58, 62, 65], [43, 50, 58, 62, 67], [45, 52, 57, 60, 64]], line: [1, null, null, 3, null, 2, null, null], voice: 'sine', air: (t, n) => n % 14 === 6 && wind(t) },
  1666: { pace: 0.3, chords: [[43, 55, 59, 62, 67], [48, 55, 60, 64, 67], [40, 55, 59, 64, 67], [50, 57, 62, 66, 69]], line: [1, 2, null, 3, 4, null, 3, 2], voice: 'triangle', air: (t, n) => { if (n % 29 === 7) bird(t, n % 2); if (n % 40 > 33 && n % 2) chop(t); } },
  1701: { pace: 0.34, chords: [[41, 57, 60, 65, 69], [46, 58, 62, 65, 70], [38, 57, 62, 65, 69], [48, 55, 60, 64, 67]], line: [1, null, 3, 2, 4, null, 3, null], voice: 'triangle', air: (t, n) => { if (n % 3 !== 1) crackle(t + ((n * 0.37) % 0.2)); } },
  1709: { pace: 0.56, chords: [[45, 52, 57, 60, 64], [41, 53, 57, 60, 65], [38, 50, 57, 62, 65], [40, 52, 56, 59, 64]], line: [2, null, null, null, 1, null, null, null], voice: 'sine', air: (t, n) => n % 11 === 4 && wind(t) },
  1840: { pace: 0.31, chords: [[50, 57, 62, 66, 69], [43, 55, 62, 67, 71], [45, 57, 61, 64, 69], [47, 54, 59, 62, 66]], line: [1, 3, null, 2, 4, 3, null, 2], voice: 'triangle', air: (t, n) => { if (n % 5 < 2) cricket(t); if (n % 26 === 9) creak(t); } },
};
let thin = false;
export const setMood = (m) => { mood = m; beat = 0; };
/** Leaves only slow low chords: for a card about people who died. */
export const setThin = (v) => { thin = v; };
function tick() {
  if (!ac || !mood || ac.state !== 'running') return;
  const M = MOOD[mood]; if (next < ac.currentTime) next = ac.currentTime + 0.05;
  while (next < ac.currentTime + 0.2) {
    const c = M.chords[Math.floor(beat / 16) % 4], k = M.line[beat % 8];
    if (beat % (thin ? 32 : 16) === 0) {
      tone(hz(c[0]), next, { type: 'sine', a: thin ? 0.6 : 0.05, d: thin ? 7 : 3.4, g: thin ? 0.14 : 0.26, wet: 0 });
      if (!thin) for (const n of c.slice(1, 4)) tone(hz(n), next, { type: 'sine', a: 1.1, d: 3.6, g: 0.05, wet: 0.2 });
    }
    if (!thin && k !== null && !(beat % 32 > 24 && beat % 3)) tone(hz(c[k] + (beat % 32 > 15 && beat % 8 === 4 ? 12 : 0)), next, { type: M.voice, d: 0.7, g: 0.13 });
    if (!thin) M.air(next, beat);
    next += M.pace; beat++;
  }
}
export const cricket = (t) => { for (let i = 0; i < 3; i++) tone(4100, t + i * 0.045, { type: 'sine', a: 0.006, d: 0.03, g: 0.012, to: amb, wet: 0 }); };
export const bird = (t, k) => { for (let i = 0; i < 2 + k; i++) tone(2300 + k * 260, t + i * 0.16, { type: 'sine', a: 0.01, d: 0.12, g: 0.03, to: amb, wet: 0.3, bend: [[0.05, 3000 + k * 200], [0.11, 2500]] }); };
export const wind = (t) => burst(t, { f: 260, to: 620, q: 1.6, d: 3.4, g: 0.1 });
export const crackle = (t) => { for (let i = 0; i < 2; i++) burst(t + i * 0.07, { f: 2600 - i * 700, to: 1200, q: 2.5, d: 0.03, g: 0.05 }); };
export const chop = (t) => burst(t, { f: 900, to: 260, q: 2, d: 0.09, g: 0.09 });
/** A dry wooden axle turning. */
export const creak = (t) => { for (let i = 0; i < 2; i++) tone(410 + i * 60, t + i * 0.55, { type: 'sawtooth', a: 0.12, d: 0.3, g: 0.012, to: amb, wet: 0.2, bend: [[0.18, 520 + i * 70], [0.4, 430]] }); };
export const loon = (t) => {
  tone(620, t, {
    type: 'sine',
    a: 0.12,
    d: 1.5,
    g: 0.07,
    to: amb,
    wet: 0.9,
    bend: [
      [0.3, 640],
      [0.55, 930],
      [1.1, 900],
      [1.6, 640],
    ],
  });
};
const now = (fn) => ac && fn(ac.currentTime + 0.01);
export const sfx = {
  paddle: () => now((t) => burst(t, { f: 1100, to: 380, d: 0.26, g: 0.16 })),
  word: (i) =>
    now((t) => {
      const n = [74, 76, 78, 81, 86][i % 5];
      tone(hz(n), t, { g: 0.22, d: 0.5 });
      tone(hz(n + 12), t + 0.08, { type: 'sine', g: 0.14, d: 0.7 });
    }),
  meet: (i) =>
    now((t) => {
      tone(hz([67, 69, 71, 74][i % 4]), t, { g: 0.2, d: 0.6 });
      burst(t, { f: 800, to: 300, d: 0.3, g: 0.12 });
    }),
  tap: () => now((t) => tone(520, t, { type: 'square', d: 0.06, g: 0.05, wet: 0 })),
  reveal: () => now((t) => [0, 4, 7, 12].forEach((n, i) => tone(hz(69 + n), t + i * 0.09, { g: 0.18, d: 0.8 }))),
  stick: () =>
    now((t) => {
      burst(t, { f: 300, to: 120, d: 0.12, g: 0.7 });
      tone(hz(81), t + 0.12, { g: 0.2, d: 0.9 });
      tone(hz(88), t + 0.2, { g: 0.15, d: 1 });
    }),
  mist: () => now((t) => burst(t, { f: 300, to: 1500, q: 0.7, d: 2.2, g: 0.16 })),
};
