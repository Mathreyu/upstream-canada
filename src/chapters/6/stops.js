/** Chapter 6: its stops on the river and its parts in the text version. No three.js here: the text version loads this file on its own. The fields are explained in src/data/stops.js and src/places.js. */
export const STOPS = [
  {
    chapter: 6, reach: 'c6-1914', year: 1914, place: 'Vancouver harbour', factIds: ['komagata-maru-1914'], quiet: true,
    line: 'The ship lay here from May to July 1914.',
  },
  {
    chapter: 6, reach: 'c6-1915', year: 1915, place: 'Halifax, Nova Scotia', factIds: ['ww1-served', 'vimy-1917', 'hundred-days-1918'], second: 'Two years later, in France', third: 'The last months of the war, 1918',
    guess: { question: 'Think of 100 people in Canada’s army when the First World War ended. How many of them had been born in Canada?', label: 'in every 100 people', min: 0, max: 100, start: 80, answer: 51, near: 5, better: 0 },
  },
  {
    chapter: 6, reach: 'c6-1916', year: 1916, place: 'Pictou, Nova Scotia', factIds: ['ww1-kept-out', 'pegahmagabow'], second: 'A soldier from Ontario', quiet: true,
    line: 'The battalion for Black soldiers was formed here in 1916.',
  },
  {
    chapter: 6, reach: 'c6-1917', year: 1917, place: 'Quebec City', factIds: ['federal-vote', 'conscription-1917'], second: 'The main issue in the election of December 1917',
    guess: { question: 'Most women could vote in federal elections from 1918. From which year could all adult First Nations people with Indian status vote?', options: ['From 1953', 'From 1960', 'From 1982'], right: 1 },
  },
  {
    chapter: 6, reach: 'c6-1922', year: 1922, place: 'Toronto harbour, on Lake Ontario', factIds: ['insulin-1922'], sticker: 'c6-vial', stickerName: 'Medicine bottle',
    guess: { question: 'Three researchers gave their university the patent (legal rights) to a new medicine. What price did the agreement name?', options: ['A million dollars', 'One dollar', 'Ten thousand dollars'], right: 1 },
  },
  {
    chapter: 6, reach: 'c6-1931', year: 1931, place: 'The Ottawa River below Parliament', factIds: ['westminster-1931', 'depression-1933', 'unemployment-insurance-1940'], second: 'Two years later', third: 'Nine years later, in 1940',
  },
  {
    chapter: 6, reach: 'c6-1939', year: 1939, place: 'The Atlantic coast, Nova Scotia', factIds: ['st-louis-1939'], quiet: true,
    line: 'On this voyage, the ship never reached Canada’s coast.',
  },
  {
    chapter: 6, reach: 'c6-1941', year: 1941, place: 'Bedford Basin, Halifax', factIds: ['ww2-served', 'air-training', 'juno-1944'], second: 'Training air crews in Canada', third: 'Three years later, in France',
    guess: { question: 'Supply ships met here before they crossed the Atlantic together. How many fighting ships did Canada’s navy run in this war?', label: 'fighting ships', min: 0, max: 800, step: 10, start: 60, answer: 471, near: 70, better: 0 },
  },
  {
    chapter: 6, reach: 'c6-1942', year: 1942, place: 'Steveston, on the Fraser River', factIds: ['japanese-canadians-1942'], quiet: true,
    line: 'These boats belonged to Japanese Canadian fishermen. The navy took them.',
  },
  {
    chapter: 6, reach: 'c6-1945', year: 1945, place: 'A canal town in the Netherlands', factIds: ['netherlands-1945'], sticker: 'c6-tulip', stickerName: 'Tulip',
    guess: { question: 'People in the Netherlands still send something to Ottawa every year. What do they send?', options: ['Thousands of tulips', 'Thousands of candles', 'Thousands of letters'], right: 0 },
  },
  {
    chapter: 6, reach: 'c6-1948', year: 1948, place: 'A fishing village in Newfoundland', factIds: ['newfoundland-1948'], sticker: 'c6-dory', stickerName: 'Fishing boat',
    guess: { question: 'In July 1948 the people of Newfoundland voted on joining Canada. Of every 100 votes, how many were for joining?', label: 'in every 100 votes', min: 0, max: 100, start: 75, answer: 52, near: 4, better: 0 },
  },
];

