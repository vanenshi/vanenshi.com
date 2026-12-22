import { Avatar } from '@/ds/primitives/avatar';
import { Heading } from '@/ds/primitives/heading';
import { Link } from '@/ds/primitives/link';
import { Text } from '@/ds/primitives/text';
import type { PagePath } from '@/lib/i18n';

type AuthorCardProps = {
  image: string;
  name: string;
  text: string;
  link: { href: PagePath; label: string };
};

/** Who wrote the post, at its end. */
export function AuthorCard({ image, name, text, link }: AuthorCardProps) {
  return (
    <aside
      data-tone="peach"
      className="mt-8 flex flex-wrap items-center gap-4 rounded-2xl bg-surface p-5 text-fg sm:gap-6 sm:p-7"
    >
      <span className="flex shrink-0 *:size-18 sm:*:size-24">
        <Avatar src={image} alt="" size="xl" />
      </span>
      <div className="flex min-w-0 flex-1 basis-48 flex-col items-start gap-1">
        <Heading level={2} size="xs">
          {name}
        </Heading>
        <Text>{text}</Text>
        <Link href={link.href} variant="arrow">
          {link.label}
        </Link>
      </div>
    </aside>
  );
}
