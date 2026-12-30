/**
 * Everything the shell needs to know about the subject. Change this file, src/data/ and src/places.js for a new story;
 * the cards and the text version read from here.
 */
export const STORY = {
  title: 'Upstream: how Canada came to be',
  /** One line naming this story's own look, from the approved identity (see the story-identity skill). Publishing is blocked while it is empty. */
  identity: 'You ride behind a small red canoe up a pixel-art 3D river, and every bend is a different year.',
  repo: 'https://github.com/Mathreyu/upstream-canada',
  site: 'https://mathreyu.github.io/upstream-canada/',
  chapters: [
    { n: 1, title: 'Before the name', kind: 'walk', intro: 'Many nations lived here long before anyone called it Canada, and they are here now.' },
    { n: 2, title: 'Newcomers and allies', kind: 'walk', intro: 'French settlers came in small numbers. They lived among Indigenous nations as allies, traders and enemies.' },
    { n: 3, title: 'One Crown, two peoples, many nations', kind: 'walk', intro: 'Britain won the war with France. It then had to decide how to rule people who were not British.' },
    { n: 4, title: 'Who gets to govern', kind: 'walk', intro: 'People in the colonies fought and bargained over who should make the decisions.' },
    { n: 5, title: 'The West', kind: 'walk', intro: 'Canada grew to the Pacific in a few years. Settlers and a railway company got land where First Nations and Métis already lived.' },
    { n: 6, title: 'War, vote and hunger', kind: 'walk', intro: 'Canadians fought in two world wars and helped to win both. In the same years, the law on who could vote changed several times.' },
    { n: 7, title: 'Rewriting the rules', kind: 'walk', intro: 'In the 1950s, Canada and the United States remade a great river. From the 1960s, Canada changed its rules on health care, immigration, language and rights.' },
    { n: 8, title: 'Still being argued', kind: 'quiz', intro: 'These questions are open today. Some of them ask you to guess before you see the answer.' },
  ],
  /** Up to three figures that change from place to place in "walk" chapters. full: the value that fills the bar. */
  gauges: [],
  /** Optional: a share-of-total bar for "walk" chapters. Set to null for none. parts: [key, label, colour]. */
  mix: null,
  /** A fact that stays on screen through the quiz, so the good and the bad are never far apart. Set to null for none. */
  baselineFactId: 'population-2026',
  /** The last line of the quiz: the plain state of things, not a slogan. */
  quizClosing: 'People in Canada disagree about what these figures mean.',
  /**
   * Words visitor text must not contain. Alarm words are the usual starting list. If one of them is the correct term
   * for something in this subject, take it out and say why here.
   */
  bannedWords: ['fear\\w*', 'terrif\\w*', 'catastroph\\w*', 'apocalyp\\w*', 'doom\\w*', 'devastat\\w*', 'alarm\\w*', 'deadly', 'existential', 'shocking\\w*', 'horrif\\w*'],
};
