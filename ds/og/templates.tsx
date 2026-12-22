import type { ReactNode } from 'react';
import { dir, type Lang } from '@/lib/i18n';
import { faceOf } from './fonts';
import { palette, productColors, shadow, type Tone } from './palette';
import type { Note, ShareCard } from './types';

export const size = { width: 1200, height: 630 } as const;

/**
 * Chat apps crop the thumbnail to the middle 630x630 square. Name and headline
 * stay inside this centred column, so no crop and no thumbnail size loses them.
 */
export const safeWidth = 600;

type HeadlineProps = { lang: Lang; text: string; fontSize: number; maxLines?: number };

export function Headline({ lang, text, fontSize, maxLines }: HeadlineProps) {
  const face = faceOf(lang);
  return (
    <div
      style={{
        width: safeWidth,
        fontFamily: face.heading,
        fontSize,
        ...face.headline(fontSize),
        textAlign: 'center',
        textWrap: 'balance',
        lineClamp: maxLines,
      }}
    >
      {text}
    </div>
  );
}

function Canvas({ lang, tone, children }: { lang: Lang; tone: Tone; children: ReactNode }) {
  return (
    <div
      style={{
        ...size,
        position: 'relative',
        display: 'flex',
        flexDirection: 'column',
        alignItems: 'center',
        overflow: 'hidden',
        direction: dir(lang),
        fontFamily: faceOf(lang).body,
        backgroundColor: palette[tone].bg,
        color: palette[tone].fg,
      }}
    >
      {children}
    </div>
  );
}

/** One line: the name, then what the page is. */
function Kicker({ parts, tailColor }: { parts: string[]; tailColor?: string }) {
  return (
    <div
      style={{
        display: 'flex',
        gap: 12,
        marginTop: 28,
        marginBottom: 14,
        fontSize: 31,
        lineHeight: 1.3,
        whiteSpace: 'nowrap',
      }}
    >
      {parts.map((part, index) => (
        <div key={part} style={{ display: 'flex', gap: 12 }}>
          {index > 0 && <div style={{ color: tailColor }}>·</div>}
          <div style={{ fontWeight: index === 0 ? 700 : 500, color: index === 0 ? undefined : tailColor }}>
            {part}
          </div>
        </div>
      ))}
    </div>
  );
}

/** A real picture that rises from the bottom edge, as the heroes of the site do. */
function Picture({ src, width, position }: { src: string; width: number; position: 'top' | 'center' }) {
  return (
    <div
      style={{
        display: 'flex',
        flexGrow: 1,
        flexShrink: 1,
        minHeight: 0,
        width,
        marginTop: 28,
        overflow: 'hidden',
        borderTopLeftRadius: 20,
        borderTopRightRadius: 20,
        boxShadow: shadow.picture,
      }}
    >
      <img src={src} alt="" style={{ width: '100%', height: '100%', objectFit: 'cover', objectPosition: position }} />
    </div>
  );
}

const check = (
  <svg
    width="30"
    height="30"
    viewBox="0 0 24 24"
    fill="none"
    stroke={productColors.fractionalFirstCheck}
    strokeWidth="3.4"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M4 12.5l5.5 5.5L20 7" />
  </svg>
);

/** The colour of the band that names the product of a note. */
const noteBands = {
  'fractional-first': productColors.fractionalFirst,
  peygir: productColors.peygir,
} as const;

