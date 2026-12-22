import { getSite } from '@/content/site';
import { Container } from '@/ds/primitives/container';
import { Icon } from '@/ds/primitives/icon';
import { Link } from '@/ds/primitives/link';
import { Ltr } from '@/ds/primitives/ltr';
import type { Href } from '@/lib/i18n';
import { siteConfig } from '@/site.config';

export async function SiteFooter() {
  const site = await getSite();
  const profiles = (['linkedin', 'resume', 'github', 'x'] as const).map((key) => ({
    key,
    url: siteConfig.profiles[key] as Href,
    ...site.profiles[key],
  }));
  const pages: { href: Href; label: string }[] = [
    { href: '/#work', label: site.nav.work },
    { href: '/blog', label: site.nav.blog },
    { href: '/career', label: site.nav.career },
  ];

  return (
    <footer data-tone="orange" className="@container bg-surface pt-9 pb-4 text-fg sm:pt-16 sm:pb-8">
      <Container>
        <div className="grid grid-cols-1 items-end gap-x-16 gap-y-5 sm:gap-y-7 lg:grid-cols-footer">
          <div className="flex flex-col gap-2 sm:gap-3">
            <p className="font-heading text-8xl font-bold tracking-tighter @max-phone:text-6xl">{site.name}</p>
            <p className="text-base font-medium sm:text-xl">{site.role}</p>
          </div>
          <ul className="grid grid-cols-2 gap-2.5">
            {profiles.map((profile) => (
              <li key={profile.key} data-tone="ink" className="rounded-lg bg-surface text-fg">
                <Link href={profile.url} variant="block">
                  <span className="flex min-h-18 items-center justify-between gap-1 px-3 py-2.5 sm:gap-2 sm:px-4">
                    <span className="flex min-w-0 flex-col">
                      <span className="text-lg font-bold">{profile.label}</span>
                      <span className="text-xs wrap-anywhere text-muted">
                        <Ltr>{profile.handle}</Ltr>
                      </span>
                    </span>
                    <Icon name="arrow" color="accent" nudge />
                  </span>
                </Link>
              </li>
            ))}
          </ul>
          <nav
            aria-label={site.nav.footer}
            className="col-span-full -mt-2.5 flex flex-wrap justify-between gap-x-3 sm:mt-5 sm:justify-start sm:gap-x-8 sm:border-t sm:border-line sm:pt-4.5"
          >
            {pages.map((page) => (
              <Link key={page.href} href={page.href} variant="underline">
                {page.label}
              </Link>
            ))}
            {/* A flex box, so that the link is as tall as its neighbours and lines up. */}
            <span className="flex sm:ms-auto">
              {/* `#top` with no element of that id scrolls to the top of the document. */}
              <Link href="#top" variant="underline">
                {site.nav.backToTop}
              </Link>
            </span>
          </nav>
        </div>
      </Container>
    </footer>
  );
}
