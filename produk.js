const PRODUK = [
{nama:"KotakAI Individu", kod:"28", demo:"demo-kotakai.html", kat:"AI Guru", status:"sedia",
gambar:"assets/app_ai_rph.jpg?v=20261222", galeri:["assets/app_ai_rph.jpg?v=20261222","assets/app_ai_kuiz.jpg?v=20261222"],
ringkas:"Draf RPH, bahan PdP, refleksi dan dokumen sekolah dengan AI untuk seorang guru, dalam Google Sheets anda sendiri.",
ciri:["4 modul: RPH, Bahan PdP (kuiz + skema), Refleksi dan Dokumen sekolah", "Draf boleh disunting, disalin, jadi Google Docs atau PDF; RPH boleh ikut format sekolah", "Guna API key Gemini anda sendiri (kuota percuma tertakluk had Google); hasil ialah draf untuk disemak", "Untuk seorang guru; tiada log masuk tambahan"]},
{nama:"KotakAI Sekolah", kod:"29", demo:"demo-kotakai.html?produk=29", kat:"AI Guru", status:"sedia",
gambar:"assets/app_ai_rph.jpg?v=20261222", galeri:["assets/app_ai_rph.jpg?v=20261222","assets/app_ai_kuiz.jpg?v=20261222"],
ringkas:"KotakAI untuk ramai guru di satu sekolah: setiap guru log masuk dengan PIN.",
ciri:["4 modul: RPH, Bahan PdP (kuiz + skema), Refleksi dan Dokumen sekolah", "Draf boleh disunting, disalin, jadi Google Docs atau PDF; RPH boleh ikut format sekolah", "Guna API key Gemini anda sendiri (kuota percuma tertakluk had Google); hasil ialah draf untuk disemak", "Log masuk PIN setiap guru, papan penggunaan dan had jana sehari"]},
{nama:"Bundle Sukan Tahunan (Olahraga + Merentas Desa)", kod:"27", demo:"demo-sistem.html?produk=27", kat:"Kokurikulum", status:"sedia", bundle:true, gabung:["23","26"],
gambar:"assets/app_bs_johan.jpg?v=20261220", galeri:["assets/app_bs_johan.jpg?v=20261220","assets/app_bs_ringkasan.jpg?v=20261220","assets/app_bs_garisan.jpg?v=20261220","assets/app_sukan_papan.jpg?v=20261218"],
ringkasTel:"Olahraga dan merentas desa dalam satu Google Sheets, mata rumah digabung jadi johan keseluruhan.",
   ringkas:"Satu Google Sheets untuk seluruh Hari Sukan Tahunan: kejohanan olahraga dan merentas desa berkongsi senarai atlet dan rumah sukan, kemudian mata rumah digabung jadi johan keseluruhan. Bayar sekali, data kekal dalam Google Sheets sekolah sendiri.",
ciri:["Sistem Kejohanan Sukan dan Sistem Merentas Desa dalam satu fail; daftar atlet dan rumah sekali sahaja","Garisan penamat merentas desa di telefon: taip atau imbas QR bib, tempat ikut urutan, boleh buat asal","Skor pasukan rumah merentas desa (N pelari terbaik, jumlah tempat paling rendah menang) dan keputusan individu langsung","Mata merentas desa masuk ke mata rumah olahraga; papan johan keseluruhan untuk TV dan PDF johan keseluruhan","Bib QR, senarai peserta, keputusan dan sijil 10 terbaik dalam PDF; log masuk PIN dengan had cubaan salah"]},
{nama:"Sistem Merentas Desa", kod:"26", demo:"demo-sistem.html?produk=26", kat:"Kokurikulum", status:"sedia",
gambar:"assets/app_md_ringkasan.jpg?v=20261220", galeri:["assets/app_md_ringkasan.jpg?v=20261220","assets/app_md_garisan.jpg?v=20261220","assets/app_md_keputusan.jpg?v=20261220","assets/app_md_daftar.jpg?v=20261220","assets/app_md_papan.jpg?v=20261220","assets/pdf_md_bib.jpg?v=20261220"],
ringkas:"Daftar pelari, catat tempat di garisan penamat guna telefon, dan keputusan individu serta skor pasukan rumah siap serta-merta. Ganti kertas dan Excel hari larian. Bayar sekali, data kekal dalam Google Sheets sekolah sendiri.",
ciri:["Daftar pukal dengan tampal senarai; no. bib auto ikut kategori (L12, P12, L15, P15, L18, P18)","Garisan penamat mesra telefon: taip bib atau imbas QR, tempat ikut urutan, butang buat asal; amaran bib berulang atau salah kategori","Dua pencatat boleh catat serentak tanpa bertindih (dikunci di pelayan)","Keputusan individu langsung dan skor pasukan rumah (jumlah tempat N pelari terbaik, rumah kurang pelari ditanda tidak layak)","Papan keputusan untuk TV, baca sahaja","PDF bib QR, senarai peserta, keputusan individu, keputusan pasukan dan sijil 10 terbaik; PIN urus setia dengan had cubaan salah"]},
{nama:"Sistem Pinjaman Buku Teks (SPBT)", kod:"25", demo:"demo-sistem.html?produk=25", kat:"Pentadbiran", status:"sedia",
gambar:"assets/app_spbt_agih.jpg", galeri:["assets/app_spbt_agih.jpg","assets/app_spbt_pulang.jpg","assets/app_spbt_papan.jpg","assets/app_spbt_imbas.jpg"],
ringkas:"Urus pinjaman dan pemulangan buku teks setiap murid tanpa borang kertas dan Excel. Agih set buku ikut kelas sekali gus, pulangkan dengan tanda baik, rosak atau hilang, dan lihat stok serta murid yang ada tunggakan. Bayar sekali, data kekal dalam Google Sheets sekolah sendiri.",
ciri:["Agihan pukal ikut kelas: sistem cadangkan set buku ikut tingkatan, guru kelas tanda dan sahkan sekali gus; no. siri bebas diberi automatik","Pemulangan pantas dengan tanda baik, rosak atau hilang; buku rosak atau hilang dikira gantian ikut harga (kadar boleh ditetapkan)","Imbas QR pada label buku dengan kamera telefon untuk pinjam dan pulang laju; boleh juga isi manual atau guna pengimbas kod bar USB","Dashboard stok setiap judul (ada, dipinjam, rosak, hilang), kelas belum agih atau belum pulang, dan murid ada tunggakan dengan peringatan WhatsApp","PDF senarai pinjaman kelas untuk tandatangan murid, surat makluman buku rosak atau hilang kepada ibu bapa, laporan stok untuk PPD dan label buku berQR","Guru kelas hanya nampak kelas sendiri; log masuk PIN dengan had cubaan salah dan akses disemak di pelayan"]},
{nama:"Sistem Portal Eviden SK@S", kod:"24", demo:"demo-sistem.html?produk=24", kat:"Pentadbiran", status:"sedia",
gambar:"assets/app_eviden_papan.jpg", galeri:["assets/app_eviden_papan.jpg","assets/app_eviden_dashboard.jpg","assets/app_eviden_muatnaik.jpg","assets/app_eviden_pemantau.jpg"],
ringkas:"Kumpul dan susun eviden SK@S ikut standard dan aspek. PIC muat naik, admin semak dan lulus, dashboard tunjuk peratus kelengkapan, dan pemantau boleh lihat melalui portal baca sahaja. Ganti folder Drive yang berselerak. Bayar sekali, data kekal dalam Google Sheets dan Drive sekolah sendiri.",
ciri:["Standard, aspek dan elemen boleh ditampal dan diubah sendiri oleh sekolah; sasaran eviden setiap unit boleh ditetapkan","PIC muat naik fail (folder standard dalam Drive dicipta automatik) atau tampal pautan; hanya PIC standard berkenaan boleh muat naik, disemak di pelayan","Aliran semakan: PIC hantar, admin lulus atau pulangkan dengan catatan penyemak","Portal Standard › Aspek › Eviden dengan carian dan tapis tahun; mod baca sahaja untuk pemantau/nazir dengan kod akses","Dashboard % kelengkapan setiap standard, standard tanpa eviden dan eviden menunggu semakan","PDF senarai semak setiap standard (dengan pautan) dan ringkasan kelengkapan sekolah; fail Drive dikongsi kepada pengguna sekolah sahaja, bukan awam"]},
  {nama:"Sistem Kejohanan Sukan", kod:"23", demo:"demo-sistem.html?produk=23", kat:"Kokurikulum", status:"sedia",
gambar:"assets/app_sukan_papan.jpg?v=20261218", galeri:["assets/app_sukan_papan.jpg?v=20261218","assets/app_sukan_keputusan.jpg?v=20261218","assets/app_sukan_awam.jpg?v=20261218"],
ringkas:"Daftar penyertaan, undi lorong, borang hakim, keputusan dan papan markah langsung untuk kejohanan olahraga sekolah. Bayar sekali, data kekal dalam Google Sheets sekolah sendiri, tiada yuran langganan.",
ciri:["Ketua rumah daftar atlet sendiri; had acara setiap atlet dan setiap rumah disemak oleh sistem","Undi lorong automatik, saringan ke akhir (yang terpantas masuk akhir) dan borang hakim PDF setiap acara","Urus setia isi keputusan dengan PIN; kedudukan, mata rumah dan rekod baharu dikira automatik","Papan markah langsung untuk TV atau projektor: kedudukan rumah, keputusan terkini dan acara seterusnya","Statistik, olahragawan dan olahragawati, PDF keputusan, keputusan keseluruhan dan sijil pemenang"]},
  {nama:"Sistem PBD", kod:"22", demo:"demo-sistem.html?produk=22", kat:"Pentadbiran", status:"sedia",
gambar:"assets/app_pbd_papan.jpg?v=20261218", galeri:["assets/app_pbd_papan.jpg?v=20261218","assets/app_pbd_isi.jpg?v=20261218"],
ringkas:"Rekod Tahap Penguasaan setiap murid ikut subjek dan standard pembelajaran. Bilangan TP ikut tahun dan tingkatan, termasuk KP2027. Guru isi di telefon, papan pemuka dan laporan PDF siap sendiri. Ganti borang Excel panitia.",
ciri:["Guru pilih kelas, subjek dan standard pembelajaran, kemudian tekan TP untuk semua murid dalam satu skrin: 3 TP (Tahun 1) dan 4 TP (Tingkatan 1) mulai 2027, tahun lain TP1 hingga TP6","Guru hanya nampak kelas dan subjek sendiri; log masuk dengan PIN","TP keseluruhan setiap subjek: terkini, mod atau purata dibundarkan (pilih dalam Tetapan)","Papan pemuka: taburan TP, % murid yang capai tahap minimum, senarai intervensi dan % standard belum diisi","PDF laporan individu untuk ibu bapa, PDF kelas, ringkasan panitia / sekolah dan eksport ringkas untuk sistem KPM"]},
  {nama:"Sistem Headcount", kod:"21", demo:"demo-sistem.html?produk=21", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_hc_papan.jpg", galeri:["assets/app_hc_papan.jpg","assets/app_hc_isi.jpg","assets/app_hc_intervensi.jpg","assets/app_hc_pdf.jpg"],
   ringkas:"Tetapkan sasaran setiap murid ikut subjek (TOV, ETR, OTI) dan pantau keputusan sepanjang tahun. Status hijau, kuning, merah, GPMP, GPS dan senarai intervensi. Ganti Excel panitia.",
   ciri:["Aliran TOV, ETR, OTI1, AR1, OTI2, AR2 dan AR; nama peperiksaan dan sasaran boleh diubah","Gred auto ikut skala SPM, PT3, sekolah rendah atau skala sendiri, termasuk GPMP dan GPS","ETR dicadang auto (naik 1 gred) dan boleh ubah; OTI diagih antara TOV dan ETR","Dashboard GPMP subjek, GPS, % lulus, bilangan A dan trend; senarai intervensi ikut kelas atau subjek","Guru isi markah ikut kelas dengan PIN atau tampal dari Excel; PDF laporan guru, panitia dan sekolah (1 halaman)"]},
  {nama:"Sistem Stok Panitia & Bilik Sumber", kod:"20", demo:"demo-sistem.html?produk=20", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_stk_utama.jpg", galeri:["assets/app_stk_utama.jpg","assets/app_stk_qr.jpg","assets/app_stk_beli.jpg","assets/app_stk_pdf.jpg"],
   ringkas:"Rekod barang keluar masuk, imbas QR untuk ambil dengan PIN, amaran stok rendah, dan PDF kad stok, laporan bulanan serta senarai perlu beli.",
   ciri:["Senarai barang ikut panitia / bilik: kod, unit, stok, paras minimum dan lokasi","Stok masuk (pembelian / sumbangan) dan keluar dengan PIN serta tujuan","Amaran automatik bila stok bawah paras minimum","Label QR barang: imbas untuk rekod keluar","PDF kad stok, laporan penggunaan bulanan dan senarai perlu beli"]},
  {nama:"Sistem Aduan Kerosakan", kod:"19", demo:"demo-sistem.html?produk=19", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_adu_utama.jpg", galeri:["assets/app_adu_utama.jpg","assets/app_adu_borang.jpg","assets/app_adu_agih.jpg","assets/app_adu_dash.jpg"],
   ringkas:"Imbas QR di bilik, adu dengan gambar. Admin agih kepada tukang, pengadu semak status, dan laporan PDF siap sendiri.",
   ciri:["Kod QR setiap bilik, borang aduan dengan gambar tanpa log masuk","Status Baru, Dalam tindakan, Selesai atau Ditolak dengan no. rujukan","Agih kepada pegawai / tukang (PIN) dengan butang WhatsApp","Dashboard aduan tertunggak, purata hari selesai dan lokasi paling kerap rosak","PDF laporan bulanan, senarai tertunggak dan poster QR"]},
  {nama:"Sistem Rekod Perkembangan Murid", kod:"18", demo:"demo-sistem.html?produk=18", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_prk_profil.jpg", galeri:["assets/app_prk_profil.jpg","assets/app_prk_papan.jpg","assets/app_prk_catat.jpg","assets/app_prk_pdf.jpg"],
   ringkas:"Profil, catatan dan markah setiap murid di satu tempat. Amaran automatik bila markah jatuh atau kehadiran rendah, dan PDF siap untuk Hari Temu Waris.",
   ciri:["Profil murid: kelas, penjaga dan maklumat kesihatan","Catatan akademik, sahsiah, kesihatan, kokurikulum dan kehadiran dengan tindakan susulan","Graf trend markah setiap murid","Amaran automatik: markah menurun, kehadiran rendah, banyak catatan negatif","PDF profil individu untuk Temu Waris dan laporan ringkas kelas"]},
  {nama:"Sistem Bilik Peperiksaan", kod:"17", demo:"demo-sistem.html?produk=17", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_bp_duduk.jpg", galeri:["assets/app_bp_duduk.jpg","assets/app_bp_awas.jpg","assets/app_bp_saya.jpg","assets/app_bp_pdf.jpg"],
   ringkas:"Susunan tempat duduk calon dan jadual pengawas dijana automatik. Pelan bilik, label meja dan senarai kehadiran siap cetak.",
   ciri:["Susun tempat duduk ikut angka giliran; kelas diselang-seli","Jadual pengawas adil: tiada pertindihan, guru tidak awas subjek sendiri","PDF pelan tempat duduk setiap bilik dan label meja","PDF jadual pengawas dan senarai kehadiran calon","Guru semak jadual mengawas sendiri dengan PIN"]},
  {nama:"Sistem Kehadiran Program & Sijil", kod:"16", demo:"demo-sistem.html?produk=16", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_hdr_program.jpg", galeri:["assets/app_hdr_program.jpg","assets/app_hdr_senarai.jpg","assets/app_hdr_daftar.jpg","assets/app_hdr_sijil.jpg"],
   ringkas:"Peserta imbas QR untuk daftar hadir, sijil PDF dijana automatik dan boleh dihantar ke emel. Tiada lagi kertas kehadiran dan taip nama satu per satu.",
   ciri:["Pautan dan QR daftar masuk untuk murid, guru dan peserta luar; daftar dua kali dihalang","Senarai kehadiran langsung dengan eksport PDF","Sijil PDF automatik (logo, nama, program, tarikh, tandatangan) + hantar ke emel","Peserta semak dan muat turun sijil guna no. KP atau no. murid","Laporan PDF setiap program: jumlah hadir dan pecahan ikut kategori"]},
  {nama:"Sistem PIBG Digital", kod:"15", demo:"demo-sistem.html?produk=15", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_pbg_papan.jpg", galeri:["assets/app_pbg_papan.jpg","assets/app_pbg_semakan.jpg","assets/app_pbg_kelas.jpg","assets/app_pbg_ibu.jpg","assets/app_pbg_memo.jpg","assets/app_pbg_mesyuarat.jpg","assets/app_pbg_hadir.jpg","assets/app_pbg_laporan.jpg"],
   ringkas:"Kutip yuran dan sumbangan PIBG tanpa buku resit. Ibu bapa bayar melalui QR DuitNow, bendahari sahkan, resit PDF terus dijana. Siap dengan e-Memo, e-Consent dan mesyuarat.",
   ciri:["Portal ibu bapa: masuk guna no. telefon, bayar melalui QR DuitNow dan muat naik resit","Bendahari sahkan bayaran, resit rasmi PDF bernombor dijana automatik","Senarai bayaran ikut kelas + peringatan WhatsApp satu klik kepada yang belum bayar","e-Memo dan e-Consent: ibu bapa setuju atau tidak setuju bagi setiap anak","Mesyuarat: kehadiran imbas QR, undian satu orang satu undi, minit PDF","Laporan kutipan PDF dengan senarai tunggakan"]},
  {nama:"Sistem Agihan Tugas Guru", kod:"14", demo:"demo-sistem.html?produk=14", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_agh_dashboard.jpg", galeri:["assets/app_agh_dashboard.jpg","assets/app_agh_agihan.jpg","assets/app_agh_cadang.jpg","assets/pdf_agh_senarai.jpg","assets/pdf_agh_slip.jpg","assets/pdf_agh_dashboard.jpg"],
   ringkas:"Agih jawatan dan tugas guru dengan adil. Cadangan automatik ikut beban terendah, dashboard sedia untuk mesyuarat, dan slip tugas PDF setiap guru.",
   ciri:["Lebih 140 jawatan sekolah siap diisi mengikut unit, lengkap dengan skor beban","Cadangan automatik: agih jawatan kepada guru yang bebannya paling ringan","Tahap beban setiap guru (Ringan, Sederhana, Tinggi, Sangat Tinggi) dan dashboard mesyuarat","PDF senarai agihan, slip tugas setiap guru dan laporan dashboard; guru semak tugas sendiri dengan PIN"]},
  {nama:"Sistem Pinjaman Aset", kod:"13", demo:"demo-sistem.html?produk=13", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_pjm_utama.jpg", galeri:["assets/app_pjm_utama.jpg"],
   ringkas:"Pinjam dan pulang projektor, kamera dan peralatan sekolah dengan kod QR. Tahu siapa pinjam apa, dan siapa yang lewat pulang.",
   ciri:["Kod QR pada setiap aset: imbas, masukkan PIN, terus pinjam atau pulang","Senarai lewat pulang (merah) dengan butang peringatan WhatsApp","Log penuh pinjaman + laporan PDF bulanan dan label QR siap cetak"]},
  {nama:"Sistem Auto Relief", kod:"07", demo:"demo-sistem.html?produk=07", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_relief.jpg", galeri:["assets/app_relief.jpg","assets/app_relief_pilih.jpg","assets/pdf_relief.jpg"],
   ringkas:"Tanda guru tidak hadir, dan sistem agihkan guru ganti secara adil. Slip relief PDF siap dalam 1 minit.",
   ciri:["Aplikasi relief sendiri, bukan sekadar sheet","Agihan adil ikut beban & sejarah relief","PDF slip relief + laporan bulanan"]},
  {nama:"Sistem Jadual Guru", kod:"06", demo:"demo-sistem.html?produk=06", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_jadual_ringkasan.jpg", galeri:["assets/app_jadual_ringkasan.jpg","assets/app_isi_data.jpg","assets/app_isi_tampal.jpg","assets/app_jadual_siap.jpg","assets/app_jadual_kelas.jpg","assets/app_jadual_guru.jpg","assets/app_jadual_cetak.jpg","assets/pdf_kelas.jpg","assets/pdf_guru.jpg","assets/pdf_induk.jpg"],
   ringkas:"Jana jadual waktu automatik tanpa guru, kelas atau makmal bertindih. Sesuai untuk rehat berperingkat dan bilangan waktu berbeza.",
   ciri:["Rehat berperingkat & slot PK ikut tahap","Blok 2 atau 3 waktu berturut","Gabung kelas serentak, cth 4 guru untuk 3 kelas","Bilangan waktu berbeza ikut tingkatan dan hari","Elak makmal & bilik khas bertindih","Guru disemak ikut masa sebenar, bukan nombor waktu","Sekat masa guru, cth mesyuarat 7:30-9:00","PDF kelas, guru & induk, jadual lebar cetak melintang"]},
  {nama:"Bundle Jadual + Relief", kod:"08", demo:"demo-sistem.html?produk=08", kat:"Pentadbiran", status:"sedia", bundle:true, gabung:["06","07"],
   gambar:"assets/app_jadual_kelas.jpg", galeri:["assets/app_jadual_kelas.jpg","assets/app_relief.jpg","assets/app_isi_data.jpg","assets/dialog_siap.jpg","assets/pdf_induk.jpg","assets/pdf_relief.jpg"],
   ringkasTel:"Jadual yang dijana terus digunakan untuk agihan guru ganti.",
   ringkas:"Jadual dan relief dalam satu fail. Jadual yang dijana terus digunakan untuk agihan guru ganti.",
   ciri:["Semua ciri baru Sistem Jadual & Auto Relief","Blok 2 atau 3 waktu berturut, dan gabung kelas serentak","Isi data sekali, jadual terus bersambung ke relief","Relief ikut masa sebenar setiap kelas","Guru keluar separuh hari? Isi masa, cth 10:00-12:00","Slip relief tunjuk bilik dan sebab","Elak guru, kelas & makmal bertindih","Jimat {jimat} berbanding beli asing"]},
  {nama:"Sistem Cuti & Keluar Guru", kod:"30", demo:"demo-sistem.html?produk=30", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_cuti_kalendar.jpg", galeri:["assets/app_cuti_kalendar.jpg"],
   ringkas:"Guru mohon cuti atau keluar sekejap dari telefon, pentadbir luluskan, dan rekod tersusun sendiri. Slip keluar dan laporan bulanan PDF.",
   ciri:["Mohon cuti, MC, kursus atau keluar sekejap, dengan lampiran","Kelulusan 1 atau 2 peringkat (GPK → Pengetua) dengan emel","Papan siapa tiada hari ini, kalendar dan carian","Slip keluar, rekod guru dan laporan bulanan PDF","Boleh sambung ke Sistem Auto Relief (pilihan)"]},
  {nama:"Bundle Relief + Cuti Guru", kod:"31", demo:"demo-sistem.html?produk=31", kat:"Pentadbiran", status:"sedia", bundle:true, gabung:["07","30"],
   gambar:"assets/app_relief.jpg", galeri:["assets/app_relief.jpg","assets/app_cuti_kalendar.jpg","assets/app_relief_pilih.jpg","assets/pdf_relief.jpg"],
   ringkasTel:"Cuti yang diluluskan terus masuk ke Sistem Auto Relief.",
   ringkas:"Cuti yang diluluskan terus masuk ke Sistem Auto Relief, jadi guru tidak hadir sudah tertanda bila anda jana guru ganti.",
   ciri:["Semua ciri Sistem Auto Relief & Sistem Cuti","Cuti diluluskan dihantar automatik ke Relief","Guru keluar separuh hari ikut masa sebenar","Dua Google Sheets; kod guru mesti sama","Jimat {jimat} berbanding beli asing"]},
  {nama:"One Page Report", kod:"05", demo:"demo-sistem.html?produk=05", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_opr_tema.jpg", galeri:["assets/app_opr_tema.jpg","assets/app_opr_borang.jpg","assets/app_opr_gambar.jpg","assets/pdf_opr.jpg","assets/app_opr_rekod.jpg","assets/app_opr_tetapan.jpg"],
   ringkas:"Isi borang, muat naik gambar, dan dapat laporan OPR satu muka surat dalam PDF. Siap kongsi ke WhatsApp.",
   ciri:["Pratonton A4 langsung + meter muat 1 muka surat","Sehingga 6 gambar, dipotong kemas automatik","5 tema warna, logo sekolah & rekod semua laporan"]},
  {nama:"Slip Peperiksaan KotakSenni", kod:"DG-SLIP", slug:"slip-peperiksaan", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_slip_ringkasan.jpg", galeri:["assets/app_slip_ringkasan.jpg","assets/app_slip_import.jpg","assets/app_slip_cetak.jpg"], demo:"demo-slip-peperiksaan.html",
   ringkas:"Urus keputusan peperiksaan ikut kelas. Import murid dan markah terus daripada Excel, kemudian cetak semua slip kelas sekali gus.",
   ciri:["Import pukal fail Excel .xlsx ikut kelas","Analisis GPS, GPMP dan kadar lulus","Cetak slip A4 sekelas atau simpan sebagai PDF"]},
  {nama:"Sistem Sahsiah Murid (Merit/Demerit)", kod:"01", demo:"demo-sistem.html?produk=01", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_shs_rekod.jpg", galeri:["assets/app_shs_rekod.jpg","assets/app_shs_mobile.jpg","assets/app_shs_papan.jpg","assets/app_shs_profil.jpg","assets/pdf_shs_qr.jpg","assets/pdf_shs_surat.jpg","assets/pdf_shs_kelas.jpg"],
   ringkas:"Guru imbas kad QR murid dengan telefon dan rekod merit atau demerit dalam beberapa saat. Surat amaran dan laporan sahsiah dijana automatik.",
   ciri:["Kad QR unik setiap murid, sedia cetak","Tahap amaran automatik + surat amaran PDF","Maklum ibu bapa melalui WhatsApp","Laporan sahsiah individu, kelas & bulanan"]},
  {nama:"Sistem Kokurikulum", kod:"02", demo:"demo-sistem.html?produk=02", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_kk_pajsk.jpg", galeri:["assets/app_kk_pajsk.jpg","assets/app_kk_hadir.jpg","assets/app_kk_unit.jpg","assets/app_kk_pecahan.jpg","assets/pdf_kk_pajsk.jpg","assets/pdf_kk_unit.jpg"],
   ringkas:"Kehadiran perjumpaan, jawatan, pencapaian dan penilaian ahli dalam satu sistem. Anggaran skor PAJSK dikira automatik.",
   ciri:["Guru penasihat rekod kehadiran dari telefon","Anggaran skor PAJSK setiap murid & kelas","Laporan unit, mingguan & rekod murid PDF","Rekod jawatan & pencapaian setiap ahli"]},
  {nama:"e-Kawalan Bilik Darjah", kod:"03", demo:"demo-sistem.html?produk=03", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_kwl_rekod.jpg", galeri:["assets/app_kwl_rekod.jpg","assets/app_kwl_mobile.jpg","assets/app_kwl_hari.jpg","assets/pdf_kwl_buku.jpg","assets/pdf_kwl_harian.jpg"],
   ringkas:"Buku kawalan kelas digital. Guru rekod masuk kelas, topik PdP dan murid tidak hadir terus dari telefon.",
   ciri:["Jadual kawalan harian semua kelas","Buku kawalan mingguan PDF","Laporan kehadiran murid & rekod PdP guru"]},
  {nama:"Tempahan Bilik Khas", kod:"04", demo:"demo-sistem.html?produk=04", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_tph_jadual.jpg", galeri:["assets/app_tph_jadual.jpg","assets/app_tph_tempah.jpg","assets/app_tph_mobile.jpg","assets/pdf_tph_jadual.jpg","assets/pdf_tph_laporan.jpg"],
   ringkas:"Tempah makmal dan bilik khas tanpa pertindihan. Slot subjek teras dikunci setiap minggu supaya tidak diambil orang lain.",
   ciri:["Slot kunci mingguan (cth: ASK/SK di makmal)","Had tempahan awal, elak tempah terlalu jauh","Jadual pintu bilik & laporan penggunaan PDF"]},
  {nama:"Sistem Outing Asrama", kod:"09", demo:"demo-sistem.html?produk=09", kat:"Asrama", status:"sedia",
   gambar:"assets/app_otg_utama.jpg", galeri:["assets/app_otg_utama.jpg","assets/app_otg_mobile.jpg","assets/app_otg_kiosk.jpg","assets/app_otg_kawal.jpg","assets/app_otg_butiran.jpg","assets/pdf_otg_poster.jpg","assets/pdf_otg_kad.jpg","assets/pdf_otg_harian.jpg"],
   ringkas:"Ibu bapa mohon outing melalui pautan tanpa log masuk, warden lulus dan maklumkan melalui WhatsApp. Pelajar rekod keluar dan balik di kiosk asrama.",
   ciri:["Borang ibu bapa disahkan dengan no. telefon berdaftar","Kiosk keluar/balik dengan kad QR pelajar","Pelajar lewat balik dikesan automatik","Rekod harian, laporan bulanan & slip kebenaran PDF"]},
  {nama:"Sistem Pelaporan Asrama", kod:"10", demo:"demo-sistem.html?produk=10", kat:"Asrama", status:"sedia",
   gambar:"assets/app_asr_papan.jpg", galeri:["assets/app_asr_papan.jpg","assets/app_asr_mobile.jpg","assets/app_asr_harian.jpg","assets/app_asr_insiden.jpg","assets/app_asr_rondaan.jpg","assets/pdf_asr_harian.jpg","assets/pdf_asr_insiden.jpg","assets/pdf_asr_bulanan.jpg"],
   ringkas:"Warden hantar laporan bertugas harian, laporan insiden bergambar dan rekod rondaan dari telefon. Ketua warden pantau dashboard dan sahkan laporan.",
   ciri:["Laporan bertugas: kehadiran & penilaian aktiviti","Insiden dengan gambar bukti & WhatsApp penjaga","Rondaan: kiraan kepala dorm & semakan kawasan","Dashboard, pengesahan & laporan PDF harian/bulanan"]},
  {nama:"Bundle Asrama (Outing + Pelaporan)", kod:"11", demo:"demo-sistem.html?produk=11", kat:"Asrama", status:"sedia", bundle:true, gabung:["09","10"],
   gambar:"assets/app_otg_kiosk.jpg", galeri:["assets/app_otg_kiosk.jpg","assets/app_asr_papan.jpg","assets/app_otg_mobile.jpg","assets/app_asr_insiden.jpg","assets/pdf_otg_poster.jpg","assets/pdf_asr_harian.jpg"],
   ringkasTel:"Outing pelajar dan pelaporan warden untuk asrama.",
   ringkas:"Dua sistem lengkap untuk pengurusan asrama: outing pelajar dan pelaporan warden. Sesuai untuk unit asrama yang mahu tinggalkan buku laporan.",
   ciri:["Semua ciri Sistem Outing & Sistem Pelaporan","Data pelajar boleh ditampal sama ke kedua-dua sistem","Jimat {jimat} berbanding beli asing"]},
  {nama:"Sistem Roll Call Asrama", kod:"32", demo:"demo-sistem.html?produk=32", kat:"Asrama", status:"sedia",
   gambar:"assets/app_rc_papan.jpg", galeri:["assets/app_rc_papan.jpg","assets/app_rc_tanda.jpg","assets/app_rc_dorm.jpg","assets/pdf_rc_harian.jpg"],
   ringkas:"Semak kehadiran murid ikut dorm dari telefon. Tekan nama yang tiada sahaja, dan terus nampak siapa belum balik ke asrama.",
   ciri:["Tekan nama yang tiada sahaja, tidak perlu tanda semua","Papan utama: siapa tiada, sejak bila, dan WhatsApp penjaga","Dorm belum disemak ditanda jelas, tidak dikira hadir","Boleh sambung ke Sistem Outing Asrama (pilihan)","PDF harian, bulanan dan senarai kosong untuk tanda dengan pen"]},
  {nama:"Sistem Pembentukan Karakter", kod:"35", demo:"demo-sistem.html?produk=35", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_karakter_papan.jpg?v=20270101b", galeri:["assets/app_karakter_papan.jpg?v=20270101b","assets/app_karakter_borang.jpg","assets/app_karakter_liputan.jpg","assets/app_karakter_rancang.jpg"],
   ringkas:"Rekod sesi Pembentukan Karakter 15 minit dari telefon. Penyelaras terus nampak kelas Sudah atau Belum, sahkan setiap minggu dan cetak borang PDF.",
   ciri:["Guru imbas kod QR kelas, tanda satu elemen teras dan isi catatan ringkas","Papan penyelaras: kelas Sudah / Belum dan butang ingatan WhatsApp","Pengesahan rekod setiap minggu oleh penyelaras","Liputan amalan setiap kelas dan rancangan tahunan 12 bulan","PDF borang sesi, laporan bulanan dan kod QR setiap kelas","Teks amalan diisi oleh sekolah sendiri; teks modul KPM tidak disertakan"]},
  {nama:"Laporan Guru Bertugas", kod:"36", demo:"demo-sistem.html?produk=36", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_bertugas_papan.jpg?v=20270101b", galeri:["assets/app_bertugas_papan.jpg?v=20270101b","assets/app_bertugas_borang.jpg","assets/app_bertugas_semakan.jpg","assets/app_bertugas_sah.jpg"],
   ringkas:"Semak giliran dan isi laporan harian di telefon. Guru besar boleh menyemak dan mengesahkan laporan.",
   ciri:["Giliran guru bertugas","Borang laporan harian di telefon","Pengesahan guru besar","Laporan harian dan mingguan dalam PDF"]},
  {nama:"Pencerapan PdPc", kod:"37", demo:"demo-sistem.html?produk=37", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_pencerapan_papan.jpg?v=20270101b", galeri:["assets/app_pencerapan_papan.jpg?v=20270101b","assets/app_pencerapan_borang.jpg","assets/app_pencerapan_skor.jpg","assets/app_pencerapan_susulan.jpg"],
   ringkas:"Jadualkan dua pencerapan bagi setiap guru. Gunakan instrumen sekolah untuk merekod skor, catatan dan tindakan susulan.",
   ciri:["Jadual pencerapan 1 dan 2 bagi setiap guru","Sekolah menampal instrumen sendiri. Teks instrumen SK@S tidak disertakan","Skor dan catatan pencerapan","Maklum balas dan tindakan susulan dalam PDF","Guru hanya melihat keputusan sendiri"]},
  {nama:"Fail Panitia Digital", kod:"38", demo:"demo-sistem.html?produk=38", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_panitia_papan.jpg?v=20270101b", galeri:["assets/app_panitia_papan.jpg?v=20270101b","assets/app_panitia_muatnaik.jpg","assets/app_panitia_pulang.jpg","assets/app_panitia_sah.jpg"],
   ringkas:"Semak peratus fail lengkap setiap panitia. Ahli boleh memuat naik fail dari telefon untuk semakan ketua panitia.",
   ciri:["Senarai semak dan peratus lengkap setiap panitia","Ahli memuat naik fail dari telefon","Ketua panitia mengesahkan atau memulangkan fail dengan catatan","Minit mesyuarat dan laporan program dalam PDF","Salin ke tahun baharu","Paparan baca sahaja untuk pentadbir"]},
  {nama:"Portal Guru Kelas", kod:"39", demo:"demo-sistem.html?produk=39", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_gurukelas_papan.jpg?v=20270101b", galeri:["assets/app_gurukelas_papan.jpg?v=20270101b","assets/app_gurukelas_borang.jpg","assets/app_gurukelas_pagi.jpg","assets/app_gurukelas_bulanan.jpg"],
   ringkas:"Ibu bapa boleh memaklumkan sebab murid tidak hadir dan melampirkan surat melalui pautan kelas. Kehadiran rasmi tetap diisi dalam idMe.",
   ciri:["Satu pautan bagi setiap kelas","Sebab murid tidak hadir dan lampiran surat daripada ibu bapa","Senarai pagi dan rumusan bulanan untuk guru kelas","Surat amaran dalam PDF","Kehadiran rasmi tetap diisi dalam idMe"]},
  {nama:"Sistem Kelab Guru", kod:"40", demo:"demo-sistem.html?produk=40", kat:"Pentadbiran", status:"sedia",
   gambar:"assets/app_kelab_grid.jpg?v=20270101b", galeri:["assets/app_kelab_grid.jpg?v=20270101b","assets/app_kelab_bayar.jpg","assets/app_kelab_buku.jpg","assets/pdf_kelab_penyata.jpg"],
   ringkas:"Rekod yuran bulanan ahli kelab guru, duit masuk dan duit keluar. Baki, tunggakan dan penyata PDF disediakan daripada rekod yang sama.",
   ciri:["Grid 12 bulan: nampak ahli yang lunas, separuh dan belum bayar","Satu bayaran boleh menutup beberapa bulan sekali gus","Duit masuk dan duit keluar ikut kategori, dengan gambar resit belanja","Baki dan tunggakan dikira sendiri","Penyata bulanan dan tahunan dalam PDF untuk mesyuarat","Pengerusi dan setiausaha boleh lihat sahaja. Bayaran direkod oleh bendahari, ahli biasa tidak perlu log masuk"]},
  // Pakej Sekolah: dipapar dalam jalur sendiri, bukan dalam grid. gabung = produk untuk kira jimat; sistem = senarai dipapar.
  {nama:"Pakej Sekolah Asas", kod:"33", pakej:true, kat:"Pentadbiran", gabung:["08","30","01","05"], sistem:["06","07","30","01","05"]},
  {nama:"Pakej Sekolah Lengkap", kod:"34", pakej:true, kat:"Pentadbiran", gabung:["08","30","01","05","15","22","21","18","16"], sistem:["06","07","30","01","05","15","22","21","18","16"], pita:"Paling jimat"}
];
// Harga, promo dan bonus: promo-config.js (dikira oleh promo.js)
if(window.KSPromo)KSPromo.isi(PRODUK);
else if(document.readyState==="loading"&&document.currentScript){ // halaman lama dalam simpanan pelayar: muatkan config dahulu
  const d=new URL('.',document.currentScript.src).href;
  document.write('<script src="'+d+'promo-config.js"><\/script><script src="'+d+'promo.js"><\/script>');
}
const KEDAI="https://script.google.com/macros/s/AKfycbz3tv0OOfQswNXGQcuy__MqfEk_qq_xgynj8hqlZchcJYtNbj1Mrpo_c-eWwphpYu8/exec";
const WA="601169497101";
const esc=t=>String(t).replace(/[&<>"']/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const urlBeli=p=>(KEDAI&&p.kod)?KEDAI+"?p="+p.kod:waUrl("Salam KotakSenni, saya berminat dengan "+p.nama);
// tahan:true = produk belum dibuka untuk jualan. Butang Beli jadi Tanya (WhatsApp). Buang tahan bila siap.
const butangBeli=p=>p.tahan?`<a class="btn btn-kuning" href="${waUrl("Salam KotakSenni, saya berminat dengan "+p.nama+". Mohon maklumkan bila sedia.")}" target="_blank" rel="noopener">Tanya</a>`:`<a class="btn btn-kuning" href="${urlBeli(p)}" target="_blank" rel="noopener">Beli</a>`;
const notaTahan=p=>p.tahan?`<span style="display:block;font-size:13px;font-weight:600;color:#8A5A00;margin-bottom:8px">Baru, akan dibuka tidak lama lagi</span>`:"";
const waUrl=t=>"https://wa.me/"+WA+"?text="+encodeURIComponent(t);
// Jimat bundle = jumlah harga semasa produk dalam gabung[] tolak harga bundle. Dikira semasa kad dilukis,
// jadi sentiasa ikut harga yang dipaparkan (termasuk promo). Dalam ciri, tulis {jimat}.
const nilaiRM=h=>parseFloat(String(h).replace(/[^\d.]/g,""))||0;
function jimatBundle(p){
  if(!p.gabung)return "";
  const asing=p.gabung.map(k=>nilaiRM((PRODUK.find(x=>x.kod===k)||{}).harga));
  const n=Math.round((asing.reduce((a,b)=>a+b,0)-nilaiRM(p.harga))*100)/100;
  return asing.every(Boolean)&&n>0?"RM"+(n%1?n.toFixed(2):n):"";
}
const teksPita=p=>p.gabung?(jimatBundle(p)?"JIMAT "+jimatBundle(p):"BUNDLE"):(p.pita||"JIMAT");
const senaraiCiri=p=>{const j=jimatBundle(p);return (p.ciri||[]).filter(c=>j||!c.includes("{jimat}")).map(c=>c.replace("{jimat}",j));};
// Kad guna gambar kecil (assets/kad/) supaya cepat di telefon. Galeri kekal guna gambar penuh.
// Caj khidmat data jadual: dipapar mulai 5 Januari 2027 (waktu Malaysia). Terma penuh: terma.html#khidmat
const KHIDMAT_MULA=Date.parse("2027-01-05T00:00:00+08:00");
const kadKhidmat=p=>["06","07","08","31","33","34"].includes(p.kod)&&Date.now()>=KHIDMAT_MULA?`<p class="pkm-promo"><b>Nak kami masukkan data jadual sekolah?</b><br>Khidmat pilihan, tidak termasuk dalam harga ini. Pindah jadual siap dari RM20, susun dari kosong dari RM30. <a href="terma.html#khidmat">Lihat harga</a></p>`:"";
const gambarKad=g=>g.replace("assets/","assets/kad/");
// Satu ayat pendek untuk kad (mesti muat tanpa dipotong). Huraian penuh kekal dalam tetingkap produk.
const PENDEK={"28": "Draf RPH dan bahan PdP dengan AI untuk seorang guru.", "29": "KotakAI untuk ramai guru, setiap seorang ada PIN.", "27": "Olahraga dan merentas desa dalam satu fail.", "26": "Catat tempat pelari guna telefon di garisan penamat.", "25": "Agih dan pulangkan buku teks ikut kelas.", "24": "Kumpul, semak dan susun eviden SK@S.", "23": "Daftar atlet, keputusan dan mata rumah sukan.", "22": "Isi tahap penguasaan di telefon, laporan terus siap.", "21": "Pantau sasaran markah, GPMP dan GPS.", "20": "Rekod stok keluar masuk dengan imbas QR.", "19": "Imbas QR di bilik, adu kerosakan bergambar.", "18": "Profil, catatan dan markah murid di satu tempat.", "17": "Jana tempat duduk calon dan jadual pengawas.", "16": "Imbas QR daftar hadir, sijil PDF terus siap.", "15": "Kutip yuran PIBG tanpa buku resit.", "14": "Agih tugas guru ikut beban, slip PDF siap.", "13": "Pinjam dan pulang peralatan dengan kod QR.", "07": "Tanda guru tiada, guru ganti diagihkan.", "06": "Jana jadual waktu tanpa pertindihan.", "08": "Jadual terus bersambung ke agihan guru ganti.", "30": "Mohon cuti atau keluar sekejap dari telefon.", "31": "Cuti diluluskan terus masuk ke Relief.", "05": "Laporan satu muka bergambar dalam PDF.", "DG-SLIP": "Import markah, cetak slip sekelas sekali gus.", "01": "Imbas kad QR, rekod merit dan demerit.", "02": "Kehadiran, pencapaian dan skor PAJSK.", "03": "Buku kawalan kelas, diisi dari telefon.", "04": "Tempah bilik khas tanpa pertindihan.", "09": "Mohon dan lulus outing, rekod keluar balik.", "10": "Laporan warden, insiden dan rondaan.", "11": "Outing pelajar dan laporan warden sekali.", "32": "Semak kehadiran dorm dari telefon.", "35": "Rekod sesi 15 minit mengikut kelas.", "36": "Giliran dan laporan guru bertugas di telefon.", "37": "Jadual, skor dan tindakan susulan pencerapan.", "38": "Senarai semak fail setiap panitia.", "39": "Ibu bapa maklumkan sebab murid tidak hadir.", "40": "Rekod yuran dan duit kelab guru."};
const TELEFON=window.matchMedia?matchMedia("(max-width:640px)"):{matches:false};
// Soalan yang pembeli selalu tanya: [kod berkaitan, soalan, jawapan]
const dataDipindah=()=>"Tidak perlu taip semula. Selepas beli, hantar fail XML atau PDF kepada kami. "+(Date.now()>=KHIDMAT_MULA?"Memindahkannya ialah khidmat pilihan, dari RM20 ikut bilangan kelas.":"Percuma sampai 4 Januari 2027, selepas itu khidmat berbayar dari RM20.");
const SOAL=[
 [["06","08"],"Jadual dah siap dalam aSc, kena taip semula?",dataDipindah],
 [["06","07","08"],"Sekolah dua sesi, boleh?","Boleh. Guna dua salinan, satu pagi dan satu petang. Satu lesen untuk satu sekolah. Had relief dikira berasingan dalam setiap fail."],
 [["06","08"],"Masa Tahap 1 dan Tahap 2 berbeza, boleh?","Boleh, guna profil waktu."],
 [["07","08","31"],"Boleh tukar guru ganti sendiri selepas Jana?","Boleh. Tekan Tukar pada kelas itu dan pilih guru lain. Guru yang sedang mengajar tidak boleh dipilih. Kemudian tekan Buat PDF terkini."],
 [["07","08","31"],"Guru tertentu tak boleh diberi relief?","Boleh. Tetapkan had relief guru itu kepada 0."],
 [["15"],"Ibu bapa dengan ramai anak dikenali sebagai adik-beradik?","Ya, ikut nombor telefon penjaga."],
 [["06","07","08","15","31","33","34"],"Admin bertukar sekolah, macam mana?","Pemilikan fail boleh dipindahkan kepada admin baharu, kemudian aplikasi diterbitkan semula."],
 [["06","07","08","15","31","33","34"],"Kena bayar setiap tahun?","Tidak. Bayar sekali sahaja."],
 [["06","07","08","15","31","33","34"],"Perlu guna apa?","Akaun Google atau DELIMa. Guna komputer riba untuk pemasangan."],
];
const soalProduk=p=>SOAL.filter(s=>s[0].includes(p.kod));
const soalHTML=p=>{const s=soalProduk(p);return s.length?`<div class="pkm-soal" id="pkm-soal"><h3>Soalan biasa</h3>${s.map(x=>`<details><summary>${esc(x[1])}</summary><p>${esc(typeof x[2]==="function"?x[2]():x[2])}</p></details>`).join("")}</div>`:"";};
function kadHTML(p,i){
  return `<article class="pk${p.bundle?" pk-bundle":""}"${p.slug?` id="${esc(p.slug)}"`:""}>${p.bundle?`<span class="pk-pita">${esc(teksPita(p))}</span>`:""}
  <button type="button" class="pk-img" onclick="bukaProduk(${i})" aria-label="Lihat ${esc(p.nama)}"><img src="${esc(gambarKad(p.gambar))}" alt="" loading="lazy" decoding="async" width="720" height="450" onerror="this.onerror=null;this.src='${esc(p.gambar)}'"></button>
  <div class="pk-isi"><h3>${esc(p.nama)}</h3><p class="pk-ringkas">${esc(PENDEK[p.kod]||p.ringkas)}</p>${soalProduk(p).length?`<button type="button" class="pk-soal" onclick="bukaProduk(${i},true)">Soalan biasa →</button>`:""}${p.kod==="06"?`<a class="pk-alat" href="semak-agihan.html">Semak agihan guru (percuma) →</a>`:""}${p.kod==="08"?`<a class="pk-alat" href="jadual-relief-gpk${p.promo&&p.promo.id==="sale-hujung-tahun"?"-promo":""}.pdf" target="_blank">PDF 1 muka untuk GPK →</a>`:""}${notaTahan(p)}
  <div class="pk-harga">${p.hargaAsal?`<s>${esc(p.hargaAsal)}</s>`:""}<b>${esc(p.harga)}</b>${p.bonus?`<small class="pk-bonus">🎁 ${esc(p.bonus)}</small>`:""}</div>
  <div class="pk-btn">${p.demo?`<a class="btn btn-garis" href="${esc(p.demo)}">Demo</a>`:`<button type="button" class="btn btn-garis" onclick="bukaProduk(${i})">Lihat</button>`}${butangBeli(p)}</div></div></article>`;
}
function pakejHTML(p){
  const senarai=p.sistem.map(k=>{const x=PRODUK.find(y=>y.kod===k);return x?`<li><span>${esc(x.nama)}</span><a href="${esc(x.demo)}" aria-label="Demo ${esc(x.nama)}">Demo</a></li>`:"";}).join("");
  return `<article class="pj${p.pita?" pj-utama":""}">${p.pita?`<span class="pj-pita">${esc(p.pita)}</span>`:""}
  <h3>${esc(p.nama)}</h3><p class="pj-bil">${p.sistem.length} sistem</p><details class="pj-isi"><summary>Lihat ${p.sistem.length} sistem +</summary><ul>${senarai}</ul></details>
  <div class="pj-kaki"><div class="pk-harga">${p.hargaAsal?`<s>${esc(p.hargaAsal)}</s>`:""}<b>${esc(p.harga)}</b><small>${p.promo?"harga promo":"bayar sekali"} · satu sekolah</small></div>
  <a class="btn btn-kuning" href="${urlBeli(p)}" target="_blank" rel="noopener">Beli</a></div></article>`;
}
function lukisPakej(){
  const mula=document.getElementById('pakej-sini')||document.getElementById('tapis')||document.getElementById('senarai-produk'); if(!mula)return;
  mula.insertAdjacentHTML('beforebegin',`<div id="pakej" class="pj-jalur"><h2>Pakej Sekolah</h2><p>Pasang sendiri ikut panduan. Kami bantu melalui WhatsApp.</p><div class="pj-grid">${PRODUK.filter(p=>p.pakej).map(pakejHTML).join("")}</div>${Date.now()>=KHIDMAT_MULA?`<p class="pj-khidmat">Nak kami masukkan data jadual sekolah? Khidmat pilihan, tidak termasuk dalam harga pakej. <a href="terma.html#khidmat">Lihat harga</a></p>`:""}</div>`);
  if(location.hash==="#pakej")document.getElementById('pakej').scrollIntoView();
}
// Kategori paparan (sama dengan laman utama). Kod yang tiada dalam senarai jatuh ke Pentadbiran.
const KATEGORI=[["jadual","Jadual & guru ganti",["06","07","08","30","31","14"]],["murid","Kelas & murid",["01","03","18","25","35","39"]],["pentaksiran","Pentaksiran",["17","21","22","DG-SLIP"]],["kokurikulum","Kokurikulum & sukan",["02","16","23","26","27"]],["pentadbiran","Pentadbiran",[]],["asrama","Asrama",["09","10","11","32"]],["bahan","Bahan guru",["28","29"]]];
const LABEL_TEL={jadual:"Jadual",murid:"Kelas",kokurikulum:"Sukan & koko",bahan:"Bahan"}; // pendek supaya muat dua baris di telefon
// Bilangan sistem yang dipaparkan: tak kira pakej, bundle dan KotakAI (28, 29).
const bilSistem=()=>PRODUK.filter(p=>!p.pakej&&!p.bundle&&p.kod!=="28"&&p.kod!=="29").length;
const katPapar=p=>(KATEGORI.find(k=>k[2].includes(p.kod))||KATEGORI.find(k=>k[0]==="pentadbiran"))[0];
const LARIS=["08","06","07"]; // dipapar dahulu dalam senarai
let KAT_AKTIF="Semua",CARI="",BUKA_SEMUA=false;
const ALIAS_CARI={"06":"jadual waktu jadual kelas jadual guru", "07":"guru ganti pengganti relief", "08":"jadual guru ganti pengganti relief", "31":"guru ganti pengganti cuti relief", "DG-SLIP":"slip markah keputusan peperiksaan", "22":"pentaksiran pbd tahap penguasaan", "21":"sasaran markah peperiksaan", "25":"buku teks spbt pinjaman pemulangan", "02":"kokurikulum kokum kehadiran kelab", "40":"kelab guru kebajikan staf kakitangan yuran ahli tabung bendahari"};
const normal=t=>String(t||"").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g,"");
function lukisProduk(kat){
  const box=document.getElementById('senarai-produk'); if(!box)return;
  if(kat!==undefined)KAT_AKTIF=kat||"Semua";
  const kata=normal(CARI).split(/\s+/).filter(Boolean);
  const senarai=PRODUK.map((p,i)=>{
    if(p.pakej)return "";
    if(KAT_AKTIF!=="Semua"&&katPapar(p)!==KAT_AKTIF)return "";
    if(kata.length){const teks=normal([p.nama,p.ringkas,p.kat,ALIAS_CARI[p.kod]||"",senaraiCiri(p).join(" ")].join(" "));if(!kata.every(k=>teks.includes(k)))return "";}
    return [LARIS.indexOf(p.kod),kadHTML(p,i)];}).filter(Boolean).sort((a,b)=>(a[0]<0?9:a[0])-(b[0]<0?9:b[0])).map(x=>x[1]);
  // Laman utama di telefon: papar 8 dahulu supaya halaman tidak terlalu panjang
  const ringkas=TELEFON.matches&&!BUKA_SEMUA&&KAT_AKTIF==="Semua"&&!kata.length&&document.getElementById('laris')&&senarai.length>8;
  let html=(ringkas?senarai.slice(0,8):senarai).join("");
  const kumpul=box.hasAttribute('data-kumpul')&&KAT_AKTIF==="Semua"&&!kata.length;
  box.classList.toggle('berkumpul',kumpul);
  if(kumpul){
    const kad=k=>{const i=PRODUK.findIndex(p=>p.kod===k);return kadHTML(PRODUK[i],i);};
    html=`<h2 class="kump-tajuk">Paling laris</h2><div class="pk-grid">${LARIS.map(kad).join("")}</div><h2 class="kump-tajuk">Semua sistem ikut tugas</h2>`+KATEGORI.map(k=>{const isi=PRODUK.filter(p=>!p.pakej&&katPapar(p)===k[0]);return `<details class="kump"><summary>${esc(k[1])} <small>${isi.length}</small></summary><div class="pk-grid">${isi.map(p=>kadHTML(p,PRODUK.indexOf(p))).join("")}</div></details>`;}).join("");
  }
  let lagi=document.getElementById('pk-lagi');
  if(!lagi){lagi=document.createElement('button');lagi.type='button';lagi.id='pk-lagi';lagi.className='btn btn-garis pk-lagi';lagi.onclick=()=>{BUKA_SEMUA=true;lukisProduk();};box.after(lagi);}
  lagi.hidden=!ringkas; lagi.textContent="Tunjuk semua sistem";
  let nota=document.getElementById('nota-bahan');
  if(!nota){nota=document.createElement('p');nota.id='nota-bahan';nota.className='nota-bahan';nota.innerHTML='Cari lembaran kerja atau kit program? <a href="digital">Lihat bahan digital →</a>';box.before(nota);}
  nota.hidden=KAT_AKTIF!=="bahan";
  box.innerHTML=html||`<p class="cari-kosong">Tiada sistem untuk "${esc(CARI)}". Cuba kata lain, atau <a href="${waUrl("Salam KotakSenni, saya cari sistem: "+CARI)}" target="_blank" rel="noopener">tanya kami di WhatsApp</a>.</p>`;
}
function bukaProduk(i,keSoal){
  const p=PRODUK[i],m=document.getElementById('pk-modal');
  m.querySelector('.pkm-isi').innerHTML=`<div class="pkm-gal">${(p.galeri||[p.gambar]).map(g=>`<img src="${esc(g)}" alt="Screenshot ${esc(p.nama)}" loading="lazy" onclick="window.open('${esc(g)}','_blank')">`).join("")}</div>
  <p class="pkm-hint">← Leret untuk lihat ${(p.galeri||[]).length} paparan · tekan gambar untuk besarkan</p>
  <span class="pkm-kat">${esc(p.kat)}</span><h2>${esc(p.nama)}</h2><p>${esc(p.ringkas)}</p>
  ${notaTahan(p)}<ul class="pkm-ciri">${senaraiCiri(p).map(c=>`<li>${esc(c)}</li>`).join("")}</ul>
  ${p.demo?`<a class="pkm-demo" href="${esc(p.demo)}">▶ Cuba demo interaktif dahulu</a>`:""}${p.demo?`<a class="pkm-demo" style="background:none;color:inherit;border:1.5px solid var(--garis,#ddd)" href="${waUrl("Salam KotakSenni, saya berminat dengan "+p.nama)}" target="_blank" rel="noopener">Tanya di WhatsApp</a>`:""}<ul class="pkm-jamin"><li>Bayar sekali, tiada yuran tahunan</li><li>Bantuan pemasangan percuma melalui WhatsApp</li><li>Data disimpan dalam Google Drive anda sendiri</li></ul>${soalHTML(p)}${kadKhidmat(p)}
  ${p.promo||p.bonus?`<p class="pkm-promo">${p.promo?`<b>${esc(p.promo.nama)}</b>${p.tahan?"":" · "+esc(p.promo.kiraan)}`:""}${p.promo&&p.bonus?"<br>":""}${p.bonus?`🎁 ${esc(p.bonus)}`:""}</p>`:""}<div class="pkm-kaki"><div class="pk-harga">${p.hargaAsal?`<s>${esc(p.hargaAsal)}</s>`:""}<b>${esc(p.harga)}</b></div>
  ${p.demo?`<a class="btn btn-garis" href="${esc(p.demo)}">Cuba demo</a>`:`<a class="btn btn-garis" href="${waUrl("Salam KotakSenni, saya berminat dengan "+p.nama)}" target="_blank" rel="noopener">Tanya</a>`}
  ${butangBeli(p)}</div>`;
  const wa=document.querySelector('.wa-apung'); if(wa)wa.href=waUrl("Salam KotakSenni, saya berminat dengan "+p.nama);
  m.hidden=false; document.body.style.overflow="hidden"; m.querySelector('.pkm-tutup').focus();
  const s=keSoal&&document.getElementById('pkm-soal'); if(s)s.scrollIntoView(); else m.querySelector('.pkm-kotak').scrollTop=0;
}
function tutupProduk(){const wa=document.querySelector('.wa-apung');if(wa)wa.href=waUrl("Salam KotakSenni, saya berminat dengan sistem sekolah");document.getElementById('pk-modal').hidden=true;document.body.style.overflow="";}
document.addEventListener('DOMContentLoaded',()=>{
  if(window.KS_DATA_SAHAJA||document.body.hasAttribute('data-demo'))return; // data sahaja (chatbot), atau halaman demo guna beli.js
  document.body.insertAdjacentHTML('beforeend',`<div id="pk-modal" class="pkm" hidden onclick="if(event.target===this)tutupProduk()"><div class="pkm-kotak" role="dialog" aria-modal="true"><button type="button" class="pkm-tutup" onclick="tutupProduk()" aria-label="Tutup">✕</button><div class="pkm-isi"></div></div></div>
  <a class="wa-apung" href="${waUrl("Salam KotakSenni, saya berminat dengan sistem sekolah")}" target="_blank" rel="noopener" aria-label="WhatsApp KotakSenni"><svg viewBox="0 0 24 24" width="26" height="26" fill="#fff"><path d="M12 2a10 10 0 0 0-8.6 15.1L2 22l5-1.3A10 10 0 1 0 12 2zm0 18.2a8.2 8.2 0 0 1-4.2-1.2l-.3-.2-3 .8.8-2.9-.2-.3A8.2 8.2 0 1 1 12 20.2zm4.5-6.1c-.2-.1-1.5-.7-1.7-.8s-.4-.1-.6.1-.6.8-.8 1-.3.2-.5.1a6.7 6.7 0 0 1-3.3-2.9c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.8-1.8c-.2-.5-.4-.4-.6-.4h-.5a1 1 0 0 0-.7.3 3 3 0 0 0-.9 2.2 5.2 5.2 0 0 0 1.1 2.8 11.9 11.9 0 0 0 4.6 4c1.7.7 2.3.8 3.2.7a2.7 2.7 0 0 0 1.8-1.3 2.2 2.2 0 0 0 .2-1.3c-.1-.1-.3-.2-.5-.3z"/></svg></a>`);
  const tapis=document.getElementById('tapis');
  const mahu=new URLSearchParams(location.search).get('kategori');
  if(tapis){
    if(KATEGORI.some(k=>k[0]===mahu))KAT_AKTIF=mahu;
    const kats=[["Semua","Semua"],...KATEGORI];
    tapis.innerHTML=`<label class="cari-sistem"><svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true"><circle cx="11" cy="11" r="7" fill="none" stroke="currentColor" stroke-width="2.2"/><path d="m20 20-4-4" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"/></svg><input type="search" id="cari-sistem" placeholder="Cari sistem…" aria-label="Cari sistem" autocomplete="off"></label>`+kats.map(k=>`<button type="button" role="tab" data-kat="${k[0]}" aria-selected="${k[0]===KAT_AKTIF}">${esc(TELEFON.matches&&document.querySelector('.sis-produk')&&LABEL_TEL[k[0]]||k[1])}${k[0]==="Semua"?"":` <small>${PRODUK.filter(p=>!p.pakej&&katPapar(p)===k[0]).length}</small>`}</button>`).join("");
    tapis.addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;tapis.querySelectorAll('button').forEach(x=>x.setAttribute('aria-selected',x===b));lukisProduk(b.dataset.kat);});
    const cari=document.getElementById('cari-sistem');let tm;
    cari.addEventListener('input',()=>{clearTimeout(tm);tm=setTimeout(()=>{CARI=cari.value.trim();lukisProduk();},120);});
  }
  const setHdr=()=>{const h=document.querySelector('header');document.documentElement.style.setProperty('--hdr',(h&&getComputedStyle(h).position==='sticky'?h.offsetHeight:0)+'px');};setHdr();addEventListener('resize',setHdr);
  // Halaman pilihan (cth sekolah-rendah): <div class="pk-grid" data-pilih="08,30"></div>
  document.querySelectorAll('[data-pilih]').forEach(b=>{b.innerHTML=b.dataset.pilih.split(',').map(k=>{const i=PRODUK.findIndex(p=>p.kod===k);return i<0?"":kadHTML(PRODUK[i],i);}).join("");});
  lukisPakej();
  lukisProduk();
  if(tapis&&KAT_AKTIF!=="Semua")requestAnimationFrame(()=>{const b=tapis.querySelector('[aria-selected="true"]');if(b&&tapis.scrollWidth>tapis.clientWidth)tapis.scrollLeft=b.offsetLeft-16;const g=document.getElementById('nota-bahan').hidden?document.getElementById('senarai-produk'):document.getElementById('nota-bahan'),h=document.querySelector('header');scrollTo(0,g.getBoundingClientRect().top+scrollY-tapis.offsetHeight-(getComputedStyle(h).position==='sticky'?h.offsetHeight:0)-14);});
  document.querySelectorAll('[data-bil-sistem]').forEach(e=>e.textContent=bilSistem());
  const id=new URLSearchParams(location.search).get('produk'); if(id){const i=PRODUK.findIndex(p=>p.kod===id||p.slug===id); if(i>=0){if(!PRODUK[i].pakej)bukaProduk(i);else if(document.getElementById('pakej'))document.getElementById('pakej').scrollIntoView();else location.replace('system?produk='+encodeURIComponent(id));}}
});
document.addEventListener('keydown',e=>{if(e.key==='Escape')tutupProduk();});
// Telefon: butang terapung muncul selepas skrol, supaya tidak menutup butang di bahagian atas
(()=>{if(window.KS_DATA_SAHAJA)return;const d=document.documentElement,f=()=>d.classList.toggle('di-atas',scrollY<420);f();addEventListener('scroll',f,{passive:true});})();
