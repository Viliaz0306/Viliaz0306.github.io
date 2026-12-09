const CACHE = 'anesthesia-app-b843ed48fdbe';
const PRECACHE = ["/","/index.html","/style.css","/manifest.webmanifest","/icon.png","/assets/template.docx","/assets/app.js","/assets/chunk-75QCMCYK.js","/assets/chunk-EQVMH7ST.js","/assets/chunk-SZLSGG4D.js","/assets/ocr-worker.js","/assets/ort-wasm-simd-threaded.mjs","/assets/ort.wasm.min-FRHLKHY6.js"];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    await (await caches.open(CACHE)).addAll(PRECACHE);
    if ((await caches.keys()).includes('anesthesia-mobile-v1')) await self.skipWaiting();
  })());
});
self.addEventListener('message', event => { if (event.data?.type === 'ACTIVATE') self.skipWaiting(); });
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const key of await caches.keys()) {
      if ((key.startsWith('anesthesia-app-') || key === 'anesthesia-mobile-v1') && key !== CACHE) await caches.delete(key);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (url.pathname === '/version.json' || url.pathname.includes('signin')) return;
  event.respondWith((async () => {
    const cache = await caches.open(CACHE);
    const cached = await cache.match(event.request);
    if (cached) return cached;
    try {
      const response = await fetch(event.request);
      if (response.ok && !response.redirected) await cache.put(event.request, response.clone());
      return response;
    } catch {
      if (event.request.mode === 'navigate') return cache.match('/');
      return new Response('请联网下载此组件后重试', { status: 503 });
    }
  })());
});
