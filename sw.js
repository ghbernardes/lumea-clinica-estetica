/* LUMÉA: funciona sem internet depois da primeira visita.
   Páginas, scripts e estilos: rede primeiro (sempre a versão nova quando houver conexão), cópia guardada se cair.
   Imagens e bibliotecas: cópia guardada primeiro (carregam na hora), atualizadas em segundo plano. */
const CACHE='lumea-v3.5';
const CORE=['./','index.html','admin.html','manifest.webmanifest','src/app.js','src/admin.js','src/motion.js','src/ui.js','src/icons.js','src/data/seed.js','src/services/repository.js','src/styles/site.css','src/styles/home.css','src/styles/admin.css','public/vendor/gsap/gsap.min.js','public/vendor/gsap/ScrollTrigger.min.js','public/vendor/gsap/SplitText.min.js','public/icons/symbol.svg','public/images/hero-face-v2.jpg'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{const req=e.request,url=new URL(req.url);if(req.method!=='GET'||url.origin!==location.origin)return;
  const media=/\/public\/(images|vendor|icons)\//.test(url.pathname);
  if(media){e.respondWith(caches.match(req).then(hit=>{const net=fetch(req).then(res=>{if(res.ok)caches.open(CACHE).then(c=>c.put(req,res.clone()));return res}).catch(()=>hit);return hit||net}));return}
  e.respondWith(fetch(req).then(res=>{if(res.ok){const copy=res.clone();caches.open(CACHE).then(c=>c.put(req,copy))}return res}).catch(()=>caches.match(req,{ignoreSearch:true}).then(hit=>hit||caches.match('index.html'))));});
