import { useEffect, useState } from 'react';

interface Item { href: string; title: string; difficulty: string; category: string }

export default function DailyChallenge({ items }: { items: Item[] }) {
  const [i, setI] = useState(0);
  const [today, setToday] = useState('');
  useEffect(() => {
    const now = new Date();
    const day = Math.floor((now.getTime() - now.getTimezoneOffset() * 60000) / 86400000);
    setI(day % items.length);
    setToday(now.toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' }));
  }, [items.length]);
  const p = items[i];
  return (
    <section aria-labelledby="daily-title" className="rounded-[2rem] bg-gradient-to-br from-violet-700 via-indigo-600 to-blue-600 p-6 text-white sm:p-8">
      <h2 id="daily-title" className="text-2xl font-black sm:text-3xl">Daily Brain Challenge</h2>
      <p className="mt-1 min-h-6 text-violet-100">{today || 'A new puzzle every day'}</p>
      <p className="mt-5 text-xl font-extrabold">{p.title}</p>
      <p className="mt-1 capitalize text-violet-100">{p.difficulty} · {p.category}</p>
      <a href={p.href} className="mt-6 inline-flex min-h-12 items-center rounded-2xl bg-white px-7 py-3 text-lg font-extrabold text-violet-900 hover:bg-violet-50">Play today’s challenge</a>
    </section>
  );
}
