// Placeholder service worker so browsers that probe for Firebase Messaging
// do not receive a 404. Firebase Cloud Messaging is not enabled for this site.
self.addEventListener("install", () => self.skipWaiting());
self.addEventListener("activate", (event) => event.waitUntil(self.clients.claim()));
