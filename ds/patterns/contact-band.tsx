import { getSite } from '@/content/site';
import { contactAnchor } from '@/ds/patterns/contact-anchor';
import { Button } from '@/ds/primitives/button';
import { Heading } from '@/ds/primitives/heading';
import { Link } from '@/ds/primitives/link';
import { Ltr } from '@/ds/primitives/ltr';
import { Section } from '@/ds/primitives/section';
import { Split } from '@/ds/primitives/split';
import { Stack } from '@/ds/primitives/stack';
import { Text } from '@/ds/primitives/text';
import type { PagePath } from '@/lib/i18n';
import { siteConfig } from '@/site.config';

export type Problem = {
  title: string;
  text: string;
  /** Subject of the mail that this problem opens. */
  subject: string;
};

function mailto(subject: string) {
  return `mailto:${siteConfig.email}?subject=${encodeURIComponent(subject)}` as const;
}

type ContactBandProps = {
  path: PagePath;
  /** With problems, the band is the large one of the home page. */
  problems?: Problem[];
};

/** The closing call to write. Every page ends with it, above the footer. */
export async function ContactBand({ path, problems }: ContactBandProps) {
  const { contact } = await getSite();
  const id = contactAnchor(path);
  const titleId = `${id}-title`;
  const button = (
    <Button href={mailto(contact.subject)} size="lg" block>
      {contact.button}
    </Button>
  );

  if (!problems) {
    return (
      <Section tone="ink" id={id} labelledBy={titleId} space="none">
        <div className="py-14 sm:py-20">
          <Split ratio="end" align="end">
            <Stack gap="md">
              <Heading level={2} id={titleId} measure>
                {contact.title}
              </Heading>
              <Text size="lg" color="muted">
                {contact.text}
              </Text>
            </Stack>
            {button}
          </Split>
        </div>
      </Section>
    );
  }

  return (
    <Section tone="ink" id={id} labelledBy={titleId} space="none">
      <div className="pt-13 pb-7 sm:pt-16 sm:pb-14 lg:pt-26 lg:pb-22">
        <div className="grid grid-cols-1 gap-7 sm:gap-12 lg:min-h-140 lg:grid-cols-split-contact lg:content-center lg:items-center lg:gap-22">
          <div className="min-w-0">
            <Heading level={2} size="hero" id={titleId}>
              {contact.title}
            </Heading>
            <p className="mt-4.5 max-w-measure text-lg text-muted sm:mt-6">{contact.text}</p>
            <div className="mt-7 flex flex-col gap-x-6.5 gap-y-1 sm:mt-9 sm:flex-row sm:flex-wrap sm:items-center sm:gap-y-3.5">
              {button}
              <div className="text-center text-lg">
                <Link href={`mailto:${siteConfig.email}`} variant="underline">
                  {/* Inline, unlike `Ltr`, so that the underline reaches the address. */}
                  <bdi dir="ltr">{siteConfig.email}</bdi>
                </Link>
              </div>
            </div>
          </div>
          <ul className="min-w-0 divide-y divide-line border-t border-line sm:border-b">
            {problems.map((problem) => (
              <li key={problem.title}>
                <Link href={mailto(problem.subject)} variant="block">
                  <span className="flex flex-col gap-1.5 py-4.5 sm:gap-2.5 sm:py-7">
                    <Heading level={3} size="md" color="accent">
                      {problem.title}
                    </Heading>
                    <span className="text-muted">{problem.text}</span>
                  </span>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </Section>
  );
}
