import type { ReactNode } from 'react';
import { Heading } from '@/ds/primitives/heading';

export type StoryStep = {
  title: string;
  text: string;
  /** What this step looks like: a quote, a list, a result. */
  visual: ReactNode;
};

/** The steps of one example, one under the other: what happens, and beside it how it looks. */
export function StorySteps({ steps }: { steps: StoryStep[] }) {
  return (
    <ol className="pt-14">
      {steps.map((step) => (
        <li
          key={step.title}
          className="grid grid-cols-1 items-start gap-3.5 border-t border-line py-5.5 last:pb-0 sm:gap-5 sm:py-13 lg:grid-cols-split-4-7 lg:gap-x-20"
        >
          <div className="min-w-0">
            <Heading level={3} size="md">
              {step.title}
            </Heading>
            <p className="mt-2.5 text-moss">{step.text}</p>
          </div>
          <div className="min-w-0">{step.visual}</div>
        </li>
      ))}
    </ol>
  );
}
