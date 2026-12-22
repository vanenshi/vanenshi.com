import { readdirSync, readFileSync } from 'node:fs';
import { expect, it } from 'vitest';

const folder = new URL('../public/static/images/', import.meta.url);

// The page draws the frame of a picture. A second one in the file has other corners, so the
// two cut each other.
it.each(readdirSync(folder).filter((file) => file.endsWith('.svg')))(
  '%s has square corners and no border of its own',
  (file) => {
    const svg = readFileSync(new URL(file, folder), 'utf8');
    const width = Number(/viewBox="0 0 (\d+)/.exec(svg)?.[1]);
    expect(width).toBeGreaterThan(0);
    const frames = [...svg.matchAll(/<rect [^>]*?width="(\d+)"[^>]*>/g)]
      .filter(([, size]) => Number(size) >= width - 8)
      .map(([rect]) => rect);
    for (const frame of frames) expect(frame).not.toMatch(/ rx=| stroke=/);
  },
);
