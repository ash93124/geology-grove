const CACHE='geology-grove-independent-v01',scope=new URL('./',self.location.href);
const assets=['./','style.css','data.js','math.js','app.js','field-kit.html','print.js'];
const aliases=new Map(assets.map(a=>{const u=new URL(a,scope);return [u.pathname,u.href]}));
aliases.set(new URL('index.html',scope).pathname,new URL('./',scope).href);
aliases.set(new URL('field-kit',scope).pathname,new URL('field-kit.html',scope).href);
aliases.set(new URL('field-kit/',scope).pathname,new URL('field-kit.html',scope).href);
self.addEventListener('install',event=>event.waitUntil(caches.open(CACHE).then(async cache=>{for(const asset of assets){const url=new URL(asset,scope).href;const response=await fetch(url,{cache:'reload'});if(!response.ok)throw new Error('Could not cache '+asset);await cache.put(url,response.redirected?new Response(await response.blob(),{headers:response.headers,status:200}):response)}}).then(()=>self.skipWaiting())));
self.addEventListener('activate',event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('geology-grove-independent-')&&k!==CACHE).map(k=>caches.delete(k)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',event=>{const url=new URL(event.request.url);if(event.request.method!=='GET'||url.origin!==scope.origin||!url.pathname.startsWith(scope.pathname))return;const target=aliases.get(url.pathname);if(!target)return;event.respondWith(fetch(event.request).catch(async()=>{const cache=await caches.open(CACHE);return await cache.match(target)||new Response('Offline page not available',{status:503})}));});
