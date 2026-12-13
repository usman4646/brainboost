import { useEffect, useRef, useState } from 'react';
import { HINT_PENALTY, isCorrect, loadProgress, pointsFor, recordResult, shuffle, type Difficulty } from '../lib/puzzle';

export interface PuzzleData {
  id: string; title: string; difficulty: Difficulty; question: string;
  sequence?: string[]; grid?: string[][]; gridB?: string[][];
  memorize?: { items: string[]; seconds: number };
  svg?: string; image?: string; imageAlt?: string;
  options: string[]; answer: string; hints: string[]; explanation: string;
}
interface Props { puzzle: PuzzleData; nextHref: string; nextLabel: string; categoryHref: string }
type Phase = 'intro' | 'memorize' | 'answer' | 'done';

function Grid({ rows, name, small }: { rows: string[][]; name: string; small?: boolean }) {
  const label = `${name}. ` + rows.map((r, i) => `Row ${i + 1}: ${r.join(' ')}`).join('. ');
  return (
    <div role="img" aria-label={label} className="inline-grid select-none gap-1 sm:gap-1.5"
      style={{ gridTemplateColumns: `repeat(${rows[0].length}, minmax(0, 1fr))` }}>
      {rows.flat().map((c, i) => (
        <span key={i} aria-hidden="true"
          className={`grid aspect-square place-items-center rounded-lg bg-violet-50 font-extrabold text-violet-950 ring-1 ring-violet-100 ${small ? 'w-[clamp(1.7rem,7.2vw,2.5rem)] text-base sm:text-lg' : 'w-[clamp(2rem,9.5vw,2.9rem)] text-lg sm:text-xl'}`}>
          {c}
        </span>
      ))}
    </div>
  );
}

