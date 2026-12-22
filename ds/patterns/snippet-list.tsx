import { ContinueReading } from '@/ds/patterns/continue-reading';
import { Container } from '@/ds/primitives/container';
import { Heading } from '@/ds/primitives/heading';
import { Link } from '@/ds/primitives/link';
import { Text } from '@/ds/primitives/text';
import type { PagePath } from '@/lib/i18n';

type SnippetListProps = {
  snippets: { href: PagePath; title: string; text: string; tags?: string }[];
};

/** The snippets, one ruled row each. */
export function SnippetList({ snippets }: SnippetListProps) {
  return (
    <Container>
      <ul className="divide-y divide-line py-10 lg:py-16">
        {snippets.map((snippet) => (
          <li key={snippet.href}>
            <Link href={snippet.href} variant="block">
              <span className="grid grid-cols-1 gap-x-20 gap-y-3 py-7 lg:grid-cols-split-5-7">
                <Heading level={2} size="sm">
                  {snippet.title}
                </Heading>
                <span className="flex flex-col gap-3">
                  <Text as="span" color="muted">
                    {snippet.text}
                  </Text>
                  <ContinueReading meta={snippet.tags} />
                </span>
              </span>
            </Link>
          </li>
        ))}
      </ul>
    </Container>
  );
}
