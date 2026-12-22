import { Heading } from '@/ds/primitives/heading';

export type Handover = { job: string; agents: string; people: string };

type HandoverTableProps = {
  /** Id of the heading that names the table. */
  labelledBy: string;
  columns: Handover;
  rows: Handover[];
};

/* The rows are grids, so that a narrow screen can stack the cells. The explicit roles keep
   the table a table for screen readers. */
const row =
  'grid grid-cols-1 items-baseline gap-x-10 gap-y-1 border-t border-line py-5.5 sm:grid-cols-2 sm:gap-y-1.5 lg:grid-cols-handover';

/** Who does what: each job, the part of the agents and the part left to people. */
export function HandoverTable({ labelledBy, columns, rows }: HandoverTableProps) {
  return (
    <table role="table" aria-labelledby={labelledBy} className="block w-full">
      <thead role="rowgroup" className="sr-only lg:not-sr-only lg:block">
        <tr role="row" className="grid grid-cols-handover gap-x-10 pb-3 text-start">
          <th role="columnheader" scope="col" className="text-start font-bold">
            {columns.job}
          </th>
          <th role="columnheader" scope="col" className="text-start font-bold">
            {columns.agents}
          </th>
          <th role="columnheader" scope="col" className="text-start font-bold">
            {columns.people}
          </th>
        </tr>
      </thead>
      <tbody role="rowgroup" className="block">
        {rows.map((item) => (
          <tr role="row" key={item.job} className={row}>
            <th role="rowheader" scope="row" className="min-w-0 text-start sm:col-span-2 lg:col-span-1">
              <Heading level={3}>{item.job}</Heading>
            </th>
            <td role="cell" className="min-w-0">
              {item.agents}
            </td>
            <td role="cell" className="min-w-0 font-semibold text-accent">
              {item.people}
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}
