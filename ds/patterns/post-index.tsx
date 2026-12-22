import { PostCard } from '@/ds/patterns/post-card';
import { Container } from '@/ds/primitives/container';
import { Heading } from '@/ds/primitives/heading';
import type { PostSummary } from '@/lib/posts';

type PostIndexProps = {
  /** The newest post. Its card overlaps the hero above. */
  lead: PostSummary;
  /** The two posts after it, with pictures. */
  pair: PostSummary[];
  /** Everything older, newest year first. */
  years: { year: string; posts: PostSummary[] }[];
};

/** The blog's posts: the newest large, two with pictures, the rest by year. */
export function PostIndex({ lead, pair, years }: PostIndexProps) {
  return (
    <Container>
      {/* `flow-root` keeps the pull upwards inside: only the card moves over the hero. */}
      <div className="flow-root">
        <div className="relative -mt-38">
          <PostCard post={lead} layout="feature" headingLevel={2} priority />
        </div>
      </div>
      {pair.length > 0 && (
        <div className="grid grid-cols-1 gap-10 pt-11 lg:grid-cols-2 lg:gap-y-12 lg:pt-16">
          {pair.map((post) => (
            <PostCard key={post.href} post={post} layout="stacked" headingLevel={2} />
          ))}
        </div>
      )}
      {years.length > 0 && (
        <div className="flex flex-col gap-9 pt-14 lg:pt-24">
          {years.map(({ year, posts }) => (
            <section
              key={year}
              className="grid grid-cols-1 gap-x-10 gap-y-2 border-t-2 border-fg pt-7 lg:grid-cols-year"
            >
              <Heading level={2}>{year}</Heading>
              <ul className="divide-y divide-line">
                {posts.map((post) => (
                  <li key={post.href}>
                    <PostCard post={post} layout="row" />
                  </li>
                ))}
              </ul>
            </section>
          ))}
        </div>
      )}
    </Container>
  );
}
