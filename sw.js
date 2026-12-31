const CACHE_NAME = 'urbana-offline-v22';

const PRECACHE_URLS = [
  '/',
  '/index.html',
  '/orientaciones.json',
  '/hero-fsoc.jpg',
  '/guia/',
  '/guia/index.html',
  '/guia.css?v=4',
  '/manifest.json?v=5',
  '/logo-pwa.jpg?v=3',
  '/sociales%20b.png',
  '/academic-progress.js?v=1',
  '/navigation.js?v=1',
  '/state-store.js?v=account1',
  '/sync-styles.css?v=1',
  '/styles.css?v=academic1',
  '/styles-rt.css?v=20',
  '/modal-resumen.css?v=6',
  '/styles-premium.css?v=3',
  '/site-polish.css?v=15',
  '/planner-polish.css?v=4',
  '/roadmap-polish.css?v=5',
  '/account-experience.css?v=2',
  '/everyday-ui.css?v=2',
  '/design-polish.css?v=17',
  '/og-preview.jpg?v=1',
  '/verano.css?v=14',
  '/premium-scripts.js?v=3',
  '/modal-resumen.js?v=stage1',
  '/schedule-utils.js?v=verano1',
  '/roadmap-utils.js?v=3',
  '/roadmap-polish.js?v=7',
  '/academic-calendar.js?v=verano1',
  '/account-tools.js?v=verano1',
  '/account-experience.js?v=verano1',
  '/everyday-ui.js?v=7',
  '/script.js?v=routes12',
  '/script-comu.js?v=orientaciones12',
  '/script-rt.js?v=rt-init12',
  '/script-faq.js?v=2',
  '/tool-loader.js?v=verano5',
  '/script-roadmap.js?v=roadmap2',
  '/script-roadmap-comu.js?v=roadmap5',
  '/script-roadmap-rt.js?v=roadmap2',
  '/site-polish.js?v=verano14',
  '/verano-popup.js?v=15',
  '/script-comisiones.js?v=verano3',
  '/script-planificador.js?v=verano3',
  '/comisiones.js?v=999999',
  '/comisiones-verano.js?v=2'
];

self.addEventListener('install', (event) => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE_NAME);
    await Promise.allSettled(
      PRECACHE_URLS.map((url) => cache.add(url).catch(() => null))
    );
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', (event) => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(
      keys.filter((key) => key !== CACHE_NAME).map((key) => caches.delete(key))
    );
    await self.clients.claim();
  })());
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  if (req.method !== 'GET') return;

  const url = new URL(req.url);
  if (url.origin !== self.location.origin) return;

  // Network-first: mantiene el sitio siempre al día online y usa caché sin conexión.
  event.respondWith((async () => {
    const cache = await caches.open(CACHE_NAME);
    try {
      const response = await fetch(req);
      if (response && response.ok && response.type === 'basic') {
        cache.put(req, response.clone()).catch(() => {});
      }
      return response;
    } catch (_) {
      const cached = await cache.match(req);
      if (cached) return cached;

      if (req.mode === 'navigate') {
        const shell = (await cache.match('/index.html')) || (await cache.match('/'));
        if (shell) return shell;
      }
      return Response.error();
    }
  })());
});
