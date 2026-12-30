/* Footer KotakSenni untuk semua halaman. Ubah di sini sahaja.
   Guna: <footer id="kaki"></footer><script src="kaki.js"></script> (halaman dalam folder: ../kaki.js) */
(function () {
  var s = document.currentScript, f = document.getElementById('kaki'); if (!s || !f) return;
  var d = s.getAttribute('src').replace(/kaki\.js.*$/, '');
  var pautan = function (senarai) { return '<ul>' + senarai.map(function (p) { return '<li><a href="' + p[0] + '"' + (/^https:/.test(p[0]) ? ' target="_blank" rel="noopener"' : '') + '>' + p[1] + '</a></li>'; }).join('') + '</ul>'; };
  f.innerHTML = '<div class="wrap"><div class="kaki-grid"><div><span class="logo">' +
    '<span class="logo-mark" style="font-size:18px"><span class="logo-kotak">KOTAK</span><span class="logo-senni" style="background:#3a3739">SENNI</span></span>' +
    '<span class="logo-tag">PRODUCTION <span>·</span> SISTEM <span>·</span> DIGITAL</span></span>' +
    '<p style="margin-top:14px">Sistem sekolah dan bahan digital untuk cikgu.</p></div>' +
    '<div><h4>Jelajah</h4>' + pautan([
      [d + 'system', 'Sistem — Sistem Sekolah'],
      [d + 'digital', 'Digital — Bahan untuk Cikgu'],
      [d + 'percuma', 'Percuma — Penjana Prompt &amp; Ebook'],
      [d + 'kotakai/', 'KotakAI — draf RPH &amp; bahan PdP dengan AI']]) + '</div>' +
    '<div><h4>Hubungi</h4>' + pautan([
      ['https://wa.me/601169497101?text=Salam%20KotakSenni%2C%20saya%20berminat%20', 'WhatsApp: 011-6949 7101'],
      ['https://www.threads.net/@muhdaqilabdrazak', 'Threads @muhdaqilabdrazak'],
      ['https://www.tiktok.com/@tsaqilrazak', 'TikTok @tsaqilrazak']]) + '</div></div>' +
    '<div class="hak">© ' + new Date().getFullYear() + ' KotakSenni. Hak cipta terpelihara. · <a href="' + d + 'terma" style="text-decoration:underline">Terma &amp; Privasi</a></div></div>';
})();
