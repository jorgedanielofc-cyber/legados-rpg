/* guarda as ferramentas no aparelho para abrirem sem internet; com internet, busca sempre a versão nova */
const C='legados-1';
addEventListener('install',()=>skipWaiting());addEventListener('activate',e=>e.waitUntil(clients.claim()));
const guarda=async(q,r)=>{if(r&&r.ok&&r.type==='basic')await(await caches.open(C)).put(q,r.clone());return r};
addEventListener('message',e=>{const l=e.data&&e.data.guarda;if(Array.isArray(l))e.waitUntil((async()=>{const c=await caches.open(C);for(const u of l)if(new URL(u).origin===location.origin&&!await c.match(u))try{await c.add(u)}catch{}})())});
addEventListener('fetch',e=>{const q=e.request,u=new URL(q.url);if(q.method!=='GET'||u.origin!==location.origin)return;
 e.respondWith((async()=>{const c=await caches.open(C),v=await c.match(q,{ignoreSearch:true});if(v&&/\.webp$/.test(u.pathname))return v;const rede=fetch(q).then(r=>guarda(q,r));if(!v)return rede;rede.catch(()=>{});return Promise.race([rede.catch(()=>v),new Promise(r=>setTimeout(()=>r(v),4000))])})())});
