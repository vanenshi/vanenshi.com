import { siteContent } from '@/content/site';
import { isLang, locales, type Lang } from '@/lib/i18n';
import { getPosts, postPath } from '@/lib/posts';
import { absoluteUrl } from '@/lib/seo';

export function generateStaticParams() {
  return locales.map((lang) => ({ lang }));
}

const entities: Record<string, string> = {
  '&': '&amp;',
  '<': '&lt;',
  '>': '&gt;',
  '"': '&quot;',
  "'": '&apos;',
};

function escapeXml(value: string) {
  return value.replace(/[&<>"']/g, (character) => entities[character]);
}

function feed(lang: Lang) {
  const { feed: channel } = siteContent(lang);
  const items = getPosts(lang).map((post) => {
    const url = escapeXml(absoluteUrl(lang, postPath(post.slug)));
    return `    <item>
      <title>${escapeXml(post.title)}</title>
      <link>${url}</link>
      <guid isPermaLink="true">${url}</guid>
      <pubDate>${new Date(post.publishedAt).toUTCString()}</pubDate>
      <description>${escapeXml(post.description)}</description>
    </item>`;
  });

  return `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
  <channel>
    <title>${escapeXml(channel.title)}</title>
    <link>${escapeXml(absoluteUrl(lang, '/'))}</link>
    <description>${escapeXml(channel.description)}</description>
    <language>${lang}</language>
    <atom:link href="${escapeXml(absoluteUrl(lang, '/feed.xml'))}" rel="self" type="application/rss+xml"/>
${items.join('\n')}
  </channel>
</rss>
`;
}

export async function GET(_request: Request, { params }: RouteContext<'/[lang]/feed.xml'>) {
  const { lang } = await params;
  if (!isLang(lang)) return new Response(null, { status: 404 });
  return new Response(feed(lang), {
    headers: { 'content-type': 'application/rss+xml; charset=utf-8' },
  });
}
