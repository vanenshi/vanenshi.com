import type { Metadata } from 'next';
import { getCareer } from '@/content/career';
import { Band } from '@/ds/patterns/band';
import { ContactBand } from '@/ds/patterns/contact-band';
import { JobList } from '@/ds/patterns/job-list';
import { LessonColumns } from '@/ds/patterns/lesson-columns';
import { NoteGrid } from '@/ds/patterns/note-grid';
import { PageHero } from '@/ds/patterns/page-hero';
import { PortraitHero } from '@/ds/patterns/portrait-hero';
import { QuotePair } from '@/ds/patterns/quote-pair';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { Testimonial } from '@/ds/patterns/testimonial';
import { Button } from '@/ds/primitives/button';
import { JsonLd } from '@/ds/primitives/json-ld';
import { Link } from '@/ds/primitives/link';
import { Main } from '@/ds/primitives/main';
import { profileJsonLd } from '@/lib/jsonld';
import { getLang } from '@/lib/lang';
import { portrait } from '@/lib/portrait';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/site.config';

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getCareer();
  return buildMetadata({ lang: await getLang(), path: '/career', type: 'profile', ...meta });
}

export default async function CareerPage() {
  const content = await getCareer();
  const lang = await getLang();
  return (
    <>
      <JsonLd data={profileJsonLd(lang)} />
      <PageHero path="/career" current="career" space="none">
        <PortraitHero
          title={content.title}
          intro={content.intro}
          portrait={{ ...portrait, alt: content.portraitAlt }}
          actions={
            <>
              <Button href={siteConfig.profiles.resume} size="lg" block>
                {content.resume}
              </Button>
              <Link href={siteConfig.profiles.linkedin} variant="arrow">
                {content.linkedin}
              </Link>
            </>
          }
        />
      </PageHero>
      <Main>
        <Band tone="ink" heading={{ id: 'lessons', text: content.lessons.title }} gap="lg">
          <LessonColumns lessons={content.lessons.items} />
        </Band>
        <Band heading={{ id: 'jobs', text: content.work.title }} gap="lg">
          <JobList jobs={content.work.jobs} />
        </Band>
        <Band tone="peach" heading={{ id: 'skills', text: content.skills.title }}>
          <NoteGrid notes={content.skills.items} />
        </Band>
        <Band heading={{ id: 'recommendations', text: content.quotes.title }}>
          <QuotePair>
            {content.quotes.items.map((item) => (
              <Testimonial
                key={item.name}
                quote={item.quote}
                name={item.name}
                role={item.role}
                avatar={item.avatar}
                layout="tint"
              />
            ))}
          </QuotePair>
        </Band>
        <Band space="bottom">
          <NoteGrid notes={content.education} rule="group" headingLevel={2} />
        </Band>
        <ContactBand path="/career" />
      </Main>
      <SiteFooter />
    </>
  );
}
