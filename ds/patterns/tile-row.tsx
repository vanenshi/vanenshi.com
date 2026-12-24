/**
 * Five tiles in one line: the mark that Amir's profiles on other sites use too. Decoration, so
 * it has no words. Its start edge is the start edge of the text under it.
 */
export function TileRow() {
  return (
    <svg viewBox="0 0 490 90" aria-hidden="true" className="h-8 w-auto sm:h-11">
      <rect width={90} height={90} rx={9} className="fill-ink" />
      <path d="M100 0H190A90 90 0 0 1 100 90Z" className="fill-rust" />
      <circle cx={245} cy={45} r={45} className="fill-cream" />
      <path d="M390 90H300A90 90 0 0 1 390 0Z" className="fill-forest" />
      <rect x={400} width={90} height={90} rx={9} className="fill-navy" />
    </svg>
  );
}
