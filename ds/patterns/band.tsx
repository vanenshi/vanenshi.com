import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { Heading } from '@/ds/primitives/heading';
import { Section } from '@/ds/primitives/section';
import type { Tone } from '@/ds/primitives/tone';

const inner = cva('', {
  variants: {
    space: { both: 'py-14 sm:py-24', compact: 'py-11 sm:py-24', bottom: 'pb-22' },
  },
});

const body = cva('', {
  variants: {
    gap: { md: 'mt-7 sm:mt-10', lg: 'mt-7 sm:mt-12' },
  },
});

type BandProps = {
  tone?: Tone;
  /** The h2 of the band. `id` names the section after it. */
  heading?: { id: string; text: string };
  /** Id of a heading inside `children` that names the section, for a band without `heading`. */
  labelledBy?: string;
  /** Between the heading and the content. */
  gap?: 'md' | 'lg';
  /**
   * `compact`: less room on a phone, for a story with many bands.
   * `bottom`: the band continues the one above it.
   */
  space?: 'both' | 'compact' | 'bottom';
  children: ReactNode;
};

/** A band of an inner page or a work story: full space down to a tablet, tighter on a phone. */
export function Band({
  tone,
  heading,
  labelledBy,
  gap = 'md',
  space = 'both',
  children,
}: BandProps) {
  return (
    <Section tone={tone} space="none" labelledBy={heading?.id ?? labelledBy}>
      <div className={inner({ space })}>
        {heading ? (
          <>
            <Heading level={2} id={heading.id} measure>
              {heading.text}
            </Heading>
            <div className={body({ gap })}>{children}</div>
          </>
        ) : (
          children
        )}
      </div>
    </Section>
  );
}
