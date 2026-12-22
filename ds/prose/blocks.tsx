/*
 * The components an author writes in a post, apart from Markdown. Their names and props
 * are documented in data/blog/writing-reference.mdx. Props are strings in MDX.
 */
import { cva } from 'class-variance-authority';
import NextImage from 'next/image';
import type { ReactNode } from 'react';
import { Icon, type IconName } from '@/ds/primitives/icon';
import { LinkCard } from '@/ds/prose/link-card';

export function Lead({ children }: { children: ReactNode }) {
  return (
    <div data-lead data-flow className="text-lead font-medium tracking-snug">
      {children}
    </div>
  );
}

export function Mark({ children }: { children: ReactNode }) {
  return <mark className="rounded-xs bg-marker px-1 py-px text-ink">{children}</mark>;
}

export function Kbd({ children }: { children: ReactNode }) {
  return (
    <kbd className="inline-block rounded-sm border border-b-3 border-sand bg-white px-2 text-2xs font-semibold text-ink">
      {children}
    </kbd>
  );
}

export function PullQuote({ children }: { children: ReactNode }) {
  return (
    <blockquote
      data-pull
      data-flow
      className="font-heading text-title font-bold tracking-tight text-accent"
    >
      {children}
    </blockquote>
  );
}

type Size = { width: string; height: string };

function Caption({ children }: { children?: string }) {
  if (!children) return null;
  return <figcaption className="mt-3 text-sm text-muted">{children}</figcaption>;
}

/** A picture with its size (lib/mdx-images.ts adds it), in a rounded frame. */
function Picture({
  src,
  alt,
  width,
  height,
  wide,
}: { src: string; alt: string; wide?: boolean } & Size) {
  return (
    <div
      className={
        wide
          ? 'overflow-hidden border-line sm:rounded-xl sm:border'
          : 'overflow-hidden rounded-xl border border-line'
      }
    >
      <NextImage
        src={src}
        alt={alt}
        width={Number(width)}
        height={Number(height)}
        sizes="(min-width: 1001px) 700px, 100vw"
        className="block h-auto w-full"
      />
    </div>
  );
}

/** A picture with a caption. `wide` runs edge to edge on a phone. */
export function Figure({
  src,
  alt,
  caption,
  width,
  height,
  wide,
}: { src: string; alt: string; caption?: string; wide?: boolean } & Size) {
  return (
    <figure data-figure data-wide={wide || undefined}>
      <Picture src={src} alt={alt} width={width} height={height} wide={wide} />
      <Caption>{caption}</Caption>
    </figure>
  );
}

/** Two pictures side by side (one above the other on a phone), under one caption. */
export function ImagePair(props: {
  first: string;
  firstAlt: string;
  firstWidth: string;
  firstHeight: string;
  second: string;
  secondAlt: string;
  secondWidth: string;
  secondHeight: string;
  caption?: string;
}) {
  return (
    <figure data-figure>
      <div className="grid grid-cols-1 items-start gap-4 sm:grid-cols-2">
        <Picture
          src={props.first}
          alt={props.firstAlt}
          width={props.firstWidth}
          height={props.firstHeight}
        />
        <Picture
          src={props.second}
          alt={props.secondAlt}
          width={props.secondWidth}
          height={props.secondHeight}
        />
      </div>
      <Caption>{props.caption}</Caption>
    </figure>
  );
}

/** A video file under public/static with its poster. Nothing loads before the visitor plays it. */
export function Video({
  src,
  poster,
  caption,
  width,
  height,
}: { src: string; poster: string; caption: string } & Size) {
  return (
    <figure data-figure>
      <video
        controls
        playsInline
        preload="none"
        poster={poster}
        width={Number(width)}
        height={Number(height)}
        aria-label={caption}
        className="block h-auto w-full rounded-xl bg-black"
      >
        <source src={src} type="video/mp4" />
      </video>
      <Caption>{caption}</Caption>
    </figure>
  );
}

const callout = cva('flex items-start gap-3 rounded-lg p-4 text-base sm:gap-4 sm:px-6 sm:py-5', {
  variants: {
    kind: {
      note: 'bg-sky text-navy-ink',
      tip: 'bg-tip text-forest',
      warning: 'bg-warn text-yellow-ink',
    },
  },
});

type CalloutProps = { title: string; children: ReactNode };

function Callout({
  kind,
  icon,
  title,
  children,
}: CalloutProps & { kind: 'note' | 'tip' | 'warning'; icon: IconName }) {
  return (
    <aside data-callout className={callout({ kind })}>
      <Icon name={icon} size="lg" />
      <div data-flow className="min-w-0 flex-1">
        <strong className="block font-bold">{title}</strong>
        {children}
      </div>
    </aside>
  );
}

export function Note(props: CalloutProps) {
  return (
    <Callout kind="note" icon="info" title={props.title}>
      {props.children}
    </Callout>
  );
}

export function Tip(props: CalloutProps) {
  return (
    <Callout kind="tip" icon="tip" title={props.title}>
      {props.children}
    </Callout>
  );
}

export function Warning(props: CalloutProps) {
  return (
    <Callout kind="warning" icon="warning" title={props.title}>
      {props.children}
    </Callout>
  );
}

/** A block that the reader opens: `<Details summary="…">`. */
export function Details({
  summary,
  open,
  children,
}: {
  summary: string;
  open?: boolean;
  children: ReactNode;
}) {
  return (
    <details data-details open={open} className="group border-y border-line">
      <summary className="flex min-h-14 items-center justify-between gap-4 font-semibold">
        {summary}
        <span className="flex group-open:rotate-180">
          <Icon name="chevron" size="sm" />
        </span>
      </summary>
      <div data-flow className="pb-4">
        {children}
      </div>
    </details>
  );
}

/** A GitHub repository: `<Repo name="owner/repo" text="…" />`. */
export function Repo({ name, text }: { name: string; text?: string }) {
  return <LinkCard href={`https://github.com/${name}`} title={name} text={text} />;
}
