// RSS feed of the latest news in one language: /te/rss.xml and /en/rss.xml
import type { APIContext } from 'astro';
import { SITE } from '../../config';
import { LANGS, T, url, type Lang } from '../../i18n';
import { getNews, slugOf } from '../../lib/content';

export function getStaticPaths() {
  return LANGS.map((lang) => ({ params: { lang } }));
}

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&apos;' })[c]!);

export async function GET({ params, site }: APIContext) {
  const lang = params.lang as Lang;
  const base = site ?? new URL('https://example.com');
  const items = (await getNews(lang)).slice(0, 30).map((n) => {
    const link = new URL(url(lang, `news/${slugOf(n.id)}`), base);
    return `
    <item>
      <title>${esc(n.data.title)}</title>
      <link>${link}</link>
      <guid>${link}</guid>
      <description>${esc(n.data.description)}</description>
      <pubDate>${n.data.date.toUTCString()}</pubDate>
    </item>`;
  }).join('');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0"><channel>
  <title>${esc(SITE.name[lang])}</title>
  <link>${new URL(url(lang), base)}</link>
  <description>${esc(T[lang].description)}</description>
  <language>${lang === 'te' ? 'te-in' : 'en-in'}</language>${items}
</channel></rss>`;
  return new Response(xml, { headers: { 'Content-Type': 'application/rss+xml; charset=utf-8' } });
}
