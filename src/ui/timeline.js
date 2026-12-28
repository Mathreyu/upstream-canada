import { STORY } from '../story.js';
const el = (tag, className, text = '') => Object.assign(document.createElement(tag), { className, textContent: text });

export const labelFor = (gauge, figure) => gauge.label + (figure.at ? ` (${figure.at})` : '');
export const mixTitle = (place) => `${STORY.mix.title}${place.mixAt ? ` (${place.mixAt})` : ''}`;
/** [key, label, share] for every part with at least half a percent. */
export const mixParts = (place) => STORY.mix.parts.filter(([k]) => place.mix[k] >= 0.5).map(([k, label]) => [k, label, Math.round(place.mix[k])]);

/** Buttons for each place in the walk, and the figures for the one you are in. */
export function createTimeline(root, places, onPick) {
  const row = el('div', 'years'); row.style.gridTemplateColumns = `repeat(${places.length}, 1fr)`; row.setAttribute('role', 'group'); row.setAttribute('aria-label', 'Jump to a place');
  const buttons = places.map((p, i) => { const b = el('button', '', p.title); b.type = 'button'; b.addEventListener('click', () => onPick(i)); row.append(b); return b; });
  const list = el('dl', 'gauges'); list.style.gridTemplateColumns = `repeat(${STORY.gauges.length}, 1fr)`;
  const cells = STORY.gauges.map((g) => { const cell = el('div', 'gauge'); const name = el('dt'); const value = el('dd'); const bar = el('i', 'bar'); bar.setAttribute('aria-hidden', 'true'); cell.append(name, value, bar); list.append(cell); return { g, name, value, bar }; });
  const parts = []; let mix = null;
  if (STORY.mix) {
    const box = el('section', 'mix'); const name = el('h2'); const strip = el('div', 'strip'); strip.setAttribute('aria-hidden', 'true'); const key = el('ul'); box.append(name, strip, key);
    const segments = STORY.mix.parts.map(([k, , colour]) => { const s = el('i'); s.style.setProperty('--src', colour); strip.append(s); return [k, s]; }); mix = { name, key, segments }; parts.push(box);
  }
  root.replaceChildren(...parts, list, row);
  return {
    set(index) {
      const place = places[index];
      buttons.forEach((b, i) => { if (i === index) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current'); });
      if (mix) {
        mix.name.textContent = mixTitle(place); for (const [k, s] of mix.segments) s.style.flexGrow = place.mix[k] ?? 0;
        mix.key.replaceChildren(...mixParts(place).map(([k, label, share]) => { const li = el('li'); li.style.setProperty('--src', STORY.mix.parts.find(([p]) => p === k)[2]); li.append(el('span', '', `${label} `), el('b', '', `${share}%`)); return li; }));
      }
      for (const { g, name, value, bar } of cells) { const f = place.figures[g.key]; name.textContent = labelFor(g, f); value.textContent = g.show(f.value); bar.style.setProperty('--fill', Math.min(1, f.value / g.full)); }
    },
  };
}
