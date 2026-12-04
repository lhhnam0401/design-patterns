// Turns the built app into one static HTML page per URL, plus sitemap.xml, robots.txt, 404.html and
// Cloudflare Pages' _headers. Runs after `vite build` and `vite build --ssr src/entry-server.tsx`.
import { mkdir, readFile, writeFile } from 'node:fs/promises'
import { dirname, join } from 'node:path'
import { fileURLToPath, pathToFileURL } from 'node:url'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const dist = join(root, 'dist')
const server = await import(pathToFileURL(join(root, 'dist-server', 'entry-server.js')).href)
const { render, indexablePaths, allLocalizedPaths, localizedPath, LANGS, SITE_URL } = server

const expected = (process.env.VITE_SITE_URL ?? '').replace(/\/+$/, '')
if (!expected) throw new Error('VITE_SITE_URL is not set; see client/README.md.')
if (SITE_URL !== expected) throw new Error(`The server bundle was built for ${SITE_URL}, not ${expected}. Rebuild it.`)

const template = await readFile(join(dist, 'index.html'), 'utf8')

/** Swaps one part of the template, failing loudly if the template no longer has it. */
function swap(html, pattern, replacement) {
  if (!pattern.test(html)) throw new Error(`index.html no longer matches ${pattern}`)
  return html.replace(pattern, replacement)
}

function documentFor(page, dataPath) {
  let html = template
  html = swap(html, /<html lang="[^"]*">/, `<html lang="${page.lang}">`)
  html = swap(html, /\n\s*<title>[\s\S]*?<\/title>/, '')
  html = swap(html, /\n\s*<meta data-seo name="description"[^>]*>/, '')
  html = swap(html, /\n\s*<\/head>/, `\n    ${page.head}\n  </head>`)
  const attr = dataPath ? ` data-path="${dataPath}"` : ''
  html = swap(html, /<div id="root"><\/div>/, `<div id="root"${attr}>${page.html}</div>`)
  return html
}

// Cloudflare Pages answers `/a/b` with `a/b.html`, so pages need no trailing slash.
const fileFor = fullPath => (fullPath === '/' ? 'index.html' : `${fullPath.slice(1)}.html`)

async function write(relative, contents) {
  const file = join(dist, relative)
  await mkdir(dirname(file), { recursive: true })
  await writeFile(file, contents)
}

const paths = allLocalizedPaths()
for (const fullPath of paths) {
  const page = await render(fullPath)
  if (page.errors.length) throw new Error(`${fullPath} failed to render`, { cause: page.errors[0] })
  if (page.notFound) throw new Error(`${fullPath} rendered as "not found"`)
  if (/<!--\$[?!]-->|<template id="B:/.test(page.html)) throw new Error(`${fullPath} still has an unfinished Suspense boundary`)
  if ((page.html.match(/<h1[\s>]/g) ?? []).length !== 1) throw new Error(`${fullPath} does not have exactly one <h1>`)
  await write(fileFor(fullPath), documentFor(page, fullPath))
}

// Served by Cloudflare Pages, with a 404 status, for any URL that has no page.
await write('404.html', documentFor(await render('/404'), null))

const url = fullPath => `${SITE_URL}${fullPath === '/' ? '/' : fullPath}`
// Topics whose article is still being written are served, but marked noindex and left out here.
const entries = indexablePaths().flatMap(path => LANGS.map(lang => {
  const links = [...LANGS.map(alt => [alt, localizedPath(path, alt)]), ['x-default', path]]
    .map(([hreflang, href]) => `    <xhtml:link rel="alternate" hreflang="${hreflang}" href="${url(href)}"/>`)
  return ['  <url>', `    <loc>${url(localizedPath(path, lang))}</loc>`, ...links, '  </url>'].join('\n')
}))
await write('sitemap.xml', [
  '<?xml version="1.0" encoding="UTF-8"?>',
  '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">',
  ...entries,
  '</urlset>',
  '',
].join('\n'))

await write('robots.txt', `User-agent: *\nAllow: /\n\nSitemap: ${SITE_URL}/sitemap.xml\n`)

await write('_headers', [
  '/assets/*',
  '  Cache-Control: public, max-age=31536000, immutable',
  '/og/*',
  '  Cache-Control: public, max-age=86400',
  '',
].join('\n'))

console.log(`Prerendered ${paths.length} pages and 404.html for ${SITE_URL}`)
