import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const posts = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/posts' }),
  schema: z.object({
    title: z.string(),
    publishedAt: z.date(),
    category: z.enum(['Direito', 'Notícias', 'Curiosidades']),
    summary: z.string(),
    author: z.string().default('Equipe Entre Fatos'),
    readingTime: z.string().default('5 min de leitura'),
    featured: z.boolean().default(false),
  }),
});

export const collections = { posts };
