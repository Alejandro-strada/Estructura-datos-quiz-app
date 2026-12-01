const cachePrefix = 'nodo-estructuras-' + self.registration.scope + '-';
const version = cachePrefix + '3';
const files = ['./','index.html','estilos.css','preguntas.js','practica.js','movil.js','guia.js','manifest.webmanifest','nodo-180.png','nodo-192.png','nodo-512.png',
  'diagramas/bst.svg', 'diagramas/dependencias.svg', 'diagramas/fila-circular.svg', 'diagramas/heap.svg', 'diagramas/lista-doble.svg', 'diagramas/lista-simple.svg', 'diagramas/recorridos.svg'];
self.addEventListener('install', event => {
  event.waitUntil(caches.open(version).then(cache => cache.addAll(files)));
});
self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    for (const name of await caches.keys()) {
      if (name.startsWith(cachePrefix) && name !== version) await caches.delete(name);
    }
    await self.clients.claim();
  })());
});
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET' || !event.request.url.startsWith(self.registration.scope)) return;
  event.respondWith((async () => {
    const cache = await caches.open(version);
    const hit = await cache.match(event.request, {ignoreSearch:true});
    return hit || fetch(event.request);
  })());
});
