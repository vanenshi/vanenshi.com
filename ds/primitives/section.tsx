import { cva } from 'class-variance-authority';
import type { ReactNode } from 'react';
import { Container, type ContainerWidth } from '@/ds/primitives/container';
import type { Tone } from '@/ds/primitives/tone';

export type SectionSpace = 'none' | 'sm' | 'md' | 'lg' | 'fluid';

const section = cva('bg-surface text-fg', {
  variants: {
    top: {
      none: '',
      sm: 'pt-10 sm:pt-16',
      md: 'pt-14 sm:pt-24',
      lg: 'pt-16 sm:pt-26',
      fluid: 'pt-section',
    },
    bottom: {
      none: '',
      sm: 'pb-10 sm:pb-16',
      md: 'pb-14 sm:pb-24',
      lg: 'pb-16 sm:pb-26',
      fluid: 'pb-section',
    },
  },
});

type SectionProps = {
  tone?: Tone;
  /**
   * Vertical padding. `spaceTop` and `spaceBottom` replace one side.
   * `fluid` grows with the screen, so that a tablet is not as airy as a wide screen.
   */
  space?: SectionSpace;
  spaceTop?: SectionSpace;
  spaceBottom?: SectionSpace;
  /** `full` runs edge to edge, without a Container. */
  width?: ContainerWidth | 'full';
  id?: string;
  /** Id of the heading that names the section. */
  labelledBy?: string;
  children: ReactNode;
};

/** A full-width band of the page. Without a tone it takes the colours around it. */
export function Section({
  tone,
  space = 'md',
  spaceTop = space,
  spaceBottom = space,
  width = 'page',
  id,
  labelledBy,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      aria-labelledby={labelledBy}
      data-tone={tone}
      className={section({ top: spaceTop, bottom: spaceBottom })}
    >
      {width === 'full' ? children : <Container width={width}>{children}</Container>}
    </section>
  );
}
