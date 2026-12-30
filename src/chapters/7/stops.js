/** Chapter 7: its stops on the river and its parts in the text version. No three.js here: the text version loads this file on its own. The fields are explained in src/data/stops.js and src/places.js. */
export const STOPS = [
  {
    chapter: 7, reach: 'c7-1958', year: 1958, place: 'Lake St. Lawrence, near Cornwall, Ontario', factIds: ['seaway-1958'], quiet: true,
    line: 'Before July 1958, villages and farms stood here.',
  },
  {
    chapter: 7, reach: 'c7-1962', year: 1962, place: 'Saskatoon, Saskatchewan', factIds: ['medicare-1962'],
    guess: { question: 'Saskatchewan’s public insurance for doctors’ care was set to start on 1 July 1962. What did most doctors do that day?', options: ['They joined the plan', 'They lowered their fees', 'They went on strike'], right: 2 },
  },
  {
    chapter: 7, reach: 'c7-1963', year: 1963, place: 'Shawinigan, Quebec', factIds: ['quiet-revolution'], sticker: 'c7-bulb', stickerName: 'Light bulb',
    guess: { question: 'In Quebec’s 1962 election, the Liberals’ slogan was “Maîtres chez nous”. What did they mean?', options: ['We are our own masters', 'French is our language', 'Lower taxes for all'], right: 0 },
  },
  {
    chapter: 7, reach: 'c7-1967expo', year: 1967, place: 'Expo 67, Montreal', factIds: ['expo-67', 'habitat-67'], second: 'A building at the fair, and the man who designed it', sticker: 'c7-dome', stickerName: 'Dome',
    guess: { question: 'In 1967, about 20 million people lived in Canada. How many paid admissions did the world’s fair in Montreal count in six months?', label: 'million admissions', min: 0, max: 100, step: 1, start: 10, answer: 50, near: 8, better: 0 },
  },
  {
    chapter: 7, reach: 'c7-1967', year: 1967, place: 'Vancouver airport, on the Fraser River', factIds: ['points-system-1967', 'immigrant-health-workers-2021'], second: 'In 2021: who works in health care', sticker: 'c7-plane', stickerName: 'Airplane',
    guess: { question: 'From October 1967, Canada gave points to people who wanted to immigrate. Which of these gave points?', options: ['Their work skills', 'Their religion', 'Their country of birth'], right: 0 },
  },
  { chapter: 7, reach: 'c7-1970', year: 1970, place: 'Montreal, by the Lachine Canal', factIds: ['october-crisis-1970'], quiet: true },
  { chapter: 7, reach: 'c7-1973', year: 1973, place: 'A Nisga’a village on the Nass River', factIds: ['nisgaa-1973'] },
  {
    chapter: 7, reach: 'c7-1980', year: 1980, place: 'Oil country, Alberta', factIds: ['energy-program-1980'],
    guess: { question: 'In October 1980, Ottawa put new taxes on oil and gas, and Alberta’s oil was sold to the rest of Canada at a discount. What did Alberta’s premier do?', options: ['He raised the price of gas', 'He closed the border', 'He cut oil production'], right: 2 },
  },
  { chapter: 7, reach: 'c7-1982', year: 1982, place: 'Ottawa, on the Ottawa River', factIds: ['charter-1982', 'two-languages'], second: 'English and French, from 1961 to 2021' },
  {
    chapter: 7, reach: 'c7-1988', year: 1988, place: 'The Welland Canal, Ontario', factIds: ['free-trade-1988'], sticker: 'c7-laker', stickerName: 'Lake ship',
    guess: { question: 'Free trade means few or no taxes on goods that cross a border. In 1988, one large party wanted it with the United States, and it won the election. Of every 100 votes, how many did it get?', label: 'in every 100 votes', min: 0, max: 100, step: 1, start: 60, answer: 43, near: 4, better: 0 },
  },
  {
    chapter: 7, reach: 'c7-1995', year: 1995, place: 'A village on the St. Lawrence, Quebec', factIds: ['quebec-referendum-1995'],
    guess: { question: 'On 30 October 1995, Quebec voted on becoming sovereign. How many votes separated Yes and No?', label: 'votes', min: 0, max: 400000, step: 2000, start: 200000, answer: 54288, near: 20000, better: 0 },
  },
  {
    chapter: 7, reach: 'c7-1997', year: 1997, place: 'A river town in Quebec', factIds: ['quebec-child-care'],
    guess: { question: 'In 1997, about 60 in every 100 mothers of children under 6 in Quebec had a job. What was it in 2025?', label: 'in every 100 mothers', min: 0, max: 100, step: 1, start: 60, answer: 83.1, near: 4, better: 0 },
  },
];

