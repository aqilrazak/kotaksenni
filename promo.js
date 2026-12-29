/* Kira harga semasa daripada promo-config.js. Jangan tulis harga di sini.
   Fungsi antara KS-KIRA-MULA dan KS-KIRA-TAMAT sama dengan yang dalam kedai (Apps Script). */
(function () {
  var CFG = window.KS_CONFIG; if (!CFG) return;
  /* KS-KIRA-MULA */
  function ksMasa(d, tamat) { return Date.parse(d + 'T00:00:00+08:00') + (tamat ? 864e5 : 0); }
  function ksDalam(x, kini) { return kini >= ksMasa(x.mula) && kini < ksMasa(x.tamat, true); }
  /* Harga promo satu produk dalam satu promo, atau 0 jika tiada / belum ditetapkan / tidak lebih murah. */
  function ksHargaPromo(pr, kod, biasa) {
    var h = pr.harga && pr.harga[kod] != null ? Number(pr.harga[kod]) :
      Number(pr.diskaun) > 0 && Number(pr.diskaun) < 100 && (pr.produk === 'SEMUA' || (pr.produk || []).indexOf(kod) > -1) ? Math.round(biasa * (100 - pr.diskaun)) / 100 : 0;
    return h > 0 && h < biasa ? Math.round(h * 100) / 100 : 0;
  }
  function ksKira(cfg, kod, kini) {
    var p = cfg.produk[kod]; if (!p || !(Number(p.harga) > 0)) return null;
    var r = {kod: kod, nama: p.nama, biasa: Number(p.harga), harga: Number(p.harga), promo: null, bonus: ''};
    (cfg.promo || []).forEach(function (pr) {
      var h = ksDalam(pr, kini) ? ksHargaPromo(pr, kod, r.biasa) : 0;
      if (h && h < r.harga) { r.harga = h; r.promo = pr; }
    });
    (cfg.bonus || []).forEach(function (b) { if (ksDalam(b, kini) && b.produk.indexOf(kod) > -1) r.bonus = b.label; });
    return r;
  }
  var KS_BULAN = ['Jan', 'Feb', 'Mac', 'Apr', 'Mei', 'Jun', 'Jul', 'Ogos', 'Sep', 'Okt', 'Nov', 'Dis'];
  function ksTarikh(d) { return Number(d.slice(8)) + ' ' + KS_BULAN[Number(d.slice(5, 7)) - 1]; }
  function ksKiraan(pr, kini) {
    var n = Math.floor((ksMasa(pr.tamat, true) - 1 - kini) / 864e5);
    return 'Tamat ' + ksTarikh(pr.tamat) + ' · ' + (n < 1 ? 'hari terakhir, 11:59 malam' : n + ' hari lagi');
  }
  /* KS-KIRA-TAMAT */

  function rm(n) { return 'RM' + (n % 1 ? n.toFixed(2) : n); }
  function kini() { return Date.now(); }
  function harga(kod) { return ksKira(CFG, kod, kini()); }
  /* Promo yang sedang berjalan dan sekurang-kurangnya satu produknya ada harga promo. */
  function aktif() {
    return (CFG.promo || []).filter(function (pr) {
      return ksDalam(pr, kini()) && Object.keys(CFG.produk).some(function (k) { return ksHargaPromo(pr, k, Number(CFG.produk[k].harga)); });
    });
  }
  function senarai(pr) { return Object.keys(pr.harga || {}).map(harga).filter(function (h) { return h && h.promo === pr; }); }
  function apa(pr) {
    if (pr.produk === 'SEMUA') return pr.diskaun + '% semua sistem';
    return senarai(pr).map(function (h) { return h.nama + ' ' + rm(h.harga); }).join(', ');
  }
  function ayat(pr) { return apa(pr) + ', ' + ksTarikh(pr.mula) + ' hingga ' + ksTarikh(pr.tamat) + '. ' + ksKiraan(pr, kini()); }

  window.KSPromo = {
    harga: harga, aktif: aktif, senarai: senarai, apa: apa, ayat: ayat, rm: rm, tarikh: ksTarikh,
    kiraan: function (pr) { return ksKiraan(pr, kini()); },
    hiasan: function () { return (CFG.hiasan || []).filter(function (h) { return ksDalam(h, kini()); })[0]; },
    produk: function () { return Object.keys(CFG.produk).map(harga); },
    /* Isi harga pada senarai PRODUK. hargaAsal (dipotong) hanya semasa promo. */
    isi: function (a) {
      a.forEach(function (p) {
        var h = harga(p.kod); if (!h) return;
        p.harga = rm(h.harga); p.hargaAsal = h.promo ? rm(h.biasa) : ''; p.bonus = h.bonus;
        p.promo = h.promo ? {id: h.promo.id, nama: h.promo.nama, kiraan: ksKiraan(h.promo, kini())} : null;
      });
    }
  };
  if (typeof PRODUK !== 'undefined') window.KSPromo.isi(PRODUK);
  /* Halaman yang dibiarkan terbuka melepasi tengah malam dimuat semula apabila pengguna kembali. */
  function keadaan() { return Math.floor((kini() + 288e5) / 864e5); }
  var asal = keadaan();
  document.addEventListener('visibilitychange', function () { if (!document.hidden && keadaan() !== asal) location.reload(); });
})();
