import { cva } from 'class-variance-authority';
import { Heading } from '@/ds/primitives/heading';

export type Ranked = {
  /** Place and score, already in the digits of the language. */
  place: string;
  name: string;
  reason: string;
  score: string;
  /** Out of 100: the length of the bar. */
  percent: number;
  /** False: the bar is pale, the person does not match the role. */
  fits: boolean;
};

const row = cva(
  'grid grid-cols-rank-phone items-center gap-3 px-2.5 py-4 sm:grid-cols-rank sm:gap-4.5 sm:p-5',
  {
    variants: {
      position: {
        first: 'rounded-lg bg-tip',
        second: '',
        rest: 'border-t border-line',
      },
    },
  },
);

const bar = cva('', { variants: { fits: { true: 'fill-teal-check', false: 'fill-taupe' } } });

/** Search results from best to worst, each with its reason and score. */
export function RankedList({ items }: { items: Ranked[] }) {
  return (
    <ol>
      {items.map((item, index) => (
        <li
          key={item.name}
          className={row({ position: index === 0 ? 'first' : index === 1 ? 'second' : 'rest' })}
        >
          <span className="text-xl font-bold">{item.place}</span>
          <div className="min-w-0">
            <Heading level={4} size="sm">
              {item.name}
            </Heading>
            <p className="mt-0.5 text-moss">{item.reason}</p>
          </div>
          <div className="min-w-0">
            <p className="font-heading text-4xl leading-none font-bold sm:text-3xl">{item.score}</p>
            <div className="mt-1.5 h-2 overflow-hidden rounded-xs bg-cream-line">
              <svg
                viewBox="0 0 100 8"
                preserveAspectRatio="none"
                aria-hidden="true"
                className="block size-full"
              >
                <rect width={item.percent} height="8" className={bar({ fits: item.fits })} />
              </svg>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}
