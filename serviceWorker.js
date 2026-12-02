'use strict';
const NOM_CACHE='coffre-laboratoire-v1';
const RESSOURCES=['./','./index.html','./style.css','./application.js','./manifest.webmanifest','./icone-192.png','./icone-512.png'];
self.addEventListener('install',evenement=>{evenement.waitUntil(caches.open(NOM_CACHE).then(cache=>cache.addAll(RESSOURCES)));});
self.addEventListener('activate',evenement=>{evenement.waitUntil(caches.keys().then(noms=>Promise.all(noms.filter(nom=>nom.startsWith('coffre-laboratoire-')&&nom!==NOM_CACHE).map(nom=>caches.delete(nom)))).then(()=>self.clients.claim()));});
self.addEventListener('fetch',evenement=>{if(evenement.request.method!=='GET'||new URL(evenement.request.url).origin!==self.location.origin)return;evenement.respondWith(caches.match(evenement.request).then(reponse=>reponse||fetch(evenement.request)));});
