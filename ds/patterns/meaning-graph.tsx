import { cva } from 'class-variance-authority';

type Word = { name: string; note: string };

export type Meanings = {
  /** Text alternative of the drawing. */
  label: string;
  center: string;
  typed: Word;
  alias: Word;
  group: Word;
  version: Word;
  near: Word;
  short: Word;
};

type Key = Exclude<keyof Meanings, 'label' | 'center'>;

/** Where each word sits, and whether its note is above or below it. */
type Layout = {
  width: number;
  height: number;
  center: [number, number];
  words: { key: Key; at: [number, number]; note: 'above' | 'below' }[];
  size: 'base' | 'sm';
};

const wide: Layout = {
  width: 640,
  height: 420,
  center: [335, 210],
  size: 'base',
  words: [
    { key: 'typed', at: [130, 210], note: 'below' },
    { key: 'alias', at: [170, 60], note: 'above' },
    { key: 'group', at: [470, 60], note: 'above' },
    { key: 'version', at: [545, 210], note: 'below' },
    { key: 'near', at: [450, 350], note: 'below' },
    { key: 'short', at: [190, 350], note: 'below' },
  ],
};

/** A phone has room for five words: `alias` is left out. */
const narrow: Layout = {
  width: 350,
  height: 402,
  center: [175, 185],
  size: 'sm',
  words: [
    { key: 'typed', at: [100, 50], note: 'above' },
    { key: 'short', at: [275, 50], note: 'above' },
    { key: 'version', at: [75, 320], note: 'below' },
    { key: 'near', at: [170, 345], note: 'below' },
    { key: 'group', at: [275, 320], note: 'below' },
  ],
};

const pill = cva('flex items-center rounded-full px-4 font-semibold whitespace-nowrap', {
  variants: {
    kind: {
      typed: 'bg-yellow text-navy-ink',
      other: 'bg-navy-raised text-white',
      center: 'bg-white px-6 text-xl font-bold text-navy-ink',
    },
    size: { base: '', sm: '' },
  },
  compoundVariants: [
    { kind: ['typed', 'other'], size: 'base', class: 'text-base' },
    { kind: ['typed', 'other'], size: 'sm', class: 'text-sm' },
  ],
});

/** Room for the longest word. The pill itself is as wide as its word, in any script. */
const slot = 240;

function Node({
  at: [x, y],
  height,
  kind,
  size,
  text,
}: {
  at: [number, number];
  height: number;
  kind: 'typed' | 'other' | 'center';
  size: Layout['size'];
  text: string;
}) {
  return (
    <foreignObject x={x - slot / 2} y={y - height / 2} width={slot} height={height}>
      <div className="flex h-full justify-center">
        <span className={pill({ kind, size })}>{text}</span>
      </div>
    </foreignObject>
  );
}

function Drawing({ layout, meanings }: { layout: Layout; meanings: Meanings }) {
  const [centerX, centerY] = layout.center;
  return (
    <svg
      viewBox={`0 0 ${layout.width} ${layout.height}`}
      role="img"
      aria-label={meanings.label}
      className="block h-auto w-full"
    >
      {layout.words.map(({ key, at }) => {
        const [x, y] = at;
        return (
          <line
            key={key}
            x1={centerX}
            y1={centerY}
            x2={x}
            y2={y}
            strokeWidth={key === 'typed' ? 4 : 2.5}
            className={key === 'typed' ? 'stroke-yellow' : 'stroke-sky-edge'}
          />
        );
      })}
      {layout.words.map(({ key, at, note }) => {
        const [x, y] = at;
        return (
          <g key={key}>
            <Node
              at={[x, y]}
              height={42}
              kind={key === 'typed' ? 'typed' : 'other'}
              size={layout.size}
              text={meanings[key].name}
            />
            <text
              x={x}
              y={note === 'above' ? y - 30 : y + 40}
              textAnchor="middle"
              className="fill-sky-soft text-xs"
            >
              {meanings[key].note}
            </text>
          </g>
        );
      })}
      <Node
        at={[centerX, centerY]}
        height={60}
        kind="center"
        size={layout.size}
        text={meanings.center}
      />
    </svg>
  );
}

/** A word and everything that means it: the graph behind the search. */
export function MeaningGraph({ meanings }: { meanings: Meanings }) {
  return (
    <>
      <div className="min-w-0 max-sm:hidden">
        <Drawing layout={wide} meanings={meanings} />
      </div>
      <div className="min-w-0 sm:hidden">
        <Drawing layout={narrow} meanings={meanings} />
      </div>
    </>
  );
}
