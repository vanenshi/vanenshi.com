import { cva } from 'class-variance-authority';
import { Heading } from '@/ds/primitives/heading';

type Paper = {
  /** Text alternative of the drawn page. */
  label: string;
  name: string;
  page: string;
  noticeTitle: string;
  notice: string;
};

type Step = {
  /** Already in the digits of the language. */
  number: string;
  title: string;
  text: string;
  output: string;
  kind: 'raw' | 'plain' | 'check';
};

/** The greeked columns of the page: how many lines, where a picture or the notice sits. */
const columns = [
  { before: 9, block: 'picture', after: 14 },
  { before: 4, block: 'notice', after: 7 },
  { before: 12, block: 'picture', after: 11 },
] as const;

/** Every fourth line of a column is the short last line of a paragraph. */
function lines(from: number, count: number) {
  return Array.from({ length: count }, (_, index) => (
    <span
      key={from + index}
      className={
        (from + index) % 4 === 3
          ? 'mb-2 block h-1.5 w-3/5 bg-newsprint-line'
          : 'mb-2 block h-1.5 bg-newsprint-line'
      }
    />
  ));
}

const output = cva(
  'min-w-0 rounded-md bg-white px-3.5 py-2.5 wrap-anywhere sm:col-start-auto sm:mt-0 sm:px-4 sm:py-3',
  {
    variants: {
      kind: {
        raw: 'font-mono text-xs font-medium',
        plain: 'text-sm font-semibold',
        check: 'text-sm font-semibold text-success',
      },
      /** A phone shows the output of the first three steps only. */
      phone: { true: 'col-start-2 mt-1.5', false: 'hidden sm:block' },
    },
  },
);

/** One printed notice on its way to a listing: the newspaper page beside the steps. */
export function NewspaperPipeline({ paper, steps }: { paper: Paper; steps: Step[] }) {
  return (
    <div className="grid grid-cols-1 items-start gap-8 sm:gap-10 lg:grid-cols-split-5-7 lg:gap-x-16">
      <div
        role="img"
        aria-label={paper.label}
        className="min-w-0 bg-newsprint px-4 pt-4.5 pb-5 font-serif text-newsprint-ink shadow-paper sm:px-6 sm:pt-6 sm:pb-8"
      >
        <div className="flex items-baseline justify-between gap-2.5 border-b-4 border-double border-newsprint-ink pb-2.5">
          <span className="text-2xl leading-tight font-bold">{paper.name}</span>
          <span className="text-xs max-sm:hidden">{paper.page}</span>
        </div>
        <div className="mt-4.5 grid grid-cols-paper-phone gap-2.5 sm:grid-cols-paper sm:gap-4">
          {columns.map(({ before, block, after }) => (
            <div
              key={before}
              className={
                // A phone cuts the side columns short. The notice is never cut.
                block === 'picture' ? 'min-w-0 overflow-hidden max-sm:max-h-72' : 'min-w-0'
              }
            >
              {lines(0, before)}
              {block === 'picture' ? (
                <>
                  <span className="mt-3.5 mb-4.5 block h-18 bg-newsprint-block" />
                  {lines(before + 1, after)}
                </>
              ) : (
                <>
                  <div className="mt-3 mb-5 border-4 border-blue bg-white p-3 text-sm max-sm:mb-0 sm:p-3.5">
                    <span className="mb-1.5 block font-bold">{paper.noticeTitle}</span>
                    {paper.notice}
                  </div>
                  <div className="max-sm:hidden">{lines(before + 1, after)}</div>
                </>
              )}
            </div>
          ))}
        </div>
      </div>
      <ol className="min-w-0">
        {steps.map((step, index) => (
          <li
            key={step.number}
            className="grid grid-cols-step-phone items-start gap-x-3 gap-y-1 border-t border-line py-4 first:border-t-0 first:pt-0 sm:grid-cols-step sm:items-center sm:gap-x-5 sm:py-5"
          >
            {/* The list already counts for a screen reader. */}
            <span aria-hidden className="font-heading text-3xl leading-none font-bold text-accent">
              {step.number}
            </span>
            <div className="min-w-0">
              <Heading level={3} size="xs">
                {step.title}
              </Heading>
              <p className="mt-1 text-sm text-muted">{step.text}</p>
            </div>
            {/* `dir`: machine text keeps the direction of its own first word. */}
            <p dir="auto" className={output({ kind: step.kind, phone: index < 3 })}>
              {step.output}
            </p>
          </li>
        ))}
      </ol>
    </div>
  );
}
