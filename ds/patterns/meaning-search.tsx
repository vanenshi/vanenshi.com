import { MeaningGraph, type Meanings } from '@/ds/patterns/meaning-graph';
import { Icon } from '@/ds/primitives/icon';
import { VisuallyHidden } from '@/ds/primitives/visually-hidden';

type Example = {
  /** Tells a screen reader that the box is an example, not a field. */
  label: string;
  query: string;
  results: { title: string; meta: string }[];
};

/** The graph of meanings beside what one search with a nickname finds. */
export function MeaningSearch({ graph, example }: { graph: Meanings; example: Example }) {
  return (
    <div className="grid grid-cols-1 items-center gap-5 sm:gap-10 lg:grid-cols-split-7-5 lg:gap-x-16">
      <div className="min-w-0">
        <MeaningGraph meanings={graph} />
      </div>
      <figure className="min-w-0 rounded-xl bg-white p-4 text-navy-ink sm:p-5">
        <figcaption>
          <VisuallyHidden>{example.label}</VisuallyHidden>
        </figcaption>
        <p className="mb-2 flex items-center gap-3 rounded-md border-2 border-blue px-4 py-3 font-semibold">
          <span className="text-blue">
            <Icon name="search" />
          </span>
          {example.query}
        </p>
        <ul>
          {example.results.map((result, index) => (
            <li
              key={result.title}
              className={
                // A phone shows two results.
                index < 2
                  ? 'border-t border-sky px-1 py-3.5 first:border-t-0'
                  : 'border-t border-sky px-1 py-3.5 max-sm:hidden'
              }
            >
              <p className="font-bold">{result.title}</p>
              <p className="text-sky-muted">{result.meta}</p>
            </li>
          ))}
        </ul>
      </figure>
    </div>
  );
}
