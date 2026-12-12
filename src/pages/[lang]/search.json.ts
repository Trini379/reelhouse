// A small index of every article and review in one language, used by the search page.
import type { APIContext } from 'astro';
import { CATEGORIES } from '../../config';
import { LANGS, T, url, type Lang } from '../../i18n';
import { getNews, getReviews, slugOf } from '../../lib/content';

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

export async function GET({ params }: APIContext) {
  const lang = params.lang as Lang;
  const news = (await getNews(lang)).map((n) => ({
    url: url(lang, `news/${slugOf(n.id)}`),
    title: n.data.title,
    text: n.data.description,
    label: CATEGORIES[n.data.category][lang],
  }));
  const reviews = (await getReviews(lang)).map((r) => ({
    url: url(lang, `reviews/${slugOf(r.id)}`),
    title: T[lang].reviewOf(r.data.film),
    text: r.data.verdict,
    label: T[lang].review,
  }));
  return new Response(JSON.stringify([...news, ...reviews]), { headers: { 'Content-Type': 'application/json; charset=utf-8' } });
}
