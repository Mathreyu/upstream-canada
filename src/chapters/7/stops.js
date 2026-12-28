/** Chapter 7: its stops on the river and its parts in the text version. No three.js here: the text version loads this file on its own. The fields are explained in src/data/stops.js and src/places.js. */
export const STOPS = [
  {
    chapter: 7, reach: 'c7-1962', year: 1962, place: 'Saskatoon, Saskatchewan', factIds: ['medicare-1962'],
    guess: { question: 'Saskatchewan’s public insurance for doctors’ care was set to start on 1 July 1962. What did most doctors do that day?', options: ['They joined the plan', 'They lowered their fees', 'They went on strike'], right: 2 },
  },
  {
    chapter: 7, reach: 'c7-1963', year: 1963, place: 'Shawinigan, Quebec', factIds: ['quiet-revolution'], sticker: 'c7-bulb',
    guess: { question: 'In Quebec’s 1962 election, the Liberals’ slogan was “Maîtres chez nous”. What did they mean?', options: ['We are our own masters', 'French is our language', 'Lower taxes for all'], right: 0 },
  },
  {
    chapter: 7, reach: 'c7-1967', year: 1967, place: 'Vancouver airport, on the Fraser River', factIds: ['points-system-1967'], sticker: 'c7-plane',
    guess: { question: 'From October 1967, Canada gave points to people who wanted to immigrate. Which of these gave points?', options: ['Their religion', 'Their work skills', 'Their country of birth'], right: 1 },
  },
  { chapter: 7, reach: 'c7-1970', year: 1970, place: 'Montreal, by the Lachine Canal', factIds: ['october-crisis-1970'], quiet: true },
  { chapter: 7, reach: 'c7-1973', year: 1973, place: 'A Nisga’a village on the Nass River', factIds: ['nisgaa-1973'] },
  { chapter: 7, reach: 'c7-1982', year: 1982, place: 'Ottawa, on the Ottawa River', factIds: ['charter-1982', 'two-languages'], second: 'English and French, from 1961 to 2021' },
  {
    chapter: 7, reach: 'c7-1995', year: 1995, place: 'A village on the St. Lawrence, Quebec', factIds: ['quebec-referendum-1995'],
    guess: { question: 'On 30 October 1995, Quebec voted on becoming sovereign. How many votes separated Yes and No?', label: 'votes', min: 0, max: 400000, step: 2000, start: 200000, answer: 54288, near: 20000, better: 0 },
  },
];

export const PLACES = [
  { id: 'doctors-1962', chapter: 7, title: 'Public insurance for doctors’ care', factIds: ['medicare-1962'], hint: 'It started in one province. Later a federal law supported the same idea across Canada.', alt: 'A bright summer day in Saskatoon. A large hospital of pale stone, with rows of windows and a notched roofline, stands above the river. Nurses in white, families and cars of the time are in front of it, and a bridge with round arches crosses the river.' },
  { id: 'quebec-1963', chapter: 7, title: 'Quebec changes', factIds: ['quiet-revolution'], hint: 'In the 1960s the government of Quebec took a much larger role in electricity, schools and hospitals.', alt: 'A cool spring morning at Shawinigan. Five wide steel pipes run down a hill to a long brick power station with tall arched windows. Steel towers carry power lines over the river, and white water falls over a dam.' },
  { id: 'points-1967', chapter: 7, title: 'Points for newcomers', factIds: ['points-system-1967'], hint: 'Canada changed how it chose who could come.', alt: 'A clear autumn morning at Vancouver’s airport, beside the Fraser River. People of many backgrounds walk from a white and red jet with their suitcases, and others wait to meet them. A small yellow plane floats at a dock, and there are mountains behind.' },
  { id: 'october-1970', chapter: 7, title: 'October 1970', factIds: ['october-crisis-1970'], hint: 'Some people in Quebec wanted independence. A small group turned to violence.', alt: 'An autumn evening by the Lachine Canal in Montreal. Brick houses with outside staircases stand in a row, with light in some windows. A few people walk home under street lamps, past parked cars.' },
  { id: 'nisgaa-1973', chapter: 7, title: 'The Nisga’a in court', factIds: ['nisgaa-1973'], hint: 'Nisga’a elders asked the courts about title to their land.', alt: 'A clear winter day in the mountains. A long, narrow footbridge hangs over the Nass River and leads to a village of wooden houses with snow on the roofs. People in winter coats carry boxes and talk.' },
  { id: 'charter-1982', chapter: 7, title: 'The Charter, 1982', factIds: ['charter-1982', 'two-languages'], hint: 'The constitution gained a list of rights. The second fact is about who can speak both English and French.', alt: 'A rainy April day in Ottawa. The Parliament buildings, with green copper roofs and a tall clock tower, stand on a cliff above the river. People with umbrellas walk on the path below, and a steel bridge leads to the Quebec side.' },
  { id: 'referendum', chapter: 7, title: 'Quebec votes, 1995', factIds: ['quebec-referendum-1995'], hint: 'Quebec voted on sovereignty in 1980 and again in 1995.', alt: 'Late afternoon in autumn, in a village on the St. Lawrence. People wait in a line outside a hall beside a stone church with a silver steeple. Two neighbours talk over a fence, and white geese rest on the shore.' },
];
