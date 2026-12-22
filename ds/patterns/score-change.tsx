import { Icon } from '@/ds/primitives/icon';

type ScoreChangeProps = {
  /** Both already in the digits of the language. */
  before: string;
  after: string;
  text: string;
};

/** One measure, before and after, with what it measures. */
export function ScoreChange({ before, after, text }: ScoreChangeProps) {
  return (
    <div className="grid grid-cols-1 items-center gap-3.5 border-t border-line pt-6 sm:grid-cols-split-end-start sm:gap-x-12 sm:pt-8">
      <p className="flex flex-wrap items-center gap-4 font-heading text-score font-bold tracking-tighter sm:gap-5">
        <span className="text-sky-dim">{before}</span>
        <Icon name="arrow" size="xl" />
        <span className="text-accent">{after}</span>
      </p>
      <p className="min-w-0 text-lg text-muted">{text}</p>
    </div>
  );
}
