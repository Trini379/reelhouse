import { getCollection, type CollectionEntry } from 'astro:content';

export type News = CollectionEntry<'news'>;
export type Review = CollectionEntry<'reviews'>;

const visible = (e: { data: { draft: boolean } }) => import.meta.env.DEV || !e.data.draft;

/** Published news, newest first. Drafts show while you run `npm run dev` only. */
export async function getNews(): Promise<News[]> {
  return (await getCollection('news', visible)).sort((a, b) => +b.data.date - +a.data.date);
}

/** Published reviews, newest first. */
export async function getReviews(): Promise<Review[]> {
  return (await getCollection('reviews', visible)).sort((a, b) => +b.data.date - +a.data.date);
}

/** "2 hours ago"-style label is not possible on a static site, so dates are written out. */
export const formatDate = (d: Date) =>
  d.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric', timeZone: 'UTC' });

/** Rough reading time from the Markdown body. */
export const readingTime = (body = '') => `${Math.max(1, Math.round(body.split(/\s+/).length / 230))} min read`;
