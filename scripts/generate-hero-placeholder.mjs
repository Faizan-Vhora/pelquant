// Draws the watermarked placeholder for the homepage hero. Temporary art: it is
// meant to look unfinished until the final banner replaces it.
//
// The headline and buttons sit in the middle of the hero. Wide screens have room
// for labels in the outer thirds; narrower ones don't, so the compact variant
// carries everything in the repeating watermark.
import fs from 'node:fs';
import sharp from 'sharp';

const OUT = 'public/banners/hero';

const watermark = (w, h, lines) => `
  <defs>
    <pattern id="wm" width="620" height="260" patternUnits="userSpaceOnUse" patternTransform="rotate(-24)">
      ${lines.map((text, i) => `<text x="0" y="${90 + i * 100}" font-size="30" font-weight="700" letter-spacing="4" fill="#FF6B2B" fill-opacity="0.16">${text}</text>`).join('')}
    </pattern>
  </defs>
  <rect width="${w}" height="${h}" fill="#0D0D18"/>
  <rect width="${w}" height="${h}" fill="url(#wm)"/>`;

const label = (x, y, size, lines) => lines.map(([text, color], i) =>
  `<text x="${x}" y="${y + i * size * 1.7}" font-size="${size}" font-weight="700" letter-spacing="2" text-anchor="middle" fill="${color}">${text}</text>`).join('');

const frame = (x, y, w, h) =>
  `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="18" fill="#080810" fill-opacity="0.75" stroke="#FF6B2B" stroke-width="3" stroke-dasharray="14 10"/>`;

const block = (cx, y, w, size, lines) =>
  frame(cx - w / 2, y, w, lines.length * size * 1.7 + size) + label(cx, y + size * 1.7, size, lines);

const WHITE = '#EBEBF5';
const ACCENT = '#FF8555';

const variants = {
  desktop: {
    width: 2560,
    height: 1440,
    tile: ['PELQUANT · PLACEHOLDER'],
    art: [
      block(430, 560, 500, 34, [['PELQUANT', ACCENT], ['HERO 01', WHITE], ['AI &amp; INTELLIGENT', WHITE], ['AUTOMATION', WHITE]]),
      block(2130, 560, 500, 34, [['PLACEHOLDER', ACCENT], ['ARTWORK', ACCENT], ['DESKTOP', WHITE], ['2560 × 1440', WHITE]]),
    ],
  },
  mobile: {
    width: 1080,
    height: 1440,
    tile: ['PELQUANT · PLACEHOLDER', 'HERO 01 · 1080 × 1440'],
    art: [],
  },
};

fs.mkdirSync(OUT, { recursive: true });

for (const [name, { width, height, tile, art }] of Object.entries(variants)) {
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${width}" height="${height}" font-family="Helvetica, Arial, sans-serif">${watermark(width, height, tile)}${art.join('')}</svg>`;
  const file = `${OUT}/hero-ai-${name}.webp`;
  const { size } = await sharp(Buffer.from(svg)).webp({ quality: 82 }).toFile(file);
  console.log(`${file}  ${width}x${height}  ${(size / 1024).toFixed(0)} KB`);
}
