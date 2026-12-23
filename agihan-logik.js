/* Semak Agihan Guru: logik sahaja (tiada DOM). Semua dikira dalam pelayar. */
(function (G) {
  'use strict';
  var MEDAN = ['guru', 'kelas', 'subjek', 'waktu', 'blok', 'serentak'];
  var CORAK = {guru: /guru|cikgu|teacher|pengajar/, kelas: /kelas|class|tingkatan|darjah/, subjek: /subjek|subject|pelajaran|^mp\b/,
    waktu: /waktu|jumlah|period|masa|bil/, blok: /blok|block/, serentak: /serentak|selari|kumpulan|group|parallel/};

  function kemas(v) { return String(v == null ? '' : v).replace(/\s+/g, ' ').trim(); }
  function kunci(v) { return kemas(v).toUpperCase(); }

  /* Teks tampal (tab) atau CSV (koma / koma bertitik), dengan petikan. */
  function huraiTeks(t) {
    t = String(t).replace(/^\uFEFF/, '');
    var awal = t.split(/\r?\n/).filter(function (l) { return l.trim(); }).slice(0, 5).join('\n');
    var d = awal.indexOf('\t') > -1 ? '\t' : (awal.split(';').length > awal.split(',').length ? ';' : ',');
    var baris = [], r = [], s = '', q = false;
    for (var i = 0; i < t.length; i++) {
      var c = t[i];
      if (q) { if (c === '"') { if (t[i + 1] === '"') { s += '"'; i++; } else q = false; } else s += c; }
      else if (c === '"' && s === '') q = true;
      else if (c === d) { r.push(s); s = ''; }
      else if (c === '\n' || c === '\r') { if (c === '\r' && t[i + 1] === '\n') i++; r.push(s); baris.push(r); r = []; s = ''; }
      else s += c;
    }
    if (s !== '' || r.length) { r.push(s); baris.push(r); }
    return baris.filter(function (x) { return x.some(function (v) { return kemas(v); }); });
  }

  /* Cari baris kepala dalam 10 baris pertama, dan padankan lajur. */
  function kenalLajur(baris) {
    var terbaik = {kepala: -1, peta: {}, skor: 0};
    baris.slice(0, 10).forEach(function (r, i) {
      var peta = {}, guna = {}, skor = 0;
      // serentak dan blok dahulu supaya "Waktu Blok" tak disangka "waktu"
      ['serentak', 'blok', 'guru', 'kelas', 'subjek', 'waktu'].forEach(function (m) {
        for (var j = 0; j < r.length; j++) {
          if (!guna[j] && CORAK[m].test(kemas(r[j]).toLowerCase())) { peta[m] = j; guna[j] = 1; skor++; break; }
        }
      });
      if (skor > terbaik.skor) terbaik = {kepala: i, peta: peta, skor: skor};
    });
    if (terbaik.skor < 2) {
      terbaik = {kepala: -1, peta: {}, skor: 0};
      var n = Math.max.apply(null, baris.map(function (r) { return r.length; }).concat(0));
      MEDAN.forEach(function (m, j) { if (j < n) terbaik.peta[m] = j; });
    }
    return terbaik;
  }

  function binaBaris(baris, peta, kepala) {
    var keluar = [], abai = [], ejaan = {guru: {}, kelas: {}, subjek: {}, serentak: {}};
    function seragam(m, v) { v = kemas(v); if (!v) return ''; var k = v.toUpperCase(); return ejaan[m][k] || (ejaan[m][k] = v); }
    baris.slice(kepala + 1).forEach(function (r, i) {
      function a(m) { return peta[m] >= 0 ? r[peta[m]] : ''; }
      var w = Number(kemas(a('waktu')).replace(',', '.'));
      var x = {guru: seragam('guru', a('guru')), kelas: seragam('kelas', a('kelas')), subjek: seragam('subjek', a('subjek')),
        waktu: w, blok: kemas(a('blok')), serentak: seragam('serentak', a('serentak'))};
      if (!x.guru || !x.kelas || !(w > 0)) { abai.push(kepala + 2 + i); return; }
      x.id = keluar.length;
      keluar.push(x);
    });
    return {rows: keluar, abai: abai};
  }

  function kumpul(rows, f) {
    var m = new Map();
    rows.forEach(function (r) { var k = f(r); if (k == null) return; if (!m.has(k)) m.set(k, []); m.get(k).push(r); });
    return m;
  }

  /* Guru: kelas sama dalam kumpulan sama dikira sekali. Kelas: satu kumpulan dikira sekali. */
  function jumlah(rows, medan) {
    var hasil = new Map();
    rows.forEach(function (r) {
      var k = kunci(r[medan]);
      if (!hasil.has(k)) hasil.set(k, {nama: r[medan], tunggal: 0, kump: new Map()});
      var h = hasil.get(k);
      if (!r.serentak) { h.tunggal += r.waktu; return; }
      var g = kunci(r.serentak) + (medan === 'guru' ? '|' + kunci(r.kelas) : '');
      h.kump.set(g, Math.max(h.kump.get(g) || 0, r.waktu));
    });
    return Array.from(hasil.values()).map(function (h) {
      var j = h.tunggal; h.kump.forEach(function (v) { j += v; });
      return {nama: h.nama, jumlah: j};
    }).sort(function (a, b) { return a.nama.localeCompare(b.nama, 'ms', {numeric: true}); });
  }

  function bertembung(rows) {
    var hasil = [];
    kumpul(rows, function (r) { return r.serentak ? kunci(r.serentak) + '|' + kunci(r.guru) : null; }).forEach(function (rs) {
      var kelas = Array.from(new Set(rs.map(function (r) { return kunci(r.kelas); })));
      if (kelas.length < 2) return;
      hasil.push({guru: rs[0].guru, kumpulan: rs[0].serentak,
        kelas: kelas.map(function (k) { return rs.filter(function (r) { return kunci(r.kelas) === k; })[0].kelas; }),
        subjek: Array.from(new Set(rs.map(function (r) { return r.subjek; }))), ids: rs.map(function (r) { return r.id; })});
    });
    return hasil;
  }

  function bezaKumpulan(rows) {
    var hasil = [];
    kumpul(rows, function (r) { return r.serentak ? kunci(r.serentak) : null; }).forEach(function (rs) {
      var w = Array.from(new Set(rs.map(function (r) { return r.waktu; }))),
        b = Array.from(new Set(rs.map(function (r) { return r.blok || '-'; })));
      if (w.length > 1 || b.length > 1) hasil.push({kumpulan: rs[0].serentak, waktu: w.length > 1 ? w : null, blok: b.length > 1 ? b : null});
    });
    return hasil;
  }

  function namaGabung(kelas, subjek) {
    var t = kelas.map(function (k) { return (kemas(k).match(/^\d+/) || [''])[0]; });
    var tahun = t.every(function (x) { return x === t[0]; }) ? t[0] : '';
    return tahun + (/^(PM|MORAL|P\.? ?MORAL)$/i.test(subjek) ? 'MORAL' : subjek.replace(/\s+/g, '').toUpperCase());
  }

  /* Gabungkan baris guru yang sama (kumpulan + subjek sama) menjadi satu kelas khas. */
  function gabung(rows, senarai) {
    var r = rows.slice();
    senarai.forEach(function (g) {
      var kena = r.filter(function (x) { return g.ids.indexOf(x.id) > -1; });
      if (!kena.length) return;
      var satu = Object.assign({}, kena[0], {kelas: g.nama, waktu: Math.max.apply(null, kena.map(function (x) { return x.waktu; })), digabung: true});
      r = r.filter(function (x) { return g.ids.indexOf(x.id) < 0 || x === kena[0]; }).map(function (x) { return x === kena[0] ? satu : x; });
    });
    return r;
  }

  /* Guru utama setiap (kumpulan, kelas): pilihan pengguna, jika tidak guru yang paling banyak waktu dengan kelas itu di luar kumpulan. */
  function guruUtama(rows, pilihan) {
    var utama = new Map(), diKelas = kumpul(rows, function (r) { return kunci(r.kelas); });
    kumpul(rows, function (r) { return r.serentak ? kunci(r.serentak) + '|' + kunci(r.kelas) : null; }).forEach(function (rs, k) {
      function bobot(x) {
        return diKelas.get(kunci(x.kelas)).reduce(function (s, y) {
          // subjek serentak lain (cth PAI) lebih menentukan daripada subjek biasa
          return s + (kunci(y.serentak) !== kunci(x.serentak) && kunci(y.guru) === kunci(x.guru) ? y.waktu * (y.serentak ? 1000 : 1) : 0);
        }, 0);
      }
      var p = rs.filter(function (x) { return pilihan && pilihan.has(x.id); })[0];
      var t = p || rs.reduce(function (a, b) { return bobot(b) > bobot(a) ? b : a; });
      utama.set(k, t.id);
    });
    return utama;
  }

  /* Aliran kos minimum: sumber → guru → (guru, kumpulan) → baris → sinki. */
  function selesaikan(slot, tetap, kenalKelas, had) {
    var N = 0, kepala = [], e = [];
    function nod() { kepala.push([]); return N++; }
    function tepi(a, b, kap, kos) {
      kepala[a].push(e.length); e.push({ke: b, kap: kap, kos: kos});
      kepala[b].push(e.length); e.push({ke: a, kap: 0, kos: -kos});
      return e.length - 2;
    }
    var s = nod(), t = nod(), bekalan = new Map();
    slot.forEach(function (x) { bekalan.set(kunci(x.guru), (bekalan.get(kunci(x.guru)) || 0) + 1); });
    var nodGuru = new Map(), tepiGuru = new Map(), pasangan = new Map(), pilih = [], nodSlot = slot.map(function () { var n = nod(); tepi(n, t, 1, 0); return n; });
    bekalan.forEach(function (n, g) { var v = nod(); nodGuru.set(g, v); tepiGuru.set(g, tepi(s, v, n, 0)); });
    slot.forEach(function (x, i) {
      nodGuru.forEach(function (v, g) {
        var gk = g + '|' + kunci(x.serentak);
        if (tetap.has(gk)) return;
        if (!pasangan.has(gk)) { var p = nod(); tepi(v, p, 1, 0); pasangan.set(gk, p); }
        var kos = g === kunci(x.guru) ? 0 : (kenalKelas.has(g + '|' + kunci(x.kelas)) ? 100000 : 100001);
        pilih.push({i: i, g: g, e: tepi(pasangan.get(gk), nodSlot[i], 1, kos)});
      });
    });
    var aliran = 0;
    while (aliran < slot.length) {
      if (Date.now() > had) return {masa: true};
      var jarak = new Array(N).fill(Infinity), dari = new Array(N), dalam = new Array(N), q = [s];
      jarak[s] = 0;
      for (var h = 0; h < q.length; h++) {
        var u = q[h]; dalam[u] = false;
        for (var j = 0; j < kepala[u].length; j++) {
          var id = kepala[u][j], a = e[id];
          if (a.kap > 0 && jarak[u] + a.kos < jarak[a.ke]) {
            jarak[a.ke] = jarak[u] + a.kos; dari[a.ke] = id;
            if (!dalam[a.ke]) { dalam[a.ke] = true; q.push(a.ke); }
          }
        }
      }
      if (jarak[t] === Infinity) break;
      for (var v = t; v !== s; v = e[dari[v] ^ 1].ke) { e[dari[v]].kap--; e[dari[v] ^ 1].kap++; }
      aliran++;
    }
    if (aliran < slot.length) {
      var sangkut = [];
      tepiGuru.forEach(function (id, g) { if (e[id].kap > 0) sangkut.push({guru: g, lebih: e[id].kap}); });
      return {gagal: true, sangkut: sangkut};
    }
    var baru = [];
    pilih.forEach(function (p) { if (e[p.e].kap === 0) baru[p.i] = p.g; });
    return {baru: baru};
  }

  /* Cadangan pertukaran. Guru utama dan baris berkunci tidak disentuh; jumlah waktu setiap guru kekal. */
  function cadang(rows, opsyen) {
    opsyen = opsyen || {};
    var kunciBaris = opsyen.kunci || new Set(), had = Date.now() + (opsyen.hadMs || 3000);
    var utama = guruUtama(rows, opsyen.utama);
    var semasa = rows.map(function (r) { return Object.assign({}, r); });
    var tembung = bertembung(semasa);
    if (!tembung.length) return {tukar: [], rows: semasa, punca: []};
    var idUtama = new Set(utama.values()), namaGuru = new Map(), punca = [];
    rows.forEach(function (r) { namaGuru.set(kunci(r.guru), r.guru); });
    var kenal = new Set(rows.map(function (r) { return kunci(r.guru) + '|' + kunci(r.kelas); }));
    function tetapRow(r) { return idUtama.has(r.id) || kunciBaris.has(r.id) || r.digabung; }

    tembung.forEach(function (c) {
      var t = semasa.filter(function (r) { return c.ids.indexOf(r.id) > -1 && tetapRow(r); });
      var k = new Set(t.map(function (r) { return kunci(r.kelas); }));
      if (k.size > 1) punca.push(c.guru + ' ialah guru utama atau dikunci di ' + Array.from(new Set(t.map(function (r) { return r.kelas; }))).join(' dan ') +
        ' dalam kumpulan ' + c.kumpulan + '. Tukar tanda guru utama / kunci, atau tandakan kelas itu digabung.');
    });
    if (punca.length) return {gagal: true, punca: punca, tukar: [], rows: semasa};

    // Satu kolam bagi setiap (subjek, waktu, blok) yang ada pertembungan
    var kolam = new Set();
    tembung.forEach(function (c) {
      semasa.forEach(function (r) { if (c.ids.indexOf(r.id) > -1 && !tetapRow(r)) kolam.add([kunci(r.subjek), r.waktu, r.blok].join('|')); });
    });
    var masa = false;
    kolam.forEach(function (kk) {
      if (masa) return;
      var slot = semasa.filter(function (r) { return r.serentak && !tetapRow(r) && [kunci(r.subjek), r.waktu, r.blok].join('|') === kk; });
      var idSlot = new Set(slot.map(function (r) { return r.id; })), tetap = new Set();
      semasa.forEach(function (r) { if (r.serentak && !idSlot.has(r.id)) tetap.add(kunci(r.guru) + '|' + kunci(r.serentak)); });
      var h = selesaikan(slot, tetap, kenal, had);
      if (h.masa) { masa = true; return; }
      if (h.gagal) {
        h.sangkut.forEach(function (x) {
          punca.push(namaGuru.get(x.guru) + ' ada ' + x.lebih + ' kelas ' + slot[0].subjek + ' yang tidak muat dalam mana-mana kumpulan serentak lain.');
        });
        return;
      }
      h.baru.forEach(function (g, i) { slot[i].guru = namaGuru.get(g); });
    });
    if (masa) return {gagal: true, punca: ['Kiraan melebihi 3 saat. Cuba pecahkan data ikut tahun.'], tukar: [], rows: rows};

    var tukar = [];
    semasa.forEach(function (r, i) {
      if (kunci(r.guru) !== kunci(rows[i].guru)) tukar.push({id: r.id, kelas: r.kelas, subjek: r.subjek, kumpulan: r.serentak, dari: rows[i].guru, ke: r.guru});
    });
    var baki = bertembung(semasa);
    if (baki.length && !punca.length) baki.forEach(function (c) { punca.push(c.guru + ' masih bertembung dalam ' + c.kumpulan + ': baris lain dalam kumpulan itu tidak boleh ditukar.'); });
    return {gagal: baki.length > 0, punca: punca, tukar: baki.length ? [] : tukar, rows: baki.length ? rows : semasa};
  }

  G.Agihan = {MEDAN: MEDAN, kemas: kemas, kunci: kunci, huraiTeks: huraiTeks, kenalLajur: kenalLajur, binaBaris: binaBaris,
    jumlah: jumlah, bertembung: bertembung, bezaKumpulan: bezaKumpulan, namaGabung: namaGabung, gabung: gabung, guruUtama: guruUtama, cadang: cadang};
})(typeof window !== 'undefined' ? window : globalThis);
