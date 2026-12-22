import { getSite } from '@/content/site';
import { Icon } from '@/ds/primitives/icon';

/** "Continue reading" with the date, at the end of a card that is itself a link. */
export async function ContinueReading({ meta }: { meta?: string }) {
  const site = await getSite();
  return (
    <span className="flex flex-wrap items-center gap-x-4 gap-y-1">
      <span className="inline-flex items-center gap-2.5 border-b-2 border-mark pb-0.5 font-bold">
        {site.continueReading}
        <Icon name="arrow" nudge />
      </span>
      {meta && <span className="text-sm text-muted">{meta}</span>}
    </span>
  );
}
