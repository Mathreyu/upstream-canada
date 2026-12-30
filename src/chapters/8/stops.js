/** Chapter 8: its stops on the river and its parts in the text version. No three.js here: the text version loads this file on its own. The fields are explained in src/data/stops.js and src/places.js. */
import { guessFor } from '../../data/guesses.js';

/** The approved question for a fact, with a short label for the river's slider. */
const approved = (factId, label) => { const { question, min, max, step, start, answer, near, better } = guessFor(factId); return { question, label, min, max, step, start, answer, near, better }; };

export const STOPS = [
  {
    chapter: 8, reach: 'today', year: 2021, place: 'A river town in our time', factIds: ['indigenous-people-2021', 'indigenous-languages-2021'], second: 'The languages', sticker: 'canoe', stickerName: 'Canoe',
    guess: { question: 'Think of 100 people in Canada in 2021. How many said they were First Nations, Métis or Inuit?', label: 'in every 100 people', min: 0, max: 40, start: 20, answer: 5, near: 2, better: 0 },
  },
  { chapter: 8, reach: 'c8-toronto', year: 2021, place: 'Toronto, on Lake Ontario', factIds: ['immigrant-share', 'population-2026', 'immigration-levels'], second: 'Everyone, in 2026', third: 'New permanent residents, and people on temporary permits', sticker: 'c8-ferry', stickerName: 'Ferry', guess: approved('immigrant-share', 'in every 100 people') },
  { chapter: 8, reach: 'c8-homes', year: 2023, place: 'A river city', factIds: ['poverty-rate', 'housing-need'], second: 'A year later: homes', guess: approved('poverty-rate', 'in every 100 people') },
  { chapter: 8, reach: 'c8-windsor', year: 2025, place: 'Windsor, on the Detroit River', factIds: ['us-export-share', 'us-tariffs-2025'], second: 'The same year: tariffs', sticker: 'c8-lorry', stickerName: 'Truck', guess: approved('us-export-share', 'of every 100 dollars') },
  { chapter: 8, reach: 'c8-chilcotin', year: 2025, place: 'Chilcotin country, British Columbia', factIds: ['land-title-rulings', 'water-advisories'], line: 'Two court rulings about who holds title to land', second: 'Across Canada: drinking water on reserves' },
  { chapter: 8, reach: 'c8-iqaluit', year: 2026, place: 'Iqaluit, on Frobisher Bay', factIds: ['nunavut-1999'], line: 'In 1999, in the North' },
  { chapter: 8, reach: 'c8-calgary', year: 2026, place: 'Calgary, on the Bow River', factIds: ['alberta-federal-money', 'alberta-petition-2026', 'alberta-reasons-2026'], line: 'In October 2026, Alberta held a vote. First, three facts from before it.', second: 'How the question came to a vote', third: 'A poll two months before the vote' },
  { chapter: 8, reach: 'c8-edmonton', year: 2026, place: 'Edmonton, on the North Saskatchewan', factIds: ['alberta-vote-2026', 'quebec-election-2026', 'bill-21-ruling'], second: 'In Quebec, two weeks before the Alberta vote', third: 'A court ruling on a Quebec law, November 2026', sticker: 'c8-leaf', stickerName: 'Yellow leaf', guess: approved('alberta-vote-2026', 'in every 100 votes') },
];

/** The part of the text version that goes with one stop: the same facts in the same order, and the same line. */
const part = (stop, id, title, hint, alt) => ({ id, chapter: 8, title, factIds: stop.factIds, hint, ...(stop.line && { line: stop.line }), alt });

export const PLACES = [
  { id: 'nations-today', chapter: 8, title: 'Still here', factIds: ['indigenous-people-2021', 'indigenous-languages-2021'], hint: 'The nations of the first chapters are part of the present as well as the past.', alt: 'A river town on a clear spring day: houses, a brick school with a Canadian flag, a yellow school bus, people in everyday clothes on a footpath, and a road bridge upstream.' },
  part(STOPS[1], 'people-now', 'Who comes, and how many', 'People disagree about how many immigrants Canada should admit each year.', 'A summer evening on Lake Ontario. Along a wooden boardwalk, people of many backgrounds walk, sit under pink umbrellas and wait by a ferry. Behind them stand glass towers, a white domed stadium and the CN Tower in low orange light.'),
  part(STOPS[2], 'homes-now', 'Money and homes', 'People disagree about why homes cost so much, and what to do about it.', 'A rainy autumn evening in a river city. Small houses with lit windows stand near the water, tall apartment blocks behind them, and a yellow crane beside a building that is half built. People walk with umbrellas under red and orange trees.'),
  part(STOPS[3], 'trade-now', 'Trade with one neighbour', 'People disagree about how much Canada should rely on the United States.', 'A cold, bright winter morning on a wide river with floating ice. A long blue-green suspension bridge crosses it, carrying lorries. The towers of Detroit stand on the left bank, and snow lies on the Canadian bank on the right.'),
  part(STOPS[4], 'land-now', 'Land and water', 'Questions about land, and about water on reserves, are not settled.', 'A clear summer day. A turquoise river runs below steep tan cliffs and tall pillars of earth, with dry grass, sagebrush and scattered pines. Bighorn sheep stand on a ledge and an eagle circles. People fish from the rocks with long-handled nets.'),
  part(STOPS[5], 'nunavut-now', 'Nunavut', 'Inuit worked for a territory with its own assembly.', 'An October night on Frobisher Bay. Green northern lights hang over a rocky, treeless hillside with patches of snow. Red, blue, yellow and green houses stand on posts with lit windows, and people in warm coats are out near boats pulled up on the shore.'),
  part(STOPS[6], 'alberta-now', 'Alberta before the vote', 'People in Alberta disagree about whether the province gets a fair deal from Canada.', 'A warm August afternoon on the Bow River in Calgary. A low red bridge like a tube of crossing steel bands spans the water. Glass towers and a round tower with a red top stand on the left bank, and the Rocky Mountains are far ahead. People float past on rafts, and others walk and cycle on the path.'),
  part(STOPS[7], 'together-now', 'Quebec, Alberta and Canada', 'Some people in Quebec and Alberta want more power for their province, or a country of their own.', 'A clear October morning in a deep river valley. Yellow trees cover both banks, a long black steel bridge crosses high above the water, and city towers stand on top of the bank. People walk on a path by the shore, geese fly south, and the river goes on ahead.'),
];
