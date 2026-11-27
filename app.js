(function () {
  'use strict';
  var SPOTS = [
    { id: 'bambu', img: 'img/bambu.jpg', cat: 'Sejarah', icon: '🎋', name: 'Taman Bambu Runcing', tag: 'Taman & Sejarah', q: 'Taman Bambu Runcing Langsa',
      short: 'Taman kota bertema perjuangan dengan suasana teduh untuk bersantai.',
      desc: 'Ruang terbuka hijau di tengah kota dengan jalur santai, area duduk, dan ikon bambu runcing yang mudah dikenali. Cocok untuk keluarga dan foto sore hari.',
      hist: 'Bambu runcing adalah senjata sederhana para pejuang kemerdekaan Indonesia. Taman ini mengangkat simbol tersebut sebagai pengingat semangat perjuangan masyarakat Aceh dan Indonesia.',
      tips: 'Datang sore hari saat teduh. Bawa air minum dan jaga kebersihan taman.' },
    { id: 'mangrove', img: 'img/hero.jpg', cat: 'Alam', icon: '🌿', name: 'Hutan Mangrove Kuala Langsa', tag: 'Wisata Alam', q: 'Hutan Mangrove Kuala Langsa',
      short: 'Kawasan mangrove di pesisir Selat Malaka dengan jembatan kayu dan satwa pesisir.',
      desc: 'Hamparan hutan bakau di pesisir dengan jalur kayu untuk menyusuri rimbunnya mangrove. Banyak burung air dan biota pesisir yang dapat diamati.',
      hist: 'Kawasan mangrove ini dikembangkan sebagai hutan konservasi sekaligus ekowisata untuk melindungi garis pantai dari abrasi dan menjaga ekosistem pesisir Langsa.',
      tips: 'Pakai alas kaki nyaman dan pelindung matahari. Waktu terbaik: pagi atau menjelang senja. Jangan membuang sampah.' },
    { id: 'merdeka', img: 'img/merdeka.jpg', cat: 'Ruang Publik', icon: '🏟️', name: 'Lapangan Merdeka', tag: 'Ruang Publik', q: 'Lapangan Merdeka Langsa',
      short: 'Lapangan pusat kota untuk olahraga, acara, dan kuliner sore hari.',
      desc: 'Alun-alun kota yang ramai oleh warga untuk berolahraga, bermain, dan berkumpul. Di sekitarnya biasa ditemukan jajanan dan kuliner khas.',
      hist: 'Lapangan Merdeka menjadi pusat kegiatan masyarakat dan upacara hari besar nasional di Kota Langsa, mencerminkan semangat kemerdekaan sebagaimana namanya.',
      tips: 'Ramai pada sore dan akhir pekan. Coba kuliner sekitar dan perhatikan jadwal acara kota.' },
    { id: 'islamic', img: 'img/mesjid.jpg', cat: 'Religi', icon: '🕌', name: 'Masjid Raya Langsa', tag: 'Religi & Arsitektur', q: 'Islamic Center Langsa',
      short: 'Masjid megah dengan arsitektur menawan dan halaman yang luas.',
      desc: 'Bangunan ibadah dan pusat kegiatan keislaman dengan kubah dan halaman luas, indah dipotret terutama saat cahaya sore.',
      hist: 'Sebagai bagian dari identitas Aceh sebagai Serambi Mekkah, masjid dan pusat kegiatan keislaman memiliki peran penting dalam kehidupan sosial warga Langsa.',
      tips: 'Berpakaian sopan, hormati waktu salat, dan ikuti aturan pengunjung setempat.' },
    { id: 'pelabuhan', img: 'img/pelabuhan.jpg', cat: 'Bahari', name: 'Pelabuhan Kuala Langsa', tag: 'Wisata Bahari', q: 'Pelabuhan Kuala Langsa',
      short: 'Pelabuhan di muara dengan kapal nelayan dan pemandangan senja.',
      desc: 'Kawasan pelabuhan di muara Kuala Langsa tempat kapal nelayan berlabuh. Suasana sore hari cocok untuk menikmati langit senja dan memotret aktivitas bahari.',
      hist: 'Kuala Langsa sejak lama menjadi pintu aktivitas pelayaran dan perikanan di pesisir Langsa, dan kini juga dikenal sebagai bagian dari kawasan wisata pesisir.',
      tips: 'Datang menjelang senja, patuhi rambu keselamatan, dan jaga kebersihan area pelabuhan.' },
    { id: 'kuliner', img: 'img/kopi.jpg', cat: 'Kuliner', name: 'Sentra Kuliner Langsa', tag: 'Wisata Kuliner', q: 'kuliner khas Aceh Langsa',
      short: 'Cicipi mie Aceh, kopi, dan jajanan khas di berbagai sudut kota.',
      desc: 'Kota Langsa punya banyak warung dan kedai yang menyajikan masakan khas Aceh. Tanyakan rekomendasi warga setempat untuk pengalaman terbaik.',
      hist: 'Kuliner Aceh dikenal kaya rempah dan budaya warung kopi yang kuat, mencerminkan perpaduan pengaruh budaya di Nusantara.',
      tips: 'Periksa jam buka dan label halal, bawa uang tunai cadangan, dan coba menu khas yang ramai pembeli.' }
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
    cards.push({ el: b, cat: s.cat, key: (s.name + ' ' + s.tag).toLowerCase() });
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
  var cat = 'Semua';
  function apply() {
    var v = $('q').value.trim().toLowerCase(), n = 0;
    cards.forEach(function (c) {
      var ok = (cat === 'Semua' || c.cat === cat) && c.key.indexOf(v) !== -1;
      c.el.hidden = !ok; if (ok) n++;
    });
    $('empty').hidden = n > 0;
  }
  $('q').addEventListener('input', apply);
  var chips = document.querySelectorAll('.chipb');
  chips.forEach(function (b) {
    b.addEventListener('click', function () {
      cat = b.getAttribute('data-cat');
      chips.forEach(function (x) { x.classList.toggle('on', x === b); x.setAttribute('aria-pressed', String(x === b)); });
      apply();
    });
  });
  var links = document.querySelectorAll('.nav a:not(.btn)');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (en) {
      en.forEach(function (x) {
        if (x.isIntersecting) links.forEach(function (a) { a.classList.toggle('active', a.getAttribute('href') === '#' + x.target.id); });
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    ['beranda', 'wisata', 'kuliner', 'tentang', 'kontak'].forEach(function (id) { io.observe($(id)); });
  }
  $('yr').textContent = String(new Date().getFullYear());
})();
