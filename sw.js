importScripts('js/libraries/cache-polyfill.js');

let CACHE_VERSION = 'app-v41';
let CACHE_FILES = [
    '/',
    'index.html',
    'js/libraries/jquery.min.js',
    'js/libraries/bootstrap.min.js',
    'js/libraries/sweetalert2.all.min.js',
    'js/libraries/jspdf.umd.min.js',
    'js/app.js',
    'js/utils.js',
    'js/selector.js',
    'js/snapshots.js',
    'js/timer.js',
    'js/unicode-picker.js',
    'js/unicode-symbols.js',
    'js/white-noise-player.js',
    'js/vendor/clackety/index.js',
    'js/vendor/clackety/audio.js',
    'js/vendor/clackety/catalog.js',
    'js/vendor/clackety/generated/everglide-oreo.js',
    'css/bootstrap.min.css',
    'css/style.css',
    'css/snapshots.css',
    'favicon.ico',
    'manifest.json',
    'img/icon-48.png',
    'img/icon-96.png',
    'img/icon-144.png',
    'img/icon-196.png',
    'img/navbar/copy.svg',
    'img/navbar/delete.svg',
    'img/navbar/download.svg',
    'img/navbar/dark-theme.svg',
    'img/navbar/light-theme.svg',
    'img/navbar/music.svg',
    'img/navbar/pip.svg',
    'img/navbar/preferences.svg',
    'img/navbar/share.svg',
    'img/navbar/dropdown.svg',
    'img/navbar/timer.svg',
    'img/tooltip.svg',
    'img/amitmerchant-icon.svg',
    'fonts/OpenDyslexic-Regular.otf',
    'fonts/Cookie-Regular.ttf',
    'fonts/SpecialElite-Regular.ttf',
    'fonts/Schoolbell-Regular.ttf',
    'sounds/inside-a-train.mp3',
    'sounds/morse-code.mp3',
    'sounds/rain-on-umbrella.mp3',
    'sounds/walk-in-snow.mp3',
    'sounds/typewriter/typewriter-key-press-02.mp3',
    'sounds/typewriter/typewriter-carriage-return-01.mp3',
    'sounds/typewriter/space.mp3',
    'sounds/short-alarm-beep.mp3'
];

self.addEventListener('install', function (event) {
    event.waitUntil(
        caches.open(CACHE_VERSION)
            .then(function (cache) {
                console.log('Opened cache');
                return cache.addAll(CACHE_FILES);
            })
    );
});

self.addEventListener('fetch', function (event) {
    event.respondWith(
        fetch(event.request).catch(function () {
            return caches.match(event.request).then(res => res || caches.match('index.html'));
        })
    );
});

self.addEventListener('activate', function (event) {
    event.waitUntil(
        caches.keys().then(function (keys) {
            return Promise.all(keys.map(function (key, i) {
                if (key !== CACHE_VERSION) {
                    return caches.delete(keys[i]);
                }
            }))
        })
    )
});

function requestBackend(event) {
    var url = event.request.clone();
    return fetch(url).then(function (res) {
        //if not a valid response send the error
        if (!res || res.status !== 200 || res.type !== 'basic') {
            return res;
        }

        var response = res.clone();

        caches.open(CACHE_VERSION).then(function (cache) {
            cache.put(event.request, response);
        });

        return res;
    })
}
