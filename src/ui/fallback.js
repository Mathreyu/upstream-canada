import { factCard } from './factCard.js';
import { guessFor } from '../data/guesses.js';
import { STORY } from '../story.js';
import { furtherList } from './ending.js';
import { labelFor, mixParts, mixTitle } from './timeline.js';

const el = (tag, className, text = '') => Object.assign(document.createElement(tag), { className, textContent: text });

/** The whole story as an ordinary page: for screen readers, old devices, or by choice. It must hold every fact the walk does. */
export function renderFallback(root, facts, places, { stills = {}, notice = '' } = {}) {
  const page = el('div', 'text-version'); if (notice) page.append(el('p', '', notice));
  for (const chapter of STORY.chapters) {
    const title = el('h2', 'chapter', chapter.title); title.id = `chapter-${chapter.n}`; title.tabIndex = -1; page.append(title, el('p', '', chapter.intro));
    for (const place of places.filter((p) => p.chapter === chapter.n)) {
      const section = el('section', 'era-text'); section.append(el('h3', '', place.title), el('p', '', place.hint));
      if (place.line) section.append(el('p', '', place.line));
      if (stills[place.id]) section.append(Object.assign(el('img', 'still'), { src: stills[place.id], alt: place.alt, loading: 'lazy' }));
      if (chapter.kind === 'walk' && (STORY.gauges.length || STORY.mix)) {
        const list = el('ul', 'figures'); for (const g of STORY.gauges) list.append(el('li', '', `${labelFor(g, place.figures[g.key])}: ${g.show(place.figures[g.key].value)}`));
        if (STORY.mix) list.append(el('li', '', `${mixTitle(place)}: ${mixParts(place).map(([, label, share]) => `${label.toLowerCase()} ${share}%`).join('; ')}`));
        section.append(list);
      }
      for (const id of place.factIds) { const g = guessFor(id); if (g) section.append(el('p', 'question', g.question)); section.append(factCard(facts.find((f) => f.id === id), 'h4', { between: true })); }
      page.append(section);
    }
  }
  const checked = facts.map((f) => f.checked).sort().at(-1); const when = new Date(`${checked}T12:00:00Z`).toLocaleDateString('en-GB', { month: 'long', year: 'numeric', timeZone: 'UTC' });
  const about = el('p', 'about', `Facts were last checked in ${when}.`);
  // the links appear once the project has a public address
  if (!STORY.repo.includes('OWNER')) about.append(' All facts, sources and code are on ', Object.assign(el('a', '', 'GitHub'), { href: STORY.repo }), '. Found a mistake? ', Object.assign(el('a', '', 'Tell us'), { href: `${STORY.repo}/issues` }), '.');
  page.append(el('p', 'takeaway', STORY.takeaway), el('h2', 'chapter', 'If you want to go further'), furtherList(), about);
  root.replaceChildren(page);
}
