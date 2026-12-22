export type Fact = { label: string; value: string };

/** Short label and value pairs: role, years, place. */
export function FactList({ facts }: { facts: Fact[] }) {
  return (
    <dl>
      {facts.map((fact) => (
        <div
          key={fact.label}
          className="grid grid-cols-facts gap-4 border-t border-current/30 py-4"
        >
          <dt className="opacity-80">{fact.label}</dt>
          <dd className="font-semibold wrap-anywhere">{fact.value}</dd>
        </div>
      ))}
    </dl>
  );
}
