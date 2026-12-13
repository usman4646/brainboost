export const categorySlugs = [
  'hidden-number', 'hidden-letter', 'logic', 'memory', 'spot-the-difference', 'brain-teasers',
] as const;
export type CategorySlug = (typeof categorySlugs)[number];

export interface Category {
  slug: CategorySlug;
  name: string;
  short: string;
  icon: 'hash' | 'letter' | 'logic' | 'memory' | 'eye' | 'bulb';
  gradient: string;
  summary: string;
  seoTitle: string;
  seoDescription: string;
  about: string;
  tips: string[];
}

export const categories: Category[] = [
  { slug: 'hidden-number', name: 'Find the Hidden Number', short: 'Hidden Number', icon: 'hash', gradient: 'from-violet-600 to-indigo-600',
    summary: 'Spot odd digits and count numbers hidden in grids.',
    seoTitle: 'Find the Hidden Number Puzzles: Free Visual Search Games',
    seoDescription: 'Free hidden number puzzles with hints and explanations. Spot the odd digit, count hidden numbers and train your visual attention.',
    about: 'Hidden number puzzles hide one or more different digits inside a grid of look-alike numbers. They train selective attention: the ability to ignore what is repeated and notice what is not. Every puzzle here has a single correct answer that you can verify by careful scanning.',
    tips: ['Scan row by row instead of looking at the whole grid at once.', 'Say or write a running count so you do not lose your place.', 'Check a second time by scanning columns.'] },
  { slug: 'hidden-letter', name: 'Find the Hidden Letter', short: 'Hidden Letter', icon: 'letter', gradient: 'from-indigo-600 to-blue-500',
    summary: 'Find letters and words camouflaged among similar shapes.',
    seoTitle: 'Find the Hidden Letter Puzzles: Free Letter Search Games',
    seoDescription: 'Free hidden letter puzzles with hints and explanations. Find odd letters, count look-alikes and spell hidden words in letter grids.',
    about: 'Hidden letter puzzles use letters with similar shapes, such as O and Q or M and N, to hide the answer in plain sight. Some puzzles ask you to count letters, and others ask you to read the odd letters in order to spell a word.',
    tips: ['Look for small differences like a tail, a stroke or a gap.', 'When a word is hidden, read the grid like a page: left to right, top to bottom.', 'Slow down: speed causes most mistakes on look-alike letters.'] },
  { slug: 'logic', name: 'Logic Puzzles', short: 'Logic', icon: 'logic', gradient: 'from-blue-600 to-violet-600',
    summary: 'Number patterns and deduction puzzles with one clear answer.',
    seoTitle: 'Logic Puzzles with Answers: Free Number and Deduction Games',
    seoDescription: 'Free logic puzzles with hints and step-by-step explanations: number sequences and elimination puzzles for every level.',
    about: 'Logic puzzles ask you to find a rule or deduce a fact from clues. Number sequences reward noticing how terms relate, and elimination puzzles reward combining facts. Each explanation here shows the full reasoning so you can learn the method, not just the answer.',
    tips: ['For sequences, check differences, ratios and interleaved patterns.', 'For clue puzzles, start with the clue that rules out the most options.', 'Always test your answer against every clue.'] },
  { slug: 'memory', name: 'Memory Games', short: 'Memory', icon: 'memory', gradient: 'from-fuchsia-600 to-violet-600',
    summary: 'Look, remember, then answer from memory.',
    seoTitle: 'Memory Games: Free Short-Term Memory Challenges Online',
    seoDescription: 'Free online memory games. Memorize words, numbers and pairs for a few seconds, then answer questions from memory.',
    about: 'In each memory game you see a set of items for a few seconds. They then disappear and you answer a question about them. These games exercise short-term and working memory. Techniques such as chunking and picturing a story help far more than simply repeating items.',
    tips: ['Group items into chunks of two or three.', 'Link items into a tiny story or a picture.', 'Do not look away early. Use the full time.'] },
  { slug: 'spot-the-difference', name: 'Spot the Difference', short: 'Spot the Difference', icon: 'eye', gradient: 'from-sky-500 to-indigo-600',
    summary: 'Compare two grids and count what changed.',
    seoTitle: 'Spot the Difference Puzzles: Free Grid Comparison Games',
    seoDescription: 'Free spot the difference puzzles with symbol grids. Compare two pictures cell by cell and count the changes.',
    about: 'These spot the difference puzzles compare two grids of symbols. Because the grids are generated cell by cell, the number of differences is exact and checked, so there is never any doubt about the answer.',
    tips: ['Compare one row of each picture at a time.', 'Keep a running count and write down each difference.', 'Rows with no difference matter too. Do not skip them.'] },
  { slug: 'brain-teasers', name: 'Brain Teasers', short: 'Brain Teasers', icon: 'bulb', gradient: 'from-purple-600 to-blue-600',
    summary: 'Word problems where careful reading beats fast guessing.',
    seoTitle: 'Brain Teasers with Answers: Free Riddles and Word Problems',
    seoDescription: 'Free brain teasers with hints and full solutions. Word problems and riddles where careful reading leads to the right answer.',
    about: 'Brain teasers are short word problems that often have an obvious but wrong answer. They teach you to slow down, translate words into numbers and double-check your assumptions. Every solution here is explained step by step.',
    tips: ['Re-read the question and underline the numbers.', 'Draw a quick sketch or timeline.', 'Be suspicious of the first answer that comes to mind.'] },
];

export const getCategory = (slug: string) => categories.find((c) => c.slug === slug)!;
