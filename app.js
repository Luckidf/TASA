(function () {
  'use strict';
  var SPOTS = [
    { id: 'bambu', img: 'img/bambu.jpg', icon: '🎋', name: 'Taman Bambu Runcing', tag: 'Taman & Sejarah', q: 'Taman Bambu Runcing Langsa',
      short: 'Taman kota bertema perjuangan dengan suasana teduh untuk bersantai.',
      desc: 'Ruang terbuka hijau di tengah kota dengan jalur santai, area duduk, dan ikon bambu runcing yang mudah dikenali. Cocok untuk keluarga dan foto sore hari.',
      hist: 'Bambu runcing adalah senjata sederhana para pejuang kemerdekaan Indonesia. Taman ini mengangkat simbol tersebut sebagai pengingat semangat perjuangan masyarakat Aceh dan Indonesia.',
      tips: 'Datang sore hari saat teduh. Bawa air minum dan jaga kebersihan taman.' },
    { id: 'mangrove', img: 'img/hero.jpg', icon: '🌿', name: 'Hutan Mangrove Kuala Langsa', tag: 'Wisata Alam', q: 'Hutan Mangrove Kuala Langsa',
      short: 'Kawasan mangrove di pesisir Selat Malaka dengan jembatan kayu dan satwa pesisir.',
      desc: 'Hamparan hutan bakau di pesisir dengan jalur kayu untuk menyusuri rimbunnya mangrove. Banyak burung air dan biota pesisir yang dapat diamati.',
      hist: 'Kawasan mangrove ini dikembangkan sebagai hutan konservasi sekaligus ekowisata untuk melindungi garis pantai dari abrasi dan menjaga ekosistem pesisir Langsa.',
      tips: 'Pakai alas kaki nyaman dan pelindung matahari. Waktu terbaik: pagi atau menjelang senja. Jangan membuang sampah.' },
    { id: 'merdeka', img: 'img/merdeka.jpg', icon: '🏟️', name: 'Lapangan Merdeka', tag: 'Ruang Publik', q: 'Lapangan Merdeka Langsa',
      short: 'Lapangan pusat kota untuk olahraga, acara, dan kuliner sore hari.',
      desc: 'Alun-alun kota yang ramai oleh warga untuk berolahraga, bermain, dan berkumpul. Di sekitarnya biasa ditemukan jajanan dan kuliner khas.',
      hist: 'Lapangan Merdeka menjadi pusat kegiatan masyarakat dan upacara hari besar nasional di Kota Langsa, mencerminkan semangat kemerdekaan sebagaimana namanya.',
      tips: 'Ramai pada sore dan akhir pekan. Coba kuliner sekitar dan perhatikan jadwal acara kota.' },
    { id: 'islamic', img: 'img/mesjid.jpg', icon: '🕌', name: 'Mesjid Raya Langsa', tag: 'Religi & Arsitektur', q: 'Islamic Center Langsa',
      short: 'Masjid megah dengan arsitektur menawan dan halaman yang luas.',
      desc: 'Bangunan ibadah dan pusat kegiatan keislaman dengan kubah dan halaman luas, indah dipotret terutama saat cahaya sore.',
      hist: 'Sebagai bagian dari identitas Aceh sebagai Serambi Mekkah, masjid dan pusat kegiatan keislaman memiliki peran penting dalam kehidupan sosial warga Langsa.',
      tips: 'Berpakaian sopan, hormati waktu salat, dan ikuti aturan pengunjung setempat.' }
  ];
  var $ = function (id) { return document.getElementById(id); };
  var toastTimer;
  function toast(msg) {
    var t = $('toast');
    t.textContent = msg;
    t.classList.add('show');
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () { t.classList.remove('show'); }, 3200);
  }
  function el(tag, cls, text) {
    var e = document.createElement(tag);
    if (cls) e.className = cls;
    if (text) e.textContent = text;
    return e;
  }
  var grid = $('grid'), cards = [];
  SPOTS.forEach(function (s) {
    var b = el('button', 'card c-' + s.id);
    b.type = 'button';
    b.setAttribute('aria-label', 'Lihat detail ' + s.name);
    var art = el('img', 'cimg');
    art.src = s.img;
    art.alt = 'Ilustrasi ' + s.name;
    art.loading = 'lazy';
    var body = el('div', 'card-b');
    body.appendChild(el('h3', '', s.name));
    body.appendChild(el('p', '', s.short));
    body.appendChild(el('span', 'more', 'Lihat detail →'));
    b.appendChild(art);
    b.appendChild(body);
    b.addEventListener('click', function () { openSpot(s); });
    grid.appendChild(b);
    cards.push({ el: b, key: (s.name + ' ' + s.tag).toLowerCase() });
  });
  var dlg = $('dlg');
  function openSpot(s) {
    $('dImg').src = s.img;
    $('dImg').alt = 'Ilustrasi ' + s.name;
    $('dTitle').textContent = s.name;
    $('dTag').textContent = s.tag;
    $('dDesc').textContent = s.desc;
    $('dHist').textContent = s.hist;
    $('dTips').textContent = s.tips;
    $('dMap').href = 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(s.q + ', Langsa, Aceh');
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }
  function closeDlg() { if (dlg.close) dlg.close(); else dlg.removeAttribute('open'); }
  $('dClose').addEventListener('click', closeDlg);
  dlg.addEventListener('click', function (e) { if (e.target === dlg) closeDlg(); });

  var nav = $('nav'), mb = $('menuBtn');
  mb.addEventListener('click', function () {
    var o = nav.classList.toggle('open');
    mb.setAttribute('aria-expanded', String(o));
  });
  nav.addEventListener('click', function (e) {
    if (e.target.tagName === 'A') { nav.classList.remove('open'); mb.setAttribute('aria-expanded', 'false'); }
  });

  $('form').addEventListener('submit', function (e) {
    e.preventDefault();
    var n = $('nama').value.trim(), m = $('email').value.trim(), p = $('pesan').value.trim();
    var err = $('err');
    if (n.length < 2) { err.textContent = 'Nama minimal 2 karakter.'; return; }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(m)) { err.textContent = 'Format email tidak valid.'; return; }
    if (p.length < 10) { err.textContent = 'Pesan minimal 10 karakter.'; return; }
    err.textContent = '';
    this.reset();
    toast('Terima kasih, ' + n + '! Masukanmu sudah tercatat.');
  });
  $('q').addEventListener('input', function () {
    var v = this.value.trim().toLowerCase(), n = 0;
    cards.forEach(function (c) { var ok = c.key.indexOf(v) !== -1; c.el.hidden = !ok; if (ok) n++; });
    $('empty').hidden = n > 0;
  });
  var links = document.querySelectorAll('.nav a:not(.btn)');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + x.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['beranda', 'wisata', 'tentang', 'kontak'].forEach(function (id) { io.observe($(id)); });
  }
  $('yr').textContent = String(new Date().getFullYear());
})();
