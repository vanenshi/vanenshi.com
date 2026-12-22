/** Gap steps shared by the layout components. From `xl` up, the gap grows on desktop. */
export const gaps = {
  none: 'gap-0',
  '2xs': 'gap-1',
  xs: 'gap-2',
  sm: 'gap-3',
  md: 'gap-4',
  lg: 'gap-6',
  xl: 'gap-6 lg:gap-8',
  '2xl': 'gap-8 lg:gap-12',
  '3xl': 'gap-10 lg:gap-16',
  '4xl': 'gap-12 lg:gap-20',
  /** Between the blocks of one part of a story: the change is at the phone breakpoint. */
  chapter: 'gap-7 sm:gap-13',
};

export type Gap = keyof typeof gaps;

export const aligns = {
  start: 'items-start',
  center: 'items-center',
  end: 'items-end',
  baseline: 'items-baseline',
  stretch: 'items-stretch',
};

export const justifies = {
  start: 'justify-start',
  center: 'justify-center',
  end: 'justify-end',
  between: 'justify-between',
};
