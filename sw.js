// Keeps the app itself on the phone, so it opens without a connection. The newest version is always tried first.
// Calls to GitHub are never touched or stored here.
const SHELL = "pulse-27", FILES = ["./index.html", "./style.css", "./fonts.css", ...["400", "500", "600", "700"].flatMap(w => [`./plex-${w}.woff2`, `./plex-ar-${w}.woff2`]), "./words.js", "./words2.js", "./app.js", "./desk.js", "./manifest.json", "./pulse-petrol-192.png"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(SHELL).then(c => c.addAll(FILES))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("pulse-") && x !== SHELL).map(x => caches.delete(x)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => {
  const u = new URL(e.request.url);
  if (e.request.method !== "GET" || u.origin !== location.origin) return;
  e.respondWith(fetch(e.request, {cache: "no-cache"}).then(r => { if (r.ok) { const c = r.clone(); caches.open(SHELL).then(x => x.put(u.origin + u.pathname, c)); } return r; })
    .catch(async () => await caches.match(u.origin + u.pathname) || await caches.match("./index.html")));
});
