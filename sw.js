// Service worker di Stickman Royale: fa funzionare il gioco anche senza internet.
// Quando cambi il gioco, aumenta il numero di VERSIONE così il telefono scarica la versione nuova.
const VERSIONE = 'stickman-v15';
const FILE = ['./', 'index.html', 'babylon.js', 'manifest.webmanifest', 'icon-192.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(VERSIONE).then(c => c.addAll(FILE)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== VERSIONE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET') return;
  const url = new URL(req.url);

  // Caratteri Google e motore 3D (Babylon.js, file grande): prima dalla memoria, poi da internet
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com' || (url.origin === location.origin && url.pathname.endsWith('/babylon.js'))) {
    e.respondWith(caches.open(VERSIONE).then(async c => {
      const hit = await c.match(req);
      if (hit) return hit;
      const res = await fetch(req);
      if (res.ok || res.type === 'opaque') c.put(req, res.clone());
      return res;
    }));
    return;
  }

  // File del gioco: prima da internet (così arrivano gli aggiornamenti), se manca la rete dalla memoria
  if (url.origin === location.origin) {
    e.respondWith(
      fetch(req)
        .then(res => { const copy = res.clone(); caches.open(VERSIONE).then(c => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then(r => r || caches.match('index.html')))
    );
  }
});
