import sharp, { type Sharp } from 'sharp';
import { expect, it } from 'vitest';
import { portrait } from '../lib/portrait';

const size = 48;
const pixels = (image: Sharp) => image.ensureAlpha().raw().toBuffer();

it('has a placeholder made from the current portrait', async () => {
  const small = await sharp(`public${portrait.src}`)
    .resize(size, size)
    .blur(1.2)
    .webp({ quality: 70, alphaQuality: 70 })
    .toBuffer();
  const [now, wanted] = await Promise.all([
    pixels(sharp(Buffer.from(portrait.placeholder.split(',')[1], 'base64'))),
    pixels(sharp(small)),
  ]);
  const difference = wanted.reduce((sum, value, i) => sum + Math.abs(value - now[i]), 0);
  // Encoders differ a little between machines, so the pixels are compared, not the bytes.
  expect(
    difference / wanted.length,
    `New placeholder: data:image/webp;base64,${small.toString('base64')}`,
  ).toBeLessThan(4);
});
