/* Bar beli di bawah setiap demo. Harga datang daripada promo-config.js sahaja.
   Guna: <body data-demo="KOD">  (tanpa KOD, kod diambil daripada ?produk=) */
(function () {
  if (typeof PRODUK === 'undefined') return;
  var kod = document.body.getAttribute('data-demo'), pautan = new URLSearchParams(location.search).get('produk');
  if (!kod || (kod === '28' && pautan === '29')) kod = pautan;
  function cari(k) { return PRODUK.filter(function (p) { return p.kod === k; })[0]; }

  // Harga yang disebut dalam teks demo: <span data-harga="28">
  Array.prototype.forEach.call(document.querySelectorAll('[data-harga]'), function (el) {
    var x = cari(el.getAttribute('data-harga')); if (x) el.textContent = x.harga;
  });

  var p = cari(kod); if (!p) return;
  var pilihan = (kod === '28' || kod === '29') ? [['28', 'Individu'], ['29', 'Sekolah']] : null;

  var css = '.bb{position:fixed;left:0;right:0;bottom:0;z-index:80;background:#231F20;color:#fff;border-top:3px solid #FFC20E;' +
    'padding:8px 12px calc(8px + env(safe-area-inset-bottom));font:14px/1.3 system-ui,-apple-system,sans-serif;box-shadow:0 -4px 18px rgba(0,0,0,.25)}' +
    '.bb-dalam{max-width:1100px;margin:auto}' +
    '.bb-ajak{display:block;color:#FFC20E;font-weight:700;margin-bottom:5px}.bb-ajak[hidden]{display:none}' +
    '.bb-baris{display:flex;align-items:center;gap:10px}' +
    '.bb-info{flex:1;min-width:0}.bb-nama{display:block;font-weight:700;font-size:13px;overflow:hidden;display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical}' +
    '.bb-harga{display:block;white-space:nowrap}.bb-harga b{color:#FFC20E;font-size:18px;margin-right:6px}.bb-harga s{opacity:.65;font-size:13px}' +
    '.bb-tamat{display:block;font-size:12px;color:#FFC20E}.bb-tamat:empty{display:none}' +
    '.bb a{display:inline-flex;align-items:center;justify-content:center;min-height:44px;border-radius:10px;padding:6px 12px;font-weight:700;text-decoration:none;text-align:center;flex:none}' +
    '.bb .bb-wa{color:#fff;border:1.5px solid #8b8688;font-size:13px}.bb .bb-beli{background:#FFC20E;color:#231F20;min-width:76px;font-size:16px}' +
    '.bb-pilih{display:flex;gap:6px;margin-bottom:6px}.bb-pilih button{font:700 12px system-ui,sans-serif;border:1px solid #8b8688;background:none;color:#fff;border-radius:99px;padding:5px 12px;cursor:pointer}' +
    '.bb-pilih button[aria-pressed=true]{background:#fff;color:#231F20;border-color:#fff}' +
    '@media(max-width:380px){.bb-baris{flex-wrap:wrap}.bb-info{flex:0 0 100%}.bb .bb-wa,.bb .bb-beli{flex:1}}' +
    '@media print{.bb{display:none!important}body{padding-bottom:0!important}}';
  css += '.tm{width:min(1100px,calc(100% - 32px));margin:22px auto 0;background:#fff;border:1px solid #e4e1d8;border-left:5px solid #FFC20E;border-radius:12px;padding:14px 16px;font:15px/1.5 system-ui,-apple-system,sans-serif;color:#231F20}' +
    '.tm h2{font-size:18px;margin:0 0 6px}.tm ul{list-style:none;margin:0;padding:0;display:grid;gap:4px}.tm li:before{content:"✓";color:#16803c;font-weight:800;margin-right:8px}' +
    '.bb-dapat{display:block;font-size:12px;color:#d8d4cf;margin-bottom:5px}@media print{.tm{display:none!important}}';
  css += '.gs{width:min(1100px,calc(100% - 32px));margin:22px auto;font:14px/1.5 system-ui,-apple-system,sans-serif;color:#231F20}' +
    '.gs h2{font-size:20px;margin:0 0 4px}.gs p{margin:0 0 10px;color:#5d5b5e}' +
    '.gs-baris{display:flex;gap:10px;overflow-x:auto;padding-bottom:8px}' +
    '.gs-baris a{flex:0 0 min(78%,320px);border:1px solid #e4e1d8;border-radius:12px;overflow:hidden;background:#fff}' +
    '.gs-baris img{display:block;width:100%;height:200px;object-fit:contain}@media print{.gs{display:none!important}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  var bar = document.createElement('aside'); bar.className = 'bb no-print'; bar.setAttribute('aria-label', 'Beli sistem ini');
  bar.innerHTML = '<div class="bb-dalam"><span class="bb-ajak" role="status" hidden>Nak guna untuk sekolah cikgu?</span>' +
    (pilihan ? '<div class="bb-pilih">' + pilihan.map(function (x) { return '<button type="button" data-kod="' + x[0] + '">' + x[1] + '</button>'; }).join('') + '</div>' : '') +
    '<span class="bb-dapat"></span><div class="bb-baris"><div class="bb-info"><span class="bb-nama"></span><span class="bb-harga"><b></b><s></s></span><span class="bb-tamat"></span></div>' +
    '<a class="bb-wa" target="_blank" rel="noopener">Tanya WhatsApp</a><a class="bb-beli" target="_blank" rel="noopener">Beli</a></div></div>';
  document.body.appendChild(bar);

  var rupa = document.createElement('section'); rupa.className = 'gs no-print';
  rupa.innerHTML = '<h2>Rupa sistem sebenar</h2><p>Demo ini versi ringkas. Sistem sebenar berjalan dalam Google Sheets sekolah sendiri. Tekan gambar untuk lihat penuh.</p><div class="gs-baris"></div>';
  document.body.insertBefore(rupa, document.querySelector('body > footer') || bar);
  var termasuk = document.createElement('section'); termasuk.className = 'tm no-print';
  document.body.insertBefore(termasuk, rupa);
  // Hanya perkara yang memang termasuk dalam pembelian. DG- = pek digital (ZIP), 28 = seorang guru.
  function dapat(x) {
    var digital = x.kod.indexOf('DG-') === 0;
    var a = [x.kod === '28' ? 'Lesen untuk seorang guru, bayar sekali' : 'Lesen untuk satu sekolah, bayar sekali'];
    if (!digital && !x.tahan) a.push('Panduan PDF langkah demi langkah');
    a.push(digital ? 'Bantuan melalui WhatsApp' : 'Bantuan pemasangan percuma melalui WhatsApp');
    if (x.bonus) a.push(x.bonus);
    termasuk.innerHTML = '<h2>Yang cikgu dapat</h2><ul>' + a.map(function (t) { return '<li>' + t + '</li>'; }).join('') + '</ul>';
    bar.querySelector('.bb-dapat').textContent = (x.kod === '28' ? 'Lesen seorang guru' : 'Lesen satu sekolah') + (digital || x.tahan ? '' : ' · Panduan PDF') + ' · Bantuan WhatsApp';
  }
  function galeri(x) {
    if (x.tahan) {
      rupa.querySelector('.gs-baris').style.flexWrap = 'wrap';
      rupa.querySelector('h2').textContent = 'Paparan demo';
      rupa.querySelector('p').textContent = 'Gambar menggunakan data rekaan. Tekan gambar untuk lihat penuh.';
    }
    var baris = rupa.querySelector('.gs-baris'); baris.textContent = '';
    (x.galeri || [x.gambar]).forEach(function (g, i) {
      var a = document.createElement('a'); a.href = g; a.target = '_blank'; a.rel = 'noopener';
      var im = document.createElement('img'); im.loading = 'lazy'; im.alt = 'Paparan ' + (i + 1) + ' ' + x.nama;
      im.onerror = function () { im.onerror = null; im.src = g; };
      im.src = g === x.gambar ? g.replace('assets/', 'assets/kad/') : g;
      a.appendChild(im); baris.appendChild(a);
    });
  }
  function q(s) { return bar.querySelector(s); }
  function isi(x) {
    q('.bb-nama').textContent = x.nama;
    q('.bb-harga b').textContent = x.harga;
    q('.bb-harga s').textContent = x.hargaAsal || '';
    q('.bb-tamat').textContent = x.promo && !x.tahan ? x.promo.kiraan : '';
    q('.bb-wa').href = waUrl('Salam KotakSenni, saya dah cuba demo ' + x.nama + ' dan nak tanya lanjut.');
    if (x.tahan) q('.bb-beli').removeAttribute('href');
    else q('.bb-beli').href = urlBeli(x);
    q('.bb-beli').hidden = !!x.tahan;
    Array.prototype.forEach.call(bar.querySelectorAll('[data-kod]'), function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-kod') === x.kod); });
    dapat(x);
    galeri(x);
    ruang();
  }
  // Ruang di bawah halaman supaya bar tidak menutup butang demo.
  function ruang() {
    var t = bar.offsetHeight + 12 + 'px';
    document.body.style.setProperty('padding-bottom', t, 'important');
    document.documentElement.style.scrollPaddingBottom = t;
    document.documentElement.style.setProperty('--bb', t);
  }
  bar.addEventListener('click', function (e) {
    var b = e.target.closest('[data-kod]'); if (b) isi(cari(b.getAttribute('data-kod')));
  });
  window.addEventListener('resize', ruang);
  isi(p);

  window.ksAjak = function () { q('.bb-ajak').hidden = false; ruang(); };
})();
