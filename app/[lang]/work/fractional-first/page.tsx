import type { Metadata } from 'next';
import { getFractionalFirst } from '@/content/fractional-first';
import { Band } from '@/ds/patterns/band';
import { ContactBand } from '@/ds/patterns/contact-band';
import { HandoverTable } from '@/ds/patterns/handover-table';
import { HiringBoard } from '@/ds/patterns/hiring-board';
import { LessonCard } from '@/ds/patterns/lesson-card';
import { NextStory } from '@/ds/patterns/next-story';
import { OutcomeCards } from '@/ds/patterns/outcome-cards';
import { RankedList } from '@/ds/patterns/ranked-list';
import { SaidBox } from '@/ds/patterns/said-box';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { SourceList } from '@/ds/patterns/source-list';
import { StoryHero } from '@/ds/patterns/story-hero';
import { StoryStatement } from '@/ds/patterns/story-statement';
import { StorySteps } from '@/ds/patterns/story-steps';
import { ToolCards } from '@/ds/patterns/tool-cards';
import { JsonLd } from '@/ds/primitives/json-ld';
import { Main } from '@/ds/primitives/main';
import { Section } from '@/ds/primitives/section';
import { formatNumber } from '@/lib/format';
import { articleJsonLd } from '@/lib/jsonld';
import { getLang } from '@/lib/lang';
import { buildMetadata } from '@/lib/seo';

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getFractionalFirst();
  return buildMetadata({ lang: await getLang(), path: '/work/fractional-first', type: 'article', ...meta });
}

export default async function FractionalFirstPage() {
  const content = await getFractionalFirst();
  const lang = await getLang();
  const { board, intro, need, search, sources, decision, meetings, lesson, automation, tools } =
    content;
  return (
    <>
      <JsonLd data={articleJsonLd({ lang, path: '/work/fractional-first', ...content.meta })} />
      <StoryHero
        path="/work/fractional-first"
        tone="green"
        title={content.title}
        facts={content.facts}
      />
      <Main>
        <Section tone="green" space="none">
          <HiringBoard
            label={board.label}
            title={board.role}
            status={board.status}
            kind={board.kind}
            columns={board.columns.map((column) => ({
              name: column.name,
              count: formatNumber(lang, column.count),
              leads: column.leads.map((lead) => ({
                name: lead.name,
                score: formatNumber(lang, lead.score),
                strong: lead.score >= 4,
                starred: lead.starred,
                source: { kind: lead.tag, label: board.tags[lead.tag] },
                role: lead.role,
              })),
            }))}
          />
        </Section>

        <Band labelledBy="intro-title">
          <StoryStatement id="intro-title" size="pull" title={intro.title} text={intro.lead} />
          <StorySteps
            steps={[
              {
                title: need.title,
                text: need.text,
                visual: <SaidBox label={need.from} text={need.quote} />,
              },
              {
                title: search.title,
                text: search.text,
                visual: (
                  <RankedList
                    items={search.ranked.map((leader, index) => ({
                      place: formatNumber(lang, index + 1),
                      name: leader.name,
                      reason: leader.reason,
                      score: formatNumber(lang, leader.score),
                      percent: leader.score,
                      fits: leader.fits,
                    }))}
                  />
                ),
              },
              {
                title: sources.title,
                text: sources.text,
                visual: <SourceList facts={sources.facts} />,
              },
              {
                title: decision.title,
                text: decision.text,
                visual: (
                  <SaidBox variant="outcome" label={decision.label} text={decision.outcome} />
                ),
              },
            ]}
          />
        </Band>

        <Band tone="green" labelledBy="meetings-title">
          <StoryStatement id="meetings-title" title={meetings.title} text={meetings.lead} muted />
          <OutcomeCards cards={meetings.kinds} />
          <LessonCard
            title={lesson.title}
            mistake={lesson.mistake}
            rule={lesson.rule}
            note={lesson.note}
          />
        </Band>

        <Band tone="mint" heading={{ id: 'handover-title', text: automation.title }}>
          <HandoverTable
            labelledBy="handover-title"
            columns={automation.columns}
            rows={automation.jobs}
          />
        </Band>

        <Band heading={{ id: 'tools-title', text: tools.title }}>
          <ToolCards main={tools.judges} others={tools.others} />
        </Band>

        <NextStory tone="indigo" href="/work/peygir" title={content.next} />
        <ContactBand path="/work/fractional-first" />
      </Main>
      <SiteFooter />
    </>
  );
}
