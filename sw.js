self.addEventListener('install',function(){self.skipWaiting()});
self.addEventListener('activate',function(e){e.waitUntil(self.clients.claim())});

self.addEventListener('push',function(e){
  var d={};
  try{d=e.data?e.data.json():{}}catch(x){d={title:'Nova Market',body:e.data?e.data.text():''}}
  var title=d.title||'Nova Market';
  e.waitUntil(self.registration.showNotification(title,{
    body:d.body||'Nouveau message',
    icon:'icon-192.png',
    badge:'icon-192.png',
    tag:d.tag||'nova-msg',
    renotify:true,
    vibrate:[200,100,200],
    data:{uid:d.uid||null}
  }));
});

self.addEventListener('notificationclick',function(e){
  e.notification.close();
  var uid=(e.notification.data&&e.notification.data.uid)||'';
  var url=self.registration.scope+(uid?'?c='+encodeURIComponent(uid):'');
  e.waitUntil(self.clients.matchAll({type:'window',includeUncontrolled:true}).then(function(list){
    for(var i=0;i<list.length;i++){
      if(list[i].url.indexOf(self.registration.scope)===0){
        list[i].postMessage({openConv:uid});
        return list[i].focus();
      }
    }
    return self.clients.openWindow(url);
  }));
});
