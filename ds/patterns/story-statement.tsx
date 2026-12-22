import { Heading } from '@/ds/primitives/heading';
import { Text } from '@/ds/primitives/text';

type StoryStatementProps = {
  title: string;
  text: string;
  /** `pull` is the large statement that stands on its own. */
  size?: 'pull' | 'intro';
  /** For a paragraph that stands back from its heading. */
  muted?: boolean;
  /** Id of the h2, to name the section. */
  id?: string;
};

/** A section heading with its explanation beside it. */
export function StoryStatement({
  title,
  text,
  size = 'intro',
  muted = false,
  id,
}: StoryStatementProps) {
  return (
    <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-split-5-7 lg:gap-x-18">
      <Heading level={2} id={id}>
        {title}
      </Heading>
      <Text
        size={size === 'pull' ? 'lead' : 'lg'}
        weight={size === 'pull' ? 'medium' : undefined}
        color={muted ? 'muted' : 'inherit'}
      >
        {text}
      </Text>
    </div>
  );
}
