self.addEventListener('install',e=>self.skipWaiting());
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{ if(e.request.mode==='navigate'){ e.respondWith(fetch(e.request).catch(()=>new Response('<meta charset=utf-8><meta name=viewport content="width=device-width"><body style="font:18px system-ui;padding:40px;text-align:center;background:#3b2518;color:#fbf3e6">인터넷 연결을 확인해 주세요<br><br><a style="color:#fbf3e6" href="./">다시 시도</a>',{headers:{'Content-Type':'text/html; charset=utf-8'}}))); } });
