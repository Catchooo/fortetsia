/**
 * Генерує ТИМЧАСОВІ зображення-плейсхолдери (абстрактна графіка, не фотографії).
 * Вони потрібні, доки немає реальних фото комплексу.
 *
 * Запуск:  npm run placeholders
 * Заміна:  покладіть справжнє фото в public/images/real/ і змініть запис у
 *          src/data/images.ts (src + placeholder: false).
 */
import sharp from 'sharp'
import { mkdirSync } from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..')
const outDir = path.join(root, 'public/images/placeholders')
mkdirSync(outDir, { recursive: true })

const GOLD = '#D6B36A'

function rng(seed) {
  let a = seed >>> 0
  return () => {
    a |= 0
    a = (a + 0x6d2b79f5) | 0
    let t = Math.imul(a ^ (a >>> 15), 1 | a)
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296
  }
}

const rect = (x, y, w, h, fill, op = 1, rx = 0) =>
  `<rect x="${x.toFixed(1)}" y="${y.toFixed(1)}" width="${w.toFixed(1)}" height="${h.toFixed(1)}" rx="${rx}" fill="${fill}" fill-opacity="${op}"/>`
const circle = (cx, cy, r, fill, op = 1) =>
  `<circle cx="${cx.toFixed(1)}" cy="${cy.toFixed(1)}" r="${r.toFixed(1)}" fill="${fill}" fill-opacity="${op}"/>`
const line = (x1, y1, x2, y2, stroke, sw = 1, op = 1) =>
  `<line x1="${x1.toFixed(1)}" y1="${y1.toFixed(1)}" x2="${x2.toFixed(1)}" y2="${y2.toFixed(1)}" stroke="${stroke}" stroke-width="${sw}" stroke-opacity="${op}"/>`

/* ---------- мотиви ---------- */

function facade(w, h, r) {
  let s = ''
  const left = w * 0.1
  const right = w * 0.9
  const top = h * 0.4
  const bottom = h * 0.88
  s += rect(0, bottom, w, h - bottom, '#0b0c0f', 1)
  s += `<ellipse cx="${w / 2}" cy="${bottom}" rx="${w * 0.45}" ry="${h * 0.08}" fill="url(#glow)"/>`
  s += rect(left, top, right - left, bottom - top, '#16181d', 1)
  // зубці
  const mw = w * 0.028
  for (let x = left; x < right - mw; x += mw * 2) s += rect(x, top - h * 0.035, mw, h * 0.035, '#16181d')
  // вікна
  const cols = 16
  const rows = 4
  const gx = (right - left) / cols
  const gy = (bottom - top - h * 0.1) / rows
  for (let i = 0; i < cols; i++) {
    for (let j = 0; j < rows; j++) {
      const lit = r() > 0.55
      s += rect(left + i * gx + gx * 0.22, top + h * 0.03 + j * gy + gy * 0.15, gx * 0.56, gy * 0.6, lit ? GOLD : '#ffffff', lit ? 0.75 : 0.06, 2)
    }
  }
  // вхід
  const gw = w * 0.1
  s += rect(w / 2 - gw / 2, bottom - h * 0.16, gw, h * 0.16, GOLD, 0.9, 0)
  s += `<ellipse cx="${w / 2}" cy="${bottom - h * 0.16}" rx="${gw / 2}" ry="${gw / 2.6}" fill="${GOLD}" fill-opacity=".9"/>`
  s += `<ellipse cx="${w / 2}" cy="${bottom}" rx="${gw * 1.6}" ry="${h * 0.02}" fill="${GOLD}" fill-opacity=".25"/>`
  return s
}

function shelves(w, h, r) {
  let s = ''
  const colors = ['#8c5a3c', '#6f7f5a', '#b08d57', '#5b6475', '#9a4f4f', '#d6b36a']
  for (let i = 0; i < 6; i++) s += rect(w * (0.06 + i * 0.16), 0, w * 0.1, h * 0.03, '#fff', 0.35, 4)
  const rows = 5
  for (let j = 0; j < rows; j++) {
    const y = h * (0.16 + j * 0.16)
    let x = w * 0.04
    while (x < w * 0.96) {
      const bw = w * (0.015 + r() * 0.03)
      const bh = h * (0.05 + r() * 0.06)
      s += rect(x, y - bh, bw, bh, colors[Math.floor(r() * colors.length)], 0.5 + r() * 0.25, 2)
      x += bw + w * 0.004
    }
    s += rect(0, y, w, h * 0.012, '#ffffff', 0.12)
  }
  s += `<rect width="${w}" height="${h}" fill="url(#aisle)"/>`
  return s
}

