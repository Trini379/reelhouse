import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, MOTIFS } from './config';

const categoryKeys = Object.keys(CATEGORIES) as [keyof typeof CATEGORIES, ...(keyof typeof CATEGORIES)[]];

// Colours for the drawn picture: [top, bottom, highlight].
const palette = z.tuple([z.string(), z.string(), z.string()]);

// News articles: one Markdown file each in src/content/news/
const news = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z.enum(categoryKeys),
      date: z.coerce.date(),
      author: z.string().default('Reelhouse desk'),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      // Optional photo next to the article file, e.g. image: ./my-photo.jpg
      image: image().optional(),
      imageAlt: z.string().optional(),
      // Drawn picture used when there is no photo
      colors: palette.default(['#3a0a14', '#b3122e', '#ffd23f']),
      motif: z.enum(MOTIFS).default('film'),
    }),
});

// Film reviews: one Markdown file each in src/content/reviews/
const reviews = defineCollection({
  loader: glob({ pattern: '**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    film: z.string(),
    verdict: z.string(),
    score: z.number().min(0).max(10),
    genre: z.string(),
    rating: z.string().optional(),
    date: z.coerce.date(),
    author: z.string().default('Reelhouse film desk'),
    colors: palette.default(['#3a0a14', '#b3122e', '#ffd23f']),
    motif: z.enum(MOTIFS).default('film'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news, reviews };
