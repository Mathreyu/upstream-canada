import { STORY } from './story.js';
import { PLACES as P3 } from './chapters/3/stops.js';
import { PLACES as P4 } from './chapters/4/stops.js';
import { PLACES as P5 } from './chapters/5/stops.js';
import { PLACES as P6 } from './chapters/6/stops.js';
import { PLACES as P7 } from './chapters/7/stops.js';
import { PLACES as P8 } from './chapters/8/stops.js';

/**
 * The parts of the story, in order: a year, a town, a person, a room, whatever this subject is built from.
 * figures: one per gauge in story.js, { value, at } where `at` is the year when it is not the place's own.
 * hint: one or two plain sentences. alt: describes the picture of this place, once it has one.
 */
export const PLACES = [
  { id: 'norse-and-name', chapter: 1, title: 'A name, and earlier visitors', factIds: ['word-canada', 'norse-1021'], hint: 'Norse people came about 1,000 years ago. French ships came about 500 years after them.', alt: 'A pixel-art river in autumn. Five bark-covered longhouses with smoke rising from their roofs stand on the right bank, with canoes on the shore and people around a fire. A red canoe waits on the water.' },
  { id: 'first-nations', chapter: 1, title: 'Many nations', factIds: ['wendat-villages', 'population-before-contact'], hint: 'Farming towns, hunting peoples and trading nations covered the land. Nobody counted them all.', alt: 'A summer evening. Behind a curved fence of wooden stakes stand four large bark-covered longhouses. Corn grows beside the town, bark canoes lie on the shore, and two French priests in black stand among the people there.' },
  { id: 'nations-today', chapter: 1, title: 'Still here', factIds: ['indigenous-people-2021', 'indigenous-languages-2021'], hint: 'The nations of this chapter are part of the present as well as the past.', alt: 'A river town on a clear spring day: houses, a brick school with a Canadian flag, a yellow school bus, people in everyday clothes on a footpath, and a road bridge upstream.' },
  { id: 'wendat-1640', chapter: 2, title: 'Sickness in Wendat country', factIds: ['wendat-epidemics', 'wendat-dispersal-1649'], hint: 'Diseases from Europe and long wars changed the balance between nations.', alt: 'The same town as in 1639, at the end of autumn in low light. Smoke rises from four large bark-covered longhouses behind the curved fence of stakes. The corn is cut to dry stalks, canoes lie on the shore, and a few people stand together outside.' },
  { id: 'new-france', chapter: 2, title: 'A small colony', factIds: ['census-1666'], hint: 'New France was a thin line of farms and towns along the St. Lawrence.', alt: 'A summer day on a wide river. Low houses of stacked squared logs stand along the bank, with fields of wheat, oats and flowering buckwheat behind them, tree stumps, and woods on the hills. Two cows and some pigs stand in a pen, and people work beside the houses.' },
  { id: 'great-peace', chapter: 2, title: 'The Great Peace', factIds: ['great-peace-1701'], hint: 'After a long war, many nations met at Montreal.', alt: 'A July day at Montreal. Bark canoes lie along an open bank and more are coming in. Groups of people in plain clothes stand and talk around three fires. Behind them is a wooden palisade with low log houses above it.' },
  { id: 'slavery', chapter: 2, title: 'Slavery in the colony', factIds: ['slavery-new-france'], hint: 'Some of the people in New France were enslaved.', line: 'In 1709 an official order made slavery legal here.', alt: 'The same town on a winter evening. Snow lies on the bank and on the roofs, and light shows in the windows of the houses behind the palisade. Nobody is outside.' },
  { id: 'metis', chapter: 2, title: 'A new people', factIds: ['metis-2021'], hint: 'Fur trade families in the West became a people of their own.', alt: 'A summer evening on open prairie beside a river. Log houses with thatched roofs stand along the bank. Horses pull carts made only of wood, with two tall wheels, and people stand around a fire.' },
  ...[P3, P4, P5, P6, P7, P8].flat(),
];
export const kindOf = (place) => STORY.chapters.find((c) => c.n === place.chapter).kind;
export const WALK = PLACES.filter((p) => kindOf(p) === 'walk');
