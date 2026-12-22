import '@/ds/tokens.css';
import type { Metadata } from 'next';
import { siteContent } from '@/content/site';
import { NotFoundScreen } from '@/ds/patterns/not-found-screen';
import { HtmlDocument } from '@/ds/primitives/document';
import { defaultLocale, locales } from '@/lib/i18n';
import { notFoundMetadata } from '@/lib/seo';

/*
 * Every address without a route gets this one document, as real HTML with status 404. It
 * cannot know the language, so it speaks each of them. app/[lang]/not-found.tsx still answers
 * `notFound()` inside a page.
 */
export const metadata: Metadata = notFoundMetadata(defaultLocale);

export default function GlobalNotFound() {
  const copies = locales.map((lang) => ({ lang, ...siteContent(lang).notFound }));
  return (
    <HtmlDocument lang={defaultLocale}>
      <NotFoundScreen copies={copies} />
    </HtmlDocument>
  );
}
