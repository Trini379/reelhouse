// Articles live in src/content/news/te/ and src/content/news/en/ (reviews the same way).
// An article and its translation share the same file name, e.g. te/my-story.md and en/my-story.md.
import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n';

export type News = CollectionEntry<'news'>;
export type Review = CollectionEntry<'reviews'>;

const visible = (e: { data: { draft: boolean } }) => import.meta.env.DEV || !e.data.draft;

/** Language of an entry, from its folder. */
export const langOf = (id: string) => id.split('/')[0] as Lang;
/** The entry's name without its language folder: used in its web address. */
export const slugOf = (id: string) => id.split('/').slice(1).join('/');

/** Published news in one language, newest first. Drafts show while you run `npm run dev` only. */
export async function getNews(lang: Lang): Promise<News[]> {
  return (await getCollection('news', (e) => visible(e) && langOf(e.id) === lang)).sort((a, b) => +b.data.date - +a.data.date);
}

/** Published reviews in one language, newest first. */
export async function getReviews(lang: Lang): Promise<Review[]> {
  return (await getCollection('reviews', (e) => visible(e) && langOf(e.id) === lang)).sort((a, b) => +b.data.date - +a.data.date);
}

/** Whether a translation with the same file name exists in the other language. */
export async function hasTranslation(collection: 'news' | 'reviews', id: string, to: Lang) {
  const all = await getCollection(collection, visible);
  return all.some((e) => e.id === `${to}/${slugOf(id)}`);
}

/** Rough reading time in minutes from the Markdown body. */
export const minutes = (body = '') => Math.max(1, Math.round(body.split(/\s+/).length / 200));
