import { Heading } from '@/ds/primitives/heading';
import { Icon } from '@/ds/primitives/icon';

type State = { label: string; title: string; text: string };

/** A change of direction: what it was, faded, and what it became. */
export function BeforeAfter({ before, after }: { before: State; after: State }) {
  return (
    <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-before-after sm:gap-0">
      <div className="min-w-0 rounded-xl bg-stone px-5 py-5 text-stone-ink sm:p-8">
        <p className="mb-2.5 text-sm font-bold">{before.label}</p>
        <Heading level={3} size="md">
          {before.title}
        </Heading>
        <p className="mt-2.5">{before.text}</p>
      </div>
      {/* On a phone the arrow points down. */}
      <div className="place-self-center max-sm:py-1.5">
        <div className="rotate-90 sm:rotate-0">
          <Icon name="arrow" size="xl" />
        </div>
      </div>
      <div data-tone="yellow" className="min-w-0 rounded-xl bg-surface px-5 py-5 text-fg sm:p-8">
        <p className="mb-2.5 text-sm font-bold">{after.label}</p>
        <Heading level={3} size="md">
          {after.title}
        </Heading>
        <p className="mt-2.5">{after.text}</p>
      </div>
    </div>
  );
}
