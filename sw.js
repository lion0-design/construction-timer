self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('message', e => {
  if (e.data.type === 'SCHEDULE') {
    const { name, ms } = e.data;
    setTimeout(() => {
      self.registration.showNotification('建設完了！', {
        body: name + ' が完成しました！',
        icon: './icon.png',
        badge: './icon.png',
        tag: name,
        requireInteraction: true
      });
    }, ms);
  }
});
