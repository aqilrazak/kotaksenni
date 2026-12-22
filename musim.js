/* KotakSenni — hiasan bermusim + promo. Padam sendiri selepas tarikh tamat.
   Uji: ?musim=krismas | tahunbaru | sekolah */
(function () {
  var PROMO = {mula: '2026-12-21', tamat: '2027-01-04', diskaun: 0.5};
  var FASA = [
    {id: 'krismas', hingga: '2026-12-26', ikon: '🎄', tajuk: 'Promo Krismas', zarah: ['❄', '❅', '❆'], warna: '#7fb2de'},
    {id: 'tahunbaru', hingga: '2027-01-01', ikon: '🎆', tajuk: 'Promo Tahun Baru 2027', zarah: ['✦', '✧', '•', '✺'], warna: '#FFC20E'},
    {id: 'sekolah', hingga: '2027-01-04', ikon: '🎒', tajuk: 'Promo Buka Sekolah', zarah: ['✏️', '📚', '📐', '🖍️'], warna: ''}
  ];
  function myt(d) { return new Date(d + 'T00:00:00+08:00').getTime(); }
  var uji = (location.search.match(/[?&]musim=(\w+)/) || [])[1];
  var kini = Date.now();
  var fasa = uji ? FASA.filter(function (f) { return f.id === uji; })[0] : null;
  if (!fasa) {
    if (kini < myt(PROMO.mula) || kini >= myt(PROMO.tamat) + 864e5) return;
    fasa = FASA.filter(function (f) { return kini < myt(f.hingga) + 864e5; })[0];
  }
  if (!fasa) return;
  window.KS_PROMO = PROMO;

  // Harga promo pada kad sistem
  if (typeof PRODUK !== 'undefined') PRODUK.forEach(function (p) {
    var n = parseFloat(String(p.harga).replace(/[^\d.]/g, ''));
    if (!n) return;
    var baru = n * (1 - PROMO.diskaun);
    p.hargaAsal = p.harga;
    p.harga = 'RM' + (baru % 1 ? baru.toFixed(2) : baru);
  });


  // Nota harga halaman Sistem semasa promo
  function notaHarga() { var n = document.getElementById('nota-harga'); if (n) n.innerHTML = '<b>PROMO 50%</b> Semua sistem sehingga 4 Januari 2027. Selepas itu harga pelancaran hingga 31 Januari 2027.'; }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', notaHarga); else notaHarga();

  var hariLagi = Math.max(1, Math.ceil((myt(PROMO.tamat) + 864e5 - kini) / 864e5));
  var css = '.ms-bar{position:relative;z-index:60;background:#231F20;color:#fff;text-align:center;font:600 14px Inter,sans-serif;padding:9px 44px 9px 14px;line-height:1.4}' +
    '.ms-bar b{color:#FFC20E}.ms-bar a{color:#FFC20E;font-weight:700;margin-left:6px;white-space:nowrap}' +
    '.ms-bar button{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;color:#aaa;font-size:20px;cursor:pointer;line-height:1}' +
    '.ms-zarah{position:fixed;inset:0;pointer-events:none;z-index:50;overflow:hidden}' +
    '.ms-zarah i{position:absolute;top:-30px;font-style:normal;animation:msJatuh linear infinite;opacity:.85}' +
    '@keyframes msJatuh{to{transform:translate(var(--x),110vh) rotate(var(--r))}}' +
    '.pk-harga s{opacity:.55}.ms-label{display:inline-block;background:#e53935;color:#fff;font:800 11px Inter,sans-serif;padding:2px 7px;border-radius:6px;margin-left:6px;vertical-align:middle}' +
    '@media(prefers-reduced-motion:reduce){.ms-zarah{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function pasang() {
    try { if (sessionStorage.getItem('msTutup') === fasa.id) return tambahZarah(); } catch (e) {}
    var bar = document.createElement('div'); bar.className = 'ms-bar';
    bar.innerHTML = fasa.ikon + ' <b>' + fasa.tajuk + ':</b> potongan <b>50%</b> semua sistem · tamat ' +
      (hariLagi === 1 ? '<b>hari ini</b>' : 'dalam <b>' + hariLagi + ' hari</b>') +
      '<a href="' + (document.getElementById('senarai-produk') ? '#produk' : (location.pathname.indexOf('/kotakai/') > -1 ? '../' : '') + 'index#produk') + '">Lihat sistem →</a>' +
      '<button type="button" aria-label="Tutup">×</button>';
    bar.querySelector('button').onclick = function () { bar.remove(); try { sessionStorage.setItem('msTutup', fasa.id); } catch (e) {} };
    document.body.insertBefore(bar, document.body.firstChild);
    tambahZarah();
  }
  function tambahZarah() {
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var z = document.createElement('div'); z.className = 'ms-zarah'; z.setAttribute('aria-hidden', 'true');
    var bil = window.innerWidth < 600 ? 14 : 26, h = '';
    for (var i = 0; i < bil; i++) {
      var s = fasa.zarah[i % fasa.zarah.length], saiz = 10 + Math.random() * 14;
      h += '<i style="left:' + (Math.random() * 100) + '%;font-size:' + saiz + 'px;' + (fasa.warna ? 'color:' + fasa.warna + ';' : '') +
        'animation-duration:' + (9 + Math.random() * 10) + 's;animation-delay:-' + (Math.random() * 18) + 's;--x:' + (Math.random() * 80 - 40) + 'px;--r:' + (Math.random() * 360) + 'deg">' + s + '</i>';
    }
    z.innerHTML = h; document.body.appendChild(z);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