export default function PuzzleGame({ puzzle, nextHref, nextLabel, categoryHref }: Props) {
  const mem = puzzle.memorize;
  const [phase, setPhase] = useState<Phase>(mem ? 'intro' : 'answer');
  const [left, setLeft] = useState(mem?.seconds ?? 0);
  const [options, setOptions] = useState(puzzle.options);
  const [selected, setSelected] = useState<string | null>(null);
  const [hintsUsed, setHintsUsed] = useState(0);
  const [result, setResult] = useState<{ ok: boolean; awarded: number } | null>(null);
  const [total, setTotal] = useState(0);
  const feedbackRef = useRef<HTMLDivElement>(null);

  useEffect(() => { setTotal(loadProgress().score); }, []);
  useEffect(() => {
    if (phase !== 'memorize') return;
    const t = setInterval(() => setLeft((s) => s - 1), 1000);
    return () => clearInterval(t);
  }, [phase]);
  useEffect(() => { if (phase === 'memorize' && left <= 0) setPhase('answer'); }, [phase, left]);
  useEffect(() => { if (result) feedbackRef.current?.focus(); }, [result]);

  const maxPoints = pointsFor(puzzle.difficulty, hintsUsed);
  const done = phase === 'done';

  function submit() {
    if (selected === null || done) return;
    const ok = isCorrect(selected, puzzle.answer);
    const { progress, awarded } = recordResult(puzzle.id, ok, maxPoints);
    setTotal(progress.score);
    setResult({ ok, awarded });
    setPhase('done');
    const badge = document.getElementById('bb-score');
    if (badge) badge.textContent = `${progress.score} pts`;
  }
  function playAgain() {
    setSelected(null); setHintsUsed(0); setResult(null);
    setOptions(shuffle(puzzle.options)); setLeft(mem?.seconds ?? 0);
    setPhase(mem ? 'intro' : 'answer');
  }

  const visual = (
    <>
      {puzzle.sequence && (
        <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3" role="img" aria-label={`Sequence: ${puzzle.sequence.join(', ')}`}>
          {puzzle.sequence.map((s, i) => (
            <span key={i} aria-hidden="true" className={`grid min-w-12 place-items-center rounded-2xl px-3 py-3 text-xl font-black sm:min-w-14 sm:text-2xl ${s === '?' ? 'bg-gradient-to-br from-violet-600 to-blue-600 text-white' : 'bg-violet-50 text-violet-950 ring-1 ring-violet-100'}`}>{s}</span>
          ))}
        </div>
      )}
      {puzzle.grid && !puzzle.gridB && <div className="flex justify-center"><Grid rows={puzzle.grid} name="Puzzle grid" /></div>}
      {puzzle.grid && puzzle.gridB && (
        <div className="flex flex-col items-center justify-center gap-5 sm:flex-row sm:gap-8">
          <figure className="text-center"><figcaption className="mb-2 font-extrabold">Picture A</figcaption><Grid rows={puzzle.grid} name="Picture A" small /></figure>
          <figure className="text-center"><figcaption className="mb-2 font-extrabold">Picture B</figcaption><Grid rows={puzzle.gridB} name="Picture B" small /></figure>
        </div>
      )}
      {puzzle.svg && <div className="mx-auto max-w-sm" role="img" aria-label={puzzle.imageAlt ?? puzzle.title} dangerouslySetInnerHTML={{ __html: puzzle.svg }} />}
      {puzzle.image && <img src={puzzle.image} alt={puzzle.imageAlt ?? ''} loading="lazy" decoding="async" className="mx-auto max-h-72 rounded-2xl" />}
    </>
  );

  return (
    <section aria-label="Puzzle" className="rounded-[2rem] border border-violet-200 bg-white p-4 shadow-sm sm:p-7">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2 text-sm font-bold">
        <span className="rounded-full bg-violet-100 px-3 py-1 text-violet-900">Worth up to {pointsFor(puzzle.difficulty, 0)} points</span>
        <span className="rounded-full bg-blue-50 px-3 py-1 text-blue-900" data-testid="total-score">Your score: {total}</span>
      </div>

      {phase === 'intro' && mem && (
        <div className="py-6 text-center">
          <p className="text-lg font-bold">You will see {mem.items.length} items for {mem.seconds} seconds.</p>
          <p className="mx-auto mt-2 max-w-md text-slate-700">They disappear after the timer ends, and then you answer a question about them. You cannot view them again until you play again.</p>
          <button type="button" onClick={() => { setLeft(mem.seconds); setPhase('memorize'); }}
            className="mt-6 min-h-12 rounded-2xl bg-violet-700 px-8 py-3 text-lg font-extrabold text-white hover:bg-violet-800">Start memorizing</button>
        </div>
      )}

      {phase === 'memorize' && mem && (
        <div className="py-4 text-center">
          <p className="mb-4 text-lg font-extrabold" role="timer" aria-live="off">Memorize these. {Math.max(left, 0)}s left</p>
          <ul className="flex flex-wrap justify-center gap-3">
            {mem.items.map((it) => <li key={it} className="rounded-2xl bg-gradient-to-br from-violet-600 to-blue-600 px-5 py-3 text-xl font-black text-white">{it}</li>)}
          </ul>
          <button type="button" onClick={() => setPhase('answer')} className="mt-6 min-h-12 rounded-2xl border-2 border-violet-300 px-6 py-2 font-bold text-violet-900 hover:bg-violet-50">I am ready</button>
        </div>
      )}

      {(phase === 'answer' || done) && (
        <div>
          <h2 className="text-xl font-extrabold leading-snug sm:text-2xl">{puzzle.question}</h2>
          <div className="mt-5 overflow-x-auto py-1">{visual}</div>

          <fieldset className="mt-6">
            <legend className="mb-2 font-bold">Choose your answer</legend>
            <div className="grid gap-3 sm:grid-cols-2">
              {options.map((o) => {
                const isAnswer = done && o === puzzle.answer;
                const isWrong = done && selected === o && !isAnswer;
                return (
                  <label key={o} className={`flex min-h-14 cursor-pointer items-center gap-3 rounded-2xl border-2 px-4 py-3 text-lg font-bold transition-colors has-[:focus-visible]:outline has-[:focus-visible]:outline-[3px] has-[:focus-visible]:outline-blue-600 ${
                    isAnswer ? 'border-emerald-600 bg-emerald-50' : isWrong ? 'border-rose-600 bg-rose-50' : selected === o ? 'border-violet-600 bg-violet-50' : 'border-slate-200 hover:border-violet-300'} ${done ? 'cursor-default' : ''}`}>
                    <input type="radio" name={`answer-${puzzle.id}`} value={o} checked={selected === o} disabled={done}
                      onChange={() => setSelected(o)} className="h-5 w-5 accent-violet-700" />
                    <span>{o}</span>
                    {isAnswer && <span className="ml-auto text-sm font-extrabold text-emerald-800">Correct answer</span>}
                    {isWrong && <span className="ml-auto text-sm font-extrabold text-rose-800">Your answer</span>}
                  </label>
                );
              })}
            </div>
          </fieldset>

          {hintsUsed > 0 && (
            <ol className="mt-5 space-y-2" aria-label="Hints">
              {puzzle.hints.slice(0, hintsUsed).map((h, i) => (
                <li key={i} className="anim-pop rounded-2xl bg-amber-50 px-4 py-3 text-amber-950 ring-1 ring-amber-200"><strong>Hint {i + 1}:</strong> {h}</li>
              ))}
            </ol>
          )}

          {!done && (
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={submit} disabled={selected === null}
                className="min-h-12 rounded-2xl bg-violet-700 px-7 py-3 text-lg font-extrabold text-white hover:bg-violet-800 disabled:cursor-not-allowed disabled:bg-slate-300 disabled:text-slate-700">Submit answer</button>
              <button type="button" onClick={() => setHintsUsed((n) => n + 1)} disabled={hintsUsed >= puzzle.hints.length}
                className="min-h-12 rounded-2xl border-2 border-amber-400 bg-amber-50 px-6 py-3 font-extrabold text-amber-950 hover:bg-amber-100 disabled:cursor-not-allowed disabled:opacity-60">
                {hintsUsed >= puzzle.hints.length ? 'No more hints' : `Show hint (${hintsUsed}/${puzzle.hints.length})`}
              </button>
            </div>
          )}
          {!done && <p className="mt-3 text-sm text-slate-600">Each hint costs {HINT_PENALTY} points. Selecting an option does not submit it.</p>}

          <div aria-live="polite" ref={feedbackRef} tabIndex={-1} className="outline-none">
            {result && (
              <div className={`mt-6 rounded-3xl p-5 ${result.ok ? 'anim-pop bg-emerald-50 ring-2 ring-emerald-500' : 'anim-shake bg-rose-50 ring-2 ring-rose-400'}`}>
                <p className={`text-xl font-black ${result.ok ? 'text-emerald-900' : 'text-rose-900'}`}>
                  {result.ok ? (result.awarded > 0 ? `Correct! +${result.awarded} points` : 'Correct! No new points: you already solved this one.') : 'Not quite. The correct answer is highlighted above.'}
                </p>
                <h3 className="mt-4 font-extrabold">Explanation</h3>
                <p className="mt-1 leading-relaxed text-slate-800">{puzzle.explanation}</p>
              </div>
            )}
          </div>

          {done && (
            <div className="mt-6 flex flex-wrap gap-3">
              <button type="button" onClick={playAgain} className="min-h-12 rounded-2xl border-2 border-violet-300 px-6 py-3 font-extrabold text-violet-900 hover:bg-violet-50">Play again</button>
              <a href={nextHref} className="inline-flex min-h-12 items-center rounded-2xl bg-blue-600 px-6 py-3 font-extrabold text-white hover:bg-blue-700">Next puzzle: {nextLabel}</a>
              <a href={categoryHref} className="inline-flex min-h-12 items-center rounded-2xl px-4 py-3 font-bold text-violet-900 underline underline-offset-4">More in this category</a>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
