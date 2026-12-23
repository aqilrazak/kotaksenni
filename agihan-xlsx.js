/* Baca & tulis .xlsx dalam pelayar, tanpa pustaka luar. */
(function () {
  var enc = new TextEncoder(), dec = new TextDecoder();
  var CRC = []; for (var n = 0; n < 256; n++) { var c = n; for (var k = 0; k < 8; k++) c = c & 1 ? 0xEDB88320 ^ (c >>> 1) : c >>> 1; CRC[n] = c >>> 0; }
  function crc(b) { var c = 0xFFFFFFFF; for (var i = 0; i < b.length; i++) c = CRC[(c ^ b[i]) & 255] ^ (c >>> 8); return (c ^ 0xFFFFFFFF) >>> 0; }
  function zip(fail) {
    var bah = [], pusat = [], ofs = 0;
    function h(n) { return new DataView(new ArrayBuffer(n)); }
    Object.keys(fail).forEach(function (nama) {
      var nb = enc.encode(nama), d = enc.encode(fail[nama]), cr = crc(d), l = h(30), p = h(46);
      l.setUint32(0, 0x04034b50, true); l.setUint16(4, 20, true); l.setUint16(12, 33, true); l.setUint32(14, cr, true); l.setUint32(18, d.length, true); l.setUint32(22, d.length, true); l.setUint16(26, nb.length, true);
      p.setUint32(0, 0x02014b50, true); p.setUint16(4, 20, true); p.setUint16(6, 20, true); p.setUint16(14, 33, true); p.setUint32(16, cr, true); p.setUint32(20, d.length, true); p.setUint32(24, d.length, true); p.setUint16(28, nb.length, true); p.setUint32(42, ofs, true);
      bah.push(l, nb, d); pusat.push(p, nb); ofs += 30 + nb.length + d.length;
    });
    var saiz = pusat.reduce(function (s, x) { return s + x.byteLength; }, 0), e = h(22), bil = Object.keys(fail).length;
    e.setUint32(0, 0x06054b50, true); e.setUint16(8, bil, true); e.setUint16(10, bil, true); e.setUint32(12, saiz, true); e.setUint32(16, ofs, true);
    return new Blob(bah.concat(pusat, [e]), {type: 'application/vnd.openxmlformats-officedocument.spreadsheetml.sheet'});
  }
  function esc(s) { return String(s).replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F]/g, '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function tulis(helaian, jadual) {
    var X = '<?xml version="1.0" encoding="UTF-8" standalone="yes"?>';
    var rows = jadual.map(function (r, i) {
      return '<row r="' + (i + 1) + '">' + r.map(function (v, j) {
        var ref = String.fromCharCode(65 + j) + (i + 1);
        return typeof v === 'number' ? '<c r="' + ref + '"><v>' + v + '</v></c>' : '<c r="' + ref + '" t="inlineStr"><is><t xml:space="preserve">' + esc(v) + '</t></is></c>';
      }).join('') + '</row>';
    }).join('');
    var R = 'http://schemas.openxmlformats.org/officeDocument/2006/relationships', P = 'http://schemas.openxmlformats.org/package/2006/relationships';
    return zip({
      '[Content_Types].xml': X + '<Types xmlns="http://schemas.openxmlformats.org/package/2006/content-types"><Default Extension="rels" ContentType="application/vnd.openxmlformats-package.relationships+xml"/><Default Extension="xml" ContentType="application/xml"/><Override PartName="/xl/workbook.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.sheet.main+xml"/><Override PartName="/xl/worksheets/sheet1.xml" ContentType="application/vnd.openxmlformats-officedocument.spreadsheetml.worksheet+xml"/></Types>',
      '_rels/.rels': X + '<Relationships xmlns="' + P + '"><Relationship Id="rId1" Type="' + R + '/officeDocument" Target="xl/workbook.xml"/></Relationships>',
      'xl/workbook.xml': X + '<workbook xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main" xmlns:r="' + R + '"><sheets><sheet name="' + esc(helaian) + '" sheetId="1" r:id="rId1"/></sheets></workbook>',
      'xl/_rels/workbook.xml.rels': X + '<Relationships xmlns="' + P + '"><Relationship Id="rId1" Type="' + R + '/worksheet" Target="worksheets/sheet1.xml"/></Relationships>',
      'xl/worksheets/sheet1.xml': X + '<worksheet xmlns="http://schemas.openxmlformats.org/spreadsheetml/2006/main"><cols><col min="1" max="6" width="18" customWidth="1"/></cols><sheetData>' + rows + '</sheetData></worksheet>'
    });
  }
  async function nyahzip(buf) {
    var v = new DataView(buf), u = new Uint8Array(buf), e = -1;
    for (var i = u.length - 22; i >= 0 && i > u.length - 66000; i--) if (v.getUint32(i, true) === 0x06054b50) { e = i; break; }
    if (e < 0) throw new Error('Bukan fail .xlsx yang sah.');
    var bil = v.getUint16(e + 10, true), p = v.getUint32(e + 16, true), isi = {};
    for (var j = 0; j < bil; j++) {
      var cara = v.getUint16(p + 10, true), sz = v.getUint32(p + 20, true), nl = v.getUint16(p + 28, true), xl = v.getUint16(p + 30, true), cl = v.getUint16(p + 32, true), lo = v.getUint32(p + 42, true);
      isi[dec.decode(u.subarray(p + 46, p + 46 + nl))] = {cara: cara, sz: sz, mula: lo + 30 + v.getUint16(lo + 26, true) + v.getUint16(lo + 28, true)};
      p += 46 + nl + xl + cl;
    }
    return async function (nama) {
      var f = isi[nama]; if (!f) return null;
      var d = u.subarray(f.mula, f.mula + f.sz);
      if (f.cara === 0) return dec.decode(d);
      if (typeof DecompressionStream === 'undefined') throw new Error('Pelayar ini lama. Salin data dari Excel dan tampal.');
      return new Response(new Blob([d]).stream().pipeThrough(new DecompressionStream('deflate-raw'))).text();
    };
  }
  async function baca(buf) {
    var fail = await nyahzip(buf), P = new DOMParser();
    function xml(t) { return P.parseFromString(t, 'application/xml'); }
    function tag(n, t) { return Array.from(n.getElementsByTagNameNS('*', t)); }
    var kongsi = await fail('xl/sharedStrings.xml');
    kongsi = kongsi ? tag(xml(kongsi), 'si').map(function (si) { return tag(si, 't').filter(function (t) { return t.parentNode.localName !== 'rPh'; }).map(function (t) { return t.textContent; }).join(''); }) : [];
    // helaian pertama ikut susunan buku kerja
    var jalan = 'xl/worksheets/sheet1.xml', wb = await fail('xl/workbook.xml'), rel = await fail('xl/_rels/workbook.xml.rels');
    if (wb && rel) {
      var s = tag(xml(wb), 'sheet')[0], rid = s && s.getAttributeNS('http://schemas.openxmlformats.org/officeDocument/2006/relationships', 'id');
      var r = tag(xml(rel), 'Relationship').filter(function (x) { return x.getAttribute('Id') === rid; })[0];
      if (r) { var t = r.getAttribute('Target'); jalan = t.charAt(0) === '/' ? t.slice(1) : 'xl/' + t; }
    }
    var ws = await fail(jalan); if (!ws) throw new Error('Helaian pertama tidak dijumpai.');
    return tag(xml(ws), 'row').map(function (row) {
      var out = [], n = 0;
      tag(row, 'c').forEach(function (c) {
        var ref = (c.getAttribute('r') || '').replace(/\d+/g, ''), j = n;
        if (ref) j = ref.split('').reduce(function (a, h) { return a * 26 + h.charCodeAt(0) - 64; }, 0) - 1;
        var jenis = c.getAttribute('t'), v = tag(c, 'v')[0];
        out[j] = jenis === 'inlineStr' ? tag(c, 't').map(function (x) { return x.textContent; }).join('') : !v ? '' : jenis === 's' ? kongsi[+v.textContent] : v.textContent;
        n = j + 1;
      });
      return Array.from(out, function (x) { return x == null ? '' : x; });
    }).filter(function (r) { return r.some(function (x) { return String(x).trim(); }); });
  }
  window.XL = {tulis: tulis, baca: baca};
})();
