/**
 * One guess for each quiz exhibit, in walking order. start: the past value, or "no change".
 * better: 1 if a higher number is good news, -1 if a lower one is, 0 if the subject has no agreed good direction.
 * near: how far off still counts as close. value: where the answer sits in the fact's value; a test checks they agree.
 */
export const GUESSES = [
  { factId: 'immigrant-share', name: 'Immigrants', question: 'In 1971, about 15 in every 100 people in Canada were immigrants. What was it in 2021?', min: 0, max: 60, step: 1, start: 15, answer: 23, near: 3, better: 0, show: (v) => `${v} in 100`, startsAt: '1971: 15 in 100' },
  { factId: 'us-export-share', name: 'Trade', question: 'In 2002, about $84 of every $100 of goods Canada exported went to the United States. What was it in 2025?', min: 0, max: 100, step: 0.5, start: 84, answer: 71.5, near: 4, better: 0, show: (v) => `$${v} of every $100`, startsAt: '2002: $84' },
  { factId: 'poverty-rate', name: 'Poverty', question: 'In 2015, 14.5 in every 100 people in Canada lived below the official poverty line. What was it in 2023?', min: 0, max: 40, step: 0.1, start: 14.5, answer: 10.4, near: 1.5, better: -1, show: (v) => `${v} in 100`, startsAt: '2015: 14.5 in 100' },
  { factId: 'alberta-vote-2026', name: 'Alberta', question: 'In October 2026, Alberta voted on staying in Canada or starting the legal steps toward a vote on leaving. Of every 100 valid votes, how many were for staying?', min: 0, max: 100, step: 0.1, start: 50, answer: 74.9, near: 6, better: 0, show: (v) => `${v} in 100`, startsAt: 'An even split: 50 in 100' },
];
export const guessFor = (factId) => GUESSES.find((g) => g.factId === factId);

/** close; better or worse (the data is better or worse news than the guess); or over or under when no direction is "good". */
export function verdict(g, guess) {
  const off = guess - g.answer;
  if (Math.abs(off) <= g.near + 1e-9) return 'close';
  if (!g.better) return off > 0 ? 'over' : 'under';
  return off * g.better < 0 ? 'better' : 'worse';
}
export const VERDICTS = {
  measured: { close: 'Good guess: you were close.', better: 'Better news than you guessed.', worse: 'You were more hopeful than the data.', over: 'The real figure is lower.', under: 'The real figure is higher.' },
  // an estimate is someone's calculation, so its card never calls it news or data
  estimate: { close: 'Your guess is close to this estimate.', better: 'This estimate is more hopeful than your guess.', worse: 'Your guess is more hopeful than this estimate.', over: 'This estimate is lower.', under: 'This estimate is higher.' },
};

/** guesses: Map of factId to a number, or null when skipped. */
export function tally(guesses) {
  const n = { close: 0, better: 0, worse: 0, over: 0, under: 0, skipped: 0, left: 0 };
  for (const g of GUESSES) { const v = guesses.get(g.factId); n[v === undefined ? 'left' : v === null ? 'skipped' : verdict(g, v)]++; }
  return n;
}
