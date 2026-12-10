var C='ajolote-premium-20261210-animales',LIBS='ajolote-libs';
var FILES=['./','index.html','manifest.webmanifest','icon-192.png','icon-512.png','icon-maskable-512.png','mundo1.jpg','sprite-tucan.png','sprite-lemur.png','sprite-pantera.png','sprite-camaleon.png','sprite-axolote.png','sprite-fennec.png','sprite-perezoso.png','lib/pdf.min.js','lib/pdf.worker.min.js'];
self.addEventListener('install',function(e){e.waitUntil(caches.open(C).then(function(c){return c.addAll(FILES);}).then(function(){return self.skipWaiting();}));});
/* Solo se borran versiones viejas de la app: la IA descargada se conserva */
self.addEventListener('activate',function(e){e.waitUntil(caches.keys().then(function(ks){return Promise.all(ks.filter(function(k){return k.indexOf('ajolote-')===0&&k!==C&&k!==LIBS;}).map(function(k){return caches.delete(k);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener('fetch',function(e){
  var r=e.request;if(r.method!=='GET')return;
  var u=new URL(r.url),own=u.origin===location.origin;
  /* Lector de PDF y motor de IA: se guardan para usar sin conexión */
  var lib=u.hostname==='cdnjs.cloudflare.com'||u.hostname==='cdn.jsdelivr.net';
  if(!own&&!lib)return;
  e.respondWith(caches.match(r,{ignoreSearch:own}).then(function(hit){
    var net=fetch(r).then(function(res){if(res&&(res.ok||(lib&&res.type==='opaque'))){var cp=res.clone();caches.open(own?C:LIBS).then(function(c){c.put(r,cp);});}return res;}).catch(function(){return hit||Response.error();});
    return hit||net;
  }));
});