function blueprint(w, h, r) {
  let s = ''
  const step = Math.round(Math.min(w, h) / 14)
  for (let x = 0; x < w; x += step) s += line(x, 0, x, h, '#ffffff', 1, 0.045)
  for (let y = 0; y < h; y += step) s += line(0, y, w, y, '#ffffff', 1, 0.045)
  // ферма
  const top = h * 0.3
  const bot = h * 0.52
  s += line(w * 0.05, top, w * 0.95, top, GOLD, 4, 0.7)
  s += line(w * 0.05, bot, w * 0.95, bot, GOLD, 4, 0.7)
  const n = 12
  for (let i = 0; i < n; i++) {
    const x1 = w * (0.05 + (0.9 / n) * i)
    const x2 = w * (0.05 + (0.9 / n) * (i + 1))
    s += line(x1, i % 2 ? top : bot, x2, i % 2 ? bot : top, GOLD, 2, 0.45)
  }
  // колони
  for (let i = 0; i < 4; i++) s += rect(w * (0.14 + i * 0.24), bot, w * 0.012, h * 0.4, '#ffffff', 0.18)
  // розмірні лінії
  const dy = h * 0.8
  s += line(w * 0.14, dy, w * 0.86, dy, GOLD, 1.5, 0.8)
  for (const x of [0.14, 0.38, 0.62, 0.86]) s += line(w * x, dy - 12, w * x, dy + 12, GOLD, 1.5, 0.8)
  for (let i = 0; i < 6; i++) s += circle(w * (0.1 + r() * 0.8), h * (0.62 + r() * 0.3), 3 + r() * 5, GOLD, 0.15)
  return s
}

function hall(w, h, r) {
  let s = ''
  const n = 6
  for (let i = 0; i < n; i++) {
    const cx = w * ((i + 0.5) / n)
    const aw = (w / n) * 0.62
    s += `<path d="M${cx - aw / 2} ${h * 0.7} V${h * 0.38} A${aw / 2} ${aw / 2} 0 0 1 ${cx + aw / 2} ${h * 0.38} V${h * 0.7} Z" fill="#ffffff" fill-opacity=".05" stroke="${GOLD}" stroke-opacity=".25"/>`
    s += `<path d="M${cx - aw / 2 + 12} ${h * 0.7} V${h * 0.4} A${aw / 2 - 12} ${aw / 2 - 12} 0 0 1 ${cx + aw / 2 - 12} ${h * 0.4} V${h * 0.7} Z" fill="url(#glow)" fill-opacity=".5"/>`
  }
  for (let i = 0; i < 7; i++) {
    const x = w * ((i + 0.5) / 7)
    const len = h * (0.12 + r() * 0.1)
    s += line(x, 0, x, len, '#ffffff', 1.2, 0.35)
    s += circle(x, len + 14, 34, GOLD, 0.2)
    s += circle(x, len + 14, 12, '#fff3d0', 0.95)
  }
  s += rect(0, h * 0.7, w, h * 0.3, '#08090b', 0.7)
  for (let i = 0; i < 4; i++) {
    const cx = w * (0.14 + i * 0.24)
    s += `<ellipse cx="${cx}" cy="${h * 0.84}" rx="${w * 0.08}" ry="${h * 0.035}" fill="${GOLD}" fill-opacity=".16"/>`
    s += `<ellipse cx="${cx}" cy="${h * 0.835}" rx="${w * 0.06}" ry="${h * 0.022}" fill="#ffffff" fill-opacity=".08"/>`
  }
  return s
}

function terrace(w, h, r) {
  let s = ''
  for (let i = 0; i < 10; i++) s += `<g filter="url(#blur)">${circle(w * r(), h * (0.15 + r() * 0.5), 20 + r() * 50, GOLD, 0.12 + r() * 0.12)}</g>`
  s += rect(0, h * 0.08, w, h * 0.025, '#0a0b0d', 0.9)
  s += rect(0, h * 0.2, w, h * 0.02, '#0a0b0d', 0.8)
  for (const x of [0.05, 0.5, 0.95]) s += rect(w * x - w * 0.008, h * 0.08, w * 0.016, h * 0.7, '#0a0b0d', 0.9)
  for (let k = 0; k < 3; k++) {
    const y0 = h * (0.2 + k * 0.1)
    const sag = h * 0.08
    s += `<path d="M0 ${y0} Q${w / 2} ${y0 + sag * 2} ${w} ${y0}" fill="none" stroke="#ffffff" stroke-opacity=".25"/>`
    for (let i = 1; i < 18; i++) {
      const t = i / 18
      const x = w * t
      const y = (1 - t) * (1 - t) * y0 + 2 * (1 - t) * t * (y0 + sag * 2) + t * t * y0
      s += circle(x, y + 8, 14, GOLD, 0.25)
      s += circle(x, y + 8, 4.5, '#fff3d0', 0.95)
    }
  }
  s += rect(0, h * 0.78, w, h * 0.22, '#08090b', 0.75)
  for (let i = 0; i < 9; i++) s += line(w * (i / 8), h * 0.78, w * (0.5 + (i / 8 - 0.5) * 2.2), h, '#ffffff', 1, 0.06)
  return s
}

