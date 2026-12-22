import { cva } from 'class-variance-authority';
import { Heading } from '@/ds/primitives/heading';

export type Decision = {
  size: string;
  examples: string;
  /** Who decides. */
  decider: string;
};

/* A staircase from the tablet up, one block on a phone. */
const step = cva('min-w-0 p-5 text-white sm:px-7 sm:pt-7 sm:pb-8', {
  variants: {
    rank: {
      0: 'bg-iris max-sm:rounded-t-xl sm:min-h-48 sm:rounded-s-xl',
      1: 'bg-iris-deep sm:min-h-64 sm:rounded-ss-xl',
      2: 'bg-indigo-deep max-sm:rounded-b-xl sm:min-h-80 sm:rounded-t-xl sm:rounded-ee-xl',
    },
  },
});

/** Three sizes of decision, each higher than the one before. */
export function DecisionSteps({ steps }: { steps: [Decision, Decision, Decision] }) {
  return (
    <ul className="mt-7 grid grid-cols-1 sm:mt-11 sm:grid-cols-3 sm:items-end">
      {steps.map((item, rank) => (
        <li key={item.size} className={step({ rank: rank as 0 | 1 | 2 })}>
          <Heading level={3}>{item.size}</Heading>
          <p className="mt-2.5 text-periwinkle-soft">{item.examples}</p>
          <p className="mt-2 font-bold sm:mt-4.5">{item.decider}</p>
        </li>
      ))}
    </ul>
  );
}
