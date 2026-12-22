import { cva } from 'class-variance-authority';
import { Badge } from '@/ds/primitives/badge';
import { Icon } from '@/ds/primitives/icon';

export type Lead = {
  name: string;
  /** Already in the digits of the language. */
  score: string;
  /** 4 or 5 points: the score is filled. */
  strong: boolean;
  starred: boolean;
  source: { label: string; kind: 'member' | 'guest' | 'linkedin' };
  role: string;
};

export type BoardColumn = { name: string; count: string; leads: Lead[] };

type HiringBoardProps = {
  /** What the picture shows: it is read instead of the cards. */
  label: string;
  title: string;
  status: string;
  kind: string;
  /**
   * In the order of the search. The last column is the result: it is marked, and first on
   * a phone. Only the last three columns show below the desktop width.
   */
  columns: BoardColumn[];
};

const column = cva('min-w-0 rounded-lg px-2.5 pt-3 pb-1 sm:min-h-48 sm:rounded-b-none', {
  variants: {
    place: {
      early: 'hidden bg-board-column lg:block',
      late: 'bg-board-column',
      result: 'order-first bg-mint-strong inset-ring-2 inset-ring-teal-bright sm:order-none',
    },
  },
  compoundVariants: [{ place: ['early', 'late', 'result'], class: 'sm:pt-3.5 sm:pb-6 lg:min-h-80' }],
});

const score = cva('grid size-6 place-items-center rounded-sm font-bold', {
  variants: { strong: { true: 'bg-teal text-white', false: 'bg-board-chip' } },
});

const sources = { member: 'success', guest: 'caution', linkedin: 'info' } as const;

/** A board of one open role, drawn: the people move from column to column. */
export function HiringBoard({ label, title, status, kind, columns }: HiringBoardProps) {
  return (
    <div
      role="img"
      aria-label={label}
      className="rounded-t-xl bg-board px-3.5 pt-5 text-xs leading-snug text-board-ink sm:px-6 sm:pt-6"
    >
      <div className="mb-5 flex flex-wrap items-center gap-x-3.5 gap-y-2.5">
        <p className="basis-full font-heading text-2xl font-bold tracking-snug sm:basis-auto">
          {title}
        </p>
        <span className="rounded-full bg-mint-strong px-3 py-1 font-semibold text-forest-ink">
          {status}
        </span>
        <span className="rounded-full bg-board-chip px-3 py-1 font-semibold">{kind}</span>
      </div>
      <div className="grid grid-cols-1 gap-2 sm:grid-cols-3 sm:gap-3 lg:grid-cols-6">
        {columns.map((item, index) => {
          const last = columns.length - 1;
          const place = index === last ? 'result' : index >= last - 2 ? 'late' : 'early';
          return (
            <div key={item.name} className={column({ place })}>
              <div className="flex justify-between gap-2 px-1 pb-3">
                <span className="font-bold">{item.name}</span>
                <span className="text-board-muted">{item.count}</span>
              </div>
              {item.leads.map((lead) => (
                <div key={lead.name} className="mb-2 rounded-md bg-white px-3 py-2.5 shadow-raised">
                  <div className="flex items-center gap-1.5">
                    <span className="min-w-0 flex-1 font-bold">{lead.name}</span>
                    {lead.starred && <Icon name="star" size="sm" color="star" />}
                    <span className={score({ strong: lead.strong })}>{lead.score}</span>
                  </div>
                  <div className="mt-1.5 flex flex-col items-start gap-1 text-board-muted">
                    <Badge variant={sources[lead.source.kind]}>{lead.source.label}</Badge>
                    <span>{lead.role}</span>
                  </div>
                </div>
              ))}
            </div>
          );
        })}
      </div>
    </div>
  );
}
