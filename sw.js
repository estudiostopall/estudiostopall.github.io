// Abre na hora com o que está no celular e busca a versão nova por trás
const V = 'estudio-a94bcb7907', FIXO = ['./', 'manifest.json', 'icone-192.png'];
self.addEventListener('install', e => { e.waitUntil(caches.open(V).then(c => c.addAll(FIXO.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())); });
self.addEventListener('activate', e => { e.waitUntil((async () => {
  const velhos = (await caches.keys()).filter(k => k.startsWith('estudio-') && k !== V && k !== 'estudio-cenas'); await Promise.all(velhos.map(k => caches.delete(k))); await self.clients.claim();
  if (velhos.length) for (const c of await self.clients.matchAll({ type: 'window' })) c.postMessage('nova');
})()); });
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url); if (e.request.method !== 'GET' || u.origin !== location.origin) return;
  if (e.request.mode === 'navigate') { e.respondWith(caches.open(V).then(c => c.match('./')).then(r => r || fetch(e.request))); return; }
  const n = u.pathname.includes('/cenas/') ? 'estudio-cenas' : V;
  e.respondWith(caches.open(n).then(async c => { const r = await c.match(e.request); if (r) return r; const x = await fetch(e.request); if (x.ok) c.put(e.request, x.clone()); return x; }));
});