function corridor(w, h, r) {
  let s = ''
  const vx = w / 2
  const vy = h * 0.46
  const iw = w * 0.14
  const ih = h * 0.2
  s += `<polygon points="0,0 ${w},0 ${vx + iw},${vy - ih} ${vx - iw},${vy - ih}" fill="#ffffff" fill-opacity=".05"/>`
  s += `<polygon points="0,${h} ${w},${h} ${vx + iw},${vy + ih} ${vx - iw},${vy + ih}" fill="#000000" fill-opacity=".35"/>`
  s += rect(vx - iw, vy - ih, iw * 2, ih * 2, GOLD, 0.35)
  for (let i = 0; i < 5; i++) {
    const t = i / 5
    const x1 = vx - iw - (vx - iw) * (1 - t) ** 1.6 * 0.9
    const x2 = vx + iw + (w - vx - iw) * (1 - t) ** 1.6 * 0.9
    const dh = h * (0.32 - t * 0.2)
    const dw = w * (0.06 - t * 0.035)
    const dy = vy - dh * 0.35
    s += rect(x1 + 6, dy, dw, dh, '#ffffff', 0.07 + t * 0.03, 3)
    s += rect(x2 - dw - 6, dy, dw, dh, '#ffffff', 0.07 + t * 0.03, 3)
    s += `<ellipse cx="${vx}" cy="${h * 0.04 + t * (vy - ih - h * 0.04) * 0.8}" rx="${w * (0.07 - t * 0.04)}" ry="${h * (0.018 - t * 0.01)}" fill="#fff3d0" fill-opacity=".8"/>`
  }
  s += `<ellipse cx="${vx}" cy="${vy}" rx="${w * 0.25}" ry="${h * 0.22}" fill="url(#glow)"/>`
  return s
}

function bakery(w, h, r) {
  let s = ''
  const cx = w / 2
  const aw = w * 0.34
  s += `<path d="M${cx - aw / 2} ${h * 0.78} V${h * 0.4} A${aw / 2} ${aw / 2} 0 0 1 ${cx + aw / 2} ${h * 0.4} V${h * 0.78} Z" fill="#000" fill-opacity=".45" stroke="${GOLD}" stroke-opacity=".4" stroke-width="3"/>`
  s += `<path d="M${cx - aw / 2 + 24} ${h * 0.78} V${h * 0.42} A${aw / 2 - 24} ${aw / 2 - 24} 0 0 1 ${cx + aw / 2 - 24} ${h * 0.42} V${h * 0.78} Z" fill="url(#glow)"/>`
  for (let j = 0; j < 3; j++) {
    const y = h * (0.55 + j * 0.07)
    s += rect(cx - aw / 2 + 24, y + 14, aw - 48, 4, '#fff', 0.15)
    let x = cx - aw / 2 + 40
    while (true) {
      const lw = w * (0.018 + r() * 0.02)
      if (x + lw * 2 > cx + aw / 2 - 40) break
      s +=`<ellipse cx="${x + lw}" cy="${y}" rx="${lw}" ry="${h * 0.018}" fill="#c58a4d" fill-opacity=".85"/>`
      x += lw * 2.3
    }
  }
  for (let i = 0; i < 24; i++) s += circle(w * r(), h * r(), 2 + r() * 4, '#ffffff', 0.08 + r() * 0.12)
  s += rect(0, h * 0.78, w, h * 0.22, '#0c0a08', 0.75)
  return s
}

function bokeh(w, h, r) {
  let s = ''
  for (let i = 0; i < 26; i++) s += `<g filter="url(#blur)">${circle(w * r(), h * r(), 20 + r() * 90, r() > 0.25 ? GOLD : '#ffffff', 0.08 + r() * 0.2)}</g>`
  s += `<ellipse cx="${w * 0.5}" cy="${h * 0.6}" rx="${w * 0.4}" ry="${h * 0.3}" fill="url(#glow)"/>`
  return s
}

const motifs = { facade, shelves, blueprint, hall, terrace, corridor, bakery, bokeh }

