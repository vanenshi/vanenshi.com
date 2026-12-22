import { cva } from 'class-variance-authority';

const paths = {
  arrow: { box: '0 0 20 14', d: 'M1 7h17M12.5 1.5L18 7l-5.5 5.5', width: 2.2 },
  'arrow-back': { box: '0 0 20 14', d: 'M19 7H2M7.500 1.5L2 7l5.500 5.500', width: 2.2 },
  check: { box: '0 0 24 24', d: 'M4 12.5l5.5 5.5L20 7', width: 3 },
  menu: { box: '0 0 26 18', d: 'M2 4h22M2 14h22', width: 2.6 },
  chevron: { box: '0 0 16 10', d: 'M2 2l6 6 6-6', width: 2.4 },
  copy: { box: '0 0 24 24', d: 'M9 9h11v11H9zM5 15H4V4h11v1', width: 2 },
  info: { box: '0 0 24 24', d: 'M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18M12 11v5M12 8h.01', width: 2 },
  tip: {
    box: '0 0 24 24',
    d: 'M9 18h6M10 21h4M12 3a6 6 0 0 0-3.500 10.900V15h7v-1.100A6 6 0 0 0 12 3',
    width: 2,
  },
  warning: { box: '0 0 24 24', d: 'M12 4l9.500 16h-19zM12 10v4M12 17h.01', width: 2 },
  search: { box: '0 0 24 24', d: 'M11 4a7 7 0 1 0 0 14 7 7 0 0 0 0-14M20 20l-4-4', width: 2 },
  star: {
    box: '0 0 24 24',
    d: 'M12 3l2.700 5.700 6.300.8-4.600 4.300 1.200 6.200L12 16.900 6.400 20l1.200-6.200L3 9.500l6.300-.8z',
    width: 2,
  },
  /** A mark: filled, without a stroke. */
  github: {
    box: '0 0 24 24',
    d: 'M12 2a10 10 0 0 0-3.160 19.490c.5.090.680-.220.680-.480v-1.700c-2.780.600-3.370-1.340-3.370-1.340-.450-1.160-1.110-1.470-1.110-1.470-.910-.620.070-.600.070-.600 1 .070 1.530 1.030 1.530 1.030.890 1.530 2.340 1.090 2.910.830.090-.650.350-1.090.630-1.340-2.220-.250-4.550-1.110-4.550-4.940 0-1.090.390-1.980 1.030-2.680-.100-.250-.450-1.270.100-2.640 0 0 .840-.270 2.750 1.020a9.600 9.600 0 0 1 5 0c1.910-1.290 2.750-1.020 2.750-1.020.550 1.370.200 2.390.100 2.640.640.700 1.030 1.590 1.030 2.680 0 3.840-2.340 4.690-4.570 4.940.360.310.680.920.680 1.850v2.750c0 .270.180.580.690.480A10 10 0 0 0 12 2z',
    width: 0,
  },
};

export type IconName = keyof typeof paths;

const icon = cva('shrink-0', {
  variants: {
    shape: { square: '', wide: '' },
    size: { sm: '', md: '', lg: '', xl: '' },
    color: {
      current: '',
      muted: 'text-muted',
      accent: 'text-accent',
      mark: 'text-mark',
      check: 'text-teal-check',
      star: 'fill-star text-star',
    },
    nudge: {
      true: 'transition-transform group-hover:translate-x-1',
      false: '',
    },
  },
  compoundVariants: [
    { shape: 'square', size: 'sm', class: 'size-4' },
    { shape: 'square', size: 'md', class: 'size-5' },
    { shape: 'square', size: 'lg', class: 'size-6' },
    { shape: 'square', size: 'xl', class: 'size-11' },
    { shape: 'wide', size: 'sm', class: 'h-3 w-4' },
    { shape: 'wide', size: 'md', class: 'h-3.5 w-5' },
    { shape: 'wide', size: 'lg', class: 'h-4.5 w-6' },
    { shape: 'wide', size: 'xl', class: 'h-5 w-8 sm:h-7 sm:w-11' },
  ],
});

type IconProps = {
  name: IconName;
  size?: 'sm' | 'md' | 'lg' | 'xl';
  color?: 'current' | 'muted' | 'accent' | 'mark' | 'check' | 'star';
  /** Slide forward when the surrounding `block` or `arrow` link is hovered. */
  nudge?: boolean;
  /** Text for screen readers. Without it the icon is decoration. */
  label?: string;
};

export function Icon({ name, size = 'md', color = 'current', nudge = false, label }: IconProps) {
  const { box, d, width } = paths[name];
  const shape = name === 'arrow' || name === 'arrow-back' || name === 'menu' ? 'wide' : 'square';
  return (
    <svg
      viewBox={box}
      fill={width ? 'none' : 'currentColor'}
      stroke="currentColor"
      strokeWidth={width}
      strokeLinecap="round"
      strokeLinejoin="round"
      role={label ? 'img' : undefined}
      aria-label={label}
      aria-hidden={label ? undefined : true}
      className={icon({ shape, size, color, nudge })}
    >
      <path d={d} />
    </svg>
  );
}
