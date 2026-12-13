export const POINTS = { easy: 10, medium: 20, hard: 30 } as const;
export type Difficulty = keyof typeof POINTS;
export const HINT_PENALTY = 3;

export const pointsFor = (difficulty: Difficulty, hintsUsed: number) =>
  Math.max(1, POINTS[difficulty] - hintsUsed * HINT_PENALTY);

export const isCorrect = (selected: string, answer: string) =>
  selected.trim().toLowerCase() === answer.trim().toLowerCase();

export const shuffle = <T,>(items: T[]): T[] => {
  const a = [...items];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

export interface Progress { score: number; solved: string[]; played: number }
export const STORAGE_KEY = 'brainboost:progress:v1';
const empty = (): Progress => ({ score: 0, solved: [], played: 0 });

export function loadProgress(): Progress {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return empty();
    const p = JSON.parse(raw);
    return { score: Number(p.score) || 0, solved: Array.isArray(p.solved) ? p.solved : [], played: Number(p.played) || 0 };
  } catch { return empty(); }
}

function save(p: Progress) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(p)); } catch { /* private mode: ignore */ }
}

/** Records a finished puzzle. Points are only awarded the first time a puzzle is solved. */
export function recordResult(id: string, correct: boolean, points: number) {
  const p = loadProgress();
  p.played += 1;
  let awarded = 0;
  if (correct && !p.solved.includes(id)) { p.solved.push(id); p.score += points; awarded = points; }
  save(p);
  return { progress: p, awarded };
}
