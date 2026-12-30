/* Senni, kucing KotakSenni. Hiasan sahaja: tidak menghalang klik, tidak merekod apa-apa.
   Dia bermain dalam jalurnya sendiri di atas (telefon) atau di bawah (skrin lebar) bahagian pertama halaman, jadi tidak boleh menutup butang, harga atau teks. */
(function () {
  if (window.__senni || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
  window.__senni = true;
  var simpan = { baca: function () { try { return localStorage.getItem('senni') } catch (e) { return null } }, tulis: function (v) { try { localStorage.setItem('senni', v) } catch (e) {} } };
  var B = '#17171a', B2 = '#26262b', K = '#ffc20e', G = '#ffffff';
  var kepala = '<g class="kp"><path d="M-19-12L-17-32Q-16-35-13-33L-3-23Z M19-12L17-32Q16-35 13-33L3-23Z"/><path d="M-15-19L-14.300-28L-7-22Z M15-19L14.300-28L7-22Z" fill="#e58c98" stroke="none"/><ellipse cx="0" cy="-9" rx="21" ry="17.500"/><g class="mt" stroke="none"><ellipse cx="-8.500" cy="-9" rx="5.200" ry="6" fill="#ffe066"/><ellipse cx="8.500" cy="-9" rx="5.200" ry="6" fill="#ffe066"/><g class="am"><ellipse cx="-8.500" cy="-9" rx="2.900" ry="4.700" fill="#0c0c0e"/><ellipse cx="8.500" cy="-9" rx="2.900" ry="4.700" fill="#0c0c0e"/><circle cx="-7.300" cy="-11.200" r="1.300" fill="#fff"/><circle cx="9.700" cy="-11.200" r="1.300" fill="#fff"/></g></g><g class="tp" fill="none" stroke="#ffe066" stroke-width="1.800" stroke-linecap="round"><path d="M-13-8Q-8.500-4.500-4-8M4-8Q8.500-4.500 13-8"/></g><path d="M-2-2.500H2L0-.3Z" fill="#e58c98" stroke="none"/><path d="M0-.3Q-1 2.500-4 1.600M0-.3Q1 2.500 4 1.600M-14-3L-25-5M-14-.5L-25 1M14-3L25-5M14-.5L25 1" fill="none" stroke="#b9b9c2" stroke-width=".9" stroke-linecap="round"/></g>';
  var kolar = function (x, y, w) { return '<g stroke="none"><path d="M' + (x - w) + ' ' + (y - 2) + 'Q' + x + ' ' + (y + 6) + ' ' + (x + w) + ' ' + (y - 2) + 'L' + (x + w - .5) + ' ' + (y + 3.500) + 'Q' + x + ' ' + (y + 11) + ' ' + (x - w + .5) + ' ' + (y + 3.500) + 'Z" fill="' + K + '"/><circle cx="' + x + '" cy="' + (y + 9) + '" r="3.600" fill="#ffd95a" stroke="#a87800" stroke-width=".8"/><path d="M' + (x - 2.200) + ' ' + (y + 9.200) + 'h4.400M' + x + ' ' + (y + 9.200) + 'v2.400" stroke="#6b4c00" stroke-width=".8"/></g>' };
  var kaki = function (c, x, f) { return '<g class="kk ' + c + '" fill="' + f + '"><path d="M' + (x - 4.500) + ' 60V80Q' + (x - 4.500) + ' 85 ' + x + ' 85H' + (x + 4) + 'Q' + (x + 6.500) + ' 85 ' + (x + 5.500) + ' 82L' + (x + 4.500) + ' 60Z"/></g>' };
  var svg = '<svg viewBox="0 0 120 92" width="100%" height="100%" fill="' + B + '" stroke="' + G + '" stroke-opacity=".55" stroke-width="1.100" stroke-linejoin="round" paint-order="stroke">' +
    '<g class="jalan"><path class="ek" d="" fill="none" stroke="' + B + '" stroke-opacity="1" stroke-width="7" stroke-linecap="round"/>' + kaki('k1', 37, B2) + kaki('k2', 74, B2) +
    '<path d="M27 58Q26 43 42 42Q60 45 74 41Q87 42 85 58Q84 70 70 69Q55 72 42 70Q28 70 27 58Z"/>' + kaki('k3', 32, B) + kaki('k4', 69, B) + kolar(83, 47, 11) + '<g transform="translate(88,43)">' + kepala + '</g></g>' +
    '<g class="duduk"><path class="ed" d="" fill="none" stroke="' + B + '" stroke-opacity="1" stroke-width="7" stroke-linecap="round"/><path d="M42 86Q35 62 52 48H68Q85 62 78 86Z"/><ellipse cx="44" cy="80" rx="9" ry="6.500"/><ellipse cx="76" cy="80" rx="9" ry="6.500"/><path d="M52 62V83Q52 87 56 87H59V64M68 62V83Q68 87 64 87H61V64" fill="' + B2 + '"/><g class="tg"><path d="M66 62L68 81Q68 86 63 86Q60 86 60 82L59 64Z"/></g>' + kolar(60, 46, 14) + '<g transform="translate(60,41)">' + kepala + '</g></g>' +
    '<g class="kotak"><path d="M22 60L30 52H90L98 60Z" fill="#8a5f34" stroke="#5f3f20" stroke-opacity="1"/><g class="intai"><path d="M44 74Q42 56 60 52Q78 56 76 74Z"/>' + kolar(60, 50, 14) + '<g transform="translate(60,45)">' + kepala + '</g></g><path d="M22 60H98V90H22Z" fill="#c99556" stroke="#8a5f34" stroke-opacity="1"/><path d="M22 60L12 68L20 71L28 62M98 60L108 68L100 71L92 62" fill="#d9a868" stroke="#8a5f34" stroke-opacity="1"/><path d="M55 60H65V90H55Z" fill="' + K + '" stroke="none"/><text x="60" y="80" font-family="Arial,sans-serif" font-size="10" font-weight="700" text-anchor="middle" fill="#3a2a10" stroke="none">SENNI</text></g></svg>';
  var css = '#senni,#senni *{box-sizing:border-box;pointer-events:none}#senni{position:relative;height:118px;overflow:hidden;border-bottom:2px solid #17171a22}#senni.tidur{height:44px;border:0}#senni.tidur>div{display:none}#senni .kc{position:absolute;left:0;top:0;width:108px;height:83px;will-change:transform}#senni .bl{position:absolute;left:0;top:0;width:24px;height:24px;border-radius:50%;background:radial-gradient(circle at 34% 30%,#fff2b8 0 12%,transparent 13%),repeating-linear-gradient(60deg,#ffc20e 0 4px,#f0a800 4px 6px);box-shadow:0 0 0 1.500px #17171a}#senni .by{position:absolute;left:18%;bottom:-1px;width:64%;height:7px;border-radius:50%;background:rgba(0,0,0,.16)}#senni svg{position:relative;overflow:visible;display:block}#senni .jalan,#senni .duduk,#senni .kotak,#senni .tp{display:none}#senni [data-p=jalan] .jalan,#senni [data-p=duduk] .duduk,#senni [data-p=kotak] .kotak{display:inline}#senni .pejam .mt{display:none}#senni .pejam .tp{display:inline}#senni .kt{position:absolute;left:0;top:0;font:700 13px/1.200 system-ui,Arial,sans-serif;background:#fff;color:#17171a;border:2px solid #17171a;border-radius:12px;padding:5px 9px;white-space:nowrap;opacity:0;transition:opacity .2s}#senni .kt.on{opacity:1}#senni #senni-btn{pointer-events:auto;position:absolute;left:12px;top:8px;font:600 12px/1 system-ui,Arial,sans-serif;background:#fff;color:#17171a;border:1.500px solid #17171a;border-radius:99px;padding:0 12px;height:32px;cursor:pointer;opacity:.75}#senni #senni-btn:hover,#senni #senni-btn:focus-visible{opacity:1}@media(max-width:640px){#senni{height:92px}#senni .kc{width:80px;height:61px}}@media print{#senni,#senni-btn{display:none}}';
  var g = document.createElement('style'); g.textContent = css; document.head.appendChild(g);
  var L = document.createElement('div'); L.id = 'senni'; L.setAttribute('role', 'presentation');
  L.innerHTML = '<div class="bl" aria-hidden="true"></div><div class="kc" data-p="kotak" aria-hidden="true"><div class="by"></div>' + svg + '</div><div class="kt" aria-hidden="true"></div>';
  var pertama = document.querySelector('main > section'); if (!pertama) return;
  // telefon: bahagian pertama panjang, jadi Senni duduk di atasnya (bawah menu); skrin lebar: di bawahnya
  pertama.insertAdjacentElement(matchMedia('(max-width:700px)').matches ? 'beforebegin' : 'afterend', L);
  var kc = L.querySelector('.kc'), bl = L.querySelector('.bl'), kt = L.querySelector('.kt'), S = kc.querySelector('svg');
  var q = function (s) { return S.querySelector(s) }, kk = ['.k1', '.k2', '.k3', '.k4'].map(q), ek = q('.ek'), ed = q('.ed'), tg = q('.tg'), am = [].slice.call(S.querySelectorAll('.am')), it = q('.intai');
  var btn = document.createElement('button'); btn.id = 'senni-btn'; btn.type = 'button'; L.appendChild(btn);
  var W, T, lebar, tinggi, r = Math.random, pilih = function (a) { return a[Math.floor(r() * a.length)] };
  var ukur = function () { W = L.clientWidth; T = L.clientHeight; lebar = kc.offsetWidth || 108; tinggi = kc.offsetHeight || 83 };
  ukur(); addEventListener('resize', function () { ukur(); x = Math.min(x, W - lebar / 2); y = T - 6 });
  // x,y = tapak kaki kucing (tengah bawah)
  var x = Math.min(W - 80, W * .8), y = T - 6, arah = -1, mod = 'kotak', tamat = 0, mula = 0, tx = x, ty = y, kakiF = 0, laju = 0, lompat = 0, vL = 0, hidup = true, raf = 0, akhir = 0;
  var bola = { x: -99, y: 0, vx: 0, vy: 0, ada: false, p: 0 }, ms = { x: -1, y: -1, t: -1e9, gerak: 0 }, rehatMs = 0;
  var lantai = function () { return T - 6 };
  var cakap = function (t, ms) { kt.textContent = t; kt.classList.add('on'); clearTimeout(cakap.t); cakap.t = setTimeout(function () { kt.classList.remove('on') }, ms || 1600) };
  var pose = function (p, pejam) { kc.dataset.p = p; kc.classList.toggle('pejam', !!pejam) };
  function tukar(m, t, now) { mod = m; mula = now; tamat = now + t }
  function rancang(now) {
    var n = r();
    if (n < .34) { tukar('jalan', 9000, now); tx = lebar / 2 + r() * (W - lebar); ty = lantai() }
    else if (n < .64) { bola.ada = true; bola.x = r() < .5 ? -10 : W + 10; bola.vx = (bola.x < 0 ? 1 : -1) * (260 + r() * 240); bola.y = T - 60 - r() * 30; bola.vy = -40; bola.p = 0; tukar('bola', 11000, now); cakap('!', 700) }
    else if (n < .82) { tukar('duduk', 4500 + r() * 3000, now) }
    else { tukar('kotak', 8000 + r() * 5000, now); if (r() < .5) cakap('zzz', 2500) }
  }
  function pergi(dt, had, px, py) {
    var dx = px - x, dy = py - y, j = Math.hypot(dx, dy); laju += (Math.min(had, j * 3.200) - laju) * Math.min(1, dt * 6);
    if (j < 5) return true; var l = Math.min(j, laju * dt); x += dx / j * l; y += dy / j * l; if (Math.abs(dx) > 6) arah = dx < 0 ? -1 : 1; kakiF += l * .13; return false;
  }
  function lukis(now) {
    var s = now / 1000, a = mod !== 'duduk' && mod !== 'kotak' && laju > 12, amp = Math.min(30, laju * .16);
    if (a) kk.forEach(function (k, i) { var f = [0, Math.PI, Math.PI, 0][i], cx = [37, 74, 32, 69][i]; k.setAttribute('transform', 'rotate(' + (Math.sin(kakiF + f) * amp).toFixed(1) + ' ' + cx + ' 60)') });
    else kk.forEach(function (k) { k.removeAttribute('transform') });
    var e = Math.sin(s * (a ? 7 : 2.600)) * 6; ek.setAttribute('d', 'M30 52Q12 ' + (50 + e / 2) + ' ' + (12 + e / 3) + ' ' + (30 + e) + 'Q' + (12 + e) + ' ' + (18 + e / 2) + ' ' + (20 + e) + ' 14');
    ed.setAttribute('d', 'M76 82Q98 86 ' + (100 + e / 3) + ' ' + (70 + e / 2) + 'Q' + (100 + e) + ' 56 ' + (92 + e) + ' 52');
    var mx = ms.x > 0 && now - ms.t < 4000 ? ms.x : (bola.ada ? bola.x : x + arah * 200), my = ms.x > 0 && now - ms.t < 4000 ? ms.y : y - 30, dx = mx - x, dy = my - (y - tinggi * .6), j = Math.hypot(dx, dy) || 1, fl = kc.dataset.p === 'jalan' ? arah : 1;
    am.forEach(function (m) { m.setAttribute('transform', 'translate(' + (dx / j * 1.900 * fl).toFixed(2) + ' ' + (dy / j * 1.500).toFixed(2) + ')') });
    it.setAttribute('transform', 'translate(0 ' + (mod === 'kotak' ? Math.max(0, 26 - (now - mula) * .05) + Math.sin(s * 1.600) * .8 : 0).toFixed(2) + ')');
    tg.setAttribute('transform', mod === 'cakar' ? 'rotate(' + (-70 - Math.abs(Math.sin(s * 11)) * 60).toFixed(0) + ' 63 64)' : '');
    kc.classList.toggle('pejam', mod === 'kotak' && now - mula > 2500 || (now % 4300) < 130);
    var flip = kc.dataset.p === 'jalan' ? arah : 1; kc.style.transform = 'translate3d(' + (x - lebar / 2).toFixed(1) + 'px,' + (y - tinggi - lompat).toFixed(1) + 'px,0)'; S.style.transform = 'scaleX(' + flip + ')' + (lompat > 4 ? ' rotate(' + (vL > 0 ? -9 : 7) + 'deg)' : '');
    bl.style.transform = 'translate3d(' + (bola.x - 12).toFixed(1) + 'px,' + (bola.y - 24).toFixed(1) + 'px,0) rotate(' + (bola.p * 57).toFixed(0) + 'deg)'; bl.style.opacity = bola.ada ? 1 : 0;
    var kw = kt.offsetWidth, kx = x + lebar * .5 + 4; if (kx + kw > W - 6) kx = x - lebar * .5 - kw - 4;
    kt.style.transform = 'translate3d(' + Math.max(6, kx).toFixed(0) + 'px,' + Math.max(4, y - tinggi - lompat + 4).toFixed(0) + 'px,0)';
  }
  function langkah(now) {
    raf = 0; if (!hidup || !nampak) return; var dt = Math.min(.04, (now - akhir) / 1000 || .016); akhir = now;
    if (lompat > 0 || vL > 0) { lompat += vL * dt; vL -= 1500 * dt; if (lompat <= 0) { lompat = 0; vL = 0 } }
    if (bola.ada) {
      bola.vy += 900 * dt; bola.x += bola.vx * dt; bola.y += bola.vy * dt; bola.p += bola.vx * dt / 12; if (bola.y > lantai()) { bola.y = lantai(); bola.vy *= -.55; if (Math.abs(bola.vy) < 40) bola.vy = 0; bola.vx *= Math.pow(.55, dt) }
      if (mod === 'bola' && (bola.x < 14 && bola.vx < 0 || bola.x > W - 14 && bola.vx > 0)) bola.vx *= -.8;
      if (mod !== 'bola' && (bola.x < -30 || bola.x > W + 30)) bola.ada = false;
    }
    // cursor lalu berdekatan: kejar sekejap, kemudian biarkan orang membaca
    if (ms.x > 0 && now > rehatMs && now - ms.t < 250 && ms.gerak > 120 && mod !== 'cursor' && mod !== 'cakar' && Math.hypot(ms.x - x, ms.y - y) < Math.max(420, W * .4)) { ms.gerak = 0; bola.vx = bola.vx || 200; tukar('cursor', 5500, now); if (r() < .5) cakap(pilih(['Meow!', 'Apa tu?', 'Sini kau!']), 1100) }
    if (mod === 'jalan') { pose('jalan'); if (pergi(dt, 95, tx, ty) || now > tamat) rancang(now) }
    else if (mod === 'bola') {
      pose('jalan'); pergi(dt, 330, Math.max(20, Math.min(W - 20, bola.x)), lantai());
      if (Math.abs(bola.x - x) < 34 && lompat === 0 && bola.y > T - 60) { vL = 230; lompat = .1; bola.vx = arah * (330 + r() * 260); bola.vy = -200 - r() * 120; laju = 60; if (r() < .3) cakap('Hap!', 700) }
      if (now > tamat) { bola.vx = (bola.x > W / 2 ? 1 : -1) * 520; tukar('duduk', 2600, now); cakap('Penat', 1500) }
    }
    else if (mod === 'cursor') {
      pose('jalan'); var py = lantai(), px = ms.x + (x < ms.x ? -1 : 1) * lebar * .45;
      if (pergi(dt, 430, Math.max(lebar / 2, Math.min(W - lebar / 2, px)), py)) { tukar('cakar', 1700, now); vL = 210; lompat = .1; cakap(pilih(['Hap!', 'Dapat!', 'Purr…']), 1300) }
      else if (now > tamat) { rehatMs = now + 9000; tukar('jalan', 7000, now); ty = lantai(); tx = lebar / 2 + r() * (W - lebar) }
    }
    else if (mod === 'cakar') { pose('duduk'); laju = 0; if (now > tamat) { rehatMs = now + (ms.t > 0 && matchMedia('(hover:none)').matches ? 1500 : 12000); tukar('jalan', 7000, now); ty = lantai(); tx = lebar / 2 + r() * (W - lebar) } }
    else if (mod === 'duduk') { pose('duduk'); laju = 0; if (now > tamat) rancang(now) }
    else if (mod === 'kotak') { pose('kotak'); laju = 0; if (now > tamat) rancang(now) }
    if (mod !== 'cursor' && mod !== 'cakar' && mod !== 'jalan' && y < lantai() - 2) { y += Math.min(lantai() - y, 400 * dt) }
    lukis(now); raf = requestAnimationFrame(langkah);
  }
  var nampak = true;
  function mulaKan() { if (!raf && hidup && nampak && !document.hidden) { akhir = performance.now(); raf = requestAnimationFrame(langkah) } }
  function papar() { L.classList.toggle('tidur', !hidup); ukur(); btn.textContent = hidup ? 'Sorok Senni' : 'Panggil Senni'; btn.setAttribute('aria-label', btn.textContent); btn.title = btn.textContent; mulaKan() }
  btn.onclick = function () { hidup = !hidup; simpan.tulis(hidup ? '1' : '0'); if (hidup) { ukur(); y = lantai(); tukar('kotak', 2500, performance.now()); cakap('Meow, saya Senni', 2500) } papar() };
  // kedudukan cursor dalam jalur Senni; dia hanya mengejar apabila cursor dekat dengan jalurnya
  var tempat = function (e) { var b = L.getBoundingClientRect(); return { x: e.clientX - b.left, y: e.clientY - b.top } };
  addEventListener('pointermove', function (e) { if (e.pointerType !== 'mouse') return; var n = performance.now(); if (n - ms.t > 400) ms.gerak = 0; var k = tempat(e); ms.gerak += Math.hypot(k.x - ms.x, k.y - ms.y); ms.x = k.x; ms.y = k.y; ms.t = n }, { passive: true });
  document.documentElement.addEventListener('mouseleave', function () { ms.x = -1 });
  addEventListener('pointerdown', function (e) { var k = tempat(e); if (!hidup || Math.abs(k.x - x) > lebar / 2 || k.y > y || k.y < y - tinggi) return; if (e.target.closest && e.target.closest('a,button,input,select,textarea,label')) return; vL = 260; lompat = .1; cakap(pilih(['Meow!', 'Purr…', 'Saya Senni', 'Nak main bola?']), 1600) }, { passive: true });
  // telefon: ketuk dalam jalur, Senni datang
  addEventListener('click', function (e) { if (!hidup || e.pointerType !== 'touch' || mod === 'cursor' || mod === 'cakar' || performance.now() < rehatMs) return; if (e.target.closest && e.target.closest('a,button,input,select,textarea,label,summary')) return; var k = tempat(e); if (k.y < 0 || k.y > T) return; ms.x = k.x; ms.y = k.y; ms.t = performance.now(); bola.vx = bola.vx || 200; tukar('cursor', 5500, performance.now()) }, { passive: true });
  document.addEventListener('visibilitychange', mulaKan);
  if (window.IntersectionObserver) new IntersectionObserver(function (a) { nampak = a[a.length - 1].isIntersecting; mulaKan() }).observe(L);
  if (simpan.baca() === '0') hidup = false;
  tukar('kotak', 3500, performance.now()); if (hidup) setTimeout(function () { cakap('Meow, saya Senni', 2600) }, 900);

  papar();
})();
