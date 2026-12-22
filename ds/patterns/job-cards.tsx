import { cva } from 'class-variance-authority';
import { Heading } from '@/ds/primitives/heading';
import { Text } from '@/ds/primitives/text';
import { VisuallyHidden } from '@/ds/primitives/visually-hidden';

/** Positions and widths are percentages of the time line. */
export type ForecastGoal = { name: string; likely: number; possible: number; deadline: number };

export type CheckRow = { label: string; value: string; state: 'good' | 'bad' | 'plain' };

export type JobVisual =
  | {
      kind: 'forecast';
      goals: ForecastGoal[];
      legend: { likely: string; possible: string; deadline: string };
      /** What the bar of a goal shows, for those who cannot see it. */
      outcome: { onTime: string; atRisk: string };
    }
  | { kind: 'estimate'; size: string; note: string }
  | { kind: 'checks'; rows: CheckRow[] };

export type Job = { title: string; text: string; visual: JobVisual };

const value = cva('', {
  variants: { state: { good: 'text-success', bad: 'text-danger', plain: '' } },
});

const swatch = cva('size-3 shrink-0 rounded-xs', {
  variants: {
    kind: { likely: 'bg-violet', possible: 'bg-violet-soft', deadline: 'bg-danger' },
  },
});

/** Bars with a likely and a possible end against a deadline. The hidden text says the same. */
function Forecast({ goals, legend, outcome }: Extract<JobVisual, { kind: 'forecast' }>) {
  return (
    <div className="flex flex-col gap-3.5">
      {goals.map((goal) => (
        <div key={goal.name} className="flex items-center gap-3">
          <span className="w-20 shrink-0 font-semibold sm:w-24">{goal.name}</span>
          <svg aria-hidden="true" className="h-7 min-w-0 flex-1 overflow-visible">
            <rect width="100%" height="100%" rx="6" className="fill-lilac" />
            <rect
              width={`${goal.likely + goal.possible}%`}
              height="100%"
              rx="6"
              className="fill-violet-soft"
            />
            <rect width={`${goal.likely}%`} height="100%" rx="6" className="fill-violet" />
            <rect x={`${goal.deadline}%`} y="-7" width="3" height="42" className="fill-danger" />
          </svg>
          <VisuallyHidden>
            {goal.likely + goal.possible <= goal.deadline ? outcome.onTime : outcome.atRisk}
          </VisuallyHidden>
        </div>
      ))}
      <ul className="flex flex-wrap gap-x-4.5 gap-y-1 text-muted">
        {(['likely', 'possible', 'deadline'] as const).map((kind) => (
          <li key={kind} className="flex items-center gap-2">
            <span aria-hidden="true" className={swatch({ kind })} />
            {legend[kind]}
          </li>
        ))}
      </ul>
    </div>
  );
}

function Estimate({ size, note }: Extract<JobVisual, { kind: 'estimate' }>) {
  return (
    <div className="flex items-center gap-5">
      <span className="font-heading text-score font-bold tracking-tighter text-accent sm:text-6xl lg:text-5xl">
        {size}
      </span>
      <span className="min-w-0 font-semibold">{note}</span>
    </div>
  );
}

function Checks({ rows }: Extract<JobVisual, { kind: 'checks' }>) {
  return (
    <ul className="flex flex-col gap-2">
      {rows.map((row) => (
        <li
          key={row.label}
          className="flex justify-between gap-3 rounded-sm bg-iris-wash px-3.5 py-2.5 font-semibold"
        >
          <span>{row.label}</span>
          <span className={value({ state: row.state })}>{row.value}</span>
        </li>
      ))}
    </ul>
  );
}

const cell = cva('flex min-w-0 flex-col rounded-xl bg-surface p-5 text-fg shadow-outline sm:p-7', {
  variants: {
    place: {
      /** The first two jobs share the top row. */
      wide: 'lg:col-span-3',
      narrow: 'lg:col-span-2',
      /** An odd last card fills its row on a tablet. */
      last: 'sm:col-span-2',
    },
  },
});

/** The jobs of a product, each with a small picture of its result. Made for five. */
export function JobCards({ jobs }: { jobs: Job[] }) {
  return (
    <ul className="mt-7 grid grid-cols-1 gap-3 sm:mt-12 sm:grid-cols-2 sm:gap-4.5 lg:grid-cols-6">
      {jobs.map((job, index) => (
        <li
          key={job.title}
          data-card
          className={cell({
            place: index < 2 ? 'wide' : index === jobs.length - 1 ? 'last' : 'narrow',
          })}
        >
          <div className="flex flex-col gap-2">
            <Heading level={3}>{job.title}</Heading>
            <Text color="muted">{job.text}</Text>
          </div>
          <div className="mt-auto pt-6 text-sm">
            {job.visual.kind === 'forecast' && (
              <Forecast
                kind="forecast"
                goals={job.visual.goals}
                legend={job.visual.legend}
                outcome={job.visual.outcome}
              />
            )}
            {job.visual.kind === 'estimate' && (
              <Estimate kind="estimate" size={job.visual.size} note={job.visual.note} />
            )}
            {job.visual.kind === 'checks' && <Checks kind="checks" rows={job.visual.rows} />}
          </div>
        </li>
      ))}
    </ul>
  );
}
