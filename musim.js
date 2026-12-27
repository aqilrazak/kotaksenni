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


  var hariLagi = Math.max(1, Math.ceil((myt(PROMO.tamat) + 864e5 - kini) / 864e5));
  var css = '.ms-bar{position:relative;z-index:60;background:#231F20;color:#fff;text-align:center;font:600 14px Inter,sans-serif;padding:9px 44px 9px 14px;line-height:1.4}' +
    '.ms-bar b{color:#FFC20E}.ms-bar a{color:#FFC20E;font-weight:700;margin-left:6px;white-space:nowrap}' +
    '.ms-bar button{position:absolute;right:10px;top:50%;transform:translateY(-50%);background:none;border:0;color:#aaa;font-size:20px;cursor:pointer;line-height:1}' +
    '.ms-zarah{position:fixed;inset:0;pointer-events:none;z-index:50;overflow:hidden}' +
    '.ms-zarah i{position:absolute;top:-30px;font-style:normal;animation:msJatuh linear infinite;opacity:.85}' +
    '@keyframes msJatuh{to{transform:translate(var(--x),110vh) rotate(var(--r))}}' +
    '.ms-ringkas{display:none}@media(max-width:640px){.ms-penuh{display:none}.ms-ringkas{display:inline}.ms-bar{padding:8px 44px 8px 12px;font-size:13px}.ms-bar a{margin-left:12px;text-decoration:underline}.ms-zarah{z-index:-1}}' +
    '.pk-harga s{opacity:.55}.ms-label{display:inline-block;background:#e53935;color:#fff;font:800 11px Inter,sans-serif;padding:2px 7px;border-radius:6px;margin-left:6px;vertical-align:middle}' +
    '@media(prefers-reduced-motion:reduce){.ms-zarah{display:none}}' +
    '.ms-salji{position:fixed;left:0;top:0;width:100%;height:100%;pointer-events:none;z-index:50}' +
    '.ms-timbun{position:fixed;left:0;right:0;bottom:0;height:64px;pointer-events:none;z-index:51;animation:msTimbun 22s ease-out both}' +
    '.ms-timbun>svg.ms-bukit{position:absolute;inset:0;width:100%;height:100%;filter:drop-shadow(0 -3px 6px rgba(70,120,170,.28))}' +
    '.ms-orang{position:absolute;left:clamp(10px,5vw,90px);bottom:26px;width:92px;height:122px;transform-origin:50% 100%;animation:msMuncul .8s 5s cubic-bezier(.3,1.5,.5,1) both;filter:drop-shadow(0 4px 6px rgba(50,90,130,.3))}' +
    '.ms-lambai{transform-origin:67px 72px;animation:msLambai 1.1s ease-in-out infinite alternate}' +
    'body{padding-bottom:44px}' +
    '@media(max-width:640px){.ms-timbun{height:40px}.ms-orang{width:60px;height:80px;bottom:16px}body{padding-bottom:28px}}' +
    '@keyframes msTimbun{from{transform:translateY(75%)}to{transform:none}}' +
    '@keyframes msMuncul{from{transform:translateY(70px) scale(.5);opacity:0}to{transform:none;opacity:1}}' +
    '@keyframes msLambai{from{transform:rotate(-8deg)}to{transform:rotate(16deg)}}' +
    '@media(prefers-reduced-motion:reduce){.ms-timbun,.ms-orang,.ms-lambai{animation:none}}@media print{.ms-salji,.ms-timbun{display:none}}';
  var st = document.createElement('style'); st.textContent = css; document.head.appendChild(st);

  function pasang() {
    try { if (sessionStorage.getItem('msTutup') === fasa.id) return tambahZarah(); } catch (e) {}
    var bar = document.createElement('div'); bar.className = 'ms-bar';
    bar.innerHTML = '<span class="ms-penuh">' + fasa.ikon + ' <b>Sale Hujung Tahun &amp; Buka Sekolah</b>, 21 Disember hingga 4 Januari · </span><b>50%</b> <span class="ms-ringkas">diskaun</span><span class="ms-penuh">semua sistem</span> · tamat ' +
      (hariLagi === 1 ? '<b>hari ini</b>' : 'dalam <b>' + hariLagi + ' hari</b>') +
      '<a href="' + (/\/system(\.html)?$/.test(location.pathname) ? '#produk' : (location.pathname.indexOf('/kotakai/') > -1 ? '../' : '') + 'system#produk') + '">Lihat <span class="ms-penuh">sistem </span>→</a>' +
      '<button type="button" aria-label="Tutup">×</button>';
    bar.querySelector('button').onclick = function () { bar.remove(); try { sessionStorage.setItem('msTutup', fasa.id); } catch (e) {} };
    document.body.insertBefore(bar, document.body.firstChild);
    tambahZarah();
  }
  function tambahZarah() {
    if (fasa.id === 'krismas') return salji();
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var z = document.createElement('div'); z.className = 'ms-zarah'; z.setAttribute('aria-hidden', 'true');
    var bil = window.innerWidth < 600 ? 8 : 26, h = '';
    for (var i = 0; i < bil; i++) {
      var s = fasa.zarah[i % fasa.zarah.length], saiz = 10 + Math.random() * 14;
      h += '<i style="left:' + (Math.random() * 100) + '%;font-size:' + saiz + 'px;' + (fasa.warna ? 'color:' + fasa.warna + ';' : '') +
        'animation-duration:' + (9 + Math.random() * 10) + 's;animation-delay:-' + (Math.random() * 18) + 's;--x:' + (Math.random() * 80 - 40) + 'px;--r:' + (Math.random() * 360) + 'deg">' + s + '</i>';
    }
    z.innerHTML = h; document.body.appendChild(z);
  }
  // Krismas: salji biru muda (supaya nampak atas latar putih), timbunan di bawah, orang salji bertopi graduasi.
  function salji() {
    var t = document.createElement('div'); t.className = 'ms-timbun'; t.setAttribute('aria-hidden', 'true');
    t.innerHTML = '<svg class="ms-orang" viewBox="0 0 92 122">' +
      '<path d="M25 74 8 60M13 64l-8 1M13 64l1-9" stroke="#6B4A32" stroke-width="3" stroke-linecap="round" fill="none"/>' +
      '<g class="ms-lambai"><path d="M66 73 84 54M79 59l8 2M79 59l-2-9" stroke="#6B4A32" stroke-width="3" stroke-linecap="round" fill="none"/></g>' +
      '<g fill="#fff" stroke="#A9CBE8" stroke-width="2"><circle cx="46" cy="92" r="29"/><circle cx="46" cy="45" r="21"/></g>' +
      '<path d="M22 100a27 27 0 0 0 46 8 29 29 0 0 1-46-8z" fill="#DCEBF8"/>' +
      '<path d="M28 57c10 9 26 9 36 0l3 7c-12 10-30 10-42 0z" fill="#FFC20E"/><path d="M56 65l9-3 5 21-10 2z" fill="#F2AE00"/>' +
      '<g fill="#231F20"><circle cx="39" cy="43" r="2.6"/><circle cx="54" cy="43" r="2.6"/><circle cx="46" cy="84" r="2.4"/><circle cx="46" cy="96" r="2.4"/>' +
      '<path d="M30 24h32v9c-9-5-23-5-32 0z"/><path d="M46 8 78 20 46 31 14 20z" stroke="#fff" stroke-width="1.5" stroke-linejoin="round"/></g>' +
      '<path d="M46 20 71 23v12" stroke="#FFC20E" stroke-width="2.4" fill="none"/><circle cx="71" cy="37" r="3" fill="#FFC20E"/>' +
      '<path d="M46 47l15 4-15 3z" fill="#F28C28"/><path d="M38 53q5 4 9 3" stroke="#231F20" stroke-width="1.8" fill="none" stroke-linecap="round"/>' +
      '<g fill="#F7B8A8" opacity=".7"><circle cx="33" cy="50" r="3"/><circle cx="61" cy="47" r="2.6"/></g></svg>' +
      '<svg class="ms-bukit" viewBox="0 0 1200 64" preserveAspectRatio="none"><defs><linearGradient id="msG" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#CFE3F5"/></linearGradient></defs>' +
      '<path d="M0 30C70 12 150 14 230 26S400 44 510 32 700 12 800 24 980 42 1060 28 1160 20 1200 26V64H0z" fill="url(#msG)" stroke="#B4D2EB" stroke-width="1.5" vector-effect="non-scaling-stroke"/>' +
      '<path d="M0 50C160 36 300 58 470 50S800 40 930 50 1120 54 1200 46V64H0z" fill="#fff" opacity=".65"/></svg>';
    document.body.appendChild(t);
    if (window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    var c = document.createElement('canvas'); c.className = 'ms-salji'; c.setAttribute('aria-hidden', 'true'); document.body.appendChild(c);
    var x = c.getContext('2d'), W, H, k = [], lama = 0, WARNA = ['#8FBCE3', '#B3D3EF', '#6FA8DA'];
    function saiz() { var d = Math.min(window.devicePixelRatio || 1, 1.5); W = c.clientWidth; H = c.clientHeight; c.width = W * d; c.height = H * d; x.setTransform(d, 0, 0, d, 0, 0); }
    saiz(); window.addEventListener('resize', saiz);
    for (var i = 0, n = W < 640 ? 32 : 75; i < n; i++) { var j = Math.random(); k.push({x: Math.random() * W, y: Math.random() * H, r: 1.4 + j * 3, v: 22 + j * 42, f: Math.random() * 6.3, w: WARNA[i % 3]}); }
    function lukis(m) {
      requestAnimationFrame(lukis);
      var d = Math.min((m - lama) / 1000, 0.05); if (d < 0.015) return; lama = m;
      x.clearRect(0, 0, W, H); x.globalAlpha = 0.8;
      k.forEach(function (p) {
        p.y += p.v * d; p.f += d; var px = p.x + Math.sin(p.f) * 14;
        if (p.y > H - 20) { p.y = -8; p.x = Math.random() * W; }
        x.fillStyle = p.w; x.beginPath(); x.arc(px, p.y, p.r, 0, 6.3); x.fill();
      });
    }
    requestAnimationFrame(lukis);
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', pasang); else pasang();
})();
