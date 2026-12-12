import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';
import { CATEGORIES, MOTIFS } from './config';

const categoryKeys = Object.keys(CATEGORIES) as [keyof typeof CATEGORIES, ...(keyof typeof CATEGORIES)[]];

// Colours for the drawn picture: [top, bottom, highlight].
const palette = z.tuple([z.string(), z.string(), z.string()]);

// News articles: src/content/news/te/*.md (Telugu) and src/content/news/en/*.md (English)
const news = defineCollection({
  loader: glob({ pattern: '{te,en}/**/*.md', base: './src/content/news' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      description: z.string(),
      category: z.enum(categoryKeys),
      date: z.coerce.date(),
      author: z.string().optional(),
      featured: z.boolean().default(false),
      draft: z.boolean().default(false),
      // Optional photo next to the article file, e.g. image: ./my-photo.jpg
      image: image().optional(),
      imageAlt: z.string().optional(),
      // Drawn picture used when there is no photo
      colors: palette.default(['#5c0a12', '#b3122e', '#f2b705']),
      motif: z.enum(MOTIFS).default('film'),
    }),
});

// Film reviews: src/content/reviews/te/*.md and src/content/reviews/en/*.md
const reviews = defineCollection({
  loader: glob({ pattern: '{te,en}/**/*.md', base: './src/content/reviews' }),
  schema: z.object({
    film: z.string(),
    verdict: z.string(),
    score: z.number().min(0).max(10),
    genre: z.string(),
    rating: z.string().optional(), // CBFC certificate: U, U/A or A
    date: z.coerce.date(),
    author: z.string().optional(),
    colors: palette.default(['#5c0a12', '#b3122e', '#f2b705']),
    motif: z.enum(MOTIFS).default('film'),
    draft: z.boolean().default(false),
  }),
});

export const collections = { news, reviews };
