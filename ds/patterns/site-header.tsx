import { getSite } from '@/content/site';
import { contactAnchor } from '@/ds/patterns/contact-anchor';
import { PhoneMenu } from '@/ds/patterns/phone-menu';
import { Container } from '@/ds/primitives/container';
import { Link } from '@/ds/primitives/link';
import { contentId } from '@/ds/primitives/main';
import {
  href,
  languages,
  locales,
  otherLanguages,
  type Href,
  type Lang,
  type PagePath,
} from '@/lib/i18n';
import { getLang } from '@/lib/lang';

export type NavSection = 'work' | 'blog' | 'career';

type SiteHeaderProps = {
  /** The canonical path of this page. */
  path: PagePath;
  /** Which navigation entry this page belongs to. */
  current?: NavSection;
  /** The languages this page exists in. */
  translations?: readonly Lang[];
  /** Where a language link goes when its language does not have this page. */
  fallbackPath?: PagePath;
};

export async function SiteHeader({
  path,
  current,
  translations = locales,
  fallbackPath = path,
}: SiteHeaderProps) {
  const lang = await getLang();
  const site = await getSite();
  const contact: Href = `#${contactAnchor(path)}`;
  const entries: { key: NavSection; href: Href; label: string }[] = [
    { key: 'work', href: '/#work', label: site.nav.work },
    { key: 'blog', href: '/blog', label: site.nav.blog },
    { key: 'career', href: '/career', label: site.nav.career },
  ];
  // None while the site has one language. A full document load, so that `<html lang dir>`
  // and the fonts change with the language.
  const languageLinks = otherLanguages(lang).map((other) => (
    <a
      key={other}
      href={href(other, translations.includes(other) ? path : fallbackPath)}
      hrefLang={other}
      lang={other}
      className="inline-block py-2.5 no-underline decoration-2 hover:underline"
    >
      {languages[other].name}
    </a>
  ));

  return (
    <div className="relative">
      <Link href={`#${contentId}`} variant="skip">
        {site.nav.skip}
      </Link>
      <Container>
        {/* The row wraps, so that with large text nothing covers the name. */}
        <div className="flex min-h-16 flex-wrap items-center justify-between gap-x-4 py-1 sm:min-h-21">
          <Link href="/" variant="block">
            <span className="font-heading text-lg font-bold">{site.name}</span>
          </Link>
          <nav
            aria-label={site.nav.main}
            className="hidden flex-wrap items-center gap-x-8 font-medium sm:flex"
          >
            {entries.map((entry) => (
              <Link key={entry.key} href={entry.href} variant="nav" current={entry.key === current}>
                {entry.label}
              </Link>
            ))}
            <Link href={contact} variant="nav">
              {site.nav.contact}
            </Link>
            {languageLinks}
          </nav>
          {/* The pull at the end lines the menu icon up with the edge of the content. */}
          <div className="ms-auto -me-3 flex items-center gap-1.5 sm:hidden">
            <Link href={contact} variant="pill">
              {site.nav.contact}
            </Link>
            <PhoneMenu label={site.nav.menu}>
              <nav aria-label={site.nav.menu}>
                <ul className="font-heading text-2xl font-bold">
                  {entries.map((entry) => (
                    <li key={entry.key} className="border-t border-line py-1.5">
                      <Link href={entry.href} variant="nav" current={entry.key === current}>
                        {entry.label}
                      </Link>
                    </li>
                  ))}
                  {languageLinks.map((link) => (
                    <li key={link.key} className="border-t border-line py-1.5">
                      {link}
                    </li>
                  ))}
                </ul>
              </nav>
            </PhoneMenu>
          </div>
        </div>
      </Container>
    </div>
  );
}
