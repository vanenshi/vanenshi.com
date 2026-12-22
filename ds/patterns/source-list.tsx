export type Source = { source: string; fact: string };

/** Facts, each with the place it comes from. */
export function SourceList({ facts }: { facts: Source[] }) {
  return (
    <dl className="flex flex-col gap-3">
      {facts.map((item) => (
        <div
          key={item.source}
          className="grid grid-cols-1 gap-0.5 rounded-lg bg-card px-4 py-3.5 text-card-fg shadow-outline sm:grid-cols-source sm:gap-4.5 sm:px-5 sm:py-4"
        >
          <dt className="font-bold text-teal-ink">{item.source}</dt>
          <dd className="font-semibold">{item.fact}</dd>
        </div>
      ))}
    </dl>
  );
}
