import { Container } from '@/ds/primitives/container';
import { Link } from '@/ds/primitives/link';
import { Text } from '@/ds/primitives/text';
import type { Href } from '@/lib/i18n';

type FollowRowsProps = {
  rows: { text: string; link: { href: Href; label: string } }[];
};

/** The end of a list: a question or a note, and where to go from it. */
export function FollowRows({ rows }: FollowRowsProps) {
  return (
    <Container>
      <div className="py-14 lg:py-24">
        <ul className="divide-y divide-line border-t-2 border-fg">
          {rows.map((row) => (
            <li
              key={row.link.href}
              className="flex flex-wrap items-center justify-between gap-x-8 gap-y-2 py-4"
            >
              <Text as="span">{row.text}</Text>
              <Link href={row.link.href} variant="arrow">
                {row.link.label}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </Container>
  );
}
