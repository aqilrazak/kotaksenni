/* KotakSenni: SEMUA harga dan tarikh promo. Ubah di fail ini sahaja.
   Laman, demo, chatbot dan halaman beli (Apps Script) membaca fail ini.

   - Tarikh ikut waktu Malaysia. "mula" bermula 12:00 tengah malam, "tamat" berakhir 11:59 malam.
   - Promo: tulis "diskaun" (peratus) ATAU harga setiap produk dalam "harga".
   - Harga null = belum ditetapkan. Produk itu kekal harga biasa dan promonya tidak dipaparkan.
   - Bahagian antara kurungan { } mesti JSON yang sah: guna " " dan jangan letak koma selepas item terakhir.
   - Selepas diubah, laman ikut dalam kira-kira 10 minit dan halaman beli dalam kira-kira 15 minit. */
window.KS_CONFIG = {
  "produk": {
    "01":      {"nama": "Sistem Sahsiah Murid (Merit/Demerit)", "harga": 59},
    "02":      {"nama": "Sistem Kokurikulum", "harga": 79},
    "03":      {"nama": "e-Kawalan Bilik Darjah", "harga": 49},
    "04":      {"nama": "Tempahan Bilik Khas", "harga": 39},
    "05":      {"nama": "One Page Report", "harga": 39},
    "06":      {"nama": "Sistem Jadual Guru", "harga": 89},
    "07":      {"nama": "Sistem Auto Relief", "harga": 69},
    "08":      {"nama": "Bundle Jadual + Relief", "harga": 139},
    "09":      {"nama": "Sistem Outing Asrama", "harga": 49},
    "10":      {"nama": "Sistem Pelaporan Asrama", "harga": 59},
    "11":      {"nama": "Bundle Asrama (Outing + Pelaporan)", "harga": 89},
    "13":      {"nama": "Sistem Pinjaman Aset", "harga": 39},
    "14":      {"nama": "Sistem Agihan Tugas Guru", "harga": 59},
    "15":      {"nama": "Sistem PIBG Digital", "harga": 59},
    "16":      {"nama": "Sistem Kehadiran Program & Sijil", "harga": 29},
    "17":      {"nama": "Sistem Bilik Peperiksaan", "harga": 49},
    "18":      {"nama": "Sistem Rekod Perkembangan Murid", "harga": 59},
    "19":      {"nama": "Sistem Aduan Kerosakan", "harga": 39},
    "20":      {"nama": "Sistem Stok Panitia & Bilik Sumber", "harga": 39},
    "21":      {"nama": "Sistem Headcount", "harga": 59},
    "22":      {"nama": "Sistem PBD", "harga": 59},
    "23":      {"nama": "Sistem Kejohanan Sukan", "harga": 59},
    "24":      {"nama": "Sistem Portal Eviden SK@S", "harga": 39},
    "25":      {"nama": "Sistem Pinjaman Buku Teks (SPBT)", "harga": 49},
    "26":      {"nama": "Sistem Merentas Desa", "harga": 39},
    "27":      {"nama": "Bundle Sukan Tahunan (Olahraga + Merentas Desa)", "harga": 79},
    "28":      {"nama": "KotakAI Individu", "harga": 49},
    "29":      {"nama": "KotakAI Sekolah", "harga": 99},
    "30":      {"nama": "Sistem Cuti & Keluar Guru", "harga": 59},
    "31":      {"nama": "Bundle Relief + Cuti Guru", "harga": 109},
    "32":      {"nama": "Sistem Roll Call Asrama", "harga": 49},
    "33":      {"nama": "Pakej Sekolah Asas", "harga": 249},
    "34":      {"nama": "Pakej Sekolah Lengkap", "harga": 429},
    "35":      {"nama": "Sistem Pembentukan Karakter", "harga": 59},
    "36":      {"nama": "Laporan Guru Bertugas", "harga": 39},
    "37":      {"nama": "Pencerapan PdPc", "harga": 59},
    "38":      {"nama": "Fail Panitia Digital", "harga": 79},
    "39":      {"nama": "Portal Guru Kelas", "harga": 59},
    "40":      {"nama": "Sistem Kelab Guru", "harga": 49},
    "DG-SLIP": {"nama": "Slip Peperiksaan KotakSenni", "harga": 29.9}
  },
  "promo": [
    {
      "id": "sale-hujung-tahun",
      "nama": "Sale Hujung Tahun & Buka Sekolah",
      "mula": "2026-12-21",
      "tamat": "2027-01-04",
      "produk": "SEMUA",
      "diskaun": 50
    },
    {
      "id": "promo-1",
      "nama": "Promo Awal Sesi",
      "mula": "2027-01-05",
      "tamat": "2027-01-14",
      "harga": {"01": 39, "03": 35}
    },
    {
      "id": "promo-2",
      "nama": "Promo Kokurikulum",
      "mula": "2027-01-15",
      "tamat": "2027-01-28",
      "harga": {"02": 55}
    }
  ],
  "bonus": [
    {
      "produk": ["15", "23", "27"],
      "mula": "2027-01-01",
      "tamat": "2027-01-31",
      "label": "Bonus: taklimat 30 minit melalui Google Meet untuk AJK"
    }
  ],
  "hiasan": [
    {"id": "krismas", "mula": "2026-12-21", "tamat": "2026-12-26"},
    {"id": "tahunbaru", "mula": "2026-12-27", "tamat": "2027-01-01"},
    {"id": "sekolah", "mula": "2027-01-02", "tamat": "2027-01-04"}
  ]
};
