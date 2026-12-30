/** Chapter 3: its stops on the river and its parts in the text version. No three.js here: the text version loads this file on its own. The fields are explained in src/data/stops.js and src/places.js. */
const COOLEY = 'In March 1793 Chloe Cooley was taken across this river by force, to be sold. In July, Upper Canada passed a law on slavery.';
export const STOPS = [
  {
    chapter: 3, reach: 'c3-1755', year: 1755, place: 'Grand-Pré, today Nova Scotia', factIds: ['acadian-deportation'], line: 'On 5 September 1755 the men of Grand-Pré were told that they and their families would be removed.', quiet: true,
  },
  {
    chapter: 3, reach: 'c3-1763', year: 1763, place: 'Bawating, today Sault Ste. Marie', factIds: ['royal-proclamation-1763'], sticker: 'c3-fish', stickerName: 'Whitefish',
    guess: { question: 'In 1763 the King ordered that only the Crown, his government, could buy land from Indigenous nations inside his colonies. Where did the sale have to happen?', options: ['At a public meeting', 'In a London court', 'At a trading post'], right: 0 },
  },
  {
    chapter: 3, reach: 'c3-1774', year: 1774, place: 'Quebec City', factIds: ['quebec-act-1774'], sticker: 'c3-spire', stickerName: 'Church tower',
    guess: { question: 'Britain now ruled Quebec. Which French law did it keep in 1774?', options: ['All French law', 'The law on crime', 'The law on property'], right: 2 },
  },
  {
    chapter: 3, reach: 'c3-1792', year: 1792, place: 'Halifax harbour, Nova Scotia', factIds: ['black-loyalists'], line: 'On 15 January 1792, 15 ships left Halifax for West Africa.', quiet: true,
  },
  { chapter: 3, reach: 'c3-1793', year: 1793, place: 'Queenston, on the Niagara River', factIds: ['upper-canada-slavery-1793'], line: COOLEY, quiet: true },
  {
    chapter: 3, reach: 'c3-1815', year: 1815, place: 'Mackinac Island, Michigan', factIds: ['ghent-1814'],
    guess: { question: 'A peace treaty made Britain give this fort back to the United States in 1815. What did the treaty promise Indigenous nations?', options: ['Payment for their land', 'New land farther west', 'The rights they had in 1811'], right: 2 },
  },
];

export const PLACES = [
  { id: 'acadia', chapter: 3, title: 'Acadia, 1755', factIds: ['acadian-deportation'], hint: 'Acadians lived between two empires. Britain wanted them to swear an oath that included fighting for its king.', line: STOPS[0].line, alt: 'A grey September morning by the sea. Behind a long grassy bank of earth lie fields of yellow grain and stacks of cut hay. Wooden houses with thatched roofs, apple trees and a windmill stand on the higher ground. A few women and children stand outside. Five sailing ships wait at anchor in the bay.' },
  { id: 'kings-order', chapter: 3, title: 'An order from the King, 1763', factIds: ['royal-proclamation-1763'], hint: 'The King issued this order in London. It was about lands far away in North America.', alt: 'A clear October morning at the foot of white rapids. Round lodges covered with birch bark stand on a grassy shore among red and yellow trees. Fish dry on racks over small fires. On the water, people stand in the bows of bark canoes and dip nets on long poles.' },
  { id: 'quebec-act', chapter: 3, title: 'A law for Quebec, 1774', factIds: ['quebec-act-1774'], hint: 'Quebec had been a French colony. Britain now decided which of its laws to keep.', alt: 'A bright summer day at Quebec. Tall stone houses with steep roofs stand close together along the river, with small boats, barrels and people on the shore. Above them, on a cliff, are more houses and churches with pointed towers. Sailing ships lie on the blue water.' },
  { id: 'black-loyalists', chapter: 3, title: 'Black Loyalists, 1783 to 1792', factIds: ['black-loyalists'], hint: 'Free Black people came to Nova Scotia after a war in which they had sided with Britain. Some of them later left.', line: STOPS[3].line, alt: 'A winter morning in Halifax harbour. Fifteen sailing ships with snow on their rolled-up sails lie at anchor. Black families in coats, hats and shawls stand on a wooden wharf with their boxes and bundles, and rowing boats carry people out. Wooden houses with lit windows and a red church climb the snowy hill behind them.' },
  { id: 'slavery-law', chapter: 3, title: 'Upper Canada, 1793', factIds: ['upper-canada-slavery-1793'], hint: 'This law limited slavery in Upper Canada but did not end it.', line: COOLEY, alt: 'A grey March evening on a wide green river with a steep ridge ahead. On the right bank are a wooden wharf, storehouses, small log houses and, higher up, a large grey stone house with covered galleries. The far bank is close, dark and wooded. The trees are bare and nobody is outside.' },
  { id: 'after-1812', chapter: 3, title: 'After the War of 1812', factIds: ['ghent-1814'], hint: 'Britain and the United States signed a peace treaty in December 1814. Britain gave this island back in July 1815.', alt: 'A pink summer evening on a curved bay. A white stone fort stands on a cliff above a village of low log houses. Along the beach are round lodges covered with bark, many bark canoes, and groups of people around three fires. A ship with two masts lies at anchor.' },
];
