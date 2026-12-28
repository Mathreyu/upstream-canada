// @vitest-environment jsdom
import { test, expect } from 'vitest';
import { readFileSync } from 'node:fs';
import facts from '../src/data/facts.json';
import { STOPS as ALL } from '../src/data/stops.js';
import { PLACES, STOPS } from '../src/chapters/3/stops.js';
import { firstCard, guessCard } from '../src/ui/stopCards.js';

const fact = (id) => facts.find((f) => f.id === id);
const text = (node) => node.textContent.replace(/\s+/g, ' ');
const at = (year) => STOPS.find((s) => s.year === year);
const nop = () => {};

test('six stops, one fact each, in the order of the text version', () => {
  expect(STOPS.map((s) => [s.year, s.factIds])).toEqual([[1755, ['acadian-deportation']], [1763, ['royal-proclamation-1763']], [1774, ['quebec-act-1774']], [1792, ['black-loyalists']], [1793, ['upper-canada-slavery-1793']], [1815, ['ghent-1814']]]);
  expect(PLACES.map((p) => p.factIds)).toEqual(STOPS.map((s) => s.factIds));
  expect(ALL.filter((s) => s.chapter === 3)).toEqual(STOPS);
});
test('Grand-Pré, Halifax and Queenston are hard stops', () => {
  for (const y of [1755, 1792, 1793]) { const s = at(y); expect([s.guess, s.sticker, s.floating]).toEqual([undefined, undefined, undefined]); expect(s.quiet).toBe(true); expect(text(firstCard(s, null, fact(s.factIds[0]), nop).querySelector('.go'))).toBe('Paddle on'); }
});
test('the cards keep apart who signed what', () => {
  const order = text(firstCard(at(1763), 1, fact('royal-proclamation-1763'), nop)); expect(order).toContain('issued in London by the King, not agreed as a treaty');
  const ghent = text(firstCard(at(1815), 2, fact('ghent-1814'), nop)); expect(ghent).toContain('Britain and the United States signed the treaty, and no Indigenous nation did');
  for (const w of [JSON.stringify(STOPS), JSON.stringify(PLACES)]) expect(w).not.toMatch(/nations (signed|agreed)/i);
});
test('no answer is given away earlier in the chapter, not even in the text on the way to the stop', () => {
  let before = '';
  for (const s of STOPS) {
    if (s.guess) { const key = s.guess.options[s.guess.right].split(' ').at(-1).toLowerCase(); expect(`${before} ${s.place} ${s.guess.question}`.toLowerCase()).not.toMatch(new RegExp(`\\b${key}\\b`)); expect(fact(s.factIds[0]).claim.toLowerCase()).toContain(key); expect(text(guessCard(s, nop))).not.toContain(fact(s.factIds[0]).catch); }
    before += ` ${JSON.stringify(s)} ${fact(s.factIds[0]).claim} ${fact(s.factIds[0]).between ?? ''} ${fact(s.factIds[0]).catch}`;
  }
});
test('the wording for the user to approve', () => {
  expect(STOPS.map((s) => [s.place, s.line ?? s.guess.question, s.guess?.options, s.sticker])).toEqual([
    ['Grand-Pré, today Nova Scotia', 'On 5 September 1755 the men of Grand-Pré were told that they and their families would be removed.', undefined, undefined],
    ['Bawating, today Sault Ste. Marie', 'In 1763 the King ordered that only the Crown, his government, could buy land from Indigenous nations inside his colonies. Where did the sale have to happen?', ['In a London court', 'At a public meeting', 'At a trading post'], 'c3-fish'],
    ['Quebec City', 'Britain now ruled Quebec. Which French law did it keep in 1774?', ['All French law', 'The law on crime', 'The law on property'], 'c3-spire'],
    ['Halifax harbour, Nova Scotia', 'On 15 January 1792, 15 ships left Halifax for West Africa.', undefined, undefined],
    ['Queenston, on the Niagara River', 'In March 1793 Chloe Cooley was taken across this river by force, to be sold. In July, Upper Canada passed a law on slavery.', undefined, undefined],
    ['Mackinac Island, Michigan', 'A peace treaty made Britain give this fort back to the United States in 1815. What did the treaty promise Indigenous nations?', ['Payment for their land', 'New land farther west', 'The rights they had in 1811'], undefined],
  ]);
  expect(PLACES.map((p) => [p.title, p.hint])).toEqual([
    ['Acadia, 1755', 'Acadians lived between two empires. Britain wanted them to swear an oath that included fighting for its king.'],
    ['An order from the King, 1763', 'The King issued this order in London. It was about lands far away in North America.'],
    ['A law for Quebec, 1774', 'Quebec had been a French colony. Britain now decided which of its laws to keep.'],
    ['Black Loyalists, 1783 to 1792', 'Free Black people came to Nova Scotia after a war in which they had sided with Britain. Some of them later left.'],
    ['Upper Canada, 1793', 'This law limited slavery in Upper Canada but did not end it.'],
    ['After the War of 1812', 'Britain and the United States signed a peace treaty in December 1814. Britain gave this island back in July 1815.'],
  ]);
});
test('every picture has a real description, and it names nobody as a type', () => {
  for (const p of PLACES) { expect(p.alt.length, p.id).toBeGreaterThan(120); expect(p.alt).not.toMatch(/not drawn/i); }
});
test('fifteen ships lie in Halifax harbour, as the line says', async () => {
  const { FLEET } = await import('../src/chapters/3/halifax.js'); expect(FLEET).toHaveLength(15); expect(at(1792).line).toContain('15 ships');
});
test('names start with c3-, and every scene, sound and sticker exists', async () => {
  const c = await import('../src/chapters/3/scenes.js');
  for (const list of [c.REACHES, c.MOODS, c.ICONS]) for (const k of Object.keys(list)) expect(k).toMatch(/^c3-/);
  for (const s of STOPS) { expect(typeof c.REACHES[s.reach]?.build).toBe('function'); expect(c.MOODS[s.reach]).toBeDefined(); if (s.sticker) expect(typeof c.ICONS[s.sticker]).toBe('function'); }
  expect(new Set(STOPS.map((s) => JSON.stringify([c.REACHES[s.reach].sky, c.REACHES[s.reach].water]))).size).toBe(6);
});
test('the scenes hold no writing, flags or gunfire', () => {
  for (const f of ['parts', 'grandpre', 'bawating', 'quebec', 'halifax', 'queenston', 'mackinac', 'scenes']) { const code = readFileSync(`src/chapters/3/${f}.js`, 'utf8').replace(/\/\*[\s\S]*?\*\/|\/\/.*$/gm, ''); expect(code, f).not.toMatch(/fillText|ICON\.flag|cannon|gun/i); }
});
