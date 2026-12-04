// Draws the 1200x630 link-preview images: one per inner page into public/images/share/, and the
// home page card at public/images/og-card.png.
//
// Not part of `npm run build`: the images are committed, so re-run this only when the wording below
// or the portrait changes. It needs puppeteer-core and a local Chrome or Edge:
//
//   npm install --no-save puppeteer-core
//   CHROME="C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe" node scripts/share-cards.mjs
//
// Then keep the og:image alt text in each HTML file in step with the `alt` fields here.
import { mkdirSync, mkdtempSync, writeFileSync } from 'node:fs';
import { tmpdir } from 'node:os';
import { pathToFileURL } from 'node:url';
import { join, resolve } from 'node:path';
import puppeteer from 'puppeteer-core';

const chrome = process.env.CHROME;
if (!chrome) throw new Error('Set CHROME to the path of a Chrome or Edge executable');

const file = (p) => pathToFileURL(resolve(p)).href;
const fonts = {
  display: file('node_modules/@fontsource-variable/newsreader/files/newsreader-latin-wght-normal.woff2'),
  sans: file('node_modules/@fontsource-variable/source-sans-3/files/source-sans-3-latin-wght-normal.woff2'),
};
const portrait = file('src/files/Photograph - Oluwatomisin Isogun.jpg');

// `visual` is either 'portrait' or a figure from public/images/figures.
const cards = [
  {
    name: 'home',
    out: 'public/images/og-card.png',
    title: 'Home',
    lines: 'Oluwatomisin<br>Isogun',
    text: 'Computer science graduate and researcher working on TinyML, computer vision and time-series modelling.',
    visual: 'portrait',
  },
  {
    name: 'about',
    title: 'About',
    lines: 'About',
    text: 'Background, research interests and what comes next.',
    visual: 'portrait',
  },
  {
    name: 'results',
    title: 'Results',
    lines: 'Results',
    text: 'Figures and tables from a published paper and a thesis manuscript.',
    visual: 'speed-estimation-output.jpg',
  },
  {
    name: 'research',
    title: 'Research',
    lines: 'Research',
    text: 'From computer-vision speed estimation to TinyML deployment fidelity.',
    visual: 'tinyml-architecture.jpg',
  },
  {
    name: 'publications',
    title: 'Publications',
    lines: 'Publications',
    text: 'Peer-reviewed work on value-aware TinyML for environmental monitoring, with open code.',
    visual: 'tinyml-communication.jpg',
  },
  {
    name: 'teaching',
    title: 'Teaching and service',
    lines: 'Teaching and<br>service',
    text: 'Tutoring, mentoring and student leadership.',
    visual: 'portrait',
  },
  {
    name: 'cv',
    title: 'CV',
    lines: 'CV',
    text: 'Education, honours, certifications and skills.',
    visual: 'portrait',
  },
  {
    name: 'contact',
    title: 'Contact',
    lines: 'Contact',
    text: 'Open to thesis-based MSc programmes and to PhD programmes.',
    visual: 'portrait',
  },
];

function html(card) {
  const visual =
    card.visual === 'portrait'
      ? `<div class="portrait"><img src="${portrait}"></div>`
      : `<div class="figure"><img src="${file(`public/images/figures/${card.visual}`)}"></div>`;
  return `<!doctype html><html><head><meta charset="utf-8"><style>
@font-face{font-family:'Newsreader';src:url('${fonts.display}') format('woff2');font-weight:200 800;}
@font-face{font-family:'Source Sans 3';src:url('${fonts.sans}') format('woff2');font-weight:200 900;}
*{box-sizing:border-box}
html,body{margin:0;width:1200px;height:630px;overflow:hidden}
body{background:#f7f9fc;color:#0e1626;font-family:'Source Sans 3',sans-serif;position:relative}
.accent{position:absolute;left:0;top:0;bottom:0;width:14px;background:#1f46d8}
.text{position:absolute;left:92px;top:0;bottom:0;width:600px;display:flex;flex-direction:column;justify-content:center}
.kicker{font-family:'Newsreader';font-size:32px;color:#1f46d8;font-weight:700;margin-bottom:26px}
.title{font-family:'Newsreader';font-weight:700;font-size:100px;line-height:.98;letter-spacing:-.035em;margin:0 0 34px}
.tag{font-size:32px;line-height:1.4;color:#4d5a72;margin:0;max-width:560px}
.url{position:absolute;left:92px;bottom:46px;font-size:22px;color:#4d5a72}
.portrait{position:absolute;right:92px;top:115px;width:400px;height:400px;overflow:hidden;border-radius:32px;background:#e9eefa}
.portrait img{width:100%;height:100%;object-fit:cover;object-position:50% 15%}
.figure{position:absolute;right:70px;top:50%;width:440px;transform:translateY(-50%);padding:14px;border:1px solid #0e1626;background:#fff}
.figure img{display:block;width:100%;height:auto}
.home .title{font-size:86px}
</style></head><body class="${card.name}">
<div class="accent"></div>
<div class="text">
  <div class="kicker">${card.name === 'home' ? 'Research website' : 'Oluwatomisin Isogun'}</div>
  <h1 class="title">${card.lines}</h1>
  <p class="tag">${card.text}</p>
</div>
<div class="url">academic-portfolio.isogunlabs.com</div>
${visual}
</body></html>`;
}

mkdirSync('public/images/share', { recursive: true });
// The card is opened from a real file: a page made with setContent may not load local images.
const temp = mkdtempSync(join(tmpdir(), 'share-cards-'));
const browser = await puppeteer.launch({ executablePath: chrome, headless: 'new', args: ['--allow-file-access-from-files'] });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });

for (const card of cards) {
  const source = join(temp, `${card.name}.html`);
  writeFileSync(source, html(card));
  await page.goto(pathToFileURL(source).href, { waitUntil: 'networkidle0' });
  await page.evaluate(() => document.fonts.ready);
  const out = card.out ?? `public/images/share/${card.name}.png`;
  await page.screenshot({ path: out, type: 'png', clip: { x: 0, y: 0, width: 1200, height: 630 } });
  console.log('wrote', out);
}
await browser.close();
