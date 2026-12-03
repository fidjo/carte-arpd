// Garde une copie de l'application pour qu'elle s'ouvre sans réseau.
const CACHE = "arpd-v3";
const FB = "https://www.gstatic.com/firebasejs/13.4.0/";
const FICHIERS = ["./", "index.html", "config.js",
  "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.css",
  "https://cdn.jsdelivr.net/npm/leaflet@1.9.4/dist/leaflet.js",
  FB + "firebase-app-compat.js", FB + "firebase-auth-compat.js", FB + "firebase-firestore-compat.js"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FICHIERS))); self.skipWaiting(); });
self.addEventListener("activate", e => e.waitUntil(self.clients.claim()));
// Réseau d'abord, copie locale en secours
self.addEventListener("fetch", e => {
  const url = e.request.url;
  const aGarder = url.startsWith(self.registration.scope) || FICHIERS.includes(url);
  if (e.request.method !== "GET" || !aGarder) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok){ const copie = r.clone(); caches.open(CACHE).then(c => c.put(e.request, copie)); }
    return r;
  }).catch(() => caches.match(e.request, {ignoreSearch: true})));
});