/** Outside the centre square on purpose: it adds to the wide image and no crop needs it. */
function NoteCard({ note, side, top }: { note: Note; side: 'left' | 'right'; top: number }) {
  return (
    <div
      style={{
        position: 'absolute',
        top,
        [side]: 12,
        width: 270,
        display: 'flex',
        flexDirection: 'column',
        overflow: 'hidden',
        borderRadius: 16,
        boxShadow: shadow.card,
        backgroundColor: palette.paper.bg,
        color: palette.paper.fg,
        fontSize: 27,
        lineHeight: 1.3,
        whiteSpace: 'nowrap',
      }}
    >
      {note.style !== 'year' && (
        <div
          style={{
            padding: '12px 16px',
            fontWeight: 700,
            backgroundColor: noteBands[note.style],
            color: palette.paper.bg,
          }}
        >
          {note.label}
        </div>
      )}
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10, padding: '18px 16px 22px' }}>
        {note.style === 'year' && (
          <div style={{ fontSize: 56, lineHeight: 1.15, fontWeight: 700, color: palette.paper.accent }}>
            {note.label}
          </div>
        )}
        {note.style === 'peygir' ? (
          <div
            style={{
              alignSelf: 'flex-start',
              padding: '4px 10px',
              borderRadius: 8,
              fontWeight: 600,
              backgroundColor: productColors.peygirBadge,
              color: productColors.peygirBadgeText,
            }}
          >
            {note.text}
          </div>
        ) : (
          <div style={{ display: 'flex', alignItems: 'center', gap: 10, fontWeight: 600 }}>
            {note.style === 'fractional-first' && check}
            <div>{note.text}</div>
          </div>
        )}
      </div>
    </div>
  );
}

/** Name, headline, then Amir himself. Home and career flank him with notes; a plain page does not. */
function Portrait({ card, fontSize, headlineHeight }: { card: ShareCard; fontSize: number; headlineHeight: number }) {
  const tone: Tone = card.kind === 'page' ? 'ink' : 'orange';
  // The head starts 7% below the top of the cut-out: put it just under the headline.
  const headlineBottom = 82 + headlineHeight;
  const portrait = Math.round((size.height - headlineBottom - 14) / 0.93);
  const notes = card.kind === 'home' || card.kind === 'career' ? card.notes : null;

  return (
    <Canvas lang={card.lang} tone={tone}>
      <Kicker parts={[card.name]} tailColor={palette.ink.accent} />
      <Headline lang={card.lang} text={card.title} fontSize={fontSize} maxLines={3} />
      {card.kind === 'page' && (
        <div
          style={{
            position: 'absolute',
            left: (size.width - portrait) / 2,
            top: size.height - portrait * 0.78,
            width: portrait,
            height: portrait,
            borderRadius: portrait / 2,
            backgroundColor: palette.orange.bg,
          }}
        />
      )}
      <img
        src="portrait"
        alt=""
        style={{
          position: 'absolute',
          left: (size.width - portrait) / 2,
          bottom: 0,
          width: portrait,
          height: portrait,
        }}
      />
      {notes && (
        <>
          <NoteCard note={notes[0]} side="left" top={card.kind === 'home' ? 350 : 300} />
          <NoteCard note={notes[1]} side="right" top={card.kind === 'home' ? 250 : 390} />
        </>
      )}
    </Canvas>
  );
}

const storyTones = { 'fractional-first': 'green', peygir: 'indigo', mozayedegar: 'navy' } as const;

export function ShareImage({ card, fontSize, headlineHeight }: { card: ShareCard; fontSize: number; headlineHeight: number }) {
  if (card.kind === 'story') {
    const tone = storyTones[card.product];
    return (
      <Canvas lang={card.lang} tone={tone}>
        <Kicker
          parts={[card.name, card.productName]}
          tailColor={tone === 'navy' ? palette.navy.accent : palette[tone].muted}
        />
        <Headline lang={card.lang} text={card.title} fontSize={fontSize} maxLines={3} />
        <Picture src="picture" width={1040} position="top" />
      </Canvas>
    );
  }

  if (card.kind === 'post') {
    return (
      <Canvas lang={card.lang} tone="orange">
        <Kicker parts={[card.name, ...card.details]} />
        <Headline lang={card.lang} text={card.title} fontSize={fontSize} maxLines={3} />
        <Picture src="picture" width={880} position="center" />
      </Canvas>
    );
  }

  return <Portrait card={card} fontSize={fontSize} headlineHeight={headlineHeight} />;
}
