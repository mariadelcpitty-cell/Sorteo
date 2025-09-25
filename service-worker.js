// Nombre del caché. Incrementa el número para forzar la actualización del service worker.
const CACHE_NAME = 'sorteo-app-cache-v1';
const urlsToCache = [
    '/sorteo.html',
    '/manifest.json',
    'https://cdn.tailwindcss.com',
    'https://html2canvas.hertzen.com/dist/html2canvas.min.js',
    'https://placehold.co/48x48/16a34a/ffffff?text=S',
    'https://placehold.co/512x512/16a34a/ffffff?text=S'
];

// Instalar el service worker y almacenar los recursos en caché
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Opened cache');
                return cache.addAll(urlsToCache);
            })
    );
});

// Activar el service worker y limpiar cachés antiguos
self.addEventListener('activate', event => {
    const cacheWhitelist = [CACHE_NAME];
    event.waitUntil(
        caches.keys().then(cacheNames => {
            return Promise.all(
                cacheNames.map(cacheName => {
                    if (cacheWhitelist.indexOf(cacheName) === -1) {
                        return caches.delete(cacheName);
                    }
                })
            );
        })
    );
});

// Interceptar solicitudes de red y servir desde el caché si está disponible
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Si está en el caché, lo devuelve
                if (response) {
                    return response;
                }
                // Si no, realiza la solicitud de red
                return fetch(event.request);
            })
    );
});
