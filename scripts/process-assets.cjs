// Asset pipeline: logo transparency, can cutouts, background crops. Run: node scripts/process-assets.cjs
const sharp = require('sharp');
const path = require('path');
const SRC = path.join(__dirname, '..', 'assets-src');
const PUB = path.join(__dirname, '..', 'public');

async function logo() {
  // Logo sits on pure black. "Unmultiply" black: alpha from brightness, colours restored,
  // anything brighter than T stays fully opaque so the mark keeps its exact look.
  const { data, info } = await sharp(path.join(SRC, 'logo-master.webp')).raw().toBuffer({ resolveWithObject: true });
  const { width, height, channels } = info;
  const out = Buffer.alloc(width * height * 4);
  const T = 70, FLOOR = 10;
  for (let i = 0, j = 0; i < data.length; i += channels, j += 4) {
    const r = data[i], g = data[i + 1], b = data[i + 2];
    const m = Math.max(r, g, b);
    let a = m <= FLOOR ? 0 : Math.min(1, (m - FLOOR) / (T - FLOOR));
    if (a > 0 && a < 1) {
      out[j] = Math.min(255, r / a); out[j + 1] = Math.min(255, g / a); out[j + 2] = Math.min(255, b / a);
    } else { out[j] = r; out[j + 1] = g; out[j + 2] = b; }
    out[j + 3] = Math.round(a * 255);
  }
  const img = sharp(out, { raw: { width, height, channels: 4 } });
  const trimmed = await img.png().toBuffer();
  const t = await sharp(trimmed).trim({ threshold: 1 }).png().toBuffer({ resolveWithObject: true });
  await sharp(t.data).png({ compressionLevel: 9 }).toFile(path.join(PUB, 'brand', 'kavkaz-logo.png'));
  await sharp(t.data).webp({ quality: 92, alphaQuality: 100 }).toFile(path.join(PUB, 'brand', 'kavkaz-logo.webp'));
  await sharp(t.data).resize({ width: 480 }).webp({ quality: 90, alphaQuality: 100 }).toFile(path.join(PUB, 'brand', 'kavkaz-logo-480.webp'));
  console.log('logo', t.info.width, t.info.height);
  return t.data;
}

// Can volume: the line-up artwork prints "500 ml"; the cans are 250 ml. Only the first two digits
// change ("50" -> "25"): each is painted out with the can surface directly above/below it, then the new
// digit (DIN Condensed Bold, pre-rendered in assets-src/glyph-2.png / glyph-5.png) is drawn into exactly
// the same box in the can's own print colour. Nothing else on the can is touched; proportions are unchanged.
const DIGITS = [ // per can: [left, right] of the 1st and 2nd digit; all sit on rows 725–740
  [[109, 115], [118, 124]], [[266, 272], [275, 281]], [[421, 426], [430, 435]], [[572, 578], [581, 587]],
  [[725, 731], [734, 740]], [[877, 882], [885, 891]], [[1030, 1036], [1039, 1044]], [[1181, 1186], [1189, 1194]],
  [[1331, 1336], [1339, 1345]], [[1483, 1488], [1491, 1497]], [[1636, 1641], [1644, 1650]],
];
const DARK_PRINT = new Set([266]); // Zero Sugar is silver with black print
async function lineupSource() {
  const { data, info } = await sharp(path.join(SRC, 'cans-lineup.webp')).removeAlpha().raw().toBuffer({ resolveWithObject: true });
  const W = info.width, px = (x, y) => (y * W + x) * 3;
  const top = 725, bottom = 740, above = top - 3, below = bottom + 4;
  for (const [[l1, r1], [l2, r2]] of DIGITS) {
    const dark = DARK_PRINT.has(l1);
    // print colour: mean of the strongest print pixels in the untouched last "0"
    const cols = [];
    for (let x = r2 + 2; x <= r2 + 10; x++) for (let y = top; y <= bottom; y++) {
      const i = px(x, y), v = data[i] + data[i + 1] + data[i + 2];
      cols.push([v, data[i], data[i + 1], data[i + 2]]);
    }
    cols.sort((a, b) => (dark ? a[0] - b[0] : b[0] - a[0]));
    const k = 12, ink = [1, 2, 3].map((c) => cols.slice(0, k).reduce((s, v) => s + v[c], 0) / k);
    for (const [l, r, glyph] of [[l1, r1, 'glyph-2.png'], [l2, r2, 'glyph-5.png']]) {
      // 1) paint out the old digit: vertical interpolation between clean rows above and below
      for (let x = l - 1; x <= r + 1; x++) {
        const a = px(x, above), b = px(x, below);
        for (let y = above + 1; y < below; y++) {
          const t = (y - above) / (below - above), i = px(x, y);
          for (let c = 0; c < 3; c++) data[i + c] = Math.round(data[a + c] * (1 - t) + data[b + c] * t);
        }
      }
      // 2) draw the new digit into the same box (supersampled for clean anti-aliasing)
      const w = r - l + 1, h = bottom - top + 1;
      const mask = await sharp(path.join(SRC, glyph)).resize(w * 8, h * 8, { fit: 'fill' }).resize(w, h, { fit: 'fill', kernel: 'lanczos3' }).greyscale().raw().toBuffer();
      for (let y = 0; y < h; y++) for (let x = 0; x < w; x++) {
        const al = mask[y * w + x] / 255, i = px(l + x, top + y);
        for (let c = 0; c < 3; c++) data[i + c] = Math.round(data[i + c] * (1 - al) + ink[c] * al);
      }
    }
  }
  return sharp(data, { raw: { width: W, height: info.height, channels: 3 } }).png().toBuffer();
}

