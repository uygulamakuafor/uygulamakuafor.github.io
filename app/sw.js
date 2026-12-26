// bildirimleri gösterir; internet yokken uygulamanın son hâlini açar
const D='uk-1',yer=x=>new URL(x,self.registration.scope).href;
self.addEventListener('install',()=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil((async()=>{for(const k of await caches.keys())if(k!==D)await caches.delete(k);await self.clients.claim()})()));
self.addEventListener('fetch',e=>{const u=new URL(e.request.url);if(e.request.method!=='GET'||u.origin!==location.origin||!u.href.startsWith(self.registration.scope)||u.pathname.endsWith('surum.txt'))return;
  const sayfa=e.request.mode==='navigate',ad=sayfa?yer('./'):u.origin+u.pathname;
  e.respondWith((async()=>{const c=await caches.open(D);try{const r=await fetch(sayfa?new Request(e.request.url,{cache:'no-cache',credentials:'same-origin'}):e.request);if(r.ok&&!r.redirected)e.waitUntil(c.put(ad,r.clone()));return r}catch(h){const r=await c.match(ad);if(r)return r;throw h}})())});
self.addEventListener('push',e=>{let m={};try{m=e.data.json()}catch{}
  e.waitUntil((async()=>{await self.registration.showNotification(m.b||'Uygulama Kuaför',{body:m.x||'Yeni bildirimin var.',tag:'b'+(m.id||0),icon:'simge-192.png',lang:'tr',data:{tur:m.tur||'',ref:m.ref??'',uyelik:m.uyelik??''}});for(const c of await self.clients.matchAll({type:'window'}))c.postMessage({geldi:1})})())});
self.addEventListener('notificationclick',e=>{e.notification.close();const d=e.notification.data||{};
  e.waitUntil((async()=>{const l=await self.clients.matchAll({type:'window'});if(l[0]){try{await l[0].focus()}catch{}l[0].postMessage({ac:d});return}await self.clients.openWindow(yer(`./#b=${d.tur}.${d.ref}.${d.uyelik}`))})())});
