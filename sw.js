// Offline cache. Always asks the server first (bypassing the browser cache), so a new
// version shows up straight away; the cached copy is only used when offline.
const CACHE = "ahlan-v14";
const FILES = ["./", "index.html", "style.css", "data.js", "books.js", "app.js", "manifest.webmanifest", "icon-180.png", "icon-512.png"];
self.addEventListener("install", (e) => { e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: "reload" })))).then(() => self.skipWaiting())); });
self.addEventListener("activate", (e) => {
  e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET" || e.request.headers.has("range")) return; // let audio streaming go straight to the network
  const url = new URL(e.request.url), same = url.origin === location.origin;
  const save = (r) => { if (r.status === 200 && same) { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); } return r; };
  // Voice clips never change (new audio gets a new file name), so the saved copy is used first
  if (same && url.pathname.includes("/voices/")) { e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request).then(save))); return; }
  e.respondWith(fetch(e.request, same ? { cache: "no-cache" } : undefined).then(save).catch(() => caches.match(e.request, { ignoreSearch: true })));
});
