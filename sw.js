// Свои файлы и уже виденные кусочки карты открываем из памяти телефона
const CACHE = 'nav-62', DATA = 'nav-data', TILES = 'nav-tiles';
const FILES = ['lang.js?v=ccb564c2', 'maplibre-gl.js?v=d430a797', 'towers.js?v=f3dd4f95', 'places.js?v=79f3aac8', 'maplibre-gl.css?v=9ec5b480', 'manifest.webmanifest', 'icon-192.png'];
// Неизменившиеся файлы берём из прошлой версии, скачиваем только новое
self.addEventListener('install', e => e.waitUntil((async () => {
  const c = await caches.open(CACHE);
  const page = await fetch(new Request('./', { cache: 'reload' }));
  if (!page.ok || page.redirected) throw new Error('page');
  await Promise.all(FILES.map(async f => {
    const old = await caches.match(f), res = old || await fetch(new Request(f, { cache: 'reload' }));
    if (!res.ok) throw new Error(f);
    await c.put(f, res);
  }));
  await c.put('./', page);
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE && x !== TILES && x !== DATA).map(x => caches.delete(x)))).then(() => self.clients.claim())));
let puts = 0;
async function keep(req, res) {
  const c = await caches.open(TILES);
  await c.put(req, res);
  if (++puts % 40 === 0) { const k = await c.keys(); if (k.length > 500) await Promise.all(k.slice(0, k.length - 400).map(x => c.delete(x))); }
}
self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET') return;
  if (url.hostname === 'tiles.openfreemap.org') {
    const fixed = /\/planet\/\w+\/|\/fonts\/|\/sprites\//.test(url.pathname); // эти файлы никогда не меняются
    e.respondWith(caches.match(e.request.url).then(hit => {
      const net = () => fetch(e.request).then(r => { if (r.ok && r.type !== 'opaque') e.waitUntil(keep(e.request.url, r.clone()).catch(() => {})); return r; });
      if (hit && fixed) return hit;
      if (hit) { e.waitUntil(net().catch(() => {})); return hit; }
      return net();
    }));
    return;
  }
  if (url.origin !== location.origin) return;
  // Клетки с магазинами и местами: один раз скачали и помним; версия стоит в адресе
  if (url.pathname.startsWith('/data/')) {
    e.respondWith(caches.open(DATA).then(async c => {
      const hit = await c.match(e.request);
      if (hit) return hit;
      const res = await fetch(e.request);
      if (res.ok) e.waitUntil((async () => {
        const copy = res.clone(), k = await c.keys();
        await Promise.all([...k.filter(x => new URL(x.url).pathname === url.pathname), ...k.slice(0, Math.max(0, k.length - 150))].map(x => c.delete(x)));
        await c.put(e.request, copy);
      })().catch(() => {}));
      return res;
    }));
    return;
  }
  // Страница открывается сразу из памяти, а новая версия скачивается в фоне
  if (e.request.mode === 'navigate' && url.pathname === '/') { e.respondWith(caches.open(CACHE).then(c => c.match('./')).then(hit => hit || fetch(e.request))); return; }
  if (e.request.mode === 'navigate') return;
  e.respondWith(caches.match(e.request).then(hit => hit || fetch(e.request)));
});
