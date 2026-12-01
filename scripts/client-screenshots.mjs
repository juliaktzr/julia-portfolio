// Screenshots the top of each client site for the Client work card.
// Run with `npm run clients`. Needs Playwright's Chromium: `npx playwright install chromium`.
// Captures 1280x800 at 2x, then downsizes to 1200px wide and encodes WebP in the browser,
// so no image library is needed.
import { chromium } from 'playwright'
import { writeFileSync } from 'node:fs'
import { dirname, resolve } from 'node:path'
import { fileURLToPath } from 'node:url'

const here = dirname(fileURLToPath(import.meta.url))
const sites = [
  { url: 'https://www.averyzenz.com', out: 'client-avery.webp' },
  { url: 'https://www.jordynacambeiro.com', out: 'client-jordyn.webp' },
]
const WIDTH = 1200
const QUALITY = 0.86

/** Waits until the page's visible text stops changing, so count-up numbers have landed. */
async function settle(page) {
  let last = ''
  let stableSince = Date.now()
  const deadline = Date.now() + 15000
  while (Date.now() < deadline) {
    const text = await page.evaluate(() => document.body.innerText)
    if (text !== last) {
      last = text
      stableSince = Date.now()
    } else if (Date.now() - stableSince > 1500) {
      return
    }
    await page.waitForTimeout(250)
  }
}

const browser = await chromium.launch()
try {
  for (const site of sites) {
    const page = await browser.newPage({ viewport: { width: 1280, height: 800 }, deviceScaleFactor: 2 })
    await page.goto(site.url, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    // Nudge scroll-triggered counters and reveals, then return to the top.
    await page.evaluate(() => window.scrollTo(0, 200))
    await page.waitForTimeout(300)
    await page.evaluate(() => window.scrollTo(0, 0))
    await settle(page)
    await page.waitForTimeout(1000)
    const png = await page.screenshot({ type: 'png' })
    await page.close()

    const encoder = await browser.newPage()
    const dataUrl = await encoder.evaluate(
      async ({ b64, width, quality }) => {
        const img = new Image()
        img.src = `data:image/png;base64,${b64}`
        await img.decode()
        const canvas = document.createElement('canvas')
        canvas.width = width
        canvas.height = Math.round((img.height * width) / img.width)
        const ctx = canvas.getContext('2d')
        ctx.imageSmoothingQuality = 'high'
        ctx.drawImage(img, 0, 0, canvas.width, canvas.height)
        return canvas.toDataURL('image/webp', quality)
      },
      { b64: png.toString('base64'), width: WIDTH, quality: QUALITY },
    )
    await encoder.close()
    const target = resolve(here, '../public/work', site.out)
    writeFileSync(target, Buffer.from(dataUrl.split(',')[1], 'base64'))
    console.log(`Wrote ${target}`)
  }
} finally {
  await browser.close()
}
