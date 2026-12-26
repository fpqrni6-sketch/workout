const V='wt-F0ED31E9BC',O='wt-ocr-454400C557';
const FILES=[
  './',
  'index.html',
  'manifest.webmanifest',
  'icons/apple-touch-icon.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/maskable-512.png',
  'img/back-extension.gif',
  'img/bench-press.gif',
  'img/bicep-curl.gif',
  'img/bird-dog.gif',
  'img/cable-crunch.gif',
  'img/cable-pull-through.gif',
  'img/cable-woodchop.gif',
  'img/chest-supported-row.gif',
  'img/dead-bug.gif',
  'img/dumbbell-bench-press.gif',
  'img/dumbbell-romanian-deadlift.gif',
  'img/face-pull.gif',
  'img/goblet-squat.gif',
  'img/hammer-curl.gif',
  'img/hanging-knee-raise.gif',
  'img/incline-dumbbell-press.gif',
  'img/lat-pulldown.gif',
  'img/lateral-raise.gif',
  'img/leg-curl.gif',
  'img/leg-press.gif',
  'img/machine-chest-press.gif',
  'img/one-arm-dumbbell-row.gif',
  'img/pallof-press.gif',
  'img/pec-deck.gif',
  'img/plank.gif',
  'img/seated-dumbbell-press.gif',
  'img/seated-leg-curl.gif',
  'img/seated-row.gif',
  'img/side-plank.gif',
  'img/standing-calf-raise.gif',
  'img/superman-hold.gif',
  'img/tricep-pushdown.gif',
  'img/machines/abdominal-crunch.jpg',
  'img/machines/chest-press.jpg',
  'img/machines/low-row.jpg',
  'img/machines/pectoral.jpg',
  'img/machines/reverse-fly.jpg',
  'img/machines/rotary-torso.jpg'
];
self.addEventListener('install',e=>{e.waitUntil(caches.open(V).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==V&&k!==O&&k!=='wt-fonts').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  const r=e.request;if(r.method!=='GET')return;
  const u=new URL(r.url);
  if(u.origin===location.origin){
    // page: network first so updates arrive, cached copy when offline
    if(r.mode==='navigate'){const home=u.pathname===new URL('./',location).pathname||u.pathname.endsWith('/index.html'),k=home?'index.html':u.pathname;e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();e.waitUntil(caches.open(V).then(x=>x.put(k,c)))}return res}).catch(()=>caches.match(k).then(m=>m||Response.error())));return}
    // the table reader has its own cache, so an app update does not download it again
    if(u.pathname.includes('/ocr/')){e.respondWith(caches.open(O).then(c=>c.match(u.pathname).then(m=>m||fetch(r).then(res=>{if(res.ok){const k=res.clone();e.waitUntil(c.put(u.pathname,k).catch(()=>{}))}return res}))));return}
    e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));return;
  }
  if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
    e.respondWith(caches.open('wt-fonts').then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));
  }
});