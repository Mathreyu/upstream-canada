/** Chapter 4: its stops on the river and its parts in the text version. No three.js here: the text version loads this file on its own. The fields are explained in src/data/stops.js and src/places.js. */
const VILLAGE = 'In November 1837, rebels and British soldiers fought in this village.';
const DESCENDANTS = 'Their descendants today';
const ISLAND = 'Ships had to stop at this island, so that doctors could look for disease.';

export const STOPS = [
  { chapter: 4, reach: 'c4-1837', year: 1837, place: 'Saint-Denis, in today’s Quebec', factIds: ['rebellions-lower-canada', 'durham-report-1839'], line: VILLAGE, second: 'Early in 1839, after both uprisings', quiet: true },
  {
    chapter: 4, reach: '1840', year: 1840, place: 'Red River, today Winnipeg', factIds: ['metis-2021'], line: DESCENDANTS, sticker: 'cart', stickerName: 'Red River cart',
    guess: { question: 'In the 2021 census, how many people in Canada said they were Métis?', label: 'people', min: 0, max: 1800000, step: 10000, start: 900000, answer: 624220, near: 100000, better: 0 },
  },
  { chapter: 4, reach: 'c4-1847', year: 1847, place: 'Grosse Île, near Quebec City', factIds: ['famine-migration-1847'], line: ISLAND, quiet: true },
  {
    chapter: 4, reach: 'c4-1848', year: 1848, place: 'Montreal', factIds: ['responsible-government-1848'], sticker: 'c4-sleigh', stickerName: 'Sleigh',
    guess: { question: 'In March 1848 a new government took office in Montreal. Who had chosen it?', options: ['The elected majority', 'The British Parliament', 'Church leaders'], right: 0 },
  },
  {
    // The army and the post office went to the federal government: British North America Act, 1867, section 91(5) and (7). Hospitals: section 92(7).
    chapter: 4, reach: 'c4-1867', year: 1867, place: 'Ottawa', factIds: ['confederation-1867'], sticker: 'c4-raft', stickerName: 'Timber raft',
    guess: { question: 'In 1867 a law split the work of government between Ottawa and the provinces. Which of these went to the provinces?', options: ['The army', 'Hospitals', 'The post office'], right: 1 },
  },
];

export const PLACES = [
  { id: 'rebellion', chapter: 4, title: 'Rebellion, 1837 to 1839', factIds: ['rebellions-lower-canada', 'durham-report-1839'], hint: 'Elected members could speak, but governors sent from Britain could ignore them.', line: VILLAGE, alt: 'A village beside a narrow river in the first snow of November. A stone church with two towers stands among stone and wooden houses with steep roofs. Smoke rises from the chimneys, thin ice lies along the bank, and three people stand by the church.' },
  { id: 'metis', chapter: 4, title: 'A new people', factIds: ['metis-2021'], hint: 'Fur trade families in the West became a people of their own.', line: DESCENDANTS, alt: 'A summer evening on open prairie beside a river. Log houses with thatched roofs stand along the bank. Horses pull carts made only of wood, with two tall wheels, and people stand around a fire.' },
  { id: 'famine-ships', chapter: 4, title: 'The famine ships, 1847', factIds: ['famine-migration-1847'], hint: 'In a famine, people do not have enough food. Many people left Ireland because of one.', line: ISLAND, alt: 'A hot, hazy summer day at a rocky island with fir trees. Sailing ships with three masts lie at anchor in a long line, their sails rolled up. On the shore are long pale sheds, a small chapel, a wharf with two small boats, and rows of white tents.' },
  { id: 'self-government', chapter: 4, title: 'Self-government, 1848', factIds: ['responsible-government-1848'], hint: 'The colony now made its own decisions on local matters.', alt: 'A bright March day at Montreal. Ice lies along the stone quay and snow on the street. Horses pull sleighs past a long two-storey grey stone building, which was the parliament, and rows of stone warehouses. The two square towers of a large church stand behind them, and people in winter coats talk on the quay.' },
  { id: 'confederation', chapter: 4, title: 'Confederation, 1867', factIds: ['confederation-1867'], hint: 'Confederation is the name for the joining of the colonies into one country.', alt: 'A warm July afternoon on a wide river at Ottawa. New stone parliament buildings with steep roofs stand on a high cliff, and one part still has wooden scaffolding. Below, men work on rafts of squared timber with small cabins, and piles of sawn boards fill the shore.' },
];
