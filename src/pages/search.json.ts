import type { APIRoute } from 'astro';
import { getPlayOrder, puzzleUrl } from '../lib/content';
import { getCategory } from '../data/categories';

export const GET: APIRoute = async () => {
  const all = await getPlayOrder();
  const items = all.map((p) => ({ t: p.data.title, u: puzzleUrl(p), c: getCategory(p.data.category).name, d: p.data.difficulty, x: p.data.intro }));
  return new Response(JSON.stringify(items), { headers: { 'Content-Type': 'application/json' } });
};
