import { PostCard } from '@/ds/patterns/post-card';
import { Button } from '@/ds/primitives/button';
import { Heading } from '@/ds/primitives/heading';
import { Section } from '@/ds/primitives/section';
import type { Href } from '@/lib/i18n';
import type { PostSummary } from '@/lib/posts';

type LatestPostsProps = {
  id: string;
  title: string;
  all: { href: Href; label: string };
  /** Newest first. The first one is large, the others are beside it. */
  posts: PostSummary[];
};

/** The newest posts, with the way to all of them. */
export function LatestPosts({ id, title, all, posts }: LatestPostsProps) {
  const [lead, ...others] = posts;
  const titleId = `${id}-title`;
  return (
    <Section id={id} space="fluid" labelledBy={titleId}>
      <div className="sm:py-2 lg:py-2.5">
        <div className="mb-6 flex flex-wrap items-end justify-between gap-x-10 gap-y-6 sm:mb-8 lg:mb-13">
          <Heading level={2} size="section" id={titleId}>
            {title}
          </Heading>
          <div className="hidden sm:block">
            <Button href={all.href}>{all.label}</Button>
          </div>
        </div>
        <div className="grid grid-cols-1 items-start gap-5 sm:gap-9 lg:grid-cols-split-7-6 lg:gap-16">
          <PostCard post={lead} layout="lead" />
          <div className="flex min-w-0 flex-col sm:gap-7 lg:gap-11">
            {others.map((post, index) => (
              <PostCard key={post.href} post={post} layout="side" cropStart={index === 0} />
            ))}
          </div>
        </div>
        <div className="mt-5 sm:hidden">
          <Button href={all.href} block>
            {all.label}
          </Button>
        </div>
      </div>
    </Section>
  );
}
