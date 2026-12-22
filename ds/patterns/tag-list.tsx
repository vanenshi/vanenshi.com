import { Link } from '@/ds/primitives/link';
import type { PagePath } from '@/lib/i18n';

/** The tags of a post, each leading back to the list of posts. */
export function TagList({ tags, href }: { tags: string[]; href: PagePath }) {
  return (
    <ul className="mt-5 flex flex-wrap gap-x-5 text-sm">
      {tags.map((tag) => (
        <li key={tag}>
          <Link href={href} variant="underline">
            <span className="text-accent">{tag}</span>
          </Link>
        </li>
      ))}
    </ul>
  );
}