const palettes = {
  facade: ['#1b2230', '#0d0f13'],
  shelves: ['#2b2a26', '#121316'],
  blueprint: ['#161b25', '#0d0f14'],
  hall: ['#2c2118', '#0e0d0c'],
  terrace: ['#16241f', '#0b0f0e'],
  corridor: ['#2a2623', '#0f0f11'],
  bakery: ['#3a2616', '#15100c'],
  bokeh: ['#241e18', '#0e0e10'],
}

/* ---------- маніфест: ім'я, ширина, висота, мотив, seed ---------- */
export const manifest = [
  ['hero-facade', 1920, 1080, 'facade', 1],
  ['about-main', 1200, 1500, 'facade', 2],
  ['about-detail', 900, 700, 'bokeh', 3],

  ['supermarket-1', 1600, 1200, 'shelves', 4],
  ['supermarket-2', 1000, 1400, 'shelves', 5],
  ['supermarket-3', 1600, 1000, 'shelves', 6],

  ['build-1', 1600, 1200, 'blueprint', 7],
  ['build-2', 1000, 1400, 'blueprint', 8],
  ['build-3', 1600, 1000, 'blueprint', 9],

  ['restaurant-hero', 1920, 1080, 'hall', 10],
  ['restaurant-hall-1', 1600, 1066, 'hall', 11],
  ['restaurant-hall-2', 1000, 1400, 'hall', 12],
  ['restaurant-hall-3', 1600, 1000, 'hall', 13],
  ['restaurant-terrace-1', 1600, 1066, 'terrace', 14],
  ['restaurant-terrace-2', 1000, 1400, 'terrace', 15],
  ['restaurant-atmosphere', 1400, 1000, 'bokeh', 16],
  ['restaurant-interior-1', 1200, 1200, 'hall', 17],
  ['restaurant-interior-2', 1000, 1400, 'bokeh', 18],

  ['hotel-1', 1600, 1200, 'corridor', 19],
  ['hotel-2', 1000, 1400, 'corridor', 20],
  ['hotel-3', 1600, 1000, 'corridor', 21],

  ['bakery-1', 1600, 1200, 'bakery', 22],
  ['bakery-2', 1000, 1400, 'bakery', 23],
  ['bakery-3', 1200, 1200, 'bakery', 24],
]

function buildSvg(w, h, motif, seed) {
  const [top, bottom] = palettes[motif]
  const r = rng(seed * 7919)
  const body = motifs[motif](w, h, r)
  return `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}">
<defs>
  <linearGradient id="bg" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="${top}"/><stop offset="1" stop-color="${bottom}"/></linearGradient>
  <radialGradient id="glow" cx="50%" cy="55%" r="60%"><stop offset="0" stop-color="${GOLD}" stop-opacity=".42"/><stop offset="1" stop-color="${GOLD}" stop-opacity="0"/></radialGradient>
  <radialGradient id="vig" cx="50%" cy="50%" r="75%"><stop offset=".55" stop-color="#000" stop-opacity="0"/><stop offset="1" stop-color="#000" stop-opacity=".62"/></radialGradient>
  <linearGradient id="aisle" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#000" stop-opacity=".1"/><stop offset=".5" stop-color="#000" stop-opacity=".45"/><stop offset="1" stop-color="#000" stop-opacity=".1"/></linearGradient>
  <filter id="blur"><feGaussianBlur stdDeviation="${Math.round(Math.max(w, h) / 90)}"/></filter>
  <filter id="grain"><feTurbulence type="fractalNoise" baseFrequency=".85" numOctaves="2" seed="5"/><feColorMatrix values="0 0 0 0 1  0 0 0 0 1  0 0 0 0 1  0 0 0 .08 0"/></filter>
</defs>
<rect width="${w}" height="${h}" fill="url(#bg)"/>
${body}
<rect width="${w}" height="${h}" fill="url(#vig)"/>
<rect width="${w}" height="${h}" filter="url(#grain)"/>
</svg>`
}

async function main() {
  for (const [name, w, h, motif, seed] of manifest) {
    const svg = buildSvg(w, h, motif, seed)
    await sharp(Buffer.from(svg)).jpeg({ quality: 70, mozjpeg: true }).toFile(path.join(outDir, `${name}.jpg`))
    console.log('✓', name)
  }
  // Open Graph (1200×630) — у корінь public/
  const og = buildSvg(1200, 630, 'facade', 99)
  await sharp(Buffer.from(og)).jpeg({ quality: 78, mozjpeg: true }).toFile(path.join(root, 'public/og-image.jpg'))
  console.log('✓ og-image')
}

if (process.argv[1] === fileURLToPath(import.meta.url)) main()
