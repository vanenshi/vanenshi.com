import type { Metadata } from 'next';
import { getBlog } from '@/content/blog';
import { getSite } from '@/content/site';
import { ContactBand } from '@/ds/patterns/contact-band';
import { FollowRows } from '@/ds/patterns/follow-rows';
import { IndexHero } from '@/ds/patterns/index-hero';
import { PostIndex } from '@/ds/patterns/post-index';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { Main } from '@/ds/primitives/main';
import { formatDate } from '@/lib/format';
import type { Lang } from '@/lib/i18n';
import { getLang } from '@/lib/lang';
import { getPosts, toPostSummary, type Post } from '@/lib/posts';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getBlog();
  return buildMetadata({ lang: await getLang(), path: '/blog', ...meta });
}

/** The older posts, in one group per year of the page's calendar. They come newest first. */
function byYear(lang: Lang, posts: Post[], unit: string) {
  const years = Map.groupBy(posts, (post) => formatDate(lang, post.publishedAt, 'year'));
  return Array.from(years, ([year, group]) => ({
    year,
    // The year heads the group, so a line shows the month only.
    posts: group.map((post) => toPostSummary(lang, post, unit, 'month')),
  }));
}

export default async function BlogPage() {
  const lang = await getLang();
  const content = await getBlog();
  const { minutes } = await getSite();
  const [lead, second, third, ...older] = getPosts(lang);

  return (
    <>
      <IndexHero
        path="/blog"
        current="blog"
        title={content.title}
        intro={content.intro}
        overlap={Boolean(lead)}
      />
      <Main>
        {lead && (
          <PostIndex
            lead={toPostSummary(lang, lead, minutes)}
            pair={[second, third].filter(Boolean).map((post) => toPostSummary(lang, post, minutes))}
            years={byYear(lang, older, minutes)}
          />
        )}
        <FollowRows
          rows={[
            {
              text: content.follow.question,
              link: { href: '/feed.xml', label: content.follow.rss },
            },
            {
              text: content.follow.snippets,
              link: { href: '/snippets', label: content.follow.snippetsLink },
            },
          ]}
        />
        <ContactBand path="/blog" />
      </Main>
      <SiteFooter />
    </>
  );
}
