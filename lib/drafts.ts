/**
 * Whether the site shows a post. A draft exists in `next dev` only. lib/posts.ts and the
 * slug rewrites of next.config.ts both ask this, so that they cannot disagree.
 */
export function isShown(post: { draft?: boolean }) {
  return !post.draft || process.env.NODE_ENV === 'development';
}
