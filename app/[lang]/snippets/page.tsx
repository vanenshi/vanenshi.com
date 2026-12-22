import type { Metadata } from 'next';
import { getSnippets as getCopy } from '@/content/snippets';
import { ContactBand } from '@/ds/patterns/contact-band';
import { IndexHero } from '@/ds/patterns/index-hero';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { SnippetList } from '@/ds/patterns/snippet-list';
import { Main } from '@/ds/primitives/main';
import { getLang } from '@/lib/lang';
import { getSnippets, snippetPath } from '@/lib/posts';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getCopy();
  return buildMetadata({ lang: await getLang(), path: '/snippets', ...meta });
}

export default async function SnippetsPage() {
  const content = await getCopy();
  const lang = await getLang();
  return (
    <>
      <IndexHero path="/snippets" title={content.title} intro={content.intro} />
      <Main>
        <SnippetList
          snippets={getSnippets(lang).map((snippet) => ({
            href: snippetPath(snippet.slug),
            title: snippet.title,
            text: snippet.description,
            tags: snippet.categories?.join(' · '),
          }))}
        />
        <ContactBand path="/snippets" />
      </Main>
      <SiteFooter />
    </>
  );
}
