/* Lưu đệm để dùng ngoại tuyến khi phần mềm được đưa lên web (không cần khi mở tệp trực tiếp trên máy). */
const BAN = 'vn34-2026-12-20';
const LOI = ['./', 'index.html', 'tai-nguyen/css/app.css', 'thu-vien/d3.min.js', 'thu-vien/topojson-client.min.js',
  'du-lieu/thong-ke/tinh-34.js', 'du-lieu/thong-ke/don-vi-cap-xa.js', 'du-lieu/thong-ke/dia-li-bo-sung.js', 'du-lieu/nguon.js', 'du-lieu/ban-do/toan-quoc.js',
  'tai-nguyen/js/du-lieu.js', 'tai-nguyen/js/ban-do.js', 'tai-nguyen/js/thong-tin.js', 'tai-nguyen/js/xep-hang.js', 'tai-nguyen/js/so-sanh.js', 'tai-nguyen/js/luyen-tap.js', 'tai-nguyen/js/app.js'];
const MA = ['01','04','08','11','12','14','15','19','20','22','24','25','31','33','37','38','40','42','44','46','48','51','52','56','66','68','75','79','80','82','86','91','92','96'];
self.addEventListener('install', e => e.waitUntil(caches.open(BAN).then(c => c.addAll(LOI).then(() => c.addAll(MA.map(m => 'du-lieu/ban-do/xa/' + m + '.js')).catch(() => {}))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== BAN).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(r => r || fetch(e.request).then(res => {
    if (res.ok && new URL(e.request.url).origin === location.origin) { const b = res.clone(); caches.open(BAN).then(c => c.put(e.request, b)); }
    return res;
  })));
});
