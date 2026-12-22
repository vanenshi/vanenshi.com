import type { Metadata } from 'next';
import { getMozayedegar } from '@/content/mozayedegar';
import { AgentFlow } from '@/ds/patterns/agent-flow';
import { BeforeAfter } from '@/ds/patterns/before-after';
import { Band } from '@/ds/patterns/band';
import { ContactBand } from '@/ds/patterns/contact-band';
import { FigureBand } from '@/ds/patterns/figure-band';
import { MeaningSearch } from '@/ds/patterns/meaning-search';
import { NewspaperPipeline } from '@/ds/patterns/newspaper-pipeline';
import { NextStory } from '@/ds/patterns/next-story';
import { NoteGrid } from '@/ds/patterns/note-grid';
import { ProductScreens } from '@/ds/patterns/product-screens';
import { ScoreChange } from '@/ds/patterns/score-change';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { StatRow } from '@/ds/patterns/stat-row';
import { StoryHero } from '@/ds/patterns/story-hero';
import { StoryStatement } from '@/ds/patterns/story-statement';
import { JsonLd } from '@/ds/primitives/json-ld';
import { Main } from '@/ds/primitives/main';
import { Section } from '@/ds/primitives/section';
import { Stack } from '@/ds/primitives/stack';
import { formatNumber } from '@/lib/format';
import { articleJsonLd } from '@/lib/jsonld';
import { getLang } from '@/lib/lang';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getMozayedegar();
  return buildMetadata({ lang: await getLang(), path: '/work/mozayedegar', type: 'article', ...meta });
}

export default async function MozayedegarPage() {
  const { meta, title, facts, shot, pivot, pipeline, search, agents, results, next } =
    await getMozayedegar();
  const lang = await getLang();
  return (
    <>
      <JsonLd data={articleJsonLd({ lang, path: '/work/mozayedegar', ...meta })} />
      <StoryHero path="/work/mozayedegar" tone="navy" title={title} facts={facts} />
      <Main>
        <Section tone="navy" space="none">
          <ProductScreens desktop={shot.desktop} phone={shot.phone} />
        </Section>

        <Band tone="porcelain" labelledBy="pivot" space="compact">
          <Stack gap="chapter">
            <StoryStatement id="pivot" title={pivot.title} text={pivot.text} size="pull" />
            <BeforeAfter before={pivot.before} after={pivot.after} />
          </Stack>
        </Band>

        <Band tone="sky" labelledBy="pipeline" space="compact">
          <Stack gap="chapter">
            <StoryStatement id="pipeline" title={pipeline.title} text={pipeline.text} />
            <NewspaperPipeline
              paper={pipeline.paper}
              steps={pipeline.steps.map((step, index) => ({
                ...step,
                number: formatNumber(lang, index + 1),
              }))}
            />
            <FigureBand value={pipeline.figure.value} text={pipeline.figure.text} />
          </Stack>
        </Band>

        <Band tone="navy" labelledBy="search" space="compact">
          <Stack gap="chapter">
            <Stack gap="xl">
              <StoryStatement id="search" title={search.title} text={search.text} muted />
              <MeaningSearch graph={search.graph} example={search.box} />
            </Stack>
            <ScoreChange
              before={search.score.before}
              after={search.score.after}
              text={search.score.text}
            />
          </Stack>
        </Band>

        <Band tone="yellow" labelledBy="agents" space="compact">
          <Stack gap="chapter">
            <StoryStatement id="agents" title={agents.title} text={agents.text} size="pull" />
            <AgentFlow steps={agents.steps} />
            <NoteGrid
              rule="none"
              notes={[
                agents.notes.rebuilt,
                {
                  title: agents.notes.product.title,
                  text: agents.notes.product.text,
                  link: { href: '/work/peygir', text: agents.notes.product.link },
                },
              ]}
            />
          </Stack>
        </Band>

        <Band tone="sky" labelledBy="results" space="compact">
          <Stack gap="chapter">
            <StoryStatement id="results" title={results.title} text={results.text} size="pull" />
            <StatRow stats={results.stats} />
          </Stack>
        </Band>

        <NextStory tone="green" href="/work/fractional-first" title={next} />
        <ContactBand path="/work/mozayedegar" />
      </Main>
      <SiteFooter />
    </>
  );
}
