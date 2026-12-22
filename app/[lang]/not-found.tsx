import type { Metadata } from 'next';
import { getSite } from '@/content/site';
import { PageHero } from '@/ds/patterns/page-hero';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { Button } from '@/ds/primitives/button';
import { Cluster } from '@/ds/primitives/cluster';
import { Heading } from '@/ds/primitives/heading';
import { Link } from '@/ds/primitives/link';
import { Main } from '@/ds/primitives/main';
import { Section } from '@/ds/primitives/section';
import { Stack } from '@/ds/primitives/stack';
import { Text } from '@/ds/primitives/text';
import { getLang } from '@/lib/lang';
import { notFoundMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  return notFoundMetadata(await getLang());
}

export default async function NotFound() {
  const { notFound } = await getSite();
  return (
    <>
      <PageHero path="/">
        <Heading level={1} measure>
          {notFound.title}
        </Heading>
      </PageHero>
      <Main>
        <Section tone="orange" spaceTop="none">
          <Stack gap="lg" align="start">
            <Text size="lg" measure="narrow">
              {notFound.text}
            </Text>
            <Cluster gap="lg">
              <Button href="/">{notFound.home}</Button>
              <Link href="/blog" variant="arrow">
                {notFound.blog}
              </Link>
            </Cluster>
          </Stack>
        </Section>
      </Main>
      <SiteFooter />
    </>
  );
}
