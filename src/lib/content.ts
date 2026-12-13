import { getCollection, type CollectionEntry } from 'astro:content';
import { categorySlugs } from '../data/categories';

export type Puzzle = CollectionEntry<'puzzles'>;
const rank = { easy: 0, medium: 1, hard: 2 } as const;

export const puzzleUrl = (p: Puzzle) => `/puzzles/${p.data.category}/${p.data.slug}/`;
export const categoryUrl = (slug: string) => `/puzzles/${slug}/`;

/** Play order: by category, then easy -> hard. */
export async function getPlayOrder(): Promise<Puzzle[]> {
  const all = await getCollection('puzzles');
  return all.sort((a, b) =>
    categorySlugs.indexOf(a.data.category) - categorySlugs.indexOf(b.data.category) ||
    rank[a.data.difficulty] - rank[b.data.difficulty] ||
    a.data.title.localeCompare(b.data.title));
}

export async function getLatest(n = 6): Promise<Puzzle[]> {
  const all = await getCollection('puzzles');
  return all.sort((a, b) => b.data.publishedDate.getTime() - a.data.publishedDate.getTime()).slice(0, n);
}

export async function getPopular(n = 6): Promise<Puzzle[]> {
  const all = await getPlayOrder();
  const featured = all.filter((p) => p.data.featured);
  return (featured.length ? featured : all).slice(0, n);
}
