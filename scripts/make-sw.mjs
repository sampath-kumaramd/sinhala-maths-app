// Runs after the build. Writes out/sw.js, which saves the whole app on the phone so it opens with no signal.
import { createHash } from 'node:crypto'
import { readFileSync, readdirSync, writeFileSync } from 'node:fs'

const html = readFileSync('out/index.html', 'utf8')
const oldBrowsers = [...html.matchAll(/<script[^>]*>/gi)].filter(m => /nomodule/i.test(m[0])).map(m => m[0].match(/src="[^"]*?(_next\/[^"]+)"/)?.[1])
const files = readdirSync('out', { recursive: true, withFileTypes: true }).filter(f => f.isFile())
  .map(f => (f.parentPath + '/' + f.name).replace(/\\/g, '/').replace(/^out\//, ''))
  .filter(f => !oldBrowsers.includes(f) && !/^(404|_error|404\/index)\.html$|sw\.js$|\.map$|\.txt$|^icon-512|^apple-icon/.test(f)).sort()
const hash = createHash('sha256'); for (const f of files) hash.update(f).update(readFileSync('out/' + f))
const list = files.map(f => f === 'index.html' ? './' : './' + f)

writeFileSync('out/sw.js', `const NAME = 'gama-${hash.digest('hex').slice(0, 12)}'
const FILES = ${JSON.stringify(list, null, 1)}
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(NAME)
  for (const f of FILES) if (!await c.match(f)) {
    const old = f.includes('/_next/static/') && await caches.match(f) // these names change when the content does
    if (old) await c.put(f, old); else await c.add(new Request(f, { cache: f.includes('/_next/static/') ? 'default' : 'no-cache' }))
  }
})()))
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('gama-') && k !== NAME) await caches.delete(k)
  await self.clients.claim()
})()))
self.addEventListener('message', e => { if (e.data === 'go') self.skipWaiting() })
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url)
  if (e.request.method !== 'GET' || !u.href.startsWith(self.registration.scope)) return
  const page = e.request.mode === 'navigate'
  e.respondWith(caches.open(NAME).then(c => c.match(page ? './' : e.request, { ignoreSearch: page })).then(r => r || fetch(e.request)))
})
`)
console.log(`sw.js: ${list.length} files saved for offline use`)
