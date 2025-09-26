self.addEventListener('install', event => {
  console.log('SW Instalando...');
  self.skipWaiting(); //esto lo activa en fa
});

self.addEventListener('activate', event => {
  console.log('SW Activado');
  event.waitUntil(self.clients.claim()); 
});

self.addEventListener('fetch', event => {
  //por ahora vacio
  console.log('Fetch detectado:', event.request.url);
});

self.addEventListener('push', event => {
  console.log('Push recibido:', event);
});

self.addEventListener('sync', event => {
  console.log('Sync detectado:', event);
});

self.addEventListener('message', event => {
  console.log('Mensaje recibido:', event.data);
});
