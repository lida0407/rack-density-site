#!/usr/bin/env node
// Covers for device pages that have hand-written notes (src/content/devices/<vendor>-<model>.md):
// public/devices/covers/<vendor>-<model>.svg (shown on the page) and public/devices/og/<vendor>-<model>.png (1200×630 og:image).
// Run locally after adding a note: node scripts/device-covers.mjs (outputs are committed). Spec lines come from the note's
// vendor-checked facts; keep them in step with the note.
import sharp from 'sharp';
import { mkdirSync, writeFileSync, readFileSync, readdirSync } from 'node:fs';
import yaml from 'js-yaml';

const C = { bg: '#0b0a09', panel: '#151311', ink: '#f2f1ee', muted: '#a8a5a0', line: '#3a3632', acc: '#e57000', acc2: '#22c55e' };
const esc = (s) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;');

// Front view of a 2U server: rack ears, 8 × 3.5" or 16 × 2.5" bays, control panel.
const server2u = (x, y, w, bays) => {
  const h = w * 0.196, ear = w * 0.04, body = w - 2 * ear, cols = bays === 16 ? 8 : 4, rows = 2;
  const bw = (body * 0.78) / cols, bh = (h * 0.82) / rows, bx0 = x + ear + body * 0.11, by0 = y + h * 0.09;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C.panel}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<rect x="${x}" y="${y}" width="${ear}" height="${h}" fill="none" stroke="${C.ink}" stroke-width="2"/><rect x="${x + w - ear}" y="${y}" width="${ear}" height="${h}" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
  for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
    const bx = bx0 + c * bw, by = by0 + r * bh;
    s += `<rect x="${bx + 2}" y="${by + 2}" width="${bw - 4}" height="${bh - 4}" rx="2" fill="none" stroke="${C.muted}" stroke-width="1.6"/>`;
    s += `<circle cx="${bx + bw - 10}" cy="${by + bh / 2}" r="2.6" fill="${(r + c) % 3 ? C.acc2 : C.acc}"/>`;
  }
  s += `<rect x="${x + ear + 10}" y="${y + h * 0.25}" width="${body * 0.07}" height="${h * 0.5}" fill="none" stroke="${C.muted}" stroke-width="1.6"/>`;
  s += `<rect x="${x + w - ear - body * 0.08}" y="${y + h * 0.2}" width="${body * 0.06}" height="${h * 0.6}" fill="none" stroke="${C.muted}" stroke-width="1.6"/><circle cx="${x + w - ear - body * 0.05}" cy="${y + h * 0.35}" r="5" fill="${C.acc}"/>`;
  return s;
};
// Small desktop box seen from the front at an angle (mini PC).
const miniPc = (x, y, w) => {
  const h = w * 0.2, d = w * 0.35;
  let s = `<path d="M${x} ${y + d * 0.5} L${x + d * 0.6} ${y} L${x + w + d * 0.6} ${y} L${x + w} ${y + d * 0.5} Z" fill="${C.panel}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<path d="M${x + w} ${y + d * 0.5} L${x + w + d * 0.6} ${y} L${x + w + d * 0.6} ${y + h} L${x + w} ${y + d * 0.5 + h} Z" fill="${C.bg}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<rect x="${x}" y="${y + d * 0.5}" width="${w}" height="${h}" fill="${C.panel}" stroke="${C.ink}" stroke-width="2.5"/>`;
  const py = y + d * 0.5 + h * 0.35;
  s += `<rect x="${x + 26}" y="${py}" width="22" height="14" rx="3" fill="none" stroke="${C.muted}" stroke-width="2"/>`; // USB-C
  s += `<rect x="${x + 62}" y="${py - 2}" width="34" height="18" fill="none" stroke="${C.muted}" stroke-width="2"/>`; // USB-A
  s += `<circle cx="${x + 116}" cy="${py + 7}" r="7" fill="none" stroke="${C.muted}" stroke-width="2"/>`; // audio
  s += `<circle cx="${x + w - 30}" cy="${py + 7}" r="9" fill="none" stroke="${C.acc}" stroke-width="2.5"/>`; // power
  for (let i = 0; i < 14; i++) s += `<line x1="${x + w * 0.45 + i * 12}" y1="${py - 4}" x2="${x + w * 0.45 + i * 12}" y2="${py + 18}" stroke="${C.line}" stroke-width="3"/>`;
  return s;
};
// Single-board computer seen from above: board, SoC, RAM, M.2, ports on two edges.
const sbc = (x, y, w) => {
  const h = w * 0.75;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="#0f1a13" stroke="${C.ink}" stroke-width="2.5"/>`;
  for (const [cx, cy] of [[14, 14], [w - 14, 14], [14, h - 14], [w - 14, h - 14]]) s += `<circle cx="${x + cx}" cy="${y + cy}" r="6" fill="none" stroke="${C.muted}" stroke-width="2"/>`;
  s += `<rect x="${x + w * 0.38}" y="${y + h * 0.3}" width="${w * 0.2}" height="${w * 0.2}" rx="4" fill="${C.panel}" stroke="${C.acc}" stroke-width="2.5"/>`;
  s += `<text x="${x + w * 0.48}" y="${y + h * 0.3 + w * 0.115}" text-anchor="middle" font-family="Menlo, monospace" font-size="${w * 0.032}" fill="${C.ink}">RK3588</text>`;
  s += `<rect x="${x + w * 0.62}" y="${y + h * 0.28}" width="${w * 0.08}" height="${w * 0.11}" fill="none" stroke="${C.muted}" stroke-width="2"/><rect x="${x + w * 0.62}" y="${y + h * 0.48}" width="${w * 0.08}" height="${w * 0.11}" fill="none" stroke="${C.muted}" stroke-width="2"/>`;
  s += `<rect x="${x + w * 0.2}" y="${y + h * 0.7}" width="${w * 0.45}" height="${h * 0.12}" rx="3" fill="none" stroke="${C.acc2}" stroke-width="2" stroke-dasharray="6 5"/>`;
  s += `<text x="${x + w * 0.425}" y="${y + h * 0.78}" text-anchor="middle" font-family="Menlo, monospace" font-size="${w * 0.028}" fill="${C.acc2}">M.2 NVMe</text>`;
  for (let i = 0; i < 20; i++) s += `<rect x="${x + w * 0.12 + i * w * 0.036}" y="${y + 18}" width="${w * 0.022}" height="${w * 0.022}" fill="${C.muted}"/>`; // GPIO
  const port = (py, ph, label) => `<rect x="${x + w - 6}" y="${y + py}" width="34" height="${ph}" fill="${C.panel}" stroke="${C.ink}" stroke-width="2"/>`;
  s += port(h * 0.14, h * 0.16) + port(h * 0.36, h * 0.16) + port(h * 0.58, h * 0.12) + port(h * 0.76, h * 0.12);
  return s;
};

const DEVICES = {
  'radxa-rock-5b': { name: 'Radxa ROCK 5B', draw: () => sbc(70, 210, 430),
    lines: ['RK3588, 8 cores (4× A76 + 4× A55)', '4 / 8 / 16 GB LPDDR4X', 'M.2 M key PCIe 3.0 x4 NVMe', '2.5 GbE · 2× HDMI out · HDMI in', 'USB-C PD power, 30 W+ adapter', 'about 7 W typical (estimate)'] },
  'dell-poweredge-r730': { name: 'Dell PowerEdge R730', draw: () => server2u(40, 300, 560, 8),
    lines: ['2U, 2× Xeon E5-2600 v3 / v4', '24 DIMMs DDR4, up to 3 TB', '8× 3.5" or 16× 2.5" bays', 'up to 7 PCIe 3.0 slots', 'iDRAC8 · 495 to 1100 W PSUs', 'about 240 W typical (estimate)'] },
  'dell-poweredge-r740': { name: 'Dell PowerEdge R740', draw: () => server2u(40, 300, 560, 16),
    lines: ['2U, 2× Xeon Scalable, up to 28 cores', '24 DIMMs DDR4-2933, 3 TB', '8× 3.5" or 16× 2.5" bays', 'up to 3 double-width GPUs', 'iDRAC9 · 495 to 2400 W PSUs', 'about 280 W typical (estimate)'] },
  'dell-optiplex-7060-micro': { name: 'Dell OptiPlex 7060 Micro', draw: () => miniPc(70, 300, 420),
    lines: ['8th-gen Core T, 35 W, up to 6 cores', '2× SODIMM DDR4-2666, 32 GB max', 'M.2 NVMe/SATA + one 2.5" bay', 'Intel I219-LM gigabit Ethernet', '90 W external adapter', 'about 27 W typical (estimate)'] },
};

// Generic shapes for notes that carry a `cover:` block in their front matter (kind, u, front, lines).
const rackFront = (x, y, w, u, front = 'bays') => {
  let h = w * 0.098 * u; if (h > 300) { w = w * 300 / h; h = 300; }
  const ear = w * 0.04;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="4" fill="${C.panel}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<rect x="${x}" y="${y}" width="${ear}" height="${h}" fill="none" stroke="${C.ink}" stroke-width="2"/><rect x="${x + w - ear}" y="${y}" width="${ear}" height="${h}" fill="none" stroke="${C.ink}" stroke-width="2"/>`;
  for (let i = 1; i < u; i++) s += `<line x1="${x + ear}" y1="${y + (h * i) / u}" x2="${x + w - ear}" y2="${y + (h * i) / u}" stroke="${C.line}" stroke-width="1"/>`;
  const ix = x + ear + 14, iw = w - 2 * ear - 28;
  if (front === 'ports') {
    const rows = Math.max(2, Math.min(4, u * 2)), cols = 16, pw = (iw * 0.8) / cols, ph = Math.min(18, (h - 20) / rows - 6);
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) s += `<rect x="${ix + c * pw}" y="${y + 10 + r * (ph + 6)}" width="${pw - 4}" height="${ph}" fill="none" stroke="${C.muted}" stroke-width="1.5"/>`;
    s += `<circle cx="${ix + iw * 0.92}" cy="${y + h / 2}" r="5" fill="${C.acc2}"/>`;
  } else if (front === 'vents') {
    for (let i = 0; i < Math.floor(h / 10); i++) s += `<line x1="${ix}" y1="${y + 8 + i * 10}" x2="${ix + iw * 0.85}" y2="${y + 8 + i * 10}" stroke="${C.line}" stroke-width="3"/>`;
    s += `<circle cx="${ix + iw * 0.94}" cy="${y + h * 0.3}" r="5" fill="${C.acc}"/>`;
  } else {
    const rows = Math.max(1, Math.min(4, u)), cols = u >= 2 ? 12 : 10, bw = (iw * 0.88) / cols, bh = (h - 12) / rows;
    for (let r = 0; r < rows; r++) for (let c = 0; c < cols; c++) {
      const bx = ix + c * bw, by = y + 6 + r * bh;
      s += `<rect x="${bx + 2}" y="${by + 2}" width="${bw - 4}" height="${bh - 4}" rx="2" fill="none" stroke="${C.muted}" stroke-width="1.5"/><circle cx="${bx + bw / 2}" cy="${by + bh - 9}" r="2.4" fill="${(r + c) % 4 ? C.acc2 : C.acc}"/>`;
    }
    s += `<circle cx="${ix + iw * 0.95}" cy="${y + h * 0.3}" r="5" fill="${C.acc}"/>`;
  }
  return s;
};
const tower = (x, y, h) => {
  const w = h * 0.5;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.panel}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<rect x="${x + w * 0.2}" y="${y + h * 0.1}" width="${w * 0.6}" height="${h * 0.14}" rx="3" fill="none" stroke="${C.acc}" stroke-width="2"/>`;
  s += `<circle cx="${x + w * 0.5}" cy="${y + h * 0.32}" r="${w * 0.07}" fill="none" stroke="${C.acc}" stroke-width="2.5"/>`;
  for (let i = 0; i < 12; i++) s += `<line x1="${x + w * 0.15}" y1="${y + h * 0.45 + i * h * 0.04}" x2="${x + w * 0.85}" y2="${y + h * 0.45 + i * h * 0.04}" stroke="${C.line}" stroke-width="3"/>`;
  return s;
};
const drive = (x, y, w) => {
  const h = w * 0.68;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${C.panel}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<rect x="${x + w * 0.12}" y="${y + h * 0.18}" width="${w * 0.76}" height="${h * 0.5}" rx="4" fill="none" stroke="${C.muted}" stroke-width="2"/>`;
  s += `<rect x="${x + w * 0.25}" y="${y + h - 8}" width="${w * 0.5}" height="20" fill="${C.bg}" stroke="${C.acc}" stroke-width="2"/>`;
  for (let i = 0; i < 14; i++) s += `<line x1="${x + w * 0.27 + i * w * 0.033}" y1="${y + h - 2}" x2="${x + w * 0.27 + i * w * 0.033}" y2="${y + h + 8}" stroke="${C.acc}" stroke-width="2"/>`;
  return s;
};
const cylinder = (x, y, h) => {
  const w = h * 0.36;
  let s = `<rect x="${x}" y="${y + w * 0.4}" width="${w}" height="${h - w * 0.4}" rx="${w / 2}" fill="${C.panel}" stroke="${C.ink}" stroke-width="2.5"/>`;
  s += `<rect x="${x + w * 0.38}" y="${y}" width="${w * 0.24}" height="${w * 0.5}" fill="none" stroke="${C.ink}" stroke-width="2.5"/><circle cx="${x + w * 0.5}" cy="${y + w * 0.12}" r="${w * 0.14}" fill="none" stroke="${C.acc}" stroke-width="2.5"/>`;
  s += `<rect x="${x + w * 0.15}" y="${y + h * 0.45}" width="${w * 0.7}" height="${h * 0.22}" fill="none" stroke="${C.acc}" stroke-width="2"/>`;
  return s;
};
const panel = (x, y, w) => {
  const h = w * 0.62;
  let s = `<rect x="${x}" y="${y}" width="${w}" height="${h}" rx="8" fill="${C.panel}" stroke="${C.ink}" stroke-width="2.5"/>`;
  for (let i = 0; i < 4; i++) s += `<rect x="${x + w * 0.12 + i * w * 0.2}" y="${y - 30}" width="16" height="32" fill="none" stroke="${C.muted}" stroke-width="2"/>`;
  s += `<rect x="${x + w * 0.1}" y="${y + h * 0.2}" width="${w * 0.45}" height="${h * 0.35}" rx="3" fill="none" stroke="${C.acc}" stroke-width="2"/>`;
  for (let i = 0; i < 5; i++) s += `<rect x="${x + w * 0.12 + i * w * 0.09}" y="${y + h * 0.5 - (i + 1) * h * 0.05}" width="${w * 0.05}" height="${(i + 1) * h * 0.05}" fill="${i > 2 ? C.acc : C.acc2}"/>`;
  for (let i = 0; i < 4; i++) s += `<circle cx="${x + w * 0.68 + (i % 2) * w * 0.14}" cy="${y + h * 0.3 + Math.floor(i / 2) * h * 0.25}" r="7" fill="${i === 0 ? C.acc2 : C.line}"/>`;
  return s;
};
const DRAW = {
  rack: (c) => rackFront(40, 300, 560, c.u ?? 1, c.front), 'mini-pc': () => miniPc(70, 300, 420), sbc: () => sbc(70, 210, 430),
  tower: () => tower(220, 215, 320), drive: () => drive(130, 270, 360), cylinder: () => cylinder(260, 210, 330), panel: () => panel(110, 280, 420),
};
// Notes with a cover block: device name from the catalog, shape and lines from the note.
const catalog = JSON.parse(readFileSync('src/data/devices/public.json', 'utf8')).devices;
for (const f of readdirSync('src/content/devices').filter((f) => f.endsWith('.md'))) {
  const fm = yaml.load(readFileSync(`src/content/devices/${f}`, 'utf8').split(/^---$/m)[1]);
  if (!fm.cover) continue;
  const rec = catalog.find((d) => d.id === fm.device);
  if (!rec || !DRAW[fm.cover.kind]) throw new Error(`${f}: unknown device or cover kind`);
  DEVICES[f.replace(/\.md$/, '')] = { name: `${rec.vendor} ${rec.model}`, draw: () => DRAW[fm.cover.kind](fm.cover), lines: fm.cover.lines };
}

