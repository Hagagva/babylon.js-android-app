const CACHE_NAME = 'com.gitai.babylonjs-v1';
const ASSETS = ['./', './index.html', './manifest.json', './app.js'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE_NAME).then(c => c.addAll(ASSETS))));
self.addEventListener('fetch', e => e.respondWith(caches.match(e.request).then(r => r || fetch(e.request))));