const CANS = [
  ['original', 52, 210], ['zero-sugar', 212, 362], ['ice', 365, 515], ['pomegranate', 518, 668],
  ['wild-berry', 670, 820], ['lemon-mint', 822, 972], ['black-cherry', 975, 1122], ['mango-passion-fruit', 1124, 1272],
  ['caucasus-herbs', 1276, 1425], ['peach', 1427, 1577], ['tarchun', 1580, 1730],
];
async function cans(lineup) {
  const top = 279, bottom = 768, h = bottom - top;
  for (const [slug, l, r] of CANS) {
    const w = r - l;
    const cap = 9, rad = 12;
    // can silhouette: rounded shoulders, elliptical rim at top and bottom
    const svg = `<svg width="${w}" height="${h}" xmlns="http://www.w3.org/2000/svg">
      <path d="M 3 ${cap + rad} Q 3 ${cap} ${rad + 3} ${cap - 2} Q ${w / 2} -2 ${w - rad - 3} ${cap - 2} Q ${w - 3} ${cap} ${w - 3} ${cap + rad}
               L ${w - 3} ${h - cap - 8} Q ${w / 2} ${h + 4} 3 ${h - cap - 8} Z" fill="#fff"/></svg>`;
    const mask = await sharp(Buffer.from(svg)).blur(0.6).png().toBuffer();
    const base = sharp(lineup).extract({ left: l, top, width: w, height: h }).ensureAlpha();
    const cut = await base.composite([{ input: mask, blend: 'dest-in' }]).png().toBuffer();
    for (const scale of [1, 2]) {
      const pipe = sharp(cut).resize({ width: w * scale, kernel: 'lanczos3' }).sharpen({ sigma: scale > 1 ? 0.8 : 0.3 });
      const suffix = scale === 1 ? '' : '@2x';
      await pipe.clone().webp({ quality: 88, alphaQuality: 100 }).toFile(path.join(PUB, 'products', `${slug}${suffix}.webp`));
      await pipe.clone().avif({ quality: 60 }).toFile(path.join(PUB, 'products', `${slug}${suffix}.avif`));
    }
  }
  console.log('cans', CANS.length);
}

async function backgrounds(lineup) {
  const L = lineup;
  const D = path.join(SRC, 'screendesign.webp');
  const jobs = [
    // [name, src, extract, outWidth]
    ['mountains-left', L, { left: 0, top: 40, width: 700, height: 250 }, 1800],
    ['mountains-right', L, { left: 1090, top: 40, width: 684, height: 250 }, 1800],
    ['hero-scene', D, { left: 420, top: 44, width: 410, height: 396 }, 1100],
    ['heritage-eagle', D, { left: 330, top: 998, width: 498, height: 152 }, 1800],
    ['sport', D, { left: 0, top: 1156, width: 290, height: 127 }, 900],
    // boxer face + glove only: stops above the baked-in 'SPORT & PERFORMANCE' label
    ['sport-tile', D, { left: 95, top: 1156, width: 150, height: 82 }, 900],
    ['lifestyle', D, { left: 260, top: 1153, width: 330, height: 130 }, 900],
    ['nature', D, { left: 560, top: 1153, width: 268, height: 130 }, 900],
    ['mountains-mobile', D, { left: 836, top: 870, width: 188, height: 130 }, 900],
    ['mindset', D, { left: 0, top: 790, width: 330, height: 204 }, 1000],
    ['ice-can-closeup', D, { left: 0, top: 1288, width: 330, height: 100 }, 1200],
    ['lineup-full', L, { left: 0, top: 0, width: 1774, height: 887 }, 1774],
    // Performance section photos (supplied by the client).
    // Arena: cropped below the scoreboard so no third-party sponsor signage is shown.
    ['perf-arena', path.join(SRC, 'perf-arena.jpg'), { left: 291, top: 445, width: 1418, height: 886 }, 1400],
    ['perf-road', path.join(SRC, 'perf-road.jpg'), { left: 0, top: 255, width: 1396, height: 1745 }, 900],
    ['perf-village', path.join(SRC, 'perf-village.jpg'), { left: 0, top: 200, width: 1333, height: 1666 }, 900],
  ];
  for (const [name, src, ex, ow] of jobs) {
    const p = sharp(src).extract(ex).resize({ width: ow, kernel: 'lanczos3' }).modulate({ saturation: 1.02 });
    await p.clone().webp({ quality: 80 }).toFile(path.join(PUB, 'images', `${name}.webp`));
    await p.clone().avif({ quality: 50 }).toFile(path.join(PUB, 'images', `${name}.avif`));
  }
  console.log('backgrounds', jobs.length);
}

async function social(logoBuf, lineup) {
  // OG image 1200x630: lineup background + logo
  const bg = await sharp(lineup).resize(1200, 630, { fit: 'cover' }).jpeg().toBuffer();
  await sharp(bg).jpeg({ quality: 85 }).toFile(path.join(PUB, 'og-image.jpg'));
  // favicon: eagle mark area from transparent logo (top part)
  const meta = await sharp(logoBuf).metadata();
  const mark = await sharp(logoBuf).extract({ left: Math.round(meta.width * 0.2), top: 0, width: Math.round(meta.width * 0.6), height: Math.round(meta.height * 0.5) }).trim({ threshold: 1 }).png().toBuffer();
  const sq = await sharp(mark).resize(180, 180, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } }).png().toBuffer();
  await sharp({ create: { width: 180, height: 180, channels: 4, background: '#080F14' } }).composite([{ input: sq }]).png().toFile(path.join(PUB, 'apple-touch-icon.png'));
  await sharp(sq).resize(64, 64).png().toFile(path.join(PUB, 'favicon.png'));
}

(async () => { const lb = await logo(); const lu = await lineupSource(); await cans(lu); await backgrounds(lu); await social(lb, lu); })();
