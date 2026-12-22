import { Heading } from '@/ds/primitives/heading';

type Side = { label: string; text: string };

type LessonCardProps = {
  title: string;
  /** What went wrong. */
  mistake: Side;
  /** The rule that came out of it. */
  rule: Side;
  note: string;
};

/** A mistake beside the rule it became. A part of a section, under its h2. */
export function LessonCard({ title, mistake, rule, note }: LessonCardProps) {
  const sides = [
    { tone: 'peach', side: mistake },
    { tone: 'paper', side: rule },
  ];
  return (
    <div className="pt-16">
      <Heading level={3} size="lesson">
        {title}
      </Heading>
      <div className="mt-5.5 grid grid-cols-1 overflow-hidden rounded-xl sm:grid-cols-2">
        {sides.map(({ tone, side }) => (
          <div
            key={tone}
            data-tone={tone}
            className="bg-surface px-5.5 py-5 text-fg sm:px-8 sm:py-7"
          >
            <p className="mb-2 text-sm font-bold">{side.label}</p>
            <p className="text-lg font-medium sm:text-xl">{side.text}</p>
          </div>
        ))}
      </div>
      <p className="mt-4.5 text-muted">{note}</p>
    </div>
  );
}
