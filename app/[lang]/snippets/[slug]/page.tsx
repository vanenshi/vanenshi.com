import type { Metadata } from 'next';
import { allSnippets } from 'content-collections';
import { notFound } from 'next/navigation';
import { getBlog } from '@/content/blog';
import { getSnippets as getCopy } from '@/content/snippets';
import { ArticleHeader } from '@/ds/patterns/article-header';
import { ArticleLayout } from '@/ds/patterns/article-layout';
import { ContactBand } from '@/ds/patterns/contact-band';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { Main } from '@/ds/primitives/main';
import { Mdx } from '@/ds/prose/mdx';
import { getLang } from '@/lib/lang';
import { getSnippet, snippetLangs, snippetPath } from '@/lib/posts';
import { buildMetadata, notFoundMetadata } from '@/lib/seo';

export function generateStaticParams() {
  return allSnippets.map(({ lang, slug }) => ({ lang, slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/snippets/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang();
  const snippet = getSnippet(lang, slug);
  if (!snippet) return notFoundMetadata(lang);
  return buildMetadata({
    lang,
    path: snippetPath(slug),
    title: snippet.title,
    description: snippet.description,
    type: 'article',
    translations: snippetLangs(slug),
  });
}

export default async function SnippetPage({ params }: PageProps<'/[lang]/snippets/[slug]'>) {
  const { slug } = await params;
  const lang = await getLang();
  const snippet = getSnippet(lang, slug);
  if (!snippet) notFound();
  const copy = await getCopy();
  const blog = await getBlog();
  const path = snippetPath(slug);

  return (
    <>
      <ArticleHeader
        path={path}
        translations={snippetLangs(slug)}
        fallbackPath="/snippets"
        back={{ href: '/snippets', label: copy.all }}
        title={snippet.title}
        intro={snippet.description}
      />
      <Main>
        <ArticleLayout
          contents={snippet.headings.filter((heading) => heading.depth === 2)}
          contentsLabel={blog.post.contents}
        >
          <Mdx code={snippet.mdx} labels={blog.post.prose} />
        </ArticleLayout>
        <ContactBand path={path} />
      </Main>
      <SiteFooter />
    </>
  );
}

/** Unknown addresses render completely before the response starts, so they get status 404. */
export const ensureStatic = 'navigation';

/* As on a post: nothing to share between snippets, so a navigation waits for the page. */
export const instant = false;
