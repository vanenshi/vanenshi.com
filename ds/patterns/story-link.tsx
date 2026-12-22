import { Link } from '@/ds/primitives/link';
import type { Href } from '@/lib/i18n';

/** The way from a section to more: an arrow link on a phone, an underlined one above it. */
export function StoryLink({ href, label }: { href: Href; label: string }) {
  return (
    <>
      <div className="sm:hidden">
        <Link href={href} variant="arrow">
          {label}
        </Link>
      </div>
      <div className="hidden sm:block">
        <Link href={href} variant="underline">
          {label}
        </Link>
      </div>
    </>
  );
}
