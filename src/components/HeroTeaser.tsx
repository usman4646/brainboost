import { useEffect, useState } from 'react';

const N = 5;
export default function HeroTeaser() {
  const [odd, setOdd] = useState(12);
  const [picked, setPicked] = useState<number | null>(null);
  useEffect(() => { setOdd(Math.floor(Math.random() * N * N)); }, []);
  const found = picked === odd;
  return (
    <div className="mx-auto w-full max-w-sm rounded-[2rem] bg-white p-5 shadow-xl ring-1 ring-violet-100">
      <p className="mb-3 text-center font-extrabold" aria-live="polite">
        {picked === null ? 'Tap the number that is different' : found ? 'Found it! Ready for a real one?' : 'Not that one. Look again'}
      </p>
      <div className="grid grid-cols-5 gap-2">
        {Array.from({ length: N * N }, (_, i) => (
          <button key={i} type="button" aria-label={`Cell ${i + 1}`} onClick={() => { setPicked(i); if (i !== odd) setTimeout(() => setPicked(null), 700); }}
            className={`aspect-square min-h-11 rounded-xl text-xl font-black ring-1 transition-colors ${picked === i ? (found ? 'bg-emerald-500 text-white ring-emerald-600' : 'bg-rose-100 text-rose-900 ring-rose-300') : 'bg-violet-50 text-violet-950 ring-violet-100 hover:bg-violet-100'}`}>
            {i === odd ? '3' : '8'}
          </button>
        ))}
      </div>
      <a href="/puzzles/hidden-number/find-the-odd-digit/" className="mt-4 block rounded-2xl bg-violet-700 py-3 text-center text-lg font-extrabold text-white hover:bg-violet-800">Try the full puzzle</a>
    </div>
  );
}
