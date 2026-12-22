import { cva } from 'class-variance-authority';
import { Heading } from '@/ds/primitives/heading';
import { Text } from '@/ds/primitives/text';

export type DayEntry = {
  time: string;
  title: string;
  text: string;
  /** Who acted: the short label at the end of the row. */
  tag: string;
  /** The entry where the product waited for a person. It stands out. */
  asked: boolean;
};

const dot = cva(
  'absolute -start-1.5 top-3 size-9 rounded-full border-7 border-surface sm:start-24 sm:top-1/2 sm:-translate-y-1/2',
  { variants: { asked: { true: 'bg-yellow', false: 'bg-iris-bright' } } },
);

const tag = cva(
  'mt-1.5 self-start rounded-full px-3.5 py-1.5 text-sm font-bold sm:mt-0 sm:self-auto sm:px-4 sm:py-2',
  { variants: { asked: { true: 'bg-yellow text-yellow-ink', false: 'bg-iris-deep text-white' } } },
);

/** The events of one day on a vertical line, in order of time. */
export function DayLog({ entries }: { entries: DayEntry[] }) {
  return (
    <div className="relative mt-7 sm:mt-12">
      <span
        aria-hidden="true"
        className="absolute inset-y-5 start-0 flex w-6 justify-center sm:start-24 sm:w-9"
      >
        <span className="w-1 rounded-full bg-iris" />
      </span>
      <ol>
        {entries.map((entry) => (
          <li
            key={entry.time}
            className="relative flex flex-col gap-1 py-3.5 ps-10 sm:flex-row sm:items-center sm:gap-16 sm:py-5 sm:ps-0"
          >
            <span aria-hidden="true" className={dot({ asked: entry.asked })} />
            <span className="text-base font-bold text-muted sm:w-22 sm:shrink-0 sm:text-lg">
              {entry.time}
            </span>
            <div className="flex min-w-0 flex-col gap-0.5 sm:flex-1">
              <Heading level={3}>{entry.title}</Heading>
              <Text color="muted">{entry.text}</Text>
            </div>
            <span className={tag({ asked: entry.asked })}>{entry.tag}</span>
          </li>
        ))}
      </ol>
    </div>
  );
}
