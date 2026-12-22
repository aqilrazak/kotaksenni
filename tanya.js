/* Butang & panel "Tanya KotakSenni". Data soalan dalam faq.js. Tiada AI, tiada storan, tiada analitik. */
(function () {
  if (typeof FAQ === 'undefined' || !document.currentScript) return;
  var ASAS = new URL('.', document.currentScript.src).href;
  var KEDAI_URL = 'https://script.google.com/macros/s/AKfycbz3tv0OOfQswNXGQcuy__MqfEk_qq_xgynj8hqlZchcJYtNbj1Mrpo_c-eWwphpYu8/exec';
  var WA_NO = '601126948623';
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
  function jawapanFaq(f) {
    if (f.tamat && Date.now() >= new Date(f.tamat + 'T00:00:00+08:00').getTime() + 864e5) return f.jawapan_lepas || '';
    return f.jawapan;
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
    var padan = f ? [f] : cari(soalan);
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
