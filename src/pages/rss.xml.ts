// RSS feed of the latest news, so readers can follow the site in a feed reader.
import type { APIContext } from 'astro';
import { SITE } from '../config';
import { getNews } from '../lib/content';

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!);

export async function GET({ site }: APIContext) {
  const base = site ?? new URL('https://example.com');
  const items = (await getNews()).slice(0, 30).map((n) => `
    <item>
      <title>${esc(n.data.title)}</title>
      <link>${new URL(`/news/${n.id}`, base)}</link>
      <guid>${new URL(`/news/${n.id}`, base)}</guid>
      <description>${esc(n.data.description)}</description>
      <pubDate>${n.data.date.toUTCString()}</pubDate>
    </item>`).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>${esc(SITE.name)}</title>
  <link>${base}</link>
  <description>${esc(SITE.description)}</description>${items}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
