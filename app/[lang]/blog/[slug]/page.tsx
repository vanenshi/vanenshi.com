import type { Metadata } from 'next';
import { notFound } from 'next/navigation';
import { getBlog } from '@/content/blog';
import { getSite } from '@/content/site';
import { ArticleCover } from '@/ds/patterns/article-cover';
import { ArticleHeader } from '@/ds/patterns/article-header';
import { ArticleLayout } from '@/ds/patterns/article-layout';
import { AuthorCard } from '@/ds/patterns/author-card';
import { ContactBand } from '@/ds/patterns/contact-band';
import { RelatedPosts } from '@/ds/patterns/related-posts';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { TagList } from '@/ds/patterns/tag-list';
import { JsonLd } from '@/ds/primitives/json-ld';
import { Main } from '@/ds/primitives/main';
import { Mdx } from '@/ds/prose/mdx';
import { formatPostMeta } from '@/lib/format';
import { postJsonLd } from '@/lib/jsonld';
import { getLang } from '@/lib/lang';
import {
  allPosts,
  getPost,
  getRelatedPosts,
  postLangs,
  postModified,
  postPath,
  toPostSummary,
} from '@/lib/posts';
import { buildMetadata, notFoundMetadata } from '@/lib/seo';
import { siteConfig } from '@/site.config';

export function generateStaticParams() {
  return allPosts.map(({ lang, slug }) => ({ lang, slug }));
}

export async function generateMetadata({
  params,
}: PageProps<'/[lang]/blog/[slug]'>): Promise<Metadata> {
  const { slug } = await params;
  const lang = await getLang();
  const post = getPost(lang, slug);
  if (!post) return notFoundMetadata(lang);
  return buildMetadata({
    lang,
    path: postPath(slug),
    title: post.title,
    description: post.description,
    type: 'article',
    translations: postLangs(slug),
    publishedTime: post.publishedAt,
    modifiedTime: postModified(post),
    tags: post.tags,
  });
}

export default async function PostPage({ params }: PageProps<'/[lang]/blog/[slug]'>) {
  const { slug } = await params;
  const lang = await getLang();
  const post = getPost(lang, slug);
  if (!post) notFound();
  const site = await getSite();
  const blog = await getBlog();
  const path = postPath(slug);
  const related = getRelatedPosts(lang, slug);

  return (
    <>
      <JsonLd
        data={postJsonLd({
          lang,
          path,
          title: post.title,
          description: post.description,
          published: post.publishedAt,
          modified: postModified(post),
          blogName: site.nav.blog,
        })}
      />
      <ArticleHeader
        path={path}
        current="blog"
        translations={postLangs(slug)}
        fallbackPath="/blog"
        back={{ href: '/blog', label: site.allPosts }}
        title={post.title}
        byline={{
          image: siteConfig.avatar,
          name: site.name,
          details: formatPostMeta(lang, post, blog.post.minutesRead, 'long'),
        }}
      />
      <Main>
        <ArticleCover src={post.image} alt={post.imageAlt} />
        <ArticleLayout
          contents={post.headings.filter((heading) => heading.depth === 2)}
          contentsLabel={blog.post.contents}
        >
          <Mdx code={post.mdx} labels={blog.post.prose} />
          {post.tags && <TagList tags={post.tags} href="/blog" />}
          <AuthorCard
            image={siteConfig.avatar}
            name={site.name}
            text={blog.post.author}
            link={{ href: '/career', label: blog.post.authorLink }}
          />
        </ArticleLayout>
        {related.length > 0 && (
          <RelatedPosts
            title={blog.post.readNext}
            posts={related.map((item) => toPostSummary(lang, item, site.minutes))}
          />
        )}
        <ContactBand path={path} />
      </Main>
      <SiteFooter />
    </>
  );
}

/** Unknown addresses render completely before the response starts, so they get status 404. */
export const ensureStatic = 'navigation';

/*
 * The whole page depends on the slug, so no shell can be shared between posts. This says
 * that a navigation may wait for the static page; `ensureStatic` above still applies.
 */
export const instant = false;