export const PLACES = [
  { id: 'seaway-1958', chapter: 7, title: 'A river is flooded, 1958', factIds: ['seaway-1958'], hint: 'A power dam and a ship route brought electricity and trade. Thousands of people had to move.', line: 'Before July 1958, villages and farms stood here.', alt: 'A hazy July morning on the St. Lawrence. An old street and its sidewalks run down a slope and disappear under the water. Square stone foundations and tree stumps are left beside it, some already in the river. A few people stand and look, and a boy has stopped with his bicycle. Two people sit in a rowing boat above the old street. Rows of small new houses stand on higher ground, and a long concrete dam closes the river far ahead.' },
  { id: 'doctors-1962', chapter: 7, title: 'Public insurance for doctors’ care', factIds: ['medicare-1962'], hint: 'It started in one province. Later a federal law supported the same idea across Canada.', alt: 'A bright summer day in Saskatoon. A large hospital of pale stone, with rows of windows and a notched roofline, stands above the river. Nurses in white, families and cars of the time are in front of it, and a bridge with round arches crosses the river.' },
  { id: 'quebec-1963', chapter: 7, title: 'Quebec changes', factIds: ['quiet-revolution'], hint: 'In the 1960s the government of Quebec took a much larger role in electricity, schools and hospitals.', alt: 'A cool spring morning at Shawinigan. Five wide steel pipes run down a hill to a long brick power station with tall arched windows. Steel towers carry power lines over the river, and white water falls over a dam.' },
  { id: 'expo-67', chapter: 7, title: 'A fair for the world', factIds: ['expo-67', 'habitat-67'], hint: 'Countries from around the world built pavilions on the river at Montreal.', alt: 'A bright summer day on the St. Lawrence at Montreal. A huge clear dome made of steel triangles stands behind a busy promenade with coloured pennants. A small open train on a raised track runs through the dome. White tents and homes built of stacked boxes stand further up the river, and sailing boats are on the water.' },
  { id: 'points-1967', chapter: 7, title: 'Points for newcomers', factIds: ['points-system-1967', 'immigrant-health-workers-2021'], hint: 'Canada changed how it chose who could come.', alt: 'A clear autumn morning at Vancouver’s airport, beside the Fraser River. People of many backgrounds walk from a white and red jet with their suitcases, and others wait to meet them. A small yellow plane floats at a dock, and there are mountains behind.' },
  { id: 'october-1970', chapter: 7, title: 'October 1970', factIds: ['october-crisis-1970'], hint: 'Some people in Quebec wanted independence. A small group turned to violence.', alt: 'An autumn evening by the Lachine Canal in Montreal. Brick houses with outside staircases stand in a row, with light in some windows. A few people walk home under street lamps, past parked cars.' },
  { id: 'nisgaa-1973', chapter: 7, title: 'The Nisga’a in court', factIds: ['nisgaa-1973'], hint: 'Nisga’a elders asked the courts about title to their land.', alt: 'A clear winter day in the mountains. A long, narrow footbridge hangs over the Nass River and leads to a village of wooden houses with snow on the roofs. People in winter coats carry boxes and talk.' },
  { id: 'oil-1980', chapter: 7, title: 'Oil, Alberta and Ottawa', factIds: ['energy-program-1980'], hint: 'Alberta and the federal government disagreed about the price of oil and who should get the money from it.', alt: 'Sunset in late October in the west of Alberta. Oil pumps rock slowly on dry yellow grass beside a river. Behind them stand round storage tanks, and far away a drilling rig with lights on its mast. Cattle graze behind a fence, and workers in hard hats talk beside a pickup truck.' },
  { id: 'charter-1982', chapter: 7, title: 'The Charter, 1982', factIds: ['charter-1982', 'two-languages'], hint: 'The constitution gained a list of rights. The second fact is about who can speak both English and French.', alt: 'A rainy April day in Ottawa. The Parliament buildings, with green copper roofs and a tall clock tower, stand on a cliff above the river. People with umbrellas walk on the path below, and a steel bridge leads to the Quebec side.' },
  { id: 'free-trade-1988', chapter: 7, title: 'Free trade with the United States', factIds: ['free-trade-1988'], hint: 'The 1988 election was largely about one trade deal. People still disagree about what it did.', alt: 'A bright grey day in November on the Welland Canal. A very long lake ship with a black and red hull, a white wheelhouse at the front and a yellow funnel at the back moves slowly between concrete walls. Behind it, the road of a green steel bridge is lifted high between two towers, and cars and trucks wait. Workers in hard hats and a family watch from the walls, with bare trees and factory sheds behind them.' },
  { id: 'referendum', chapter: 7, title: 'Quebec votes, 1995', factIds: ['quebec-referendum-1995'], hint: 'Quebec voted on sovereignty in 1980 and again in 1995.', alt: 'Late afternoon in autumn, in a village on the St. Lawrence. People wait in a line outside a hall beside a stone church with a silver steeple. Two neighbours talk over a fence, and white geese rest on the shore.' },
  { id: 'child-care-1997', chapter: 7, title: 'Child care in Quebec', factIds: ['quebec-child-care'], hint: 'Quebec began to offer low-cost child care. The fact compares mothers’ jobs in Quebec and in the rest of Canada.', alt: 'A bright winter morning in a river town in Quebec. Fresh snow lies on a low brick building with big warm windows and a blue and a yellow door. Children in colourful snowsuits walk along a path holding a red rope, with an adult at each end. Others play near a slide, swings and a snowman, and parents arrive with more children.' },
];
