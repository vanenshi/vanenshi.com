import { Icon } from '@/ds/primitives/icon';
import { Link } from '@/ds/primitives/link';

type LinkCardProps = {
  href: `https://${string}`;
  /** A repository or an address: always left to right. */
  title: string;
  text?: string;
};

/** A boxed link to something outside the site: a repository, a gist. */
export function LinkCard({ href, title, text }: LinkCardProps) {
  return (
    <div data-repo>
      <Link href={href} variant="block">
        <span className="flex items-center gap-4 rounded-lg border-2 border-fg p-4 text-base transition-colors group-hover:bg-peach sm:px-5">
          <Icon name="github" size="lg" />
          <span className="flex min-w-0 flex-1 flex-col">
            <bdi dir="ltr" className="max-w-full self-start font-bold break-words">
              {title}
            </bdi>
            {text && <span className="text-muted">{text}</span>}
          </span>
          <span className="hidden sm:flex">
            <Icon name="arrow" nudge />
          </span>
        </span>
      </Link>
    </div>
  );
}
