// Prints every link-preview card (public/og/<lang>/...jpg), the favicon and the touch icon.
// Run with `npm run og` after changing a plate; the results are committed, so builds never need a browser.
// Uses the locally installed Google Chrome; set OG_BROWSER_CHANNEL (e.g. msedge) to use another.
import { createReadStream } from 'node:fs'
import { mkdir, readFile, stat, writeFile } from 'node:fs/promises'
import { createServer } from 'node:http'
import { dirname, extname, join, normalize } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'
import { chromium } from '@playwright/test'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const publicDir = join(root, 'public')
const server = await import(pathToFileURL(join(root, 'dist-server', 'entry-server.js')).href)
const { ogCards, faviconSvg, touchIconHtml } = server

// The built stylesheet carries the fonts and the theme's CSS variables the cards use.
const stylesheet = (await readFile(join(dist, 'index.html'), 'utf8')).match(/href="(\/assets\/index-[^"]+\.css)"/)?.[1]
if (!stylesheet) throw new Error('No stylesheet in dist/index.html; run npm run build:local first.')

const documentFor = body => `<!doctype html><html><head><meta charset="utf-8"><link rel="stylesheet" href="${stylesheet}">
<style>html,body{margin:0;padding:0;background:transparent}</style></head><body>${body}</body></html>`

const TYPES = { '.css': 'text/css', '.js': 'text/javascript', '.woff2': 'font/woff2', '.woff': 'font/woff', '.svg': 'image/svg+xml' }
let current = ''
const http = createServer(async (request, response) => {
  const path = decodeURIComponent(new URL(request.url, 'http://x').pathname)
  if (path === '/card') {
    response.writeHead(200, { 'content-type': 'text/html; charset=utf-8' }).end(current)
    return
  }
  const file = normalize(join(dist, path))
  if (!file.startsWith(dist) || !(await stat(file).catch(() => null))?.isFile()) {
    response.writeHead(404).end()
    return
  }
  response.writeHead(200, { 'content-type': TYPES[extname(file)] ?? 'application/octet-stream' })
  createReadStream(file).pipe(response)
})
await new Promise(resolve => http.listen(0, '127.0.0.1', resolve))
const origin = `http://127.0.0.1:${http.address().port}`

const browser = await chromium.launch({ channel: process.env.OG_BROWSER_CHANNEL ?? 'chrome' })
try {
  const page = await browser.newPage({ deviceScaleFactor: 1 })

  async function shoot(body, width, height, file, options) {
    current = documentFor(body)
    await page.setViewportSize({ width, height })
    await page.goto(`${origin}/card`, { waitUntil: 'networkidle' })
    await page.evaluate(() => document.fonts.ready)
    await mkdir(dirname(file), { recursive: true })
    await page.screenshot({ path: file, clip: { x: 0, y: 0, width, height }, ...options })
  }

  await writeFile(join(publicDir, 'favicon.svg'), `${faviconSvg()}\n`)
  await shoot(touchIconHtml(), 180, 180, join(publicDir, 'apple-touch-icon.png'), { type: 'png' })

  const jobs = ogCards()
  for (const job of jobs) {
    await shoot(await job.html(), 1200, 630, join(publicDir, job.file), { type: 'jpeg', quality: 88 })
  }
  console.log(`Printed ${jobs.length} link-preview cards, favicon.svg and apple-touch-icon.png`)
} finally {
  await browser.close()
  http.close()
}
