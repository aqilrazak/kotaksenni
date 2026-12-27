// Kira pelawat KotakSenni. Tiada nama, nombor telefon atau IP. Buka mana-mana halaman dengan ?jangankira=1 supaya lawatan sendiri tidak dikira.
(function () {
  var URL_KIRA = 'https://script.google.com/macros/s/AKfycbxsEqRHnpOqug88lJGpwAooVma_7AaU89Qr1yxAwwVaPXhLpwylV-On9W37gKAL-rhO/exec';
  if (!/^https:\/\/script\.google\.com\//.test(URL_KIRA) || navigator.webdriver) return;
  var q = new URLSearchParams(location.search);
  function simpan(s, k, v) { try { if (v !== undefined) s.setItem(k, v); return s.getItem(k); } catch (e) { return null; } }
  var L, S; try { L = localStorage; S = sessionStorage; } catch (e) { return; }
  if (q.get('jangankira') === '1') simpan(L, 'ksJanganKira', '1');
  if (q.get('jangankira') === '0') { try { L.removeItem('ksJanganKira'); } catch (e) {} }
  function pautanBeli(e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return null;
    var u; try { u = new URL(a.href); } catch (x) { return null; }
    return u.hostname === 'script.google.com' && u.searchParams.get('p') ? {a: a, u: u} : null;
  }
  // Peranti sendiri: beritahu halaman beli supaya lawatan ini tidak dikira.
  if (simpan(L, 'ksJanganKira')) {
    document.addEventListener('click', function (e) { var x = pautanBeli(e); if (x) { x.u.searchParams.set('x', '1'); x.a.href = x.u.toString(); } }, true);
    return;
  }
  function id() { return (Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2) + 'aaaaaaaa').slice(0, 14); }
  var p = simpan(L, 'ksPelawat') || simpan(L, 'ksPelawat', id()) || id();
  var s = simpan(S, 'ksSesi') || simpan(S, 'ksSesi', id()) || id();
  function sumber() {
    var u = (q.get('dari') || q.get('utm_source') || '').toLowerCase().slice(0, 30), r = '';
    try { r = document.referrer ? new URL(document.referrer).hostname : ''; } catch (e) {}
    var t = u || r;
    var peta = [[/threads/, 'Threads'], [/tiktok/, 'TikTok'], [/facebook|fb\.|^fb$/, 'Facebook'], [/instagram|^ig$/, 'Instagram'], [/linkedin|lnkd/, 'LinkedIn'], [/whatsapp|wa\.me|^wa$/, 'WhatsApp'], [/telegram|t\.me/, 'Telegram'], [/google\./, 'Google'], [/bing|duckduckgo|yahoo/, 'Carian lain'], [/youtube|youtu\.be/, 'YouTube']];
    if (!t || t === location.hostname) {
      var a = navigator.userAgent;
      return /Barcelona/i.test(a) ? 'Threads' : /tiktok|musical_ly|BytedanceWebview/i.test(a) ? 'TikTok' : /FBAN|FBAV/i.test(a) ? 'Facebook' : /Instagram/i.test(a) ? 'Instagram' : 'Terus';
    }
    for (var i = 0; i < peta.length; i++) if (peta[i][0].test(t)) return peta[i][1];
    return t.slice(0, 30);
  }
  // Sumber ikut lawatan pertama dalam 7 hari.
  function sumberAsal() {
    try { var x = JSON.parse(simpan(L, 'ksSumber7')); if (x && x.r && Date.now() - x.t < 6048e5) return x.r; } catch (e) {}
    var v = sumber(); simpan(L, 'ksSumber7', JSON.stringify({r: v, t: Date.now()})); return v;
  }
  var r = sumberAsal();
  var h = location.pathname.replace(/^\/(kotaksenni(\/|$))?/, '').replace(/(index)?\.html$/, '').replace(/\/$/, '') || 'utama';
  var d = /Mobi|Android|iPhone|iPad/i.test(navigator.userAgent) ? 'telefon' : 'komputer';
  function hantar(j, b) {
    var isi = JSON.stringify({j: j, p: p, s: s, h: h, r: r, b: b || '', d: d});
    try { if (navigator.sendBeacon && navigator.sendBeacon(URL_KIRA, isi)) return; } catch (e) {}
    try { fetch(URL_KIRA, {method: 'POST', mode: 'no-cors', keepalive: true, body: isi}); } catch (e) {}
  }
  hantar('lihat');
  if (h.indexOf('demo-') === 0) hantar('demo', h === 'demo-sistem' ? q.get('produk') : h === 'demo-kotakai' ? 'KOTAKAI' : 'DG-SLIP');
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]'); if (!a) return;
    var u; try { u = new URL(a.href); } catch (x) { return; }
    var x = pautanBeli(e);
    if (x) { // bawa ID rawak dan sumber ke halaman beli
      x.u.searchParams.set('v', p); x.u.searchParams.set('r', r); a.href = x.u.toString();
      hantar('beli', x.u.searchParams.get('p'));
    }
    else if (u.hostname === 'wa.me' || /(^|\.)whatsapp\.com$/.test(u.hostname)) hantar('wa');
  }, true);
})();
