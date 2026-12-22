import { cva } from 'class-variance-authority';
import { Heading } from '@/ds/primitives/heading';

type Step = {
  /** Who does the step. */
  role: string;
  title: string;
  text: string;
  /** A person, not an agent. */
  person: boolean;
};

/*
 * A phone: name and role on one line. A tablet: a row, the role in its own column.
 * A desktop: five columns, one block from end to end.
 */
const card = cva(
  'flex min-w-0 flex-wrap items-baseline gap-x-3 gap-y-0.5 rounded-lg px-4.5 py-3.5 sm:grid sm:grid-cols-agent sm:content-start sm:items-start sm:gap-x-5 sm:px-5 sm:pt-6 sm:pb-7 lg:flex lg:flex-col lg:flex-nowrap lg:items-stretch lg:justify-start lg:rounded-sm lg:first:rounded-s-xl lg:last:rounded-e-xl',
  { variants: { person: { true: 'bg-white text-navy-ink', false: 'bg-navy text-white' } } },
);

const role = cva('order-2 text-sm font-bold sm:order-none sm:row-span-2 sm:mt-1 lg:mt-0 lg:mb-5', {
  variants: { person: { true: 'text-amber-ink', false: 'text-yellow' } },
});

/** The steps of a change from plan to release, and who does each one. */
export function AgentFlow({ steps }: { steps: Step[] }) {
  return (
    <ol className="grid grid-cols-1 gap-2 lg:grid-cols-5">
      {steps.map((step) => (
        <li key={step.title} className={card({ person: step.person })}>
          <p className={role({ person: step.person })}>{step.role}</p>
          <Heading level={3} size="xs">
            {step.title}
          </Heading>
          <p className="order-3 basis-full text-sm sm:order-none lg:mt-2 lg:basis-auto">
            {step.text}
          </p>
        </li>
      ))}
    </ol>
  );
}
