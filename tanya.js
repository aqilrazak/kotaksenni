/* Butang & panel "Tanya KotakSenni". Data soalan dalam faq.js. Harga daripada promo-config.js. Tiada AI, tiada storan, tiada analitik. */
(function () {
  if (typeof FAQ === 'undefined' || !document.currentScript) return;
  var ASAS = new URL('.', document.currentScript.src).href;
  var KEDAI_URL = 'https://script.google.com/macros/s/AKfycbz3tv0OOfQswNXGQcuy__MqfEk_qq_xgynj8hqlZchcJYtNbj1Mrpo_c-eWwphpYu8/exec';
  var WA_NO = '601169497101';
  var SINONIM = {relif:'relief', releif:'relief', relieve:'relief', rilif:'relief', ascx:'asc', jadwal:'jadual', jdual:'jadual', karekter:'karakter', charakter:'karakter', recipt:'resit', receipt:'resit', discount:'diskaun', price:'harga', buy:'beli'};
  var ABAI = ' saya kami nak boleh ke tak ada apa itu ni macam mana yang untuk dengan di dan atau kalau bila dah belum sistem kotaksenni cikgu buat guna '.split(' ');

  function normal(t) {
    return ' ' + String(t || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '')
      .replace(/[^a-z0-9]+/g, ' ').trim().split(' ')
      .map(function (w) { return SINONIM.hasOwnProperty(w) ? SINONIM[w] : w; }).join(' ') + ' ';
  }
  function cari(teks) {
    var q = normal(teks);
    return FAQ.map(function (f, i) {
      var skor = 0;
      f.kata_kunci.forEach(function (k) { var n = normal(k); if (q.indexOf(n) > -1) skor += 2 * (n.trim().split(' ').length); });
      if (skor) normal(f.soalan).trim().split(' ').forEach(function (w) { if (ABAI.indexOf(w) < 0 && q.indexOf(' ' + w + ' ') > -1) skor += 0.5; });
      if (normal(f.soalan) === q) skor += 100;
      return {f: f, skor: skor, i: i};
    }).filter(function (x) { return x.skor > 0; }).sort(function (a, b) { return b.skor - a.skor || a.i - b.i; }).map(function (x) { return x.f; });
  }

  function el(tag, kelas, teks) { var e = document.createElement(tag); if (kelas) e.className = kelas; if (teks) e.textContent = teks; return e; }
  function waUrl(soalan) {
    return 'https://wa.me/' + WA_NO + '?text=' + encodeURIComponent('Salam KotakSenni, saya nak tanya' + (soalan ? ': ' + soalan : '.'));
  }
  function pautan(teks, href, kelas, luar) {
    var a = el('a', 'ty-aksi ' + (kelas || ''), teks); a.href = href;
    if (luar) { a.target = '_blank'; a.rel = 'noopener'; }
    return a;
  }
  function aksi(kod) {
    var m = String(kod).match(/^(\w+):([^|]+)(?:\|(.+))?$/); if (!m) return null;
    if (m[1] === 'lihat') return pautan(m[3] || (m[2] === '08' ? 'Lihat Bundle' : 'Lihat sistem'), ASAS + 'system.html?produk=' + encodeURIComponent(m[2]));
    if (m[1] === 'beli') return pautan(m[3] || (m[2] === '08' ? 'Beli Bundle' : 'Beli'), KEDAI_URL + '?p=' + encodeURIComponent(m[2]), 'ty-beli', true);
    return pautan(m[3] || 'Buka', ASAS + m[2]);
  }
  // Semua harga daripada promo-config.js melalui promo.js.
  var KP = window.KSPromo;
  if (!KP) (function muat(a) { // halaman tanpa promo.js (cth ebook)
    if (!a.length) { KP = window.KSPromo; return; }
    var s = document.createElement('script'); s.src = ASAS + a[0]; s.onload = function () { muat(a.slice(1)); }; document.head.appendChild(s);
  })(['promo-config.js', 'promo.js']);
  function esc(t) { return String(t).replace(/[&<>"]/g, function (c) { return {'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;'}[c]; }); }
  function barisHarga(h) {
    return '<b>' + esc(h.nama) + '</b>: ' + (h.promo ? '<s>' + KP.rm(h.biasa) + '</s> ' : '') + '<b>' + KP.rm(h.harga) + '</b>' +
      (h.promo ? ' (' + esc(h.promo.nama) + ', ' + KP.kiraan(h.promo).replace(/^Tamat/, 'tamat') + ')' : '') + (h.bonus ? '<br>🎁 ' + esc(h.bonus) : '');
  }
  function jawapanFaq(f) {
    if (!KP) return f.jawapan;
    if (f.jenis === 'promo') {
      var a = KP.aktif(); if (!a.length) return f.jawapan;
      return a.map(function (pr) {
        var s = KP.senarai(pr);
        return 'Ada! <b>' + esc(pr.nama) + '</b>: ' + (s.length ? '<br>' + s.map(function (h) { return '<b>' + esc(h.nama) + '</b> <s>' + KP.rm(h.biasa) + '</s> <b>' + KP.rm(h.harga) + '</b>'; }).join('<br>') + '<br>' : 'potongan <b>' + esc(KP.apa(pr)) + '</b>. ') + KP.kiraan(pr) + '.';
      }).join('<br>');
    }
    var kod = f.butang.map(function (b) { return (b.match(/^(?:lihat|beli):([^|]+)/) || [])[1]; }).filter(function (k, i, x) { return k && x.indexOf(k) === i; });
    var h = kod.map(KP.harga).filter(Boolean);
    return f.jawapan + (h.length ? '<br><br>' + h.map(barisHarga).join('<br>') : '');
  }
  // "harga kokurikulum": padankan nama sistem dalam promo-config.js.
  var UMUM = ' sistem guru murid sekolah digital tahunan bilik rekod program kotaksenni lengkap asas dan pelaporan ';
  var PANGGILAN = {kokum: 'kokurikulum', koku: 'kokurikulum', opr: 'report', disiplin: 'sahsiah', rumah: 'sukan'};
  function cariHarga(teks) {
    var q = normal(teks); if (!KP || !/ (harga|berapa|kos|rm) /.test(q)) return null;
    var kata = q.trim().split(' ').map(function (w) { return PANGGILAN[w] || w; });
    var a = KP.produk().map(function (h) {
      var n = normal(h.nama).trim().split(' ');
      return {h: h, skor: kata.filter(function (w, i) { return kata.indexOf(w) === i && UMUM.indexOf(' ' + w + ' ') < 0 && w.length > 2 && n.indexOf(w) > -1; }).length};
    }).filter(function (x) { return x.skor; }).sort(function (x, y) { return y.skor - x.skor; });
    a = a.filter(function (x) { return x.skor === a[0].skor; }).slice(0, 4);
    if (!a.length) return null;
    return {id: 'harga-produk', kategori: 'Cara beli & bayaran', soalan: teks, kata_kunci: [], jawapan: 'Bayar sekali, satu sekolah.',
      butang: a.length === 1 && a[0].h.kod.length === 2 ? ['lihat:' + a[0].h.kod, 'beli:' + a[0].h.kod] : a.map(function (x) { return 'beli:' + x.h.kod + '|Beli ' + x.h.nama; })};
  }

  var butang, panel, log, input;

  function cip(f) { var b = el('button', 'ty-cip', f.soalan); b.type = 'button'; b.onclick = function () { tanya(f.soalan, f); }; return b; }
  function menu() {
    var kotak = el('div', 'ty-menu'), tab = el('div', 'ty-tab'), senarai = el('div', 'ty-senarai');
    var kategori = FAQ.map(function (f) { return f.kategori; }).filter(function (k, i, a) { return a.indexOf(k) === i; });
    function pilih(k) {
      Array.prototype.forEach.call(tab.children, function (b) { b.setAttribute('aria-pressed', b.textContent === k); });
      senarai.textContent = '';
      FAQ.filter(function (f) { return f.kategori === k; }).forEach(function (f) { senarai.appendChild(cip(f)); });
    }
    kategori.forEach(function (k) { var b = el('button', 'ty-kat', k); b.type = 'button'; b.onclick = function () { pilih(k); }; tab.appendChild(b); });
    kotak.appendChild(tab); kotak.appendChild(senarai); pilih(kategori[0]);
    return kotak;
  }
  function gelembung(kelas, html) { var d = el('div', 'ty-msg ' + kelas); if (html) d.innerHTML = html; log.appendChild(d); return d; }

  function tanya(soalan, f) {
    var padan = f ? [f] : cari(soalan), hp = f ? null : cariHarga(soalan);
    if (hp) padan.unshift(hp);
    f = padan[0];
    var q = gelembung('ty-saya'); q.textContent = soalan;
    var j = gelembung('ty-bot', f ? jawapanFaq(f) : 'Saya tak pasti. Tanya terus Aqil ya, cikgu.');
    var baris = el('div', 'ty-baris');
    if (f) f.butang.forEach(function (k) { var a = aksi(k); if (a) baris.appendChild(a); });
    baris.appendChild(pautan('WhatsApp', waUrl(soalan), 'ty-wa', true));
    j.appendChild(baris);
    var susul = el('div', 'ty-susul');
    if (f) {
      var lain = padan.slice(1, 3);
      FAQ.filter(function (x) { return x.kategori === f.kategori && x !== f && lain.indexOf(x) < 0; })
        .slice(0, 2 - lain.length).forEach(function (x) { lain.push(x); });
      lain.forEach(function (x) { susul.appendChild(cip(x)); });
    }
    var semua = el('button', 'ty-cip ty-semua', 'Soalan lain'); semua.type = 'button';
    semua.onclick = function () { var m = menu(); log.appendChild(m); log.scrollTop = m.offsetTop - 10; m.querySelector('button').focus({preventScroll: true}); };
    susul.appendChild(semua); log.appendChild(susul);
    log.scrollTop = q.offsetTop - 10;
    if (document.activeElement === document.body) j.focus({preventScroll: true});
  }

  function buka() {
    panel.hidden = false; butang.setAttribute('aria-expanded', 'true');
    document.documentElement.classList.add('ty-buka');
    panel.querySelector('.ty-tutup').focus();
  }
  function tutup() {
    panel.hidden = true; butang.setAttribute('aria-expanded', 'false');
    document.documentElement.classList.remove('ty-buka');
    butang.focus({preventScroll: true});
  }

  function pasang() {
    butang = el('button', 'ty-btn'); butang.type = 'button';
    butang.innerHTML = '<span aria-hidden="true">💬</span> Tanya<span class="ty-penuh"> KotakSenni</span>';
    butang.setAttribute('aria-label', 'Tanya KotakSenni'); butang.setAttribute('aria-haspopup', 'dialog'); butang.setAttribute('aria-expanded', 'false');
    panel = el('div', 'ty-panel'); panel.hidden = true;
    panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Tanya KotakSenni');
    panel.innerHTML = '<div class="ty-atas"><div><strong>Tanya KotakSenni</strong><small>Soalan lazim</small></div><button type="button" class="ty-tutup" aria-label="Tutup">✕</button></div>' +
      '<div class="ty-log" aria-live="polite"></div>' +
      '<form class="ty-bawah"><input type="text" class="ty-input" placeholder="Taip soalan, cth: relief" aria-label="Taip soalan anda" maxlength="200" autocomplete="off" enterkeyhint="search"><button type="submit" class="ty-hantar" aria-label="Cari jawapan">➤</button></form>';
    document.body.appendChild(butang); document.body.appendChild(panel);
    log = panel.querySelector('.ty-log'); input = panel.querySelector('.ty-input');
    gelembung('ty-bot', 'Hai cikgu! 👋 Pilih soalan di bawah, atau taip sendiri.');
    log.appendChild(menu());
    butang.onclick = function () { panel.hidden ? buka() : tutup(); };
    panel.querySelector('.ty-tutup').onclick = tutup;
    panel.querySelector('form').onsubmit = function (e) {
      e.preventDefault(); var t = input.value.trim(); if (!t) return; input.value = ''; tanya(t);
    };
    // Pautan ke halaman yang sama (#produk) perlu tutup panel supaya nampak
    log.addEventListener('click', function (e) { var a = e.target.closest('a'); if (a && !a.target) tutup(); });
    document.addEventListener('keydown', function (e) {
      if (panel.hidden) return;
      if (e.key === 'Escape') { tutup(); return; }
      // Skrin penuh (telefon): kekalkan fokus dalam panel
      if (e.key !== 'Tab' || !window.matchMedia('(max-width:640px)').matches) return;
      var f = panel.querySelectorAll('button, a[href], input'), mula = f[0], akhir = f[f.length - 1];
      if (e.shiftKey && document.activeElement === mula) { e.preventDefault(); akhir.focus(); }
      else if (!e.shiftKey && document.activeElement === akhir) { e.preventDefault(); mula.focus(); }
    });
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
