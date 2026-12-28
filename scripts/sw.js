// Written into dist/sw.js at build time. FILES and VERSION are filled in by vite.config.ts.
const VERSION = '__VERSION__', FILES = __FILES__, HEAVY = FILES.filter(f => f.startsWith('py/')), LIGHT = FILES.filter(f => !HEAVY.includes(f)), CACHE = 'cvc-' + VERSION;
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(['./', 'config.js', ...LIGHT].map(f => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting())));
// Python is large, so it is fetched after the app is ready; an unfinished download is completed on the next visit.
const heavy = async () => { const c = await caches.open(CACHE); for (const f of HEAVY) if (!await c.match(f)) try { await c.add(f); } catch {} };
self.addEventListener('activate', e => e.waitUntil((async () => { for (const k of await caches.keys()) if (k.startsWith('cvc-') && k !== CACHE) await caches.delete(k); await self.clients.claim(); })()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return; // the database is never cached
  const fresh = e.request.mode === 'navigate' || u.pathname.endsWith('/config.js');
  e.respondWith((async () => {
    const c = await caches.open(CACHE);
    if (fresh) { const key = e.request.mode === 'navigate' ? './' : 'config.js'; try { const r = await fetch(e.request, { signal: AbortSignal.timeout(6000) }); if (r.ok) c.put(key, r.clone()); return r; } catch { return await c.match(key) ?? Response.error(); } }
    const hit = await c.match(e.request, { ignoreSearch: true }); if (hit) return hit; return fetch(e.request);
  })()); if (e.request.mode === 'navigate') e.waitUntil(heavy());
});
self.addEventListener('message', e => { if (e.data === 'heavy') e.waitUntil(heavy()); });
