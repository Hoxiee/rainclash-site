import { readFile } from 'node:fs/promises'
import { fileURLToPath } from 'node:url'
import { chromium } from '@playwright/test'

const assets = new URL('../public/', import.meta.url)
const data = async (path, mime) => `data:${mime};base64,${(await readFile(new URL(path, assets))).toString('base64')}`
const [display, body, logo, screen] = await Promise.all([
  data('assets/fonts/unbounded-latin.woff2', 'font/woff2'),
  data('assets/fonts/onest-latin.woff2', 'font/woff2'),
  data('favicon.svg', 'image/svg+xml'),
  data('assets/screens/desktop-dashboard-dark.webp', 'image/webp'),
])
const browser = await chromium.launch({ headless: true })
try {
  const page = await browser.newPage({ viewport: { width: 1200, height: 630 }, deviceScaleFactor: 1 })
  await page.setContent(`<!doctype html><html lang="en"><meta charset="utf-8"><title>RainClash social preview</title><style>
    @font-face { font-family: Display; src: url('${display}'); font-weight: 100 900; }
    @font-face { font-family: Body; src: url('${body}'); font-weight: 100 900; }
    * { box-sizing: border-box; }
    body { margin: 0; width: 1200px; height: 630px; overflow: hidden; color: #f1eee8; background: radial-gradient(ellipse at 90% 15%, #302243, transparent 65%), #0c0b15; font-family: Body; }
    .frame { position: absolute; inset: 24px; border: 1px solid #ffffff20; border-radius: 32px; }
    header { position: absolute; top: 56px; left: 60px; display: flex; align-items: center; gap: 14px; }
    header img { width: 46px; height: 46px; }
    header span { font: 650 32px Display; }
    .domain { position: absolute; top: 66px; right: 62px; color: #d3c8ef; font-size: 22px; }
    h1 { position: absolute; top: 146px; left: 60px; margin: 0; font: 650 68px/1.14 Display; letter-spacing: -3px; }
    h1 span { color: #baacff; }
    .features { position: absolute; top: 337px; left: 62px; margin: 0; font-size: 27px; line-height: 1.55; }
    .features b { color: #d9b1ee; font-weight: 500; }
    .free { position: absolute; left: 62px; bottom: 94px; color: #d3c8ef; font-size: 22px; }
    .platforms { position: absolute; left: 62px; bottom: 50px; color: #a9a2b8; font-size: 21px; }
    .screen { position: absolute; width: 775px; top: 150px; left: 650px; transform: rotate(-5deg); filter: drop-shadow(0 25px 40px #0008); }
  </style><div class="frame"></div><img class="screen" src="${screen}" alt="RainClash desktop dashboard">
  <header><img src="${logo}" alt=""><span>RainClash</span></header><span class="domain">rainclash.app</span>
  <h1>mihomo for<br><span>everyone.</span></h1>
  <p class="features"><b>Xray compatibility.</b><br>Subscriptions converted in the app.</p>
  <div class="free">Free · Open source · No ads</div>
  <div class="platforms">Android · Windows · macOS · Linux</div></html>`)
  await page.evaluate(() => document.fonts.ready)
  await page.locator('.screen').evaluate(image => image.decode())
  await page.screenshot({ path: fileURLToPath(new URL('assets/img/og-rainclash.png', assets)) })
} finally {
  await browser.close()
}
