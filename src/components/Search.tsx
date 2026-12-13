import { useId, useRef, useState } from 'react';

interface Item { t: string; u: string; c: string; d: string; x: string }

export default function Search() {
  const id = useId();
  const [items, setItems] = useState<Item[] | null>(null);
  const [q, setQ] = useState('');
  const loading = useRef(false);

  async function load() {
    if (items || loading.current) return;
    loading.current = true;
    try { setItems(await (await fetch('/search.json')).json()); } catch { loading.current = false; }
  }
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const results = items && terms.length
    ? items.filter((i) => terms.every((t) => `${i.t} ${i.c} ${i.d} ${i.x}`.toLowerCase().includes(t))).slice(0, 8)
    : [];

  return (
    <div className="w-full max-w-xl">
      <label htmlFor={id} className="mb-2 block font-extrabold">Search puzzles</label>
      <input id={id} type="search" value={q} onFocus={load} onChange={(e) => { load(); setQ(e.target.value); }}
        placeholder="Try “logic”, “memory” or “hard”" autoComplete="off"
        className="min-h-12 w-full rounded-2xl border-2 border-violet-200 bg-white px-4 text-lg placeholder:text-slate-500 focus:border-violet-600" />
      <div aria-live="polite" className="mt-3">
        {terms.length > 0 && items && (results.length === 0
          ? <p className="rounded-2xl bg-white px-4 py-3 text-slate-700 ring-1 ring-violet-100">No puzzles found for “{q}”. Try a category name such as logic or memory.</p>
          : <ul className="divide-y divide-violet-50 overflow-hidden rounded-2xl bg-white ring-1 ring-violet-100">
              {results.map((r) => (
                <li key={r.u}><a href={r.u} className="flex items-center justify-between gap-3 px-4 py-3 hover:bg-violet-50">
                  <span className="font-bold">{r.t}</span><span className="text-sm capitalize text-slate-600">{r.d}</span></a></li>
              ))}
            </ul>)}
      </div>
    </div>
  );
}
