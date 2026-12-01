#!/usr/bin/env node
// A guide's own 1200×630 social card from its cover image: node scripts/dc/guide-og.mjs <slug> "<title>" "<subtitle>"
// Reads public/dc/media/<slug>-cover.webp, writes public/dc/og/<slug>.png (committed). The guide page picks it up automatically.
import sharp from 'sharp';
import { mkdirSync } from 'node:fs';

const [slug, title, sub = ''] = process.argv.slice(2);
if (!slug || !title) { console.error('usage: guide-og.mjs <slug> "<title>" "<subtitle>"'); process.exit(2); }
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');
// Wrap the title at ~30 characters a line, at most 3 lines.
const lines = title.split(' ').reduce((a, w) => { const l = a[a.length - 1]; (l + ' ' + w).trim().length > 30 ? a.push(w) : (a[a.length - 1] = (l + ' ' + w).trim()); return a; }, ['']).slice(0, 3);
const bg = await sharp(`public/dc/media/${slug}-cover.webp`).resize(1200, 630, { fit: 'cover' }).modulate({ brightness: 0.6 }).toBuffer();
const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630">
<defs><linearGradient id="g" x1="0" x2="1"><stop offset="0" stop-color="#0b0a09" stop-opacity=".95"/><stop offset=".6" stop-color="#0b0a09" stop-opacity=".75"/><stop offset="1" stop-color="#0b0a09" stop-opacity=".15"/></linearGradient></defs>
<rect width="1200" height="630" fill="url(#g)"/>
<text x="64" y="86" font-family="Menlo, Courier, monospace" font-size="24" font-weight="700" letter-spacing="4" fill="#f2f1ee">RACK<tspan fill="#22c55e">DENSITY</tspan><tspan fill="#a8a5a0" font-weight="400"> · DC GUIDE</tspan></text>
${lines.map((l, i) => `<text x="64" y="${250 + i * 72}" font-family="Helvetica, Arial, sans-serif" font-size="60" font-weight="800" fill="#f2f1ee">${esc(l)}</text>`).join('')}
<text x="64" y="${250 + lines.length * 72 + 20}" font-family="Helvetica, Arial, sans-serif" font-size="28" fill="#cfcac3">${esc(sub)}</text>
</svg>`;
mkdirSync('public/dc/og', { recursive: true });
await sharp(bg).composite([{ input: Buffer.from(svg) }]).png().toFile(`public/dc/og/${slug}.png`);
console.log(`og: public/dc/og/${slug}.png`);