export const PLACES = [
  { id: 'turned-away-1914', chapter: 6, title: 'Turned away at Vancouver, 1914', factIds: ['komagata-maru-1914'], hint: 'Canada and India belonged to the same empire. A Canadian rule from 1908 still kept most people from India out.', line: 'The ship lay here from May to July 1914.', alt: 'A still summer evening in Vancouver harbour. A long dark steamship with one funnel lies at anchor close to a wooded shore, with mountains behind it. Small figures stand along its rail.' },
  { id: 'first-war', chapter: 6, title: 'The First World War, 1914 to 1918', factIds: ['ww1-served', 'vimy-1917', 'hundred-days-1918'], hint: 'Nearly half of the people in Canada’s army were born in another country.', alt: 'A bright May morning at Halifax. A black steamship with one very tall funnel lies at a pier. Soldiers in brown uniforms and their families stand together on the pier. Wooden houses climb the hill behind.' },
  { id: 'kept-trying', chapter: 6, title: 'They asked to serve', factIds: ['ww1-kept-out', 'pegahmagabow'], hint: 'Recruiters turned away many Black and Japanese Canadian men. Francis Pegahmagabow served, then pressed Ottawa for the rights of his people.', line: 'The battalion for Black soldiers was formed here in 1916.', alt: 'A summer evening at Pictou, Nova Scotia. Black soldiers in brown uniforms stand and work on a wooden wharf beside stacks of timber. Two sailing schooners are tied up, and stone houses stand along the street behind.' },
  { id: 'who-votes', chapter: 6, title: 'Who could vote', factIds: ['federal-vote', 'conscription-1917'], hint: 'The First World War changed the vote and divided the country.', alt: 'Quebec City on a snowy December evening. Men and a few women wait in line at a lit doorway in the lower town. A large hotel with green roofs stands on the cliff above. Pieces of ice float on the river.' },
  { id: 'insulin-1922', chapter: 6, title: 'Insulin in Toronto, 1922', factIds: ['insulin-1922'], hint: 'A new medicine kept people with diabetes alive. The people who made it argued over who should get the credit.', alt: 'Toronto harbour on a cold January afternoon, with the low sun on the city. One very tall building of pale stone stands above brick warehouses with lit windows. A white ferry with two decks and a tall black funnel is tied up at a wooden dock. People in long coats walk past a motor truck, a horse and wagon and stacks of crates, and a little ice floats on the water.' },
  { id: 'own-laws', chapter: 6, title: 'New laws and hard times, 1931 to 1940', factIds: ['westminster-1931', 'depression-1933', 'unemployment-insurance-1940'], hint: 'Canada became free to make its own laws while many people had no work. New government programs came in the 1940s.', alt: 'Late autumn on the Ottawa River. The stone Parliament buildings, a round library and a tall clock tower stand on a cliff above the water. Logs float inside a boom, and a few people walk along the shore.' },
  { id: 'turned-away-1939', chapter: 6, title: 'Turned away on the Atlantic, 1939', factIds: ['st-louis-1939'], hint: 'Several countries refused the same ship.', line: 'On this voyage, the ship never reached Canada’s coast.', alt: 'The Atlantic coast at dusk. A white lighthouse with a red top stands on bare rock. The sea is empty as far as you can see.' },
  { id: 'second-war', chapter: 6, title: 'The Second World War, 1939 to 1945', factIds: ['ww2-served', 'air-training', 'juno-1944'], hint: 'About one in every eleven people in Canada put on a uniform.', alt: 'A cold early morning in Bedford Basin, Halifax. Many grey cargo ships lie at anchor in rows. Sailors in dark blue stand on a small wooden jetty beside crates, and there is some snow on the hills.' },
  { id: 'coast-1942', chapter: 6, title: 'The coast, 1942', factIds: ['japanese-canadians-1942'], hint: 'Canada was at war with Japan. The government forced Japanese Canadians from the coast and sold their homes.', line: 'These boats belonged to Japanese Canadian fishermen. The navy took them.', alt: 'A grey, rainy day at Steveston. Many small fishing boats are tied together in rows with nobody on them. Wooden houses on posts stand behind them with dark windows and closed doors. Nobody is outside.' },
  { id: 'liberation', chapter: 6, title: 'The Netherlands, 1945', factIds: ['netherlands-1945'], hint: 'Dutch schoolchildren visit Canadian war cemeteries and lay flowers on the graves.', alt: 'A canal town in the Netherlands on a sunny May day. Tall narrow brick houses stand on both sides of the water with Dutch flags and a few red Canadian flags. Crowds on the quays greet Canadian soldiers, and lorries bring boxes of food.' },
  { id: 'newfoundland', chapter: 6, title: 'Newfoundland joins', factIds: ['newfoundland-1948'], hint: 'The people of Newfoundland voted on whether to join Canada.', alt: 'A sunny July morning in a Newfoundland harbour. Dark red fishing sheds stand over the water on wooden posts. Fish dry on wooden platforms, small boats float below, and painted wooden houses and a white church stand on the rocks.' },
];