const cover = (d, og) => {
  const L = d.lines.map((t, i) => `<text x="660" y="${250 + i * 50}" font-family="Helvetica, Arial, sans-serif" font-size="27" fill="${i === d.lines.length - 1 ? C.acc : C.ink}">${esc(t)}</text>`).join('');
  return `<svg xmlns="http://www.w3.org/2000/svg" width="1200" height="630" viewBox="0 0 1200 630">
<rect width="1200" height="630" fill="${C.bg}"/>
<g stroke="${C.line}" stroke-width="1" opacity=".55">${Array.from({ length: 24 }, (_, i) => `<line x1="${i * 50}" y1="0" x2="${i * 50}" y2="630"/>`).join('')}${Array.from({ length: 13 }, (_, i) => `<line x1="0" y1="${i * 50}" x2="1200" y2="${i * 50}"/>`).join('')}</g>
<text x="64" y="${og ? 150 : 120}" font-family="Helvetica, Arial, sans-serif" font-size="${Math.min(og ? 58 : 52, Math.floor(1980 / d.name.length))}" font-weight="800" fill="${C.ink}">${esc(d.name)}</text>
<text x="64" y="${og ? 196 : 164}" font-family="Menlo, Courier, monospace" font-size="22" letter-spacing="3" fill="${C.muted}">SPECS · POWER · PORTS</text>
${d.draw()}
<line x1="630" y1="215" x2="630" y2="530" stroke="${C.acc}" stroke-width="3"/>
${L}
${og ? `<text x="64" y="80" font-family="Menlo, Courier, monospace" font-size="24" font-weight="700" letter-spacing="4" fill="${C.ink}">RACK<tspan fill="${C.acc}">DENSITY</tspan></text><text x="1136" y="595" text-anchor="end" font-family="Helvetica, Arial, sans-serif" font-size="22" fill="${C.muted}">rack-density.com/devices</text>` : ''}
</svg>`;
};

mkdirSync('public/devices/covers', { recursive: true }); mkdirSync('public/devices/og', { recursive: true });
for (const [slug, d] of Object.entries(DEVICES)) {
  writeFileSync(`public/devices/covers/${slug}.svg`, cover(d, false));
  await sharp(Buffer.from(cover(d, true))).png().toFile(`public/devices/og/${slug}.png`);
  console.log(`covers: ${slug}`);
}
