const CACHE_NAME = 'spinecare-v3';
const ASSETS = [
    'index.html',
    'style.css',
    'app.js',
    'manifest.json',
    'icon-192.png',
    'icon-512.png',
    'assets/docx_images/image1.jpeg',
    'assets/docx_images/image2.jpeg',
    'assets/docx_images/image3.jpeg',
    'assets/docx_images/image4.jpeg',
    'assets/docx_images/image5.jpeg',
    'assets/docx_images/image6.jpeg',
    'assets/docx_images/image7.jpeg',
    'assets/docx_images/image8.jpeg',
    'assets/docx_images/image9.jpeg',
    'assets/docx_images/image10.jpeg',
    'assets/docx_images/image11.jpeg',
    'assets/docx_images/image12.jpeg',
    'assets/docx_images/image13.jpeg',
    'assets/docx_images/image14.jpeg',
    'assets/docx_images/image15.jpeg',
    'assets/docx_images/image16.jpeg',
    'assets/docx_images/image17.jpeg',
    'assets/docx_images/image18.jpeg',
    'assets/docx_images/image19.jpeg',
    'assets/docx_images/image20.jpeg',
    'assets/docx_images/image21.jpeg',
    'assets/docx_images/image22.jpeg',
    'assets/docx_images/image23.jpeg',
    'assets/docx_images/image24.jpeg',
    'assets/docx_images/image25.jpeg',
    'assets/docx_images/image26.jpeg',
    'assets/docx_images/image27.jpeg',
    'assets/docx_images/image28.jpeg',
    'assets/docx_images/image29.jpeg',
    'assets/docx_images/image30.jpeg',
    'assets/docx_images/image31.jpeg',
    'assets/docx_images/cervical_chin_tuck.png',
    'assets/docx_images/cervical_isometric.png',
    'assets/docx_images/cervical_lateral_stretch.png',
    'assets/docx_images/cervical_levator_scap.png',
    'assets/docx_images/cervical_upper_trap.png',
    'assets/docx_images/cervical_rotation.png'
];

self.addEventListener('install', e => {
    e.waitUntil(
        caches.open(CACHE_NAME).then(cache => cache.addAll(ASSETS))
    );
    self.skipWaiting();
});

self.addEventListener('activate', e => {
    e.waitUntil(
        caches.keys().then(keys =>
            Promise.all(keys.filter(k => k !== CACHE_NAME).map(k => caches.delete(k)))
        )
    );
    self.clients.claim();
});

self.addEventListener('fetch', e => {
    e.respondWith(
        caches.match(e.request).then(cached => cached || fetch(e.request))
    );
});
