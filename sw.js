const CACHE='eco-health-v3-2';
const ASSETS=[
  './','./index.html','./planejamento.html','./despensa.html','./compras.html',
  './precos.html','./orcamento.html','./alimentacao.html','./galeria.html',
  './relatorios.html','./recursos.html','./configuracoes.html',
  './css/styles.css','./js/boot.js','./js/app.js',
  './js/modules/store.js','./js/modules/services.js','./manifest.webmanifest'
];

self.addEventListener('install',event=>{
  event.waitUntil(
    caches.open(CACHE)
      .then(cache=>cache.addAll(ASSETS))
      .then(()=>self.skipWaiting())
  );
});

self.addEventListener('activate',event=>{
  event.waitUntil(
    caches.keys()
      .then(keys=>Promise.all(keys.filter(key=>key.startsWith('eco-health-')&&key!==CACHE).map(key=>caches.delete(key))))
      .then(()=>self.clients.claim())
  );
});

function cleanRequest(request){
  const url=new URL(request.url);
  url.search='';
  return new Request(url.href,{method:'GET',credentials:'same-origin'});
}

self.addEventListener('fetch',event=>{
  const request=event.request;
  const url=new URL(request.url);
  if(request.method!=='GET'||url.origin!==self.location.origin)return;

  const isAppAsset=/\.(html|js|css|webmanifest)$/.test(url.pathname);
  if(isAppAsset){
    event.respondWith((async()=>{
      const cache=await caches.open(CACHE);
      const key=cleanRequest(request);
      try{
        const response=await fetch(request,{cache:'no-cache'});
        if(response.ok)await cache.put(key,response.clone());
        return response;
      }catch(error){
        const cached=await cache.match(key);
        if(cached)return cached;
        throw error;
      }
    })());
    return;
  }

  event.respondWith(
    caches.match(request).then(cached=>cached||fetch(request).then(response=>{
      if(response.ok)caches.open(CACHE).then(cache=>cache.put(cleanRequest(request),response.clone()));
      return response;
    }))
  );
});
