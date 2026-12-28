/* Minden fájl a készüléken marad, ezért az app internet nélkül is elindul. Új kiadásnál a VER változik, és a böngésző letölti az újat. */
const VER = '3.1.1-3a5ce927a1', NAME = 'darths-' + VER, FILES = ["./","apple-touch-icon.png","fonts/alfa-x.woff2","fonts/alfa.woff2","fonts/amatic-x.woff2","fonts/amatic.woff2","fonts/baloo-x.woff2","fonts/baloo.woff2","fonts/barlow6-x.woff2","fonts/barlow6.woff2","fonts/barlow8-x.woff2","fonts/barlow8.woff2","fonts/berkshire-x.woff2","fonts/berkshire.woff2","fonts/bitter-x.woff2","fonts/bitter.woff2","fonts/bricolage-x.woff2","fonts/bricolage.woff2","fonts/caveat-x.woff2","fonts/caveat.woff2","fonts/chakra5-x.woff2","fonts/chakra5.woff2","fonts/chakra6-x.woff2","fonts/chakra6.woff2","fonts/chakra7-x.woff2","fonts/chakra7.woff2","fonts/doto-x.woff2","fonts/doto.woff2","fonts/exo-x.woff2","fonts/exo.woff2","fonts/jersey-x.woff2","fonts/jersey.woff2","fonts/josefin-x.woff2","fonts/josefin.woff2","fonts/limelight-x.woff2","fonts/limelight.woff2","fonts/nunito-x.woff2","fonts/nunito.woff2","fonts/patrick-x.woff2","fonts/patrick.woff2","fonts/playpen-x.woff2","fonts/playpen.woff2","fonts/press-x.woff2","fonts/press.woff2","fonts/quicksand-x.woff2","fonts/quicksand.woff2","fonts/sora-x.woff2","fonts/sora.woff2","fonts/tilt-x.woff2","fonts/tilt.woff2","fonts/unbounded-x.woff2","fonts/unbounded.woff2","fonts/vt-x.woff2","fonts/vt.woff2","icon-192.png","icon-32.png","icon-512.png","icon.svg","jsqr.js","manifest.webmanifest","maskable-512.png"];
// A verziós cím miatt közbenső gyorsítótárból sem jöhet régi fájl. Egy hiányzó betűtípus nem akadályozza a telepítést.
const take = async (c, f) => { const r = await fetch(f + '?v=' + VER, { cache: 'reload' }); if (r.ok) await c.put(f, r); else if (f === './') throw new Error(f); };
self.addEventListener('install', e => e.waitUntil(caches.open(NAME).then(c => Promise.all(FILES.map(f => take(c, f).catch(x => { if (f === './') throw x; }))))));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('darths-') && n !== NAME).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('message', e => { if (e.data === 'skip') self.skipWaiting(); });
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(caches.open(NAME).then(async c => {
    const hit = await c.match(e.request.mode === 'navigate' ? './' : e.request, { ignoreSearch: true });
    if (hit) return hit;
    const r = await fetch(e.request);
    if (r.ok && e.request.mode !== 'navigate') c.put(e.request, r.clone());
    return r;
  }));
});
