import { Heading } from '@/ds/primitives/heading';

type ToolCardsProps = {
  /** The large card: a tool and the list of its checks, each with who makes it. */
  main: { title: string; text: string; checks: { question: string; by: string }[] };
  others: { title: string; text: string }[];
};

/** Tools that were built: one large card, the others stacked beside it. */
export function ToolCards({ main, others }: ToolCardsProps) {
  return (
    <div className="grid grid-cols-1 gap-3 sm:gap-5 lg:grid-cols-split-7-5">
      <div
        data-tone="green"
        className="min-w-0 rounded-xl bg-surface px-5 py-6 text-fg sm:p-8 lg:row-span-2"
      >
        <Heading level={3} size="md">
          {main.title}
        </Heading>
        <p className="mt-2.5 text-muted">{main.text}</p>
        <ul className="mt-6">
          {main.checks.map((check) => (
            <li
              key={check.question}
              className="flex items-center justify-between gap-4 border-t border-line py-3.5 font-semibold"
            >
              <span className="min-w-0 wrap-anywhere">{check.question}</span>
              <span className="shrink-0 text-accent">{check.by}</span>
            </li>
          ))}
        </ul>
      </div>
      {others.map((tool) => (
        <div
          key={tool.title}
          data-tone="peach"
          className="min-w-0 rounded-xl bg-surface px-5 py-6 text-fg sm:p-8"
        >
          <Heading level={3} size="md">
            {tool.title}
          </Heading>
          <p className="mt-2.5">{tool.text}</p>
        </div>
      ))}
    </div>
  );
}
