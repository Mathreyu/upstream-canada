/** Chapter 5: its stops on the river and its parts in the text version. No three.js here: the text version loads this file on its own. The fields are explained in src/data/stops.js and src/places.js. */
const TREATY = 'A treaty is a formal agreement. This one was between the queen’s government and Cree and other nations.';
const BATOCHE = 'A battle was fought at this Métis village in May 1885.';
const TAX = 'In 1904 Canada raised the tax on Chinese newcomers to $500.';
const SCHOOL = 'A national commission said these schools were created to separate children from their families and their culture.';

export const STOPS = [
  {
    chapter: 5, reach: 'c5-1870', year: 1870, place: 'Red River, today Winnipeg', factIds: ['ruperts-land', 'manitoba-act-1870'], second: 'The same year, at Red River', sticker: 'c5-steamer', stickerName: 'Steamboat',
    guess: { question: 'The Hudson’s Bay Company claimed a huge part of today’s West and North. How much did Canada pay for this claim?', label: 'British pounds', min: 0, max: 2000000, step: 10000, start: 1000000, answer: 300000, near: 100000, better: 0 },
  },
  { chapter: 5, reach: 'c5-1876', year: 1876, place: 'Fort Carlton, Saskatchewan', factIds: ['treaty-6-1876'], line: TREATY },
  { chapter: 5, reach: 'c5-batoche', year: 1885, place: 'Batoche, today Saskatchewan', factIds: ['resistance-1885', 'indian-act-bans'], line: BATOCHE, second: 'A ban made law one year earlier', quiet: true },
  {
    chapter: 5, reach: 'c5-1885', year: 1885, place: 'Fraser Canyon, British Columbia', factIds: ['railway-1885'], sticker: 'c5-train', stickerName: 'Train',
    guess: { question: 'Canada wanted a railway to the Pacific. What did it give a private company to get one?', options: ['Money, but no land', 'Land, but no money', 'Money, land and finished track'], right: 2 },
  },
  { chapter: 5, reach: 'c5-1904', year: 1904, place: 'Vancouver harbour', factIds: ['head-tax'], line: TAX, quiet: true },
  { chapter: 5, reach: 'c5-1907', year: 1907, place: 'A residential school on the prairies', factIds: ['residential-schools', 'bryce-1907'], line: SCHOOL, second: 'A doctor’s report from this year', quiet: true },
  {
    chapter: 5, reach: 'c5-1911', year: 1911, place: 'Farm country on the prairies', factIds: ['prairie-growth'], sticker: 'c5-elevator', stickerName: 'Grain elevator',
    guess: { question: 'In 1901, Manitoba, Saskatchewan and Alberta had 419,512 people. How many did they have in 1911?', label: 'people', min: 0, max: 3000000, step: 10000, start: 600000, answer: 1328121, near: 150000, better: 0 },
  },
];

export const PLACES = [
  { id: 'red-river', chapter: 5, title: 'Red River, 1870', factIds: ['ruperts-land', 'manitoba-act-1870'], hint: 'Canada bought a claim to land where other people already lived.', alt: 'The Red River on a summer day in 1870. A white steamboat with a large red paddle wheel lies at the grassy bank. Behind it are the stone walls and round towers of a fort, a few wooden houses, and carts with two high wheels.' },
  { id: 'treaty-6', chapter: 5, title: 'Treaty 6', factIds: ['treaty-6-1876'], hint: 'Cree and other nations made this treaty with the Crown: here, Canada’s government acting for the queen.', line: TREATY, alt: 'A river valley early on a summer morning. White tipis stand on the bank beside a fort with a wooden fence. Horses, carts and small groups of people are between them, with hills behind.' },
  { id: 'year-1885', chapter: 5, title: '1885 in the Northwest', factIds: ['resistance-1885', 'indian-act-bans'], hint: 'Métis and First Nations fighters fought Canadian forces. A law also banned First Nations ceremonies.', line: BATOCHE, alt: 'A quiet village on a river bank under a grey sky. Two-floor wooden houses stand along a trail, with two empty carts. Further back is a small white church with an open bell tower. A flat ferry hangs on a cable across the river. Nobody is outside.' },
  { id: 'railway', chapter: 5, title: 'The railway', factIds: ['railway-1885'], hint: 'The railway joined eastern Canada to the Pacific coast.', alt: 'A railway on a ledge above a river, below a steep rocky slope in autumn. The track crosses a low wooden bridge and goes into a tunnel. Workers stand beside the track with shovels, near tents and log cabins.' },
  { id: 'head-tax', chapter: 5, title: 'The head tax', factIds: ['head-tax'], hint: 'Thousands of Chinese workers helped build the railway. The tax began in 1885, the year of the last spike.', line: TAX, alt: 'A harbour on a dark, wet winter afternoon. A white steamship with two yellow funnels lies at a wooden wharf. People with bags and trunks walk in a line from the ship to a long wooden shed with lit windows. Town buildings stand behind.' },
  { id: 'schools', chapter: 5, title: 'Residential schools', factIds: ['residential-schools', 'bryce-1907'], hint: 'Schools like this ran for more than 100 years.', line: SCHOOL, alt: 'A large plain brick building with three floors stands alone on a low rise above a prairie river. There are barns, a small house, fenced fields and a few bare young trees. The sky is grey. Nobody is outside.' },
  { id: 'settlers', chapter: 5, title: 'The farm rush', factIds: ['prairie-growth'], hint: 'People came from eastern Canada and from other countries to claim farms.', alt: 'Farm country by a prairie river in late summer. Yellow wheat grows near a house with walls of earth and a small dark shack. Behind them stand tall red grain elevators beside a railway. A family stands by the house, and horses pull a green wagon.' },
];
