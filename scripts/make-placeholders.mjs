/**
 * Generates the placeholder images in /public (hero still + 8 reduced-motion stills).
 * Every image is stamped "PLACEHOLDER". Re-run any time: `npm run placeholders`.
 * Replace the output files with the real art; the file names are what the site uses.
 */
import sharp from "sharp";
import { mkdirSync } from "node:fs";

mkdirSync("public/stills", { recursive: true });

const towers = (w, h, seed) => {
  // Deterministic grey-box skyline at dusk.
  let s = seed;
  const rnd = () => ((s = (s * 9301 + 49297) % 233280) / 233280);
  const ground = h * 0.78;
  let out = "";
  for (let x = -40; x < w; ) {
    const bw = w * (0.04 + rnd() * 0.07);
    const bh = h * (0.12 + rnd() * 0.42);
    const shade = 14 + Math.floor(rnd() * 10);
    out += `<rect x="${x}" y="${ground - bh}" width="${bw}" height="${bh}" fill="rgb(${shade},${shade + 2},${shade + 3})"/>`;
    // a few warm windows
    for (let i = 0; i < 4; i++) {
      if (rnd() > 0.55) {
        out += `<rect x="${x + bw * (0.2 + rnd() * 0.5)}" y="${ground - bh * (0.15 + rnd() * 0.7)}" width="${Math.max(3, bw * 0.08)}" height="${Math.max(2, bh * 0.015)}" fill="#E0A458" opacity="0.55"/>`;
      }
    }
    x += bw + w * (0.005 + rnd() * 0.02);
  }
  return out + `<rect x="0" y="${ground}" width="${w}" height="${h - ground}" fill="#0A0A0A"/>`;
};

const svg = (w, h, title, seed) => `
<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
  <defs>
    <linearGradient id="sky" x1="0" y1="0" x2="0" y2="1">
      <stop offset="0" stop-color="#06080A"/>
      <stop offset="0.55" stop-color="#11181A"/>
      <stop offset="0.78" stop-color="#3A2A1C"/>
      <stop offset="1" stop-color="#0A0A0A"/>
    </linearGradient>
    <radialGradient id="haze" cx="0.5" cy="0.8" r="0.6">
      <stop offset="0" stop-color="#E0A458" stop-opacity="0.35"/>
      <stop offset="1" stop-color="#E0A458" stop-opacity="0"/>
    </radialGradient>
    <radialGradient id="green" cx="0.5" cy="0.95" r="0.5">
      <stop offset="0" stop-color="#0D3E35" stop-opacity="0.8"/>
      <stop offset="1" stop-color="#0D3E35" stop-opacity="0"/>
    </radialGradient>
  </defs>
  <rect width="100%" height="100%" fill="url(#sky)"/>
  <rect width="100%" height="100%" fill="url(#haze)"/>
  ${towers(w, h, seed)}
  <rect width="100%" height="100%" fill="url(#green)"/>
  <text x="${w * 0.5}" y="${h * 0.14}" text-anchor="middle" font-family="monospace" font-size="${Math.round(w * 0.016)}" letter-spacing="6" fill="#6E7180">PLACEHOLDER · ${title}</text>
</svg>`;

const jobs = [
  ["public/hero-still.jpg", 1920, 1080, "HERO STILL (WIDE)", 7],
  ["public/hero-still-tall.jpg", 1080, 1920, "HERO STILL (TALL)", 7],
  ["public/stills/00-film.jpg", 1600, 1000, "00 FILM", 7],
  ["public/stills/01-fly.jpg", 1600, 1000, "01 FLY", 11],
  ["public/stills/02-map.jpg", 1600, 1000, "02 MAP", 23],
  ["public/stills/03-build.jpg", 1600, 1000, "03 BUILD", 31],
  ["public/stills/04-see.jpg", 1600, 1000, "04 SEE", 43],
  ["public/stills/05-proof.jpg", 1600, 1000, "05 PROOF", 57],
  ["public/stills/06-stay.jpg", 1600, 1000, "06 STAY", 61],
  ["public/stills/07-offer.jpg", 1600, 1000, "07 OFFER", 73],
];

for (const [file, w, h, title, seed] of jobs) {
  await sharp(Buffer.from(svg(w, h, title, seed)))
    .jpeg({ quality: 72, progressive: true, mozjpeg: true })
    .toFile(file);
  console.log("wrote", file);
}
