import { Cluster } from '@/ds/primitives/cluster';
import { Container } from '@/ds/primitives/container';
import { Heading } from '@/ds/primitives/heading';
import { Link } from '@/ds/primitives/link';
import { Main } from '@/ds/primitives/main';
import { Stack } from '@/ds/primitives/stack';
import { Text } from '@/ds/primitives/text';
import { dir, type Lang } from '@/lib/i18n';

export type NotFoundCopy = {
  lang: Lang;
  title: string;
  text: string;
  home: string;
  blog: string;
};

/**
 * The 404 page of an address that belongs to no language: it says so in each of them. The
 * first one holds the h1. No header or footer, because those need the language of a page.
 */
export function NotFoundScreen({ copies }: { copies: NotFoundCopy[] }) {
  return (
    <div data-tone="orange" className="min-h-screen bg-surface py-14 text-fg lg:py-24">
      <Main>
        <Container>
          <Stack gap="4xl">
            {copies.map((copy, index) => (
              <div key={copy.lang} lang={copy.lang} dir={dir(copy.lang)}>
                <Stack gap="lg" align="start">
                  <Heading level={index === 0 ? 1 : 2} size="xl" measure>
                    {copy.title}
                  </Heading>
                  <Text size="lg" measure="narrow">
                    {copy.text}
                  </Text>
                  <Cluster gap="lg">
                    <Link href="/" lang={copy.lang} variant="button">
                      {copy.home}
                    </Link>
                    <Link href="/blog" lang={copy.lang} variant="arrow">
                      {copy.blog}
                    </Link>
                  </Cluster>
                </Stack>
              </div>
            ))}
          </Stack>
        </Container>
      </Main>
    </div>
  );
}
