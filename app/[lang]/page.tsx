import type { Metadata } from 'next';
import { getHome, type PersonId } from '@/content/home';
import { getSite } from '@/content/site';
import { Band } from '@/ds/patterns/band';
import { BleedStory } from '@/ds/patterns/bleed-story';
import { ContactBand } from '@/ds/patterns/contact-band';
import { DeviceStory } from '@/ds/patterns/device-story';
import { HomeHero } from '@/ds/patterns/home-hero';
import { LatestPosts } from '@/ds/patterns/latest-posts';
import { LessonColumns } from '@/ds/patterns/lesson-columns';
import { PageHero } from '@/ds/patterns/page-hero';
import { QuoteWall } from '@/ds/patterns/quote-wall';
import { SiteFooter } from '@/ds/patterns/site-footer';
import { WindowStory } from '@/ds/patterns/window-story';
import { JsonLd } from '@/ds/primitives/json-ld';
import { Main } from '@/ds/primitives/main';
import { homeJsonLd } from '@/lib/jsonld';
import { getLang } from '@/lib/lang';
import { getPosts, toPostSummary } from '@/lib/posts';
import { portrait } from '@/lib/portrait';
import { buildMetadata } from '@/lib/seo';
import { siteConfig } from '@/site.config';

/** The pictures of the people who recommend Amir. */
const avatars: Record<PersonId | 'berk', string> = {
  berk: '/static/images/berk-bacalan.jpg',
  eray: '/static/images/eray-karatas.png',
  mohammad: '/static/images/mohammad-mohammadzade-large.jpg',
  yasin: '/static/images/yasin-celenk.jpg',
  evren: '/static/images/evren-akar.jpg',
  ugur: '/static/images/ugur-aykoc.jpg',
  maryam: '/static/images/maryam-talebnejad.jpg',
};

export async function generateMetadata(): Promise<Metadata> {
  const { meta } = await getHome();
  return buildMetadata({ lang: await getLang(), path: '/', ...meta });
}

export default async function HomePage() {
  const lang = await getLang();
  const content = await getHome();
  const { minutes } = await getSite();
  const { hero, search, assistant, marketplace, recommendations } = content;
  const posts = getPosts(lang)
    .slice(0, 3)
    .map((post) => toPostSummary(lang, post, minutes));

  return (
    <>
      <JsonLd data={homeJsonLd(lang)} />
      <PageHero path="/" width="full" space="none">
        <HomeHero
          title={content.title}
          intro={content.intro}
          work={{ label: hero.work, href: '#work' }}
          contact={{
            label: hero.contact,
            href: `mailto:${siteConfig.email}?subject=${encodeURIComponent(hero.contactSubject)}`,
          }}
          proof={{
            label: hero.proof,
            href: '#about',
            faces: [avatars.berk, avatars.yasin, avatars.evren, avatars.maryam, avatars.eray],
          }}
          portrait={{ ...portrait, alt: hero.portraitAlt }}
          profile={hero.profile}
          approval={hero.approval}
          quote={{ ...hero.quote, avatar: avatars.berk, href: '#about' }}
        />
      </PageHero>
      <Main>
        <DeviceStory
          id="work"
          tone="sky"
          title={marketplace.title}
          text={marketplace.text}
          link={{ href: '/work/mozayedegar', label: marketplace.link }}
          desktop={marketplace.desktop}
          phone={marketplace.phone}
          phoneTop={marketplace.phoneTop}
        />
        <BleedStory
          id="peygir"
          tone="indigo"
          title={assistant.title}
          intro={assistant.intro}
          points={assistant.points}
          link={{ href: '/work/peygir', label: assistant.link }}
          screenshot={{
            src: '/static/images/peygir-planning-desktop.webp',
            alt: assistant.screenshotAlt,
            width: 1800,
            height: 2000,
          }}
          phone={{
            src: '/static/images/peygir-planning-phone.webp',
            alt: assistant.phoneAlt,
            width: 1200,
            height: 2110,
          }}
        />
        <WindowStory
          id="fractional-first"
          tone="green"
          title={search.title}
          intro={search.intro}
          pillars={search.pillars}
          link={{ href: '/work/fractional-first', label: search.link }}
          run={{
            product: search.run.product,
            request: search.run.request,
            steps: search.run.steps,
            question: search.run.question,
            screenshot: {
              alt: search.run.screenshotAlt,
              wide: '/static/images/fractional-first-profile.webp',
              phone: '/static/images/fractional-first-profile-phone.webp',
            },
          }}
        />
        <QuoteWall
          id="about"
          tone="peach"
          title={recommendations.title}
          link={{ href: siteConfig.profiles.linkedin, label: recommendations.all }}
          region={recommendations.region}
          quotes={recommendations.people.map((person) => ({
            ...person,
            avatar: avatars[person.id],
          }))}
        />
        <Band tone="ink" heading={{ id: 'tools', text: content.tools.title }} gap="lg">
          <LessonColumns
            lessons={content.tools.items.map((tool) => ({
              title: tool.title,
              text: tool.text,
              link: { href: `${siteConfig.profiles.github}/${tool.id}`, label: tool.link },
            }))}
          />
        </Band>
        {/* A language without posts has no list of them. */}
        {posts.length > 0 && (
          <LatestPosts
            id="blog"
            title={content.posts.title}
            all={{ href: '/blog', label: content.posts.all }}
            posts={posts}
          />
        )}
        <ContactBand path="/" problems={content.problems} />
      </Main>
      <SiteFooter />
    </>
  );
}
