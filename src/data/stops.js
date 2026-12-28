import { STOPS as S3 } from '../chapters/3/stops.js';
import { STOPS as S4 } from '../chapters/4/stops.js';
import { STOPS as S5 } from '../chapters/5/stops.js';
import { STOPS as S6 } from '../chapters/6/stops.js';
import { STOPS as S7 } from '../chapters/7/stops.js';
import { STOPS as S8 } from '../chapters/8/stops.js';

/** Five words from the list at the end of Cartier's account, spelled as printed there. s and lat: where the tile floats in the 1535 reach. */
export const WORDS = [
  { icon: 'waves', word: 'Coda', means: 'waves of the sea', s: 34, lat: 4 },
  { icon: 'island', word: 'Cohena', means: 'an island', s: 56, lat: -4 },
  { icon: 'fire', word: 'Azista', means: 'fire', s: 78, lat: 3.5 },
  { icon: 'house', word: 'Canocha', means: 'a house', s: 100, lat: -2 },
  { icon: 'snow', word: 'Canisa', means: 'snow', s: 122, lat: 4 },
];
export const WORDS_SOURCE = { name: 'Cartier’s account, Project Gutenberg', url: 'https://www.gutenberg.org/ebooks/12356' };

/** What Christopher Moore names on the farms of 1666. The tiles float in the 1666 reach. */
export const FARM = [
  { icon: 'wheat', word: 'Wheat', means: 'in the new fields', s: 24, lat: 4 },
  { icon: 'oats', word: 'Oats', means: 'in the new fields', s: 42, lat: -3 },
  { icon: 'buckwheat', word: 'Buckwheat', means: 'in the new fields', s: 60, lat: 2 },
  { icon: 'pig', word: 'Pigs', means: 'on some farms', s: 77, lat: -4 },
  { icon: 'cow', word: 'Cattle', means: 'on some farms', s: 93, lat: 3 },
];
export const FARM_SOURCE = { name: 'Canada’s History: Making it Count', url: 'https://www.canadashistory.ca/explore/business-industry/making-it-count' };

/**
 * The stops the canoe visits, in order, chapter by chapter. Chapters 3 to 8 are in src/chapters/. factIds: one card each, up to three.
 * guess: options with right (an index), or a slider with min, max, step, start, answer and near (how far off still counts as close). A stop may have none.
 * line: a sentence above the first card of a stop without a guess. second, third: a short line above that card.
 * sticker: what the suitcase gets. floating: tiles to steer into. quiet: the music thins at the last card and nothing is collected.
 */
export const STOPS = [
  {
    chapter: 1, reach: '1535', year: 1535, place: 'Stadacona, today Quebec City', factIds: ['word-canada', 'norse-1021'], second: 'About 500 years earlier', sticker: 'town', floating: { title: 'Words from 1535', none: 'Steer into the floating tiles in 1535 to collect them.', note: 'Spelled as French visitors wrote them. ', items: WORDS, source: WORDS_SOURCE },
    guess: { question: 'The people who lived here used the word “Canada”. What did it mean?', options: ['A great river', 'A town', 'Our land'], right: 1 },
  },
  {
    chapter: 1, reach: '1639', year: 1639, place: 'Wendat country, today Ontario', factIds: ['wendat-villages', 'population-before-contact'], second: 'Across all of today’s Canada', quiet: true,
    guess: { question: 'French missionaries counted the villages and hamlets in this country. How many did they count?', label: 'villages and hamlets', min: 1, max: 60, start: 10, answer: 32, near: 4, better: 0 },
  },
  {
    chapter: 1, reach: 'today', year: 2021, place: 'A river town in our time', factIds: ['indigenous-people-2021', 'indigenous-languages-2021'], second: 'The languages', sticker: 'canoe',
    guess: { question: 'Think of 100 people in Canada in 2021. How many said they were First Nations, Métis or Inuit?', label: 'in every 100 people', min: 0, max: 40, start: 20, answer: 5, near: 2, better: 0 },
  },
  {
    chapter: 2, reach: '1640', year: 1640, place: 'Wendat country, today Ontario', factIds: ['wendat-epidemics', 'wendat-dispersal-1649'], second: 'Nine years later', quiet: true,
  },
  {
    chapter: 2, reach: '1666', year: 1666, place: 'Farms near Quebec City', factIds: ['census-1666'], sticker: 'wheat',
    floating: { title: 'On the farms in 1666', none: 'Steer into the floating tiles in 1666 to collect them.', note: '', toast: 'Steer to pick up what was on the farms.', items: FARM, source: FARM_SOURCE },
    guess: { question: 'How many colonists did the census list?', label: 'colonists', min: 0, max: 20000, step: 50, start: 10000, answer: 3215, near: 1000, better: 0 },
  },
  {
    chapter: 2, reach: '1701', year: 1701, place: 'The landing at Montreal', factIds: ['great-peace-1701'],
    guess: { question: '200 canoes of nations allied with the French landed here in July 1701. Why did they come?', options: ['To sell their land', 'To make peace', 'To attack the English'], right: 1 },
  },
  {
    chapter: 2, reach: '1709', year: 1709, place: 'Montreal', factIds: ['slavery-new-france'], line: 'In 1709 an official order made slavery legal here.', quiet: true,
  },
  {
    chapter: 2, reach: '1840', year: 1840, place: 'Red River, today Winnipeg', factIds: ['metis-2021'], sticker: 'cart',
    guess: { question: '1,807,250 people said they were First Nations, Métis or Inuit in 2021. How many of them said Métis?', label: 'people', min: 0, max: 1800000, step: 10000, start: 900000, answer: 624220, near: 100000, better: 0 },
  },
  ...[S3, S4, S5, S6, S7, S8].flat(),
];
