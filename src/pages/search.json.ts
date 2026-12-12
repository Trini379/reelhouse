// A small index of every article and review, used by the search page.
import { CATEGORIES } from '../config';
import { getNews, getReviews } from '../lib/content';

export async function GET() {
  const news = (await getNews()).map((n) => ({
    url: `/news/${n.id}`,
    title: n.data.title,
    text: n.data.description,
    label: CATEGORIES[n.data.category],
    date: n.data.date.toISOString(),
  }));
  const reviews = (await getReviews()).map((r) => ({
    url: `/reviews/${r.id}`,
    title: `${r.data.film} review`,
    text: r.data.verdict,
    label: 'Review',
    date: r.data.date.toISOString(),
  }));
  return new Response(JSON.stringify([...news, ...reviews]), { headers: { 'Content-Type': 'application/json' } });
}
