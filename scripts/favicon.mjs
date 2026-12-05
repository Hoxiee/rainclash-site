import { readFile, writeFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

// Google paints transparent icons white and does read the SVG, so the shared icon is an
// opaque padded tile: the bare glyph stays the brand source for the social card.
const assets = new URL('../public/', import.meta.url)
const glyph = await readFile(new URL('favicon.svg', assets), 'utf8')
const inner = glyph.slice(glyph.indexOf('>') + 1, glyph.lastIndexOf('</svg>'))
const tile = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="-166 -166 332 332"><defs><radialGradient id="tile" cx="0.9" cy="0.15" r="1"><stop offset="0" stop-color="#302243"/><stop offset="0.65" stop-color="#0c0b15"/></radialGradient></defs><rect x="-166" y="-166" width="332" height="332" fill="url(#tile)"/><g transform="scale(0.74)">${inner}</g></svg>`
await writeFile(fileURLToPath(new URL('favicon-tile.svg', assets)), `${tile}\n`)

const sizes = [16, 32, 48, 192]
const rendered = new Map()
const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 })
  for (const size of sizes) {
    await page.setViewportSize({ width: size, height: size })
    await page.setContent(`<!doctype html><style>html,body{margin:0;width:100%;height:100%;overflow:hidden;background:#0c0b15}img{display:block;width:100%;height:100%}</style><img alt="" src="data:image/svg+xml;base64,${Buffer.from(tile).toString('base64')}">`)
    await page.locator('img').evaluate(image => image.decode())
    rendered.set(size, await page.screenshot())
  }
} finally {
  await browser.close()
}

await writeFile(fileURLToPath(new URL('favicon-192.png', assets)), rendered.get(192))

const icoSizes = [16, 32, 48]
const header = Buffer.alloc(6)
header.writeUInt16LE(1, 2)
header.writeUInt16LE(icoSizes.length, 4)
let offset = 6 + icoSizes.length * 16
const directory = icoSizes.map(size => {
  const png = rendered.get(size)
  const entry = Buffer.alloc(16)
  entry.writeUInt8(size, 0)
  entry.writeUInt8(size, 1)
  entry.writeUInt16LE(1, 4)
  entry.writeUInt16LE(32, 6)
  entry.writeUInt32LE(png.length, 8)
  entry.writeUInt32LE(offset, 12)
  offset += png.length
  return entry
})
await writeFile(fileURLToPath(new URL('favicon.ico', assets)), Buffer.concat([header, ...directory, ...icoSizes.map(size => rendered.get(size))]))
