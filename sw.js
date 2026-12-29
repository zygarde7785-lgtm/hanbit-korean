const CACHE_NAME = 'hanbit-korean-v1';
const ASSETS = [
  './',
  './index.html',
  './manifest.webmanifest',
  './assets/icon.svg',
  './css/styles.css',
  './js/app.js',
  './js/utils/storage.js',
  './js/utils/audio.js',
  './js/utils/hangulEngine.js',
  './js/utils/sm2.js',
  './js/data/hangulData.js',
  './js/data/curriculumData.js',
  './js/data/vocabData.js',
  './js/data/practiceData.js',
  './js/data/roadmapData.js',
  './js/modules/dashboard.js',
  './js/modules/hangulLab.js',
  './js/modules/curriculum.js',
  './js/modules/srs.js',
  './js/modules/practice.js',
  './js/modules/roadmap.js'
];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches.open(CACHE_NAME).then((cache) => cache.addAll(ASSETS)).then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((k) => k !== CACHE_NAME).map((k) => caches.delete(k)))
    ).then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  if (event.request.method !== 'GET') return;
  event.respondWith(
    caches.match(event.request).then((cached) => {
      const networkFetch = fetch(event.request)
        .then((response) => {
          if (response && response.status === 200 && response.type === 'basic') {
            const copy = response.clone();
            caches.open(CACHE_NAME).then((cache) => cache.put(event.request, copy));
          }
          return response;
        })
        .catch(() => cached);
      return cached || networkFetch;
    })
  );
});
