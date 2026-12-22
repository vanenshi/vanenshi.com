import type { Metadata } from 'next';
import { getPeygir } from '@/content/peygir';
import { Band } from '@/ds/patterns/band';
import { ContactBand } from '@/ds/patterns/contact-band';
import { DayLog } from '@/ds/patterns/day-log';
import { DecisionSteps } from '@/ds/patterns/decision-steps';
import { JobCards } from '@/ds/patterns/job-cards';
import { KnowledgeCards } from '@/ds/patterns/knowledge-cards';
import { NextStory } from '@/ds/patterns/next-story';
import { ProductShot } from '@/ds/patterns/product-shot';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { StoryHero } from '@/ds/patterns/story-hero';
import { StoryResult } from '@/ds/patterns/story-result';
import { StoryStatement } from '@/ds/patterns/story-statement';
import { Heading } from '@/ds/primitives/heading';
import { JsonLd } from '@/ds/primitives/json-ld';
import { Main } from '@/ds/primitives/main';
import { Section } from '@/ds/primitives/section';
import { articleJsonLd } from '@/lib/jsonld';
import { getLang } from '@/lib/lang';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getPeygir();
  return buildMetadata({ lang: await getLang(), path: '/work/peygir', type: 'article', ...meta });
}

export default async function PeygirPage() {
  const content = await getPeygir();
  const lang = await getLang();
  return (
    <>
      <JsonLd data={articleJsonLd({ lang, path: '/work/peygir', ...content.meta })} />
      <StoryHero path="/work/peygir" tone="indigo" title={content.title} facts={content.facts} />
      <Main>
        <Section tone="indigo" space="none">
          <ProductShot
            wide={{ src: '/static/images/peygir-simulation.jpg', width: 1800, height: 870 }}
            phone={{ src: '/static/images/peygir-draft-phone.jpg', width: 1200, height: 1176 }}
            alt={content.shotAlt}
          />
        </Section>
        <Band>
          <StoryStatement title={content.problem.title} text={content.problem.text} size="pull" />
        </Band>
        <Band tone="indigo">
          <Heading level={2}>{content.day.title}</Heading>
          <DayLog entries={content.day.entries} />
        </Band>
        <Band tone="lilac">
          <Heading level={2} measure>
            {content.jobs.title}
          </Heading>
          <JobCards jobs={content.jobs.items} />
        </Band>
        <Band tone="lavender">
          <StoryStatement title={content.learning.title} text={content.learning.text} />
          <KnowledgeCards items={content.learning.items} />
        </Band>
        <Band>
          <Heading level={2}>{content.decisions.title}</Heading>
          <DecisionSteps steps={content.decisions.steps} />
        </Band>
        <Band tone="indigo">
          <StoryResult
            title={content.firstVersion.title}
            text={content.firstVersion.text}
            stats={content.firstVersion.stats}
          />
        </Band>
        <NextStory tone="navy" href="/work/mozayedegar" title={content.next} />
        <ContactBand path="/work/peygir" />
      </Main>
      <SiteFooter />
    </>
  );
}
