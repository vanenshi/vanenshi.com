import { Heading } from '@/ds/primitives/heading';

export type OutcomeCard = {
  title: string;
  text: string;
  /** What it turns into. */
  outcome: string;
};

/** Kinds of input side by side, each with what comes out of it. */
export function OutcomeCards({ cards }: { cards: OutcomeCard[] }) {
  return (
    <ul className="mt-7 grid grid-cols-1 gap-3 sm:mt-12 sm:gap-5 lg:grid-cols-3">
      {cards.map((card) => (
        <li key={card.title} data-card className="min-w-0 rounded-xl bg-surface p-5.5 text-fg sm:p-7">
          <Heading level={3}>{card.title}</Heading>
          <p className="mt-2 text-muted">{card.text}</p>
          <p className="mt-3 border-t border-line pt-3 font-semibold sm:mt-4.5 sm:pt-4">
            {card.outcome}
          </p>
        </li>
      ))}
    </ul>
  );
}
