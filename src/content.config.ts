import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { categorySlugs } from './data/categories';

const puzzles = defineCollection({
  loader: glob({ pattern: '*.json', base: './src/content/puzzles' }),
  schema: z
    .object({
      id: z.string(),
      title: z.string(),
      slug: z.string().regex(/^[a-z0-9]+(-[a-z0-9]+)*$/, 'slug: lowercase letters, numbers and hyphens only'),
      category: z.enum(categorySlugs),
      difficulty: z.enum(['easy', 'medium', 'hard']),
      publishedDate: z.coerce.date(),
      featured: z.boolean().default(false),
      seoTitle: z.string().max(70),
      seoDescription: z.string().min(50).max(160),
      intro: z.string(),
      question: z.string(),
      // Optional puzzle visuals (use any that you need)
      sequence: z.array(z.string()).optional(),
      grid: z.array(z.array(z.string())).optional(),
      gridB: z.array(z.array(z.string())).optional(),
      memorize: z.object({ items: z.array(z.string()).min(2), seconds: z.number().min(2).max(60) }).optional(),
      svg: z.string().optional(),
      image: z.string().optional(),
      imageAlt: z.string().optional(),
      options: z.array(z.string()).min(2).max(6),
      answer: z.string(),
      hints: z.array(z.string()).min(1).max(3),
      explanation: z.string(),
    })
    .refine((d) => d.options.includes(d.answer), { message: 'answer must exactly match one of the options' }),
});

export const collections = { puzzles };
