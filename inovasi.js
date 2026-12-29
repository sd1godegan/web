/* Inovasi Kami — Slider + Modal ala Google Play Store (v182)
 * Ganti URL aplikasi pada field `url` dan tambahkan URL screenshot pada `screenshots`. */
(function(){
  var INOVASI_DATA = [
    {
      id: 'sis',
      name: 'SIS',
      cat: 'Portal Sekolah',
      color: 'linear-gradient(135deg,#14532d,#16a34a)',
      url: '', // Isi URL SIS live, contoh: 'https://sd1godegan.github.io/sis/'
      btnLabel: 'Buka Aplikasi',
      tagline: 'Presensi, izin murid, pengumuman, dan layanan sekolah terpadu.',
      desc: 'Sistem Informasi Sekolah (SIS) membantu guru, orang tua, dan murid mengakses informasi sekolah harian secara cepat, ringan, dan terpusat.',
      features: [
        'Presensi harian dan rekap bulanan per kelas.',
        'Pengajuan izin murid dan pantauan kehadiran oleh orang tua.',
        'Pengumuman, jadwal pelajaran, dan informasi sekolah terbaru.',
        'Mendukung pemasangan di HP (Android dan panduan Safari iPhone).'
      ],
      screenshots: [
        { src: '', caption: 'Beranda & Ringkasan Harian' },
        { src: '', caption: 'Presensi & Rekap Kelas' },
        { src: '', caption: 'Menu Layanan Orang Tua' }
      ]
    },
    {
      id: 'gembira',
      name: 'GEMBIRA',
      cat: 'Karakter',
      color: 'linear-gradient(135deg,#b45309,#f59e0b)',
      url: '', // Isi URL GEMBIRA live
      btnLabel: 'Buka Aplikasi',
      tagline: 'Pencatatan perilaku positif dan pembinaan karakter murid.',
      desc: 'GEMBIRA memudahkan guru mencatat perkembangan perilaku, apresiasi kebaikan, serta tindak lanjut pembinaan murid secara terstruktur.',
      features: [
        'Catatan perilaku positif dan pembinaan per murid.',
        'Ringkasan poin dan riwayat perkembangan kelas.',
        'Laporan cepat yang siap ditinjau guru dan admin.',
        'Dapat dibuka dari HP maupun laptop dengan mode offline ringan.'
      ],
      screenshots: [
        { src: '', caption: 'Dashboard GEMBIRA' },
        { src: '', caption: 'Input Catatan Perilaku' },
        { src: '', caption: 'Laporan & Riwayat Kelas' }
      ]
    },
    {
      id: '7kaih',
      name: 'Jurnal 7KAIH',
      cat: 'Pembiasaan',
      color: 'linear-gradient(135deg,#0369a1,#0ea5e9)',
      url: '', // Isi URL Jurnal 7KAIH live
      btnLabel: 'Buka Aplikasi',
      tagline: 'Jurnal harian 7 Kebiasaan Anak Indonesia Hebat.',
      desc: 'Membiasakan rutinitas positif murid di rumah dan di sekolah melalui pencatatan harian yang mudah diisi bersama orang tua.',
      features: [
        'Pencatatan harian 7 Kebiasaan Anak Indonesia Hebat.',
        'Pantauan rutin guru kelas untuk tiap murid.',
        'Ringkasan perkembangan bulanan yang mudah dibaca.',
        'Hemat kuota berkat cache lokal dan sinkronisasi cepat.'
      ],
      screenshots: [
        { src: '', caption: 'Isian Jurnal Harian' },
        { src: '', caption: 'Rekap Kebiasaan Kelas' },
        { src: '', caption: 'Pemantauan Orang Tua' }
      ]
    },
    {
      id: 'mpi',
      name: 'Rumah MPI',
      cat: 'Pembelajaran',
      color: 'linear-gradient(135deg,#6d28d9,#8b5cf6)',
      url: '', // Isi URL Rumah MPI live
      btnLabel: 'Buka Aplikasi',
      tagline: 'Kumpulan media pembelajaran interaktif bagi murid dan guru.',
      desc: 'Ruang belajar digital berisi media interaktif yang membantu murid memahami materi pelajaran secara visual dan menyenangkan.',
      features: [
        'Koleksi media pembelajaran interaktif lintas mata pelajaran.',
        'Tampilan ramah layar HP, tablet, maupun papan interaktif kelas.',
        'Akses praktis bagi guru saat mengajar maupun belajar mandiri di rumah.'
      ],
      screenshots: [
        { src: '', caption: 'Katalog Media Pembelajaran' },
        { src: '', caption: 'Tampilan Interaktif Kelas' }
      ]
    },
    {
      id: 'goals',
      name: 'GOALS',
      cat: 'Perpustakaan',
      color: 'linear-gradient(135deg,#0f766e,#14b8a6)',
      url: 'https://sd1godegan.github.io/goals/',
      btnLabel: 'Buka Aplikasi',
      tagline: 'Godegan Open Access Library System — Perpustakaan Kuncup Mekar.',
      desc: 'Sistem layanan perpustakaan digital untuk mengelola koleksi buku, sirkulasi peminjaman, serta katalog publik (OPAC) yang mudah diakses murid.',
      features: [
        'Katalog publik buku (OPAC) yang dapat dicari kapan saja.',
        'Pencatatan sirkulasi pinjam dan kembali buku secara rapi.',
        'Statistik koleksi per rak dan cetak barcode buku.'
      ],
      screenshots: [
        { src: '', caption: 'Katalog Publik Kuncup Mekar' },
        { src: '', caption: 'Detail Buku & Status Rak' },
        { src: '', caption: 'Panel Layanan Sirkulasi' }
      ]
    }
  ];

  function esc(s){
    return String(s || '').replace(/[&<>"']/g, function(m){
      return {'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[m];
    });
  }
  function iconSvg(id){
    var paths = {
      sis: '<path d="M3 10.5L12 3l9 7.5V20a1 1 0 0 1-1 1h-5v-6h-6v6H4a1 1 0 0 1-1-1z"/>',
      gembira: '<circle cx="12" cy="12" r="9"/><path d="M8.5 14.5s1.3 2 3.5 2 3.5-2 3.5-2M9 10h.01M15 10h.01"/>',
      '7kaih': '<path d="M12 3l2.6 5.3 5.9.9-4.2 4.1 1 5.9L12 16.5 6.7 19.2l1-5.9-4.2-4.1 5.9-.9z"/>',
      mpi: '<polygon points="6 4 20 12 6 20 6 4"/>',
      goals: '<path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z"/>'
    };
    return '<svg width="30" height="30" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (paths[id] || paths.sis) + '</svg>';
  }

  function initInovasi(){
    var track = document.getElementById('gd-inov-track');
    var dotsWrap = document.getElementById('gd-inov-dots');
    if (!track || !dotsWrap) return;

    var INOV_API = 'https://script.google.com/macros/s/AKfycbykLU92VwPj4hzSHx1M9pyarGMqMraD5vmTljvRWy1Q70PsQ6iF0rF_MHkh4ghOjfw/exec?action=publicInovasi';
    var INOV_CK = 'gd_inovasi_cache_v1';
    try {
      var cached = JSON.parse(localStorage.getItem(INOV_CK) || 'null');
      if (cached && cached.length) INOVASI_DATA = cached;
    } catch (_) {}

    function renderCards(){
      track.innerHTML = INOVASI_DATA.map(function(item, idx){
        var first = (item.screenshots && item.screenshots[0]) || { src: '', caption: '' };
        var media = first.src
          ? '<img src="' + esc(first.src) + '" alt="Tampilan ' + esc(item.name) + '" loading="lazy"/>'
          : iconSvg(item.id) + '<span style="font-size:12px;font-weight:700;margin-top:8px;opacity:.92">' + esc(first.caption || item.name) + '</span>';
        return '<button type="button" class="gd-inov-card" data-inov-idx="' + idx + '">' +
          '<div class="gd-inov-thumb" style="background:' + esc(item.color) + '">' + media +
            '<span class="gd-inov-thumb-badge">' + esc(item.cat) + '</span>' +
          '</div>' +
          '<div class="gd-inov-body">' +
            '<h3 class="gd-inov-title">' + esc(item.name) + '</h3>' +
            '<p class="gd-inov-tag">' + esc(item.tagline) + '</p>' +
            '<span class="gd-inov-cta">Lihat pratinjau &#8594;</span>' +
          '</div>' +
        '</button>';
      }).join('');

      dotsWrap.innerHTML = INOVASI_DATA.map(function(_, i){
        return '<button type="button" class="gd-inov-dot' + (i === 0 ? ' is-active' : '') + '" data-dot="' + i + '" aria-label="Slide ' + (i + 1) + '"></button>';
      }).join('');

      var cards = track.querySelectorAll('.gd-inov-card');
      for (var i = 0; i < cards.length; i++){
        cards[i].addEventListener('click', function(){
          openModal(parseInt(this.getAttribute('data-inov-idx'), 10) || 0);
        });
      }
      var dots = dotsWrap.querySelectorAll('.gd-inov-dot');
      for (var d = 0; d < dots.length; d++){
        dots[d].addEventListener('click', function(){
          var idx = parseInt(this.getAttribute('data-dot'), 10) || 0;
          var card = track.querySelector('[data-inov-idx="' + idx + '"]');
          if (card) track.scrollTo({ left: card.offsetLeft - 8, behavior: 'smooth' });
        });
      }
    }

    renderCards();

    var prev = document.getElementById('gd-inov-prev');
    var next = document.getElementById('gd-inov-next');
    if (prev) prev.addEventListener('click', function(){ track.scrollBy({ left: -300, behavior: 'smooth' }); });
    if (next) next.addEventListener('click', function(){ track.scrollBy({ left: 300, behavior: 'smooth' }); });

    track.addEventListener('scroll', function(){
      var active = Math.min(INOVASI_DATA.length - 1, Math.max(0, Math.round(track.scrollLeft / 294)));
      var curDots = dotsWrap.querySelectorAll('.gd-inov-dot');
      for (var k = 0; k < curDots.length; k++){
        curDots[k].classList.toggle('is-active', k === active);
      }
    }, { passive: true });

    if (window.fetch){
      fetch(INOV_API).then(function(r){ return r.json(); }).then(function(res){
        if (res && res.ok && Array.isArray(res.items) && res.items.length){
          INOVASI_DATA = res.items;
          try { localStorage.setItem(INOV_CK, JSON.stringify(res.items)); } catch (_) {}
          renderCards();
        }
      }).catch(function(){});
    }

    // Create modal once
    var backdrop = document.createElement('div');
    backdrop.className = 'gd-im-backdrop';
    backdrop.id = 'gd-inov-modal';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.innerHTML = '<div class="gd-im-box">' +
      '<div class="gd-im-top"><div class="gd-im-switch" id="gd-im-switch"></div><button type="button" class="gd-im-close" id="gd-im-close" aria-label="Tutup">&times;</button></div>' +
      '<div class="gd-im-body" id="gd-im-body"></div>' +
    '</div>';
    document.body.appendChild(backdrop);

    var zoom = document.createElement('div');
    zoom.className = 'gd-im-zoom';
    zoom.id = 'gd-im-zoom';
    zoom.innerHTML = '<img id="gd-im-zoom-img" alt="Pratinjau diperbesar"/>';
    document.body.appendChild(zoom);
    zoom.addEventListener('click', function(){ zoom.classList.remove('is-open'); });

    function closeModal(){
      backdrop.classList.remove('is-open');
      document.body.style.overflow = '';
    }
    document.getElementById('gd-im-close').addEventListener('click', closeModal);
    backdrop.addEventListener('click', function(ev){ if (ev.target === backdrop) closeModal(); });
    document.addEventListener('keydown', function(ev){
      if (ev.key === 'Escape'){
        if (zoom.classList.contains('is-open')) zoom.classList.remove('is-open');
        else if (backdrop.classList.contains('is-open')) closeModal();
      }
    });

    function openModal(idx){
      var item = INOVASI_DATA[idx] || INOVASI_DATA[0];
      var sw = document.getElementById('gd-im-switch');
      sw.innerHTML = INOVASI_DATA.map(function(x, i){
        return '<button type="button" class="gd-im-chip' + (i === idx ? ' is-active' : '') + '" data-sw="' + i + '">' + esc(x.name) + '</button>';
      }).join('');
      var chips = sw.querySelectorAll('.gd-im-chip');
      for (var c = 0; c < chips.length; c++){
        chips[c].addEventListener('click', function(){
          openModal(parseInt(this.getAttribute('data-sw'), 10) || 0);
        });
      }

      var shots = (item.screenshots || []).map(function(sh){
        if (sh.src){
          return '<div class="gd-im-shot" data-zoom="' + esc(sh.src) + '" style="background:' + esc(item.color) + '">' +
            '<img src="' + esc(sh.src) + '" alt="' + esc(sh.caption) + '" loading="lazy"/>' +
            (sh.caption ? '<small>' + esc(sh.caption) + '</small>' : '') +
          '</div>';
        }
        return '<div class="gd-im-shot" style="cursor:default;background:' + esc(item.color) + '">' +
          iconSvg(item.id) +
          '<small>' + esc(sh.caption || 'Slot Screenshot') + '</small>' +
        '</div>';
      }).join('');

      var openBtn = item.url
        ? '<a class="gd-im-open" href="' + esc(item.url) + '" target="_blank" rel="noopener">' + esc(item.btnLabel || 'Buka Aplikasi') + ' &#8599;</a>'
        : '<span class="gd-im-open is-disabled">Segera Hadir</span>';

      document.getElementById('gd-im-body').innerHTML =
        '<div class="gd-im-hero">' +
          '<div class="gd-im-icon" style="background:' + esc(item.color) + '">' + iconSvg(item.id) + '</div>' +
          '<div class="gd-im-meta"><h3>' + esc(item.name) + '</h3><span>' + esc(item.cat) + ' &bull; SD Negeri 1 Godegan</span></div>' +
          openBtn +
        '</div>' +
        '<div class="gd-im-gallery">' + shots + '</div>' +
        '<p class="gd-im-desc">' + esc(item.desc) + '</p>' +
        '<h4 class="gd-im-feat-title">Fitur Utama</h4>' +
        '<ul class="gd-im-feats">' + (item.features || []).map(function(f){ return '<li>' + esc(f) + '</li>'; }).join('') + '</ul>';

      var zels = document.querySelectorAll('#gd-im-body [data-zoom]');
      for (var z = 0; z < zels.length; z++){
        zels[z].addEventListener('click', function(){
          document.getElementById('gd-im-zoom-img').src = this.getAttribute('data-zoom');
          zoom.classList.add('is-open');
        });
      }

      backdrop.classList.add('is-open');
      document.body.style.overflow = 'hidden';
    }
  }

  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', initInovasi);
  else initInovasi();
})();
