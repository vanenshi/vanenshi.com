import { PostCard } from '@/ds/patterns/post-card';
import { Container } from '@/ds/primitives/container';
import { Heading } from '@/ds/primitives/heading';
import type { PostSummary } from '@/lib/posts';

/** "Read next": other posts, under the article. */
export function RelatedPosts({ title, posts }: { title: string; posts: PostSummary[] }) {
  return (
    <section data-tone="peach" className="bg-surface py-14 text-fg lg:py-16">
      <Container>
        <Heading level={2}>{title}</Heading>
        <div className="grid grid-cols-1 gap-7 pt-6 lg:grid-cols-2 lg:gap-10 lg:pt-9">
          {posts.map((post) => (
            <PostCard key={post.href} post={post} layout="related" />
          ))}
        </div>
      </Container>
    </section>
  );
}
