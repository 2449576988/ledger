/* 外卖配送台账 - 离线缓存（网络优先，保证更新能生效） */
const CACHE = 'dorm-ledger-v2';
const SHELL = ['./', './index.html', './manifest.webmanifest', './assets/icon-192.png', './assets/icon-512.png'];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE)
      .then(function(c){
        return Promise.all(SHELL.map(function(u){
          return c.add(new Request(u, { cache: 'reload' }));
        }));
      })
      .then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.filter(function(k){ return k !== CACHE; }).map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});

self.addEventListener('fetch', function(e){
  if(e.request.method !== 'GET') return;
  const sameOrigin = new URL(e.request.url).origin === self.location.origin;

  // 页面导航：先走网络，拿最新版本；断网时才用缓存
  if(e.request.mode === 'navigate'){
    e.respondWith(
      fetch(e.request).then(function(resp){
        if(sameOrigin && resp && resp.status === 200){
          const copy = resp.clone();
          caches.open(CACHE).then(function(c){ c.put('./index.html', copy); });
        }
        return resp;
      }).catch(function(){
        return caches.match('./index.html').then(function(hit){
          return hit || caches.match('./');
        });
      })
    );
    return;
  }

  // 其它资源：先用缓存，同时后台更新
  e.respondWith(
    caches.match(e.request).then(function(hit){
      const network = fetch(e.request).then(function(resp){
        if(sameOrigin && resp && resp.status === 200){
          const copy = resp.clone();
          caches.open(CACHE).then(function(c){ c.put(e.request, copy); });
        }
        return resp;
      }).catch(function(){ return hit; });
      return hit || network;
    })
  );
});
