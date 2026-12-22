import { StatRow, type Stat } from '@/ds/patterns/stat-row';
import { Heading } from '@/ds/primitives/heading';
import { Text } from '@/ds/primitives/text';

/** What a piece of work achieved: a heading, one explanation and the numbers. */
export function StoryResult({ title, text, stats }: { title: string; text: string; stats: Stat[] }) {
  return (
    <>
      <Heading level={2}>{title}</Heading>
      <div className="mt-4.5 mb-11 max-w-190">
        <Text size="lg" color="muted">
          {text}
        </Text>
      </div>
      <StatRow stats={stats} />
    </>
  );
}
