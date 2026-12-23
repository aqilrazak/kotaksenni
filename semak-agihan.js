/* Semak Agihan Guru: antara muka. Tiada data dihantar atau disimpan. */
(function () {
  var A = window.Agihan, $ = function (id) { return document.getElementById(id); };
  var NAMA = {guru: 'Guru', kelas: 'Kelas', subjek: 'Subjek', waktu: 'Waktu', blok: 'Blok (pilihan)', serentak: 'Serentak (pilihan)'};
  var S = {baris: [], peta: {}, kepala: -1, rows: [], gabung: [], utama: new Set(), kunci: new Set(), cadang: null, buka: false};

  // Data contoh rekaan
  var CONTOH = 'Guru\tKelas\tSubjek\tWaktu\tBlok\tSerentak\n' + [
    ['Hasnah', '1 Amanah', 'PAI', 4, 2, 'PAI1'], ['Idris', '1 Bestari', 'PAI', 4, 2, 'PAI1'], ['Jamal', '1 Cerdik', 'PAI', 4, 2, 'PAI1'],
    ['Kamal', '2 Amanah', 'PAI', 4, 2, 'PAI2'], ['Lina', '2 Bestari', 'PAI', 4, 2, 'PAI2'], ['Mariam', '2 Cerdik', 'PAI', 4, 2, 'PAI2'],
    ['Hasnah', '1 Amanah', 'AQ', 2, 2, 'AQ1'], ['Azlan', '1 Amanah', 'AQ', 2, 2, 'AQ1'], ['Idris', '1 Bestari', 'AQ', 2, 2, 'AQ1'],
    ['Azlan', '1 Bestari', 'AQ', 2, 2, 'AQ1'], ['Jamal', '1 Cerdik', 'AQ', 2, 2, 'AQ1'], ['Balqis', '1 Cerdik', 'AQ', 2, 2, 'AQ1'],
    ['Kamal', '2 Amanah', 'AQ', 2, 2, 'AQ2'], ['Chong', '2 Amanah', 'AQ', 2, 2, 'AQ2'], ['Lina', '2 Bestari', 'AQ', 2, 2, 'AQ2'],
    ['Devi', '2 Bestari', 'AQ', 2, 2, 'AQ2'], ['Mariam', '2 Cerdik', 'AQ', 2, 2, 'AQ2'], ['Farid', '2 Cerdik', 'AQ', 2, 2, 'AQ2'],
    ['Azlan', '1 Amanah', 'BM', 5, 1, ''], ['Balqis', '1 Bestari', 'BM', 5, 1, ''], ['Chong', '2 Amanah', 'MT', 5, 1, ''],
    ['Devi', '2 Bestari', 'MT', 5, 1, ''], ['Farid', '2 Cerdik', 'BI', 5, 1, '']
  ].map(function (r) { return r.join('\t'); }).join('\n');

  function el(tag, attr, anak) {
    var e = document.createElement(tag);
    for (var k in attr || {}) { if (k === 'text') e.textContent = attr[k]; else if (k.slice(0, 2) === 'on') e[k] = attr[k]; else if (attr[k] !== false && attr[k] != null) e.setAttribute(k, attr[k] === true ? '' : attr[k]); }
    [].concat(anak || []).forEach(function (a) { if (a != null) e.appendChild(typeof a === 'string' ? document.createTextNode(a) : a); });
    return e;
  }
  function mesej(t, ralat) { $('mesej').textContent = t; $('mesej').className = 'sa-mesej' + (ralat ? ' ralat' : ''); }
  function jadual(kepala, baris) {
    return el('div', {class: 'sa-skrol'}, el('table', {}, [el('thead', {}, el('tr', {}, kepala.map(function (k) { return el('th', {text: k}); }))), el('tbody', {}, baris)]));
  }

  function muatData(baris) {
    S.gabung = []; S.utama = new Set(); S.kunci = new Set(); S.buka = false; S.rows = [];
    $('hasil').hidden = true; $('lajur').hidden = true;
    if (!baris.length) return mesej('Tiada data. Tampal baris agihan atau pilih fail.', true);
    var k = A.kenalLajur(baris);
    S.baris = baris; S.peta = k.peta; S.kepala = k.kepala;
    lukisLajur(); proses();
  }
  function lukisLajur() {
    var kotak = $('lajur'); kotak.textContent = ''; kotak.hidden = false;
    var lebar = Math.max.apply(null, S.baris.map(function (r) { return r.length; }));
    A.MEDAN.forEach(function (m) {
      var sel = el('select', {onchange: function () { if (this.value === '') delete S.peta[m]; else S.peta[m] = +this.value; S.gabung = []; S.utama = new Set(); S.kunci = new Set(); proses(); }}, el('option', {value: '', text: '— tiada —'}));
      for (var j = 0; j < lebar; j++) {
        var t = S.kepala >= 0 ? A.kemas(S.baris[S.kepala][j]) : '';
        sel.appendChild(el('option', {value: j, text: t || 'Lajur ' + String.fromCharCode(65 + j), selected: S.peta[m] === j}));
      }
      kotak.appendChild(el('label', {}, [NAMA[m], sel]));
    });
  }
  function proses() {
    var wajib = ['guru', 'kelas', 'waktu'].filter(function (m) { return !(S.peta[m] >= 0); });
    if (wajib.length) { $('hasil').hidden = true; return mesej('Padankan lajur: ' + wajib.map(function (m) { return NAMA[m]; }).join(', ') + '.', true); }
    var h = A.binaBaris(S.baris, S.peta, S.kepala);
    S.rows = h.rows;
    if (!h.rows.length) { $('hasil').hidden = true; return mesej('Tiada baris yang lengkap. Semak padanan lajur di bawah.', true); }
    mesej(h.rows.length + ' baris dibaca.' + (h.abai.length ? ' ' + h.abai.length + ' baris diabaikan sebab guru, kelas atau waktu kosong (baris ' + h.abai.slice(0, 8).join(', ') + (h.abai.length > 8 ? '…' : '') + ').' : ''));
    $('hasil').hidden = false;
    kira();
  }

  function asas() { return A.gabung(S.rows, S.gabung); }
  function kira() {
    var rows = asas(), tembung = A.bertembung(rows);
    var k = $('k-tembung'); k.textContent = ''; k.appendChild(el('h2', {text: 'Pertembungan'}));
    if (!tembung.length) k.appendChild(el('p', {class: 'sa-ok', text: S.rows.some(function (r) { return r.serentak; }) ? 'Tiada guru bertembung.' : 'Tiada lajur Serentak diisi, jadi pertembungan tidak boleh disemak.'}));
    tembung.forEach(function (c) {
      var kad = el('div', {class: 'sa-amaran'}, [el('b', {text: 'Guru ' + c.guru + ' perlu berada di ' + c.kelas.length + ' kelas pada waktu yang sama.'}),
        el('div', {text: c.kumpulan + ' · ' + c.subjek.join(', ') + ' · ' + c.kelas.join(', ')})]);
      if (c.subjek.length === 1) {
        var inp = el('input', {type: 'text', value: A.namaGabung(c.kelas, c.subjek[0]), 'aria-label': 'Nama kelas gabungan'});
        kad.appendChild(el('div', {class: 'sa-gabung'}, [el('span', {text: 'Memang satu kelas?'}), inp,
          el('button', {type: 'button', class: 'sa-kecil-btn', text: 'Kelas digabung', onclick: function () { S.gabung.push({ids: c.ids, nama: A.kemas(inp.value) || A.namaGabung(c.kelas, c.subjek[0]), dari: c.kelas, guru: c.guru}); kira(); }})]));
      }
      k.appendChild(kad);
    });
    S.gabung.forEach(function (g, i) {
      k.appendChild(el('div', {class: 'sa-gabung'}, [el('span', {text: 'Digabung: ' + g.nama + ' (' + g.guru + ': ' + g.dari.join(', ') + ')'}),
        el('button', {type: 'button', class: 'sa-kecil-btn', text: 'Batal', onclick: function () { S.gabung.splice(i, 1); kira(); }})]));
    });
    var ck = $('k-cadang');
    if (!tembung.length) { S.cadang = null; ck.hidden = true; lukisJumlah(); return; }
    ck.hidden = false; ck.textContent = ''; ck.appendChild(el('h2', {text: 'Cadangan pertukaran'})); ck.appendChild(el('p', {text: 'Mengira…'}));
    S.cadang = null;
    // beri pelayar masa melukis dahulu supaya telefon tidak nampak beku
    var tiket = S.tiket = (S.tiket || 0) + 1;
    setTimeout(function () { if (tiket !== S.tiket) return; S.cadang = A.cadang(asas(), {utama: S.utama, kunci: S.kunci}); lukisCadang(); lukisJumlah(); }, 30);
    lukisJumlah();
  }

  function lukisCadang() {
    var ck = $('k-cadang'), h = S.cadang, rows = asas(); ck.textContent = '';
    ck.appendChild(el('h2', {text: 'Cadangan pertukaran'}));
    if (h.gagal) {
      ck.appendChild(el('p', {class: 'sa-amaran', text: 'Tiada penyelesaian.'}));
      h.punca.forEach(function (p) { ck.appendChild(el('p', {class: 'sa-kecil', text: p})); });
    } else {
      ck.appendChild(el('p', {class: 'sa-ok', text: h.tukar.length + ' pertukaran menyelesaikan semua pertembungan. Jumlah waktu setiap guru kekal.'}));
      ck.appendChild(el('p', {class: 'sa-kecil', text: 'Ini cadangan, sila semak dengan guru terlibat.'}));
      ck.appendChild(jadual(['Kelas', 'Subjek', 'Asal', 'Ganti'], h.tukar.map(function (t) { return el('tr', {}, [el('td', {text: t.kelas}), el('td', {text: t.subjek}), el('td', {text: t.dari}), el('td', {}, el('b', {text: t.ke}))]); })));
    }
    // Guru utama & kunci baris
    var subjek = new Set(A.bertembung(rows).reduce(function (a, c) { return a.concat(c.subjek.map(A.kunci)); }, []));
    var senarai = rows.filter(function (r) { return r.serentak && subjek.has(A.kunci(r.subjek)); })
      .sort(function (a, b) { return a.kelas.localeCompare(b.kelas, 'ms', {numeric: true}) || a.serentak.localeCompare(b.serentak); });
    var utama = new Set(A.guruUtama(rows, S.utama).values());
    var d = el('details', {}, [el('summary', {text: 'Tetapkan guru utama / kunci baris'}), el('p', {class: 'sa-kecil', text: 'Guru utama dan baris berkunci tidak akan ditukar.'}),
      jadual(['Kelas', 'Guru', 'Utama', 'Kunci'], senarai.map(function (r) {
        var g = r.serentak + '|' + r.kelas;
        return el('tr', {}, [el('td', {text: r.kelas + ' · ' + r.subjek}), el('td', {text: r.guru}),
          el('td', {}, el('input', {type: 'radio', name: 'u-' + g, 'aria-label': 'Guru utama ' + r.kelas + ' ' + r.guru, checked: utama.has(r.id), onchange: function () {
            senarai.forEach(function (x) { if (x.serentak + '|' + x.kelas === g) S.utama.delete(x.id); }); S.utama.add(r.id); S.buka = true; kira(); }})),
          el('td', {}, el('input', {type: 'checkbox', 'aria-label': 'Kunci ' + r.kelas + ' ' + r.guru, checked: S.kunci.has(r.id), onchange: function () {
            if (this.checked) S.kunci.add(r.id); else S.kunci.delete(r.id); S.buka = true; kira(); }}))]);
      }))]);
    d.open = S.buka; d.ontoggle = function () { S.buka = d.open; };
    ck.appendChild(d);
  }

  function akhir() {
    var h = S.cadang;
    return h && !h.gagal && h.tukar.length && $('guna').checked ? h.rows : asas();
  }
  function lukisJumlah() {
    var rows = akhir(), sas = parseFloat($('sasaran').value), maks = parseFloat($('maks').value);
    $('guna-l').hidden = !(S.cadang && !S.cadang.gagal && S.cadang.tukar.length);
    function lukis(id, medan, had, teksLebih, teksKurang) {
      var k = $(id); k.textContent = '';
      var data = A.jumlah(rows, medan), lebih = 0, kurang = 0;
      var tr = data.map(function (x) {
        var s = '';
        if (had > 0 && x.jumlah > had) { s = 'lebih'; lebih++; } else if (had > 0 && teksKurang && x.jumlah < had) { s = 'kurang'; kurang++; }
        return el('tr', {class: s || false}, [el('td', {text: x.nama}), el('td', {class: 'n', text: x.jumlah}), el('td', {text: s === 'lebih' ? teksLebih + ' ' + +(x.jumlah - had).toFixed(1) : s === 'kurang' ? teksKurang + ' ' + +(had - x.jumlah).toFixed(1) : ''})]);
      });
      if (had > 0) k.appendChild(el('p', {class: 'sa-kecil', text: data.length + ' ' + medan + ' · ' + lebih + ' melebihi' + (teksKurang ? ' · ' + kurang + ' kurang' : '')}));
      k.appendChild(jadual([medan === 'guru' ? 'Guru' : 'Kelas', 'Waktu', ''], tr));
    }
    lukis('t-guru', 'guru', sas, 'lebih', 'kurang');
    lukis('t-kelas', 'kelas', maks, 'lebih', null);
    var beza = A.bezaKumpulan(rows), kb = $('k-beza'); kb.textContent = ''; kb.hidden = !beza.length;
    if (beza.length) {
      kb.appendChild(el('h2', {text: 'Waktu atau blok tak sama dalam kumpulan'}));
      beza.forEach(function (b) { kb.appendChild(el('p', {class: 'sa-amaran', text: b.kumpulan + ': ' + [b.waktu ? 'waktu ' + b.waktu.join(' / ') : '', b.blok ? 'blok ' + b.blok.join(' / ') : ''].filter(Boolean).join(', ')})); });
    }
  }

  $('semak').onclick = function () { muatData(A.huraiTeks($('tampal').value)); };
  $('tampal').addEventListener('paste', function () { setTimeout(function () { $('semak').click(); }, 0); });
  $('contoh').onclick = function () { $('tampal').value = CONTOH; $('sasaran').value = 10; $('maks').value = ''; $('semak').click(); };
  $('fail').onchange = async function () {
    var f = this.files[0]; this.value = ''; if (!f) return;
    $('tampal').value = '';
    try {
      if (f.size > 5e6) throw new Error('Fail terlalu besar (had 5 MB).');
      if (/\.xlsx$/i.test(f.name)) muatData(await window.XL.baca(await f.arrayBuffer()));
      else if (/\.(csv|tsv|txt)$/i.test(f.name)) muatData(A.huraiTeks(await f.text()));
      else throw new Error('Guna fail .xlsx atau .csv.');
    } catch (e) { $('hasil').hidden = true; $('lajur').hidden = true; mesej('Tak dapat baca fail: ' + e.message, true); }
  };
  $('sasaran').oninput = $('maks').oninput = $('guna').onchange = function () { if (S.rows.length) lukisJumlah(); };
  $('muat').onclick = function () {
    var nombor = function (v) { return /^\d+$/.test(v) ? +v : v; };
    var t = [['Guru (Kod)', 'Kelas (Kod)', 'Subjek (Kod)', 'Waktu Seminggu', 'Blok (1/2)', 'Kumpulan Selari']].concat(akhir().map(function (r) { return [r.guru, r.kelas, r.subjek, r.waktu, nombor(r.blok), r.serentak]; }));
    var a = el('a', {href: URL.createObjectURL(window.XL.tulis('BEBAN', t)), download: 'agihan-guru.xlsx'});
    document.body.appendChild(a); a.click(); a.remove(); setTimeout(function () { URL.revokeObjectURL(a.href); }, 4000);
  };
})();
