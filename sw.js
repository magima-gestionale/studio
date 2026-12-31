// Studio: funziona anche senza internet. La pagina e le icone stanno nella cache del telefono;
// quando c'e' una versione nuova (cambia il nome della cache) si prende alla prossima apertura.
const CACHE = "studio-f168203222b7";
const FILE = ["./", "index.html", "manifest.webmanifest", "icone/icona-180.png", "icone/icona-192.png", "icone/icona-512.png", "icone/icona-maschera-512.png"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILE)).then(() => self.skipWaiting())); });
self.addEventListener("activate", e => { e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim())); });
self.addEventListener("fetch", e => {
  if(e.request.method !== "GET" || new URL(e.request.url).origin !== location.origin) return;
  // prima la rete (versione nuova), se manca internet la cache
  e.respondWith(fetch(e.request).then(r => { const copia = r.clone(); if(r.ok) caches.open(CACHE).then(c => c.put(e.request, copia)); return r; })
    .catch(() => caches.match(e.request).then(r => r || caches.match("index.html"))));
});
