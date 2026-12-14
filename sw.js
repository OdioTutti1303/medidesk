// Service Worker: macht MediDesk offline nutzbar (Cache-first, Aktualisierung im Hintergrund)
const CACHE = 'medidesk-v47';
const FILES = [
  './', 'index.html', 'css/styles.css', 'js/app.js', 'js/rechnen.js', 'manifest.webmanifest', 'assets/icon.svg', 'assets/icon-192.png', 'assets/icon-512.png', 'assets/icon-maskable-512.png', 'assets/apple-touch-icon.png',
  'js/data/lf01.js', 'js/data/lf02.js', 'js/data/lf03.js', 'js/data/lf04.js', 'js/data/lf05.js', 'js/data/lf06.js',
  'js/data/lf07.js', 'js/data/lf08.js', 'js/data/lf09.js', 'js/data/lf10.js', 'js/data/lf11.js', 'js/data/lf12.js',
  'js/data/glossar.js', 'js/data/faelle.js',
  'js/data/praxis.js', 'js/data/freitext.js', 'js/data/abrechnung.js', 'js/data/wiso.js', 'js/data/fragen-extra.js', 'js/data/typen.js', 'js/data/normwerte.js', 'js/data/praxistag.js', 'js/data/suchbilder.js', 'js/data/formulare.js', 'js/data/telefon.js', 'js/data/story.js', 'js/data/instrumente.js', 'js/data/befunde.js', 'js/data/verstaendlich.js', 'js/data/hygiene.js', 'js/data/sprachen.js', 'js/data/wartezimmer.js', 'js/data/ablaeufe.js', 'js/data/impfen.js', 'js/data/kurzquiz.js'
];

self.addEventListener('install', (e) => {
  e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' })))).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => Promise.all(keys.filter((k) => k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (e) => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(
    caches.match(e.request).then((cached) => {
      const network = fetch(e.request).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
