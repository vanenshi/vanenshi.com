export type Stat = { value: string; label: string };

/** Big numbers with what they count. Pass values already formatted for the language. */
export function StatRow({ stats }: { stats: Stat[] }) {
  return (
    <dl className="grid grid-cols-1 sm:grid-cols-3 sm:gap-8">
      {stats.map((stat) => (
        <div
          key={stat.label}
          className="flex items-center gap-4 border-t border-current/20 py-4.5 sm:flex-col sm:items-start sm:gap-2.5 sm:border-t-0 sm:py-0"
        >
          {/*
           * The label comes first for screen readers, the value first for the eye. On a phone
           * they are two halves; a long value takes more than its half instead of overlapping.
           */}
          <dt className="order-last max-sm:flex-1">{stat.label}</dt>
          <dd className="font-heading text-stat font-bold tracking-tighter max-sm:flex-1 max-sm:whitespace-nowrap">
            {stat.value}
          </dd>
        </div>
      ))}
    </dl>
  );
}
