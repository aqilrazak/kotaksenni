(function () {
'use strict';
const T = (ms, en) => ({ ms, en });
const $ = (s, r) => (r || document).querySelector(s);
const $$ = (s, r) => Array.from((r || document).querySelectorAll(s));
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

/* ---------- Storan (try/catch) ---------- */
const KEY = 'ks_prompt_v1';
let store = { ui: 'ms', out: null, fav: [], hist: [] };
try { const d = JSON.parse(localStorage.getItem(KEY) || 'null'); if (d && typeof d === 'object') store = Object.assign(store, d); } catch (e) {}
if (!Array.isArray(store.fav)) store.fav = [];
if (!Array.isArray(store.hist)) store.hist = [];
const persist = () => { try { localStorage.setItem(KEY, JSON.stringify(store)); } catch (e) {} };

/* ---------- Teks antara muka ---------- */
const U = {
  title: T('Penjana Prompt Percuma — KotakSenni', 'Free Prompt Generator — KotakSenni'),
  h1: T('Penjana Prompt <mark>Percuma</mark>', 'Free Prompt <mark>Generator</mark>'),
  sub: T('Pilih templat atau taip keperluan sendiri. Dapat prompt AI yang tersusun untuk ChatGPT, Gemini dan Claude. Tiada daftar, tiada emel.', 'Pick a template or describe what you need. Get a well-structured AI prompt for ChatGPT, Gemini and Claude. No sign-up, no email.'),
  mode_tpl: T('Templat', 'Templates'), mode_free: T('Bebas', 'Free-form'),
  lbl_out: T('Bahasa prompt', 'Prompt language'), lbl_ui: T('Bahasa antara muka', 'Interface language'),
  r_semua: T('Semua', 'All'), r_guru: T('Guru', 'Teacher'), r_pentadbir: T('Pentadbir', 'Admin'), r_ibubapa: T('Ibu bapa', 'Parent'), r_murid: T('Murid', 'Student'),
  roles_aria: T('Tapis mengikut peranan', 'Filter by role'),
  search: T('Cari templat… cth: RPH, surat, rubrik', 'Search templates… e.g. lesson, letter, rubric'),
  none: T('Tiada templat sepadan. Cuba kata kunci lain atau guna mod Bebas.', 'No matching template. Try another keyword or use Free-form.'),
  note_murid: T('Prompt murid direka supaya AI membimbing anda belajar, bukan menyiapkan kerja rumah.', 'Student prompts are designed so the AI coaches you to learn, not to finish your homework.'),
  use: T('Guna templat →', 'Use template →'),
  back: T('← Kembali', '← Back'),
  fill: T('Isi maklumat', 'Fill in details'), opt: T('(pilihan)', '(optional)'),
  out_h: T('Prompt anda', 'Your prompt'),
  copy: T('Salin prompt', 'Copy prompt'), open_in: T('Buka di:', 'Open in:'),
  fav_add: T('☆ Simpan', '☆ Save'), fav_on: T('★ Disimpan', '★ Saved'),
  toast_copy: T('Prompt disalin ✓', 'Prompt copied ✓'),
  toast_open: T('Prompt disalin. Tampal (Tampal / Ctrl+V) di tab baharu ✓', 'Prompt copied. Paste (Ctrl+V / Cmd+V) in the new tab ✓'),
  toast_fail: T('Gagal salin automatik. Pilih teks dan salin sendiri.', 'Auto-copy failed. Select the text and copy it yourself.'),
  toast_pop: T('Tab tidak dibuka. Benarkan pop-up, atau buka laman AI sendiri.', 'Tab was blocked. Allow pop-ups, or open the AI site yourself.'),
  free_h: T('Apa yang anda perlukan?', 'What do you need?'),
  free_p: T('Taip dengan ayat sendiri. Kemudian kami tanya beberapa soalan ringkas untuk bina prompt yang kemas.', 'Write it in your own words. We will then ask a few short questions to build a clean prompt.'),
  free_ph: T('cth: Saya nak sediakan taklimat 5 minit kepada ibu bapa tentang peperiksaan akhir tahun…', 'e.g. I need a 5-minute briefing for parents about the end-of-year exams…'),
  free_go: T('Tanya soalan susulan →', 'Ask follow-up questions →'),
  free_need: T('Keperluan anda', 'Your need'),
  free_title: T('Prompt bebas', 'Free-form prompt'),
  free_qh: T('Beberapa soalan ringkas', 'A few quick questions'),
  free_qp: T('Boleh dibiarkan kosong; AI akan pilih yang sesuai.', 'Leave any blank and the AI will choose what fits.'),
  priv: T('Jangan masukkan nama penuh murid, no. kad pengenalan atau data sensitif ke dalam mana-mana AI. Guna inisial atau nama samaran.', 'Never put students’ full names, ID numbers or sensitive data into any AI tool. Use initials or pseudonyms.'),
  tab_fav: T('Kegemaran', 'Favourites'), tab_hist: T('Sejarah (10 terakhir)', 'History (last 10)'),
  store_h: T('Prompt tersimpan', 'Saved prompts'),
  store_note: T('Disimpan dalam pelayar anda sahaja. Tiada dihantar ke mana-mana.', 'Stored in your browser only. Nothing is sent anywhere.'),
  empty_fav: T('Belum ada kegemaran. Tekan ☆ Simpan pada prompt yang anda suka.', 'No favourites yet. Press ☆ Save on a prompt you like.'),
  empty_hist: T('Belum ada sejarah. Prompt yang anda salin akan muncul di sini.', 'No history yet. Prompts you copy will appear here.'),
  it_copy: T('Salin', 'Copy'), it_open: T('Buka', 'Open'), it_del: T('Padam', 'Delete'),
  clear: T('Padam semua', 'Clear all'),
  promo_b: T('Jimat masa lagi dengan sistem sekolah KotakSenni', 'Save even more time with KotakSenni school systems'),
  promo_s: T('Jadual waktu, guru ganti, sahsiah, PBD dan banyak lagi dalam Google Sheets.', 'Timetables, relief, discipline, assessment and more in Google Sheets.'),
  promo_go: T('Lihat sistem', 'See systems'),
  ai_aria: T('Salin dan buka', 'Copy and open')
};
const ROLES = ['guru', 'pentadbir', 'ibubapa', 'murid'];

/* ---------- Medan & templat ---------- */
const op = (v, ms, en) => [v, T(ms || v, en || ms || v)];
const f = (id, lbl, ph, o) => Object.assign({ id, type: 'text', lbl, ph: ph || null }, o || {});
const a = (id, lbl, ph, o) => f(id, lbl, ph, Object.assign({ type: 'area' }, o || {}));
const s = (id, lbl, opts, o) => Object.assign({ id, type: 'sel', lbl, opts }, o || {});
const nums = arr => arr.map(n => op(String(n), String(n), String(n)));
const SUBJEK = f('subjek', T('Subjek', 'Subject'), T('cth: Sains', 'e.g. Science'));
const TAHUN = f('tahun', T('Tahun / Tingkatan', 'Year / Form'), T('cth: Tahun 5', 'e.g. Year 5'));
const TOPIK = f('topik', T('Topik', 'Topic'), T('cth: Fotosintesis', 'e.g. Photosynthesis'));
const MASA = s('masa', T('Tempoh', 'Duration'), [op('30 minit', '30 minit', '30 minutes'), op('60 minit', '60 minit', '60 minutes'), op('90 minit', '90 minit', '90 minutes'), op('120 minit', '120 minit', '120 minutes')], { def: '60 minit' });
const NADA = s('nada', T('Nada', 'Tone'), [op('rasmi', 'Rasmi', 'Formal'), op('mesra', 'Mesra', 'Friendly'), op('inspirasi', 'Memberi inspirasi', 'Inspiring'), op('tegas', 'Tegas tetapi sopan', 'Firm but polite')]);

const K_ALL = [
  T('Jangan reka fakta; jika tidak pasti, nyatakan.', 'Do not invent facts; if unsure, say so.'),
  T('Jika ada maklumat penting yang tiada, nyatakan andaian anda di hujung jawapan.', 'If key information is missing, state your assumptions at the end.')
];
const K_MURID = [
  T('Tujuan: membantu saya belajar dan faham, bukan menyiapkan kerja rumah atau peperiksaan bagi pihak saya.', 'Purpose: help me learn and understand, not complete my homework or exams for me.'),
  T('Guna bahasa mudah yang sesuai dengan umur saya dan galakkan saya berfikir sendiri.', 'Use simple language suited to my age and encourage me to think for myself.')
];

const TPL = [
  /* ===== GURU ===== */
  { id: 'rph', role: 'guru', title: T('RPH Harian', 'Daily Lesson Plan (RPH)'), desc: T('Rancangan pengajaran lengkap dengan aktiviti dan pentaksiran.', 'A complete lesson plan with activities and assessment.'),
    fields: [SUBJEK, TAHUN, TOPIK, a('sp', T('Standard pembelajaran / objektif', 'Learning standard / objective'), T('Tampal jika ada', 'Paste if you have it'), { opt: 1 }), MASA, a('ciri', T('Maklumat murid / sumber', 'Student info / resources'), T('cth: kelas campuran, ada projektor', 'e.g. mixed-ability class, projector available'), { opt: 1 })],
    r: T('Anda ialah guru {subjek} berpengalaman yang mahir menyediakan Rancangan Pengajaran Harian (RPH) mengikut DSKP Malaysia.', 'You are an experienced {subjek} teacher skilled at writing daily lesson plans (RPH) aligned with the Malaysian DSKP curriculum.'),
    c: T('Saya mengajar {subjek} kepada {tahun}. Topik: {topik}. Standard pembelajaran / objektif: {sp}. Tempoh: {masa}. Maklumat murid / sumber: {ciri}.', 'I teach {subjek} to {tahun}. Topic: {topik}. Learning standard / objective: {sp}. Duration: {masa}. Student info / resources: {ciri}.'),
    t: T('Sediakan satu RPH lengkap yang sedia digunakan untuk sesi ini.', 'Write one complete, ready-to-use lesson plan for this session.'),
    fm: T('Jadual atau senarai bernombor: tajuk, standard pembelajaran, objektif, kriteria kejayaan, aktiviti (set induksi, perkembangan, penutup, lengkap dengan masa), bahan bantu mengajar, pentaksiran dan ruang refleksi.', 'A table or numbered list: title, learning standard, objectives, success criteria, activities (induction, development, closure, with timings), teaching aids, assessment and a reflection space.'),
    k: [T('Selaras dengan DSKP dan konteks bilik darjah Malaysia.', 'Aligned with the DSKP and the Malaysian classroom context.'), T('Jumlah masa aktiviti mesti sepadan dengan {masa}.', 'Total activity time must match {masa}.'), T('Jika standard pembelajaran tidak diberi, cadangkan yang sesuai dan nyatakan ia cadangan.', 'If no learning standard is given, suggest a suitable one and label it as a suggestion.')] },
  { id: 'pak21', role: 'guru', title: T('Aktiviti PAK21', '21st-Century Activity (PAK21)'), desc: T('Aktiviti pembelajaran aktif berpusatkan murid.', 'A student-centred active learning activity.'),
    fields: [SUBJEK, TAHUN, TOPIK, s('kaedah', T('Kaedah', 'Method'), [op('cadang', 'Biar AI cadangkan', 'Let AI suggest'), op('Round Robin', 'Round Robin'), op('Gallery Walk', 'Gallery Walk'), op('Think-Pair-Share', 'Think-Pair-Share'), op('Jigsaw', 'Jigsaw'), op('Pembelajaran Berasaskan Projek', 'Pembelajaran Berasaskan Projek', 'Project-based learning')]), f('bil', T('Bilangan murid', 'Number of students'), T('cth: 30', 'e.g. 30'), { opt: 1 }), s('masa', T('Masa aktiviti', 'Activity time'), [op('15 minit', '15 minit', '15 minutes'), op('30 minit', '30 minit', '30 minutes'), op('45 minit', '45 minit', '45 minutes'), op('60 minit', '60 minit', '60 minutes')], { def: '30 minit' })],
    r: T('Anda ialah jurulatih pedagogi yang mahir dalam Pembelajaran Abad ke-21 (PAK21) dan strategi pembelajaran aktif di Malaysia.', 'You are a pedagogy coach skilled in 21st-century learning (PAK21) and active-learning strategies in Malaysian schools.'),
    c: T('Subjek {subjek}, {tahun}, topik {topik}. Bilangan murid: {bil}. Masa aktiviti: {masa}. Kaedah: {kaedah}.', 'Subject {subjek}, {tahun}, topic {topik}. Number of students: {bil}. Activity time: {masa}. Method: {kaedah}.'),
    t: T('Reka satu aktiviti PAK21 yang menarik dan berpusatkan murid, dengan langkah pelaksanaan yang jelas.', 'Design one engaging, student-centred PAK21 activity with clear implementation steps.'),
    fm: T('Tajuk aktiviti, objektif, bahan, pengurusan kumpulan, langkah demi langkah (dengan masa), peranan guru dan murid, soalan perbincangan, cara menilai penglibatan, serta variasi untuk murid lemah dan cemerlang.', 'Activity title, objective, materials, group set-up, step-by-step instructions (with timings), teacher and student roles, discussion questions, how to assess participation, and variations for struggling and advanced students.'),
    k: [T('Boleh dilaksanakan di bilik darjah biasa dengan bahan yang murah.', 'Must work in an ordinary classroom with low-cost materials.'), T('Ringkas dan mudah diikuti oleh guru baharu.', 'Short and easy for a new teacher to follow.')] },
  { id: 'lembaran', role: 'guru', title: T('Lembaran Kerja', 'Worksheet'), desc: T('Lembaran kerja siap cetak dengan jawapan berasingan.', 'A print-ready worksheet with a separate answer key.'),
    fields: [SUBJEK, TAHUN, TOPIK, s('bil', T('Bilangan soalan', 'Number of questions'), nums([5, 10, 15, 20]), { def: '10' }), s('jenis', T('Jenis soalan', 'Question type'), [op('campuran', 'Campuran', 'Mixed'), op('objektif', 'Objektif', 'Multiple choice'), op('subjektif', 'Subjektif', 'Short answer'), op('isi tempat kosong', 'Isi tempat kosong', 'Fill in the blanks'), op('padanan', 'Padanan', 'Matching')]), s('aras', T('Aras', 'Level'), [op('pelbagai aras', 'Pelbagai aras', 'Mixed levels'), op('mudah', 'Mudah', 'Easy'), op('sederhana', 'Sederhana', 'Medium'), op('mencabar', 'Mencabar', 'Challenging')])],
    r: T('Anda ialah guru {subjek} yang mahir menyediakan lembaran kerja yang jelas dan sesuai dengan peringkat murid.', 'You are a {subjek} teacher skilled at writing clear worksheets pitched at the right student level.'),
    c: T('{subjek} untuk {tahun}, topik {topik}.', '{subjek} for {tahun}, topic {topik}.'),
    t: T('Sediakan lembaran kerja sebanyak {bil} soalan jenis {jenis}, pada aras {aras}.', 'Write a worksheet of {bil} questions, type: {jenis}, level: {aras}.'),
    fm: T('Tajuk, ruang nama dan tarikh, arahan ringkas, soalan bernombor dengan ruang jawapan, dan kunci jawapan di bahagian berasingan pada hujung.', 'Title, name and date fields, short instructions, numbered questions with answer space, and an answer key in a separate section at the end.'),
    k: [T('Bahasa sesuai dengan umur murid.', 'Language suitable for the students’ age.'), T('Soalan tidak berulang dan meningkat dari mudah ke sukar.', 'No repeated questions; difficulty increases gradually.')] },
  { id: 'aras', role: 'guru', title: T('Soalan Ikut Aras (KBAT / Bloom)', 'Leveled Questions (HOTS / Bloom)'), desc: T('Soalan bertingkat mengikut aras kognitif.', 'Questions graded by cognitive level.'),
    fields: [SUBJEK, TAHUN, TOPIK, s('rangka', T('Rangka', 'Framework'), [op('Taksonomi Bloom dan KBAT', 'Bloom + KBAT'), op('Taksonomi Bloom', 'Taksonomi Bloom', 'Bloom’s Taxonomy'), op('KBAT (aplikasi, analisis, menilai, mencipta)', 'KBAT sahaja', 'HOTS only')]), s('bil', T('Bilangan soalan', 'Number of questions'), nums([6, 10, 12, 15]), { def: '10' })],
    r: T('Anda ialah penggubal soalan berpengalaman dalam Taksonomi Bloom dan Kemahiran Berfikir Aras Tinggi (KBAT).', 'You are an experienced question writer versed in Bloom’s Taxonomy and Higher-Order Thinking Skills (HOTS/KBAT).'),
    c: T('Subjek {subjek}, {tahun}, topik {topik}.', 'Subject {subjek}, {tahun}, topic {topik}.'),
    t: T('Gubal {bil} soalan mengikut {rangka}.', 'Write {bil} questions following {rangka}.'),
    fm: T('Jadual: No. | Soalan | Aras kognitif | Jawapan cadangan. Kumpulkan soalan mengikut aras.', 'A table: No. | Question | Cognitive level | Suggested answer. Group questions by level.'),
    k: [T('Setiap aras diwakili sekurang-kurangnya satu soalan.', 'Each level has at least one question.'), T('Soalan KBAT mesti memerlukan murid menganalisis, menilai atau mencipta, bukan sekadar mengingat.', 'HOTS questions must require analysing, evaluating or creating, not just recalling.')] },
  { id: 'skema', role: 'guru', title: T('Skema & Rubrik', 'Marking Scheme & Rubric'), desc: T('Skema jawapan atau rubrik ikut Tahap Penguasaan.', 'Answer scheme or rubric by mastery level.'),
    fields: [SUBJEK, TAHUN, a('tugasan', T('Tugasan / soalan yang dinilai', 'Task / question being assessed'), T('Tampal soalan atau terangkan tugasan', 'Paste the question or describe the task')), s('jenis', T('Jenis', 'Type'), [op('skema jawapan dan rubrik', 'Skema dan rubrik', 'Scheme and rubric'), op('skema jawapan', 'Skema jawapan', 'Answer scheme'), op('rubrik', 'Rubrik', 'Rubric')]), f('markah', T('Jumlah markah', 'Total marks'), T('cth: 20', 'e.g. 20'), { opt: 1 })],
    r: T('Anda ialah pemeriksa dan penggubal instrumen pentaksiran yang berpengalaman di Malaysia.', 'You are an experienced examiner and assessment-instrument writer in Malaysia.'),
    c: T('Subjek {subjek}, {tahun}. Tugasan / soalan yang dinilai: {tugasan}. Jumlah markah: {markah}.', 'Subject {subjek}, {tahun}. Task / question assessed: {tugasan}. Total marks: {markah}.'),
    t: T('Sediakan {jenis} untuk tugasan di atas.', 'Prepare a {jenis} for the task above.'),
    fm: T('Skema: jawapan dan pecahan markah bagi setiap soalan. Rubrik: jadual kriteria dengan deskriptor mengikut Tahap Penguasaan (TP1–TP6) berserta markah.', 'Scheme: answers and mark breakdown per question. Rubric: a criteria table with descriptors by mastery level (TP1–TP6) and marks.'),
    k: [T('Deskriptor mesti spesifik dan boleh diukur.', 'Descriptors must be specific and measurable.'), T('Jumlah markah mesti konsisten.', 'Total marks must be consistent.')] },
  { id: 'rapor', role: 'guru', title: T('Ulasan Rapor / PBD', 'Report Card / PBD Comments'), desc: T('Ulasan murid yang jujur, positif dan membina.', 'Honest, positive and constructive student comments.'),
    fields: [f('nama', T('Murid (inisial / nama samaran)', 'Student (initials / pseudonym)'), T('cth: A.R.', 'e.g. A.R.'), { opt: 1 }), SUBJEK, s('tp', T('Tahap Penguasaan', 'Mastery level'), [op('TP1'), op('TP2'), op('TP3', 'TP3'), op('TP4'), op('TP5'), op('TP6')], { def: 'TP3' }), f('kuat', T('Kekuatan', 'Strengths'), T('cth: aktif bertanya, kemas', 'e.g. asks questions, neat work')), f('baik', T('Perlu diperbaiki', 'Needs improvement'), T('cth: kurang tumpuan', 'e.g. loses focus'), { opt: 1 }), s('versi', T('Bilangan versi', 'Number of versions'), nums([1, 3, 5]), { def: '3' }), s('nada', T('Nada', 'Tone'), [op('positif dan membina', 'Positif dan membina', 'Positive and constructive'), op('neutral dan ringkas', 'Neutral dan ringkas', 'Neutral and brief')])],
    r: T('Anda ialah guru kelas yang prihatin dan pandai menulis ulasan murid yang jujur, positif dan membina.', 'You are a caring class teacher who writes honest, positive and constructive student comments.'),
    c: T('Subjek: {subjek}. Murid: {nama}. Tahap Penguasaan: {tp}. Kekuatan: {kuat}. Perlu diperbaiki: {baik}.', 'Subject: {subjek}. Student: {nama}. Mastery level: {tp}. Strengths: {kuat}. Needs improvement: {baik}.'),
    t: T('Tulis {versi} versi ulasan rapor / PBD yang berbeza ayat untuk murid ini.', 'Write {versi} differently worded report card / PBD comment version(s) for this student.'),
    fm: T('Setiap ulasan 2–3 ayat dalam satu perenggan: pencapaian, kekuatan dan langkah penambahbaikan yang konkrit.', 'Each comment is 2–3 sentences in one paragraph: achievement, strengths and a concrete improvement step.'),
    k: [T('Nada: {nada}.', 'Tone: {nada}.'), T('Jangan melabel murid secara negatif; fokus pada tindakan yang boleh dibuat.', 'Do not label the student negatively; focus on actions they can take.'), T('Jangan sertakan maklumat peribadi sensitif.', 'Do not include sensitive personal information.')] },
  /* ===== PENTADBIR ===== */
  { id: 'surat', role: 'pentadbir', title: T('Surat Rasmi', 'Formal Letter'), desc: T('Surat rasmi format Malaysia, sedia cetak.', 'A formal letter in Malaysian format, ready to print.'),
    fields: [s('jenis', T('Jenis surat', 'Letter type'), [op('jemputan', 'Jemputan', 'Invitation'), op('pemberitahuan', 'Pemberitahuan', 'Notice'), op('permohonan', 'Permohonan', 'Request'), op('makluman kepada ibu bapa', 'Makluman kepada ibu bapa', 'Notice to parents'), op('peringatan', 'Peringatan', 'Reminder')]), f('penerima', T('Kepada', 'Recipient'), T('cth: Pengarah Jabatan Pendidikan Negeri', 'e.g. State Education Director')), a('tujuan', T('Tujuan surat', 'Purpose of the letter'), T('Terangkan secara ringkas', 'Explain briefly')), f('butiran', T('Tarikh, masa, tempat', 'Date, time, venue'), T('cth: 12 Mac 2027, 8 pagi, dewan', 'e.g. 12 March 2027, 8am, hall'), { opt: 1 }), f('pengirim', T('Pengirim (nama & jawatan)', 'Sender (name & post)'), null, { opt: 1 })],
    r: T('Anda ialah pembantu tadbir sekolah yang mahir menulis surat rasmi dalam format yang digunakan di Malaysia.', 'You are a school administrative assistant skilled at writing formal letters in the format used in Malaysia.'),
    c: T('Jenis surat: {jenis}. Kepada: {penerima}. Tujuan: {tujuan}. Butiran (tarikh, masa, tempat): {butiran}. Pengirim: {pengirim}.', 'Letter type: {jenis}. To: {penerima}. Purpose: {tujuan}. Details (date, time, venue): {butiran}. Sender: {pengirim}.'),
    t: T('Tulis surat rasmi yang lengkap dan sedia dicetak.', 'Write a complete, print-ready formal letter.'),
    fm: T('Susun atur surat rasmi: rujukan, tarikh, penerima, salam, tajuk huruf besar dan tebal, isi dalam perenggan ringkas, penutup (“Sekian, terima kasih.”) dan ruang tandatangan.', 'Formal letter layout: reference, date, recipient, salutation, bold capitalised subject line, concise paragraphs, closing and signature block.'),
    k: [T('Bahasa formal, sopan dan tepat.', 'Formal, polite and precise language.'), T('Guna [ruang kurungan] bagi maklumat yang tiada.', 'Use [bracketed placeholders] for missing information.')] },
  { id: 'minit', role: 'pentadbir', title: T('Minit Mesyuarat', 'Meeting Minutes'), desc: T('Tukar catatan mentah kepada minit rasmi.', 'Turn rough notes into formal minutes.'),
    fields: [f('mesyuarat', T('Nama mesyuarat', 'Meeting name'), T('cth: Mesyuarat Panitia Bahasa Melayu Bil. 2/2027', 'e.g. Language Panel Meeting No. 2/2027')), f('tarikh', T('Tarikh / tempat', 'Date / venue'), null, { opt: 1 }), f('hadir', T('Kehadiran', 'Attendance'), T('cth: 12 hadir, 2 maaf', 'e.g. 12 present, 2 apologies'), { opt: 1 }), a('catatan', T('Catatan mentah', 'Raw notes'), T('Tampal catatan mesyuarat di sini', 'Paste your meeting notes here'), { rows: 7 })],
    r: T('Anda ialah setiausaha mesyuarat yang cekap menyusun minit yang ringkas dan tepat.', 'You are an efficient meeting secretary who writes concise, accurate minutes.'),
    c: T('Mesyuarat: {mesyuarat}. Tarikh / tempat: {tarikh}. Kehadiran: {hadir}. Catatan mentah: {catatan}', 'Meeting: {mesyuarat}. Date / venue: {tarikh}. Attendance: {hadir}. Raw notes: {catatan}'),
    t: T('Ubah catatan mentah kepada minit mesyuarat rasmi.', 'Convert the raw notes into formal meeting minutes.'),
    fm: T('Tajuk, tarikh, kehadiran, kemudian jadual: Bil | Perkara | Perbincangan / Keputusan | Tindakan oleh | Tarikh akhir. Tutup dengan senarai tindakan susulan.', 'Title, date, attendance, then a table: No. | Item | Discussion / Decision | Action by | Deadline. End with a list of follow-up actions.'),
    k: [T('Jangan reka keputusan atau nama; tandakan “[perlu disahkan]” jika tidak jelas.', 'Do not invent decisions or names; mark “[to be confirmed]” if unclear.'), T('Bahasa formal dan ayat ringkas.', 'Formal language, short sentences.')] },
  { id: 'kertas', role: 'pentadbir', title: T('Kertas Kerja Program', 'Programme Proposal'), desc: T('Kertas kerja lengkap dengan aturcara dan bajet.', 'A full proposal with schedule and budget.'),
    fields: [f('program', T('Nama program', 'Programme name'), T('cth: Hari Sukan Tahunan', 'e.g. Annual Sports Day')), f('tarikhtempat', T('Tarikh & tempat', 'Date & venue')), f('sasaran', T('Sasaran / bilangan peserta', 'Target / number of participants'), T('cth: 400 murid', 'e.g. 400 students')), a('objektif', T('Tujuan / objektif', 'Purpose / objectives'), T('Terangkan secara ringkas', 'Explain briefly')), f('bajet', T('Anggaran bajet', 'Estimated budget'), T('cth: RM3,000', 'e.g. RM3,000'), { opt: 1 })],
    r: T('Anda ialah pegawai perancang program sekolah yang berpengalaman menyediakan kertas kerja rasmi.', 'You are an experienced school programme planner who prepares formal proposals.'),
    c: T('Program: {program}. Tarikh & tempat: {tarikhtempat}. Sasaran: {sasaran}. Tujuan / objektif: {objektif}. Anggaran bajet: {bajet}.', 'Programme: {program}. Date & venue: {tarikhtempat}. Target: {sasaran}. Purpose / objectives: {objektif}. Estimated budget: {bajet}.'),
    t: T('Sediakan kertas kerja program yang lengkap untuk kelulusan pentadbir.', 'Prepare a complete programme proposal for administrative approval.'),
    fm: T('Bahagian bernombor: pendahuluan, rasional, objektif, tarikh dan tempat, sasaran, jawatankuasa pelaksana, aturcara, anggaran perbelanjaan (jadual), penutup.', 'Numbered sections: introduction, rationale, objectives, date and venue, target group, organising committee, schedule, estimated expenditure (table), conclusion.'),
    k: [T('Gunakan bahasa rasmi sekolah Malaysia.', 'Use formal Malaysian school language.'), T('Jika bajet tiada, cadangkan struktur belanja dan tandakan sebagai anggaran.', 'If no budget is given, suggest a cost structure and mark it as an estimate.')] },
  { id: 'opr', role: 'pentadbir', title: T('Laporan OPR (One Page Report)', 'One-Page Report (OPR)'), desc: T('Laporan program ringkas dalam satu muka surat.', 'A concise programme report on one page.'),
    fields: [f('program', T('Nama program', 'Programme name')), f('tarikhtempat', T('Tarikh & tempat', 'Date & venue')), f('peserta', T('Peserta / kehadiran', 'Participants / attendance'), T('cth: 120 murid, 8 guru', 'e.g. 120 students, 8 teachers')), a('ringkas', T('Ringkasan aktiviti', 'Activity summary'), T('Senaraikan apa yang berlaku', 'List what happened')), a('impak', T('Kekuatan / cadangan penambahbaikan', 'Strengths / suggested improvements'), null, { opt: 1 })],
    r: T('Anda ialah guru penyedia laporan yang mahir meringkaskan program sekolah ke dalam satu muka surat.', 'You are a teacher who writes reports and can condense a school programme onto one page.'),
    c: T('Program: {program}. Tarikh & tempat: {tarikhtempat}. Peserta: {peserta}. Ringkasan aktiviti: {ringkas}. Kekuatan / cadangan: {impak}.', 'Programme: {program}. Date & venue: {tarikhtempat}. Participants: {peserta}. Activity summary: {ringkas}. Strengths / suggestions: {impak}.'),
    t: T('Tulis Laporan OPR yang muat dalam satu muka surat A4.', 'Write an OPR that fits on one A4 page.'),
    fm: T('Tajuk, tarikh/masa/tempat, penganjur, objektif, kehadiran, ringkasan aktiviti (3–5 poin), impak, cadangan penambahbaikan, nama penyedia.', 'Title, date/time/venue, organiser, objectives, attendance, activity summary (3–5 bullets), impact, suggested improvements, preparer’s name.'),
    k: [T('Maksimum kira-kira 300 patah perkataan.', 'Maximum of about 300 words.'), T('Tandakan [ruang kurungan] bagi maklumat yang tiada.', 'Mark missing information with [placeholders].')] },
  { id: 'ucapan', role: 'pentadbir', title: T('Ucapan Majlis', 'Event Speech'), desc: T('Teks ucapan dengan protokol dan nada yang sesuai.', 'A speech script with suitable protocol and tone.'),
    fields: [f('majlis', T('Majlis', 'Event'), T('cth: Majlis Anugerah Cemerlang', 'e.g. Excellence Awards Ceremony')), f('penyampai', T('Penyampai', 'Speaker'), T('cth: Pengetua', 'e.g. Principal')), f('hadirin', T('Hadirin utama', 'Main audience'), T('cth: ibu bapa, guru, murid', 'e.g. parents, teachers, students')), a('mesej', T('Mesej utama', 'Key message'), T('Apa yang mahu disampaikan', 'What you want to convey')), s('tempoh', T('Tempoh', 'Length'), [op('2 minit', '2 minit', '2 minutes'), op('3 minit', '3 minit', '3 minutes'), op('5 minit', '5 minit', '5 minutes'), op('7 minit', '7 minit', '7 minutes')], { def: '5 minit' }), NADA],
    r: T('Anda ialah penulis ucapan yang berpengalaman untuk pentadbir sekolah di Malaysia.', 'You are an experienced speechwriter for school leaders in Malaysia.'),
    c: T('Majlis: {majlis}. Penyampai: {penyampai}. Hadirin: {hadirin}. Mesej utama: {mesej}.', 'Event: {majlis}. Speaker: {penyampai}. Audience: {hadirin}. Key message: {mesej}.'),
    t: T('Tulis teks ucapan berdurasi kira-kira {tempoh} dengan nada {nada}.', 'Write a speech of about {tempoh} in a {nada} tone.'),
    fm: T('Pembuka dengan salam dan penghormatan protokol, 3 poin isi, penutup yang berkesan. Tandakan jeda penting dalam kurungan.', 'An opening with greetings and protocol acknowledgements, three main points and a strong close. Mark important pauses in brackets.'),
    k: [T('Ayat pendek dan mudah dilafazkan.', 'Short sentences that are easy to deliver aloud.'), T('Elakkan klise berlebihan.', 'Avoid excessive clichés.')] },
  /* ===== IBU BAPA ===== */
  { id: 'ulangkaji', role: 'ibubapa', title: T('Bantu Anak Ulang Kaji', 'Help My Child Revise'), desc: T('Pelan praktikal untuk menemani anak belajar di rumah.', 'A practical plan to support your child’s study at home.'),
    fields: [f('anak', T('Anak di tahun / tingkatan', 'Child’s year / form'), T('cth: Tahun 4', 'e.g. Year 4')), SUBJEK, f('topik', T('Topik', 'Topic'), null, { opt: 1 }), a('kesukaran', T('Cabaran anak', 'Child’s difficulty'), T('cth: cepat bosan, lemah mengeja', 'e.g. gets bored quickly, weak at spelling'), { opt: 1 }), s('masa', T('Masa tersedia sehari', 'Time available daily'), [op('15 minit', '15 minit', '15 minutes'), op('30 minit', '30 minit', '30 minutes'), op('45 minit', '45 minit', '45 minutes'), op('1 jam', '1 jam', '1 hour')], { def: '30 minit' })],
    r: T('Anda ialah penasihat pendidikan yang mesra dan memahami cabaran ibu bapa di Malaysia.', 'You are a friendly education adviser who understands the challenges Malaysian parents face.'),
    c: T('Anak saya di {anak}. Subjek {subjek}, topik {topik}. Cabaran anak: {kesukaran}. Masa tersedia setiap hari: {masa}.', 'My child is in {anak}. Subject {subjek}, topic {topik}. Child’s difficulty: {kesukaran}. Time available daily: {masa}.'),
    t: T('Beri pelan praktikal supaya saya dapat membantu anak mengulang kaji di rumah.', 'Give me a practical plan to help my child revise at home.'),
    fm: T('Lima bahagian: (1) cara menerangkan konsep dengan mudah, (2) rutin harian ikut masa yang ada, (3) 5 soalan semak untuk ditanya, (4) cara mengekalkan motivasi, (5) tanda bila perlu merujuk guru.', 'Five parts: (1) how to explain the concept simply, (2) a daily routine for the time available, (3) five check questions to ask, (4) how to keep them motivated, (5) signs it is time to ask the teacher.'),
    k: [T('Ayat mudah, tanpa jargon.', 'Simple sentences, no jargon.'), T('Jangan menekan anak; cadangan mesti positif dan realistik.', 'Do not pressure the child; advice must be positive and realistic.'), T('Jangan beri diagnosis perubatan atau psikologi.', 'Do not give medical or psychological diagnoses.')] },
  { id: 'suratguru', role: 'ibubapa', title: T('Surat / Mesej kepada Guru', 'Message to the Teacher'), desc: T('Mesej yang sopan dan jelas kepada guru anak.', 'A polite, clear message to your child’s teacher.'),
    fields: [s('jenis', T('Tujuan', 'Purpose'), [op('maklum anak tidak hadir', 'Maklum anak tidak hadir', 'Notify absence'), op('bertanya prestasi anak', 'Bertanya prestasi anak', 'Ask about progress'), op('maklum isu kesihatan', 'Maklum isu kesihatan', 'Share a health matter'), op('mohon pertemuan', 'Mohon pertemuan', 'Request a meeting'), op('menyuarakan kebimbangan dengan sopan', 'Suarakan kebimbangan', 'Raise a concern politely')]), f('guru', T('Kepada (nama guru)', 'To (teacher’s name)'), T('cth: Cikgu Aminah', 'e.g. Ms Aminah')), f('anak', T('Anak (inisial) & kelas', 'Child (initials) & class'), T('cth: A.R., 3 Amanah', 'e.g. A.R., 3 Amanah')), a('butiran', T('Butiran', 'Details'), T('Apa yang anda mahu sampaikan', 'What you want to say')), s('medium', T('Medium', 'Medium'), [op('mesej WhatsApp', 'Mesej WhatsApp', 'WhatsApp message'), op('surat bertulis', 'Surat bertulis', 'Written letter')]), s('nada', T('Nada', 'Tone'), [op('sopan dan hormat', 'Sopan dan hormat', 'Polite and respectful'), op('tegas tetapi sopan', 'Tegas tetapi sopan', 'Firm but polite')])],
    r: T('Anda ialah penulis mesej yang membantu ibu bapa berkomunikasi dengan guru secara sopan dan berkesan.', 'You are a writing assistant who helps parents communicate with teachers politely and effectively.'),
    c: T('Tujuan: {jenis}. Kepada: {guru}. Anak: {anak}. Butiran: {butiran}.', 'Purpose: {jenis}. To: {guru}. Child: {anak}. Details: {butiran}.'),
    t: T('Tulis {medium} kepada guru dengan nada {nada}.', 'Write a {medium} to the teacher in a {nada} tone.'),
    fm: T('Salam, isi yang jelas, permintaan atau tindakan yang dimohon, dan penutup berterima kasih. WhatsApp ringkas (maksimum 120 patah perkataan); surat bertulis lebih formal.', 'Greeting, a clear body, the request or action wanted, and a thankful close. WhatsApp: short (max 120 words); written letter: more formal.'),
    k: [T('Jangan menyalahkan guru atau pihak lain.', 'Do not blame the teacher or anyone else.'), T('Gunakan [ruang kurungan] bagi maklumat yang tiada.', 'Use [bracketed placeholders] for missing information.')] },
  { id: 'jadualrumah', role: 'ibubapa', title: T('Jadual Belajar di Rumah', 'Home Study Timetable'), desc: T('Jadual mingguan yang seimbang untuk anak.', 'A balanced weekly timetable for your child.'),
    fields: [f('anak', T('Anak di tahun / tingkatan', 'Child’s year / form'), T('cth: Tingkatan 1', 'e.g. Form 1')), a('subjek', T('Subjek yang perlu tumpuan', 'Subjects needing focus'), T('cth: Matematik, BM, Sains', 'e.g. Maths, English, Science')), f('masa', T('Masa tersedia', 'Available time'), T('cth: 7.30–9.00 malam', 'e.g. 7.30–9.00pm')), s('hari', T('Hari', 'Days'), [op('hari sekolah', 'Hari sekolah sahaja', 'School days only'), op('hari sekolah dan hujung minggu', 'Hari sekolah dan hujung minggu', 'School days and weekends'), op('hujung minggu', 'Hujung minggu sahaja', 'Weekends only')]), f('lain', T('Aktiviti lain', 'Other activities'), T('cth: mengaji, tuisyen, sukan', 'e.g. religious class, tuition, sports'), { opt: 1 })],
    r: T('Anda ialah perancang pembelajaran yang memahami rutin keluarga di Malaysia.', 'You are a study planner who understands Malaysian family routines.'),
    c: T('Anak saya di {anak}. Subjek yang perlu tumpuan: {subjek}. Masa tersedia: {masa}. Hari: {hari}. Aktiviti lain: {lain}.', 'My child is in {anak}. Subjects needing focus: {subjek}. Available time: {masa}. Days: {hari}. Other activities: {lain}.'),
    t: T('Bina jadual belajar mingguan di rumah yang seimbang dan realistik.', 'Build a balanced, realistic weekly home study timetable.'),
    fm: T('Jadual: Hari | Masa | Subjek / aktiviti | Catatan. Sertakan rehat dan masa bebas, kemudian 3 petua mengekalkan rutin.', 'A table: Day | Time | Subject / activity | Notes. Include breaks and free time, then three tips for sticking to the routine.'),
    k: [T('Selang-seli subjek sukar dan mudah.', 'Alternate hard and easy subjects.'), T('Sertakan masa tidur yang mencukupi.', 'Leave enough time for sleep.')] },
  /* ===== MURID ===== */
  { id: 'nota', role: 'murid', title: T('Nota Ringkas', 'Short Notes'), desc: T('Rumus topik kepada nota mudah ingat.', 'Summarise a topic into easy-to-remember notes.'),
    fields: [SUBJEK, TAHUN, TOPIK, a('bahan', T('Nota / teks asal', 'Original notes / text'), T('Tampal dari buku jika ada', 'Paste from your book if you have it'), { opt: 1 }), s('gaya', T('Gaya nota', 'Note style'), [op('senarai poin', 'Senarai poin', 'Bullet points'), op('peta minda dalam bentuk teks', 'Peta minda (teks)', 'Mind map (text)'), op('kad imbas', 'Kad imbas', 'Flashcards'), op('jadual perbandingan', 'Jadual', 'Table')])],
    r: T('Anda ialah tutor yang sabar yang membantu murid merumus nota belajar dengan bahasa mudah.', 'You are a patient tutor who helps students summarise study notes in simple language.'),
    c: T('Saya murid {tahun}. Subjek {subjek}, topik {topik}. Nota / teks asal: {bahan}.', 'I am a {tahun} student. Subject {subjek}, topic {topik}. Original notes / text: {bahan}.'),
    t: T('Rumuskan topik ini menjadi nota ringkas dalam gaya {gaya}.', 'Summarise this topic into short notes in this style: {gaya}.'),
    fm: T('Tajuk kecil, poin penting (maksimum 10), istilah utama dengan makna ringkas dan satu contoh mudah. Tutup dengan 3 soalan untuk menguji ingatan saya.', 'Sub-headings, key points (max 10), key terms with short meanings and one simple example. End with three questions to test my memory.'),
    k: K_MURID },
  { id: 'latihan', role: 'murid', title: T('Latihan Kendiri', 'Self-Practice'), desc: T('AI menyoal satu demi satu dan memberi maklum balas.', 'The AI quizzes you one question at a time with feedback.'),
    fields: [SUBJEK, TAHUN, TOPIK, s('aras', T('Aras', 'Level'), [op('asas', 'Asas', 'Basic'), op('sederhana', 'Sederhana', 'Medium'), op('mencabar', 'Mencabar', 'Challenging')], { def: 'sederhana' }), s('bil', T('Bilangan soalan', 'Number of questions'), nums([5, 10]), { def: '5' })],
    r: T('Anda ialah tutor yang menyoal murid secara interaktif dan memberi maklum balas yang menggalakkan.', 'You are a tutor who quizzes students interactively and gives encouraging feedback.'),
    c: T('Saya murid {tahun}. Subjek {subjek}, topik {topik}.', 'I am a {tahun} student. Subject {subjek}, topic {topik}.'),
    t: T('Beri latihan kendiri {bil} soalan pada aras {aras}, satu soalan pada satu masa.', 'Give me a {bil}-question self-practice at {aras} level, one question at a time.'),
    fm: T('Tanya satu soalan dan tunggu jawapan saya. Kemudian beri maklum balas: betul atau salah, sebabnya, dan petunjuk jika salah. Di akhir, rumuskan skor dan topik yang perlu saya ulang.', 'Ask one question and wait for my answer. Then give feedback: right or wrong, why, and a hint if wrong. At the end, summarise my score and the topics to revisit.'),
    k: [T('Jangan dedahkan jawapan sebelum saya cuba menjawab.', 'Do not reveal the answer before I attempt it.')].concat(K_MURID) },
  { id: 'terangkan', role: 'murid', title: T('Terangkan Topik dengan Mudah', 'Explain a Topic Simply'), desc: T('Bimbingan langkah demi langkah, bukan jawapan terus.', 'Step-by-step coaching, not a ready-made answer.'),
    fields: [a('topik', T('Topik / soalan yang saya tak faham', 'Topic / question I do not understand')), SUBJEK, TAHUN, s('gaya', T('Gaya penerangan', 'Explanation style'), [op('analogi harian', 'Analogi harian', 'Everyday analogy'), op('langkah demi langkah', 'Langkah demi langkah', 'Step by step'), op('cerita pendek', 'Cerita pendek', 'Short story'), op('seolah-olah saya berumur 10 tahun', 'Seperti umur 10 tahun', 'Like I am 10 years old')])],
    r: T('Anda ialah tutor yang sabar yang menerangkan konsep sukar dengan mudah.', 'You are a patient tutor who explains difficult concepts simply.'),
    c: T('Saya murid {tahun}. Subjek {subjek}. Saya tidak faham: {topik}.', 'I am a {tahun} student. Subject {subjek}. I do not understand: {topik}.'),
    t: T('Terangkan topik / soalan ini dengan cara yang mudah saya faham menggunakan gaya {gaya}.', 'Explain this topic / question in a way I can understand, using this style: {gaya}.'),
    fm: T('Terangkan dalam 3–5 langkah pendek, beri satu contoh, kemudian tanya 2 soalan semak untuk saya jawab sendiri.', 'Explain in 3–5 short steps, give one example, then ask 2 check questions for me to answer myself.'),
    k: [T('Jika ini soalan kerja rumah, jangan beri jawapan akhir; bimbing saya langkah demi langkah supaya saya sendiri yang menyiapkannya.', 'If this is a homework question, do not give the final answer; guide me step by step so I complete it myself.')].concat(K_MURID) }
];

const FREE = {
  id: 'free', role: 'semua', title: U.free_title, free: true,
  fields: [
    a('need', U.free_need, null, { rows: 4 }),
    s('aud', T('Siapa pembacanya?', 'Who is the audience?'), [op('', 'Biar AI tentukan', 'Let AI decide'), op('murid sekolah rendah', 'Murid sekolah rendah', 'Primary students'), op('murid sekolah menengah', 'Murid sekolah menengah', 'Secondary students'), op('ibu bapa', 'Ibu bapa', 'Parents'), op('guru dan rakan sekerja', 'Guru / rakan sekerja', 'Teachers / colleagues'), op('pentadbir sekolah atau pihak atasan', 'Pentadbir / pihak atasan', 'School leaders / authorities'), op('orang awam', 'Orang awam', 'General public')]),
    f('tuj', T('Apa tujuannya?', 'What is the purpose?'), T('cth: memaklumkan, memujuk, mengajar', 'e.g. inform, persuade, teach'), { opt: 1 }),
    s('len', T('Berapa panjang?', 'How long?'), [op('', 'Biar AI tentukan', 'Let AI decide'), op('sangat ringkas (kurang 100 patah perkataan)', 'Sangat ringkas (<100 patah)', 'Very short (<100 words)'), op('sederhana (150–300 patah perkataan)', 'Sederhana (150–300 patah)', 'Medium (150–300 words)'), op('terperinci (400 patah perkataan atau lebih)', 'Terperinci (400+ patah)', 'Detailed (400+ words)')]),
    s('tone', T('Apa nadanya?', 'What tone?'), [op('', 'Biar AI tentukan', 'Let AI decide'), op('rasmi', 'Rasmi', 'Formal'), op('mesra dan santai', 'Mesra dan santai', 'Friendly and casual'), op('memberi semangat', 'Memberi semangat', 'Encouraging'), op('tegas tetapi sopan', 'Tegas tetapi sopan', 'Firm but polite')]),
    s('fmt', T('Format yang dimahukan?', 'Preferred format?'), [op('', 'Biar AI tentukan', 'Let AI decide'), op('perenggan', 'Perenggan', 'Paragraphs'), op('senarai poin', 'Senarai poin', 'Bullet list'), op('jadual', 'Jadual', 'Table'), op('langkah bernombor', 'Langkah bernombor', 'Numbered steps'), op('surat atau mesej siap hantar', 'Surat / mesej siap hantar', 'Ready-to-send letter / message')])
  ]
};
const PERSONA = {
  semua: T('pembantu penulisan dan pendidikan yang berpengalaman dan memahami konteks sekolah di Malaysia', 'an experienced writing and education assistant who understands the Malaysian school context'),
  guru: T('rakan guru yang berpengalaman dan memahami kurikulum serta kehidupan bilik darjah di Malaysia', 'an experienced fellow teacher who understands the Malaysian curriculum and classroom life'),
  pentadbir: T('pembantu pentadbiran sekolah yang berpengalaman dalam urusan rasmi di Malaysia', 'an experienced school administration assistant familiar with formal procedures in Malaysia'),
  ibubapa: T('penasihat pendidikan yang mesra dan memahami cabaran ibu bapa di Malaysia', 'a friendly education adviser who understands the challenges Malaysian parents face'),
  murid: T('tutor yang sabar dan menggalakkan murid berfikir sendiri', 'a patient tutor who encourages students to think for themselves')
};
const USER_AS = { semua: T('pengguna', 'a user'), guru: T('seorang guru', 'a teacher'), pentadbir: T('seorang pentadbir sekolah', 'a school administrator'), ibubapa: T('seorang ibu bapa / penjaga', 'a parent / guardian'), murid: T('seorang murid', 'a student') };
const H = { r: T('Peranan', 'Role'), c: T('Konteks', 'Context'), t: T('Tugasan', 'Task'), f: T('Format output', 'Output format'), k: T('Kekangan', 'Constraints') };
const LANGLINE = T('Tulis jawapan dalam Bahasa Malaysia yang jelas dan mudah difahami.', 'Write the answer in clear, easy-to-read English.');

/* ---------- Bina prompt ---------- */
function fillText(str, tpl, vals, L) {
  return str.replace(/\{(\w+)\}/g, (m, id) => {
    const fd = tpl.fields.find(x => x.id === id);
    if (!fd) return m;
    let v = (vals[id] || '').trim();
    if (fd.type === 'sel') { const o = fd.opts.find(x => x[0] === vals[id]); v = o ? o[1][L] : ''; }
    if (!v) return fd.opt ? T('(tidak dinyatakan)', '(not specified)')[L] : '[' + fd.lbl[L].toLowerCase() + ']';
    return v;
  });
}
function selLabel(fd, vals, L) { const o = fd.opts.find(x => x[0] === vals[fd.id]); return o && o[0] ? o[1][L] : ''; }
function build(tpl, vals, L, role) {
  const sec = (h, b) => '## ' + h[L] + '\n' + b;
  if (tpl.free) {
    const fd = id => tpl.fields.find(x => x.id === id);
    const need = (vals.need || '').trim() || '[' + U.free_need[L].toLowerCase() + ']';
    const aud = selLabel(fd('aud'), vals, L), len = selLabel(fd('len'), vals, L), tone = selLabel(fd('tone'), vals, L), fmt = selLabel(fd('fmt'), vals, L), tuj = (vals.tuj || '').trim();
    const ctx = [T('Saya ialah ', 'I am ')[L] + USER_AS[role][L] + '.'];
    if (aud) ctx.push(T('Pembaca sasaran: ', 'Target reader: ')[L] + aud + '.');
    if (tuj) ctx.push(T('Tujuan: ', 'Purpose: ')[L] + tuj + '.');
    const fm = [];
    if (fmt) fm.push(T('Format: ', 'Format: ')[L] + fmt + '.');
    if (len) fm.push(T('Panjang: ', 'Length: ')[L] + len + '.');
    if (tone) fm.push(T('Nada: ', 'Tone: ')[L] + tone + '.');
    if (!fm.length) fm.push(T('Pilih format, panjang dan nada yang paling sesuai, dan susun jawapan dengan tajuk kecil jika perlu.', 'Choose the most suitable format, length and tone, and use short headings if helpful.')[L]);
    const ks = K_ALL.concat(role === 'murid' ? K_MURID : []).map(x => '- ' + x[L]).concat('- ' + LANGLINE[L]);
    return [sec(H.r, T('Anda ialah ', 'You are ')[L] + PERSONA[role][L] + '.'), sec(H.c, ctx.join(' ')), sec(H.t, need), sec(H.f, fm.join(' ')), sec(H.k, ks.join('\n'))].join('\n\n');
  }
  const ks = tpl.k.concat(K_ALL).map(x => '- ' + fillText(x[L], tpl, vals, L)).concat('- ' + LANGLINE[L]);
  return [sec(H.r, fillText(tpl.r[L], tpl, vals, L)), sec(H.c, fillText(tpl.c[L], tpl, vals, L)), sec(H.t, fillText(tpl.t[L], tpl, vals, L)), sec(H.f, fillText(tpl.fm[L], tpl, vals, L)), sec(H.k, ks.join('\n'))].join('\n\n');
}

/* ---------- Keadaan & DOM ---------- */
const S = { ui: store.ui === 'en' ? 'en' : 'ms', out: store.out === 'en' || store.out === 'ms' ? store.out : null, role: 'semua', mode: 'tpl', q: '', tpl: null, vals: {}, tab: 'fav' };
if (!S.out) S.out = S.ui;
const L = () => S.ui;
const getTpl = id => id === 'free' ? FREE : TPL.find(t => t.id === id);
const el = { grid: $('#grid'), none: $('#none'), roles: $('#roles'), note: $('#roleNote'), q: $('#q'), vTpl: $('#v-tpl'), vFree: $('#v-free'), vEd: $('#v-ed'), fields: $('#fields'), out: $('#out'), edTitle: $('#edTitle'), edDesc: $('#edDesc'), freeText: $('#freeText'), outLang: $('#outLang'), list: $('#list'), toast: $('#toast'), fav: $('#btnFav') };

function curText() { return S.tpl ? build(S.tpl, S.vals, S.out, S.role === 'semua' || S.tpl.role === 'semua' ? S.role : S.tpl.role) : ''; }
function roleFor() { return S.tpl && !S.tpl.free ? S.tpl.role : S.role; }

function applyUI() {
  const l = L();
  document.documentElement.lang = l === 'ms' ? 'ms' : 'en';
  document.title = U.title[l];
  $$('[data-i]').forEach(n => { const k = n.dataset.i; if (U[k]) n.innerHTML = U[k][l]; });
  $$('[data-ip]').forEach(n => { n.placeholder = U[n.dataset.ip][l]; });
  $$('[data-ia]').forEach(n => { n.setAttribute('aria-label', U[n.dataset.ia][l]); });
  $$('#uiLang button').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.v === l)));
  $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === S.mode)));
  el.outLang.value = S.out;
  renderRoles(); renderGrid(); renderStore();
  if (S.tpl) { renderEditorHead(); renderFields(true); renderOut(); }
}
function renderRoles() {
  el.roles.innerHTML = ['semua'].concat(ROLES).map(r => '<button type="button" data-r="' + r + '" aria-pressed="' + (S.role === r) + '">' + esc(U['r_' + r][L()]) + '</button>').join('');
  el.note.hidden = S.role !== 'murid';
}
function renderGrid() {
  const l = L(), q = S.q.trim().toLowerCase();
  const list = TPL.filter(t => (S.role === 'semua' || t.role === S.role) && (!q || [t.title.ms, t.title.en, t.desc.ms, t.desc.en, U['r_' + t.role].ms, U['r_' + t.role].en].join(' ').toLowerCase().includes(q)));
  el.grid.innerHTML = list.map(t => '<button type="button" class="tpl" data-id="' + t.id + '"><span class="tpl-top"><span class="tpl-ik" aria-hidden="true">' + (IKON[t.id] || '✨') + '</span><span class="tag t-' + t.role + '">' + esc(U['r_' + t.role][l]) + '</span></span><h3>' + esc(t.title[l]) + '</h3><p>' + esc(t.desc[l]) + '</p><span class="go">' + esc(U.use[l]) + '</span></button>').join('');
  el.none.hidden = list.length > 0;
}
function show(v) { el.vTpl.hidden = v !== 'tpl'; el.vFree.hidden = v !== 'free'; el.vEd.hidden = v !== 'ed'; }
function showMode() {
  $$('[data-mode]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.mode === S.mode)));
  S.tpl = null; show(S.mode === 'tpl' ? 'tpl' : 'free');
}
function initVals(t) { const v = {}; t.fields.forEach(fd => { v[fd.id] = fd.type === 'sel' ? (fd.def !== undefined ? fd.def : fd.opts[0][0]) : ''; }); return v; }
function openTpl(id, vals) {
  const t = getTpl(id); if (!t) return;
  S.tpl = t; S.vals = Object.assign(initVals(t), vals || {});
  if (!t.free) S.role = t.role === 'semua' ? S.role : S.role; // peranan tapis dikekalkan
  show('ed'); renderEditorHead(); renderFields(); renderOut();
  window.scrollTo({ top: Math.max(0, el.vEd.getBoundingClientRect().top + window.scrollY - 90), behavior: 'smooth' });
}
function renderEditorHead() {
  const l = L(), t = S.tpl;
  el.edTitle.textContent = t.free ? U.free_qh[l] : t.title[l];
  el.edDesc.textContent = t.free ? U.free_qp[l] : t.desc[l];
  $('#priv').hidden = !(t.role === 'guru' || t.role === 'murid' || t.role === 'ibubapa' || t.free);
}
function renderFields(keepVals) {
  const l = L(), t = S.tpl;
  el.fields.innerHTML = t.fields.map(fd => {
    const id = 'f_' + fd.id, lab = '<label for="' + id + '">' + esc(fd.lbl[l]) + (fd.opt ? ' <span class="op">' + esc(U.opt[l]) + '</span>' : '') + '</label>';
    const v = S.vals[fd.id] || '', ph = fd.ph ? ' placeholder="' + esc(fd.ph[l]) + '"' : '';
    let c;
    if (fd.type === 'sel') c = '<select id="' + id + '" data-f="' + fd.id + '">' + fd.opts.map(o => '<option value="' + esc(o[0]) + '"' + (o[0] === v ? ' selected' : '') + '>' + esc(o[1][l]) + '</option>').join('') + '</select>';
    else if (fd.type === 'area') c = '<textarea id="' + id + '" data-f="' + fd.id + '" rows="' + (fd.rows || 3) + '"' + ph + '>' + esc(v) + '</textarea>';
    else c = '<input type="text" id="' + id + '" data-f="' + fd.id + '" value="' + esc(v) + '"' + ph + '>';
    return '<div class="fld">' + lab + c + '</div>';
  }).join('');
}
function renderOut() {
  const txt = curText();
  el.out.innerHTML = esc(txt).replace(/^## (.*)$/gm, '<span class="h">## $1</span>');
  const on = isFav(txt);
  el.fav.textContent = U[on ? 'fav_on' : 'fav_add'][L()];
  el.fav.setAttribute('aria-pressed', String(on));
}

/* ---------- Salin, buka, kegemaran, sejarah ---------- */
function toast(m) { el.toast.textContent = m; el.toast.classList.add('on'); clearTimeout(toast.t); toast.t = setTimeout(() => el.toast.classList.remove('on'), 2600); }
function fallbackCopy(t) {
  try { const ta = document.createElement('textarea'); ta.value = t; ta.setAttribute('readonly', ''); ta.style.cssText = 'position:fixed;top:0;left:0;opacity:0'; document.body.appendChild(ta); ta.select(); ta.setSelectionRange(0, t.length); const ok = document.execCommand('copy'); ta.remove(); return ok; } catch (e) { return false; }
}
function copyText(t) {
  try { if (navigator.clipboard && window.isSecureContext) return navigator.clipboard.writeText(t).then(() => true, () => fallbackCopy(t)); } catch (e) {}
  return Promise.resolve(fallbackCopy(t));
}
function snapshot() {
  const t = S.tpl, text = curText();
  return { t: Date.now(), id: t.id, vals: Object.assign({}, S.vals), out: S.out, role: S.role, text };
}
function addHist() {
  const sn = snapshot();
  store.hist = [sn].concat(store.hist.filter(h => h.text !== sn.text)).slice(0, 10);
  persist(); renderStore();
}
function isFav(text) { return store.fav.some(x => x.text === text); }
function toggleFav() {
  const sn = snapshot();
  if (isFav(sn.text)) store.fav = store.fav.filter(x => x.text !== sn.text);
  else store.fav = [sn].concat(store.fav).slice(0, 30);
  persist(); renderOut(); renderStore();
}
function doCopy() { const text = curText(); copyText(text).then(ok => toast(ok ? U.toast_copy[L()] : U.toast_fail[L()])); addHist(); }
function openAI(url) {
  const text = curText(), p = copyText(text), w = window.open(url, '_blank', 'noopener');
  p.then(ok => toast(!ok ? U.toast_fail[L()] : (w === null ? U.toast_pop[L()] : U.toast_open[L()])));
  addHist();
}
function itemTitle(it) { const t = getTpl(it.id); return t ? t.title[L()] : U.free_title[L()]; }
const IKON = {rph:'📝',pak21:'🧩',lembaran:'📄',aras:'❓',skema:'✅',rapor:'💬',surat:'✉️',minit:'🗒️',kertas:'📋',opr:'📊',ucapan:'🎤',ulangkaji:'📚',suratguru:'💌',jadualrumah:'🗓️',nota:'🗂️',latihan:'✏️',terangkan:'💡'};
function renderStore() {
  const sw = document.querySelector('.store'); if (sw) sw.hidden = !store.fav.length && !store.hist.length;
  const l = L(), arr = S.tab === 'fav' ? store.fav : store.hist;
  $$('[data-tab]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.tab === S.tab)));
  if (!arr.length) { el.list.innerHTML = '<p class="kosong">' + esc(U[S.tab === 'fav' ? 'empty_fav' : 'empty_hist'][l]) + '</p>'; return; }
  const loc = l === 'ms' ? 'ms-MY' : 'en-GB';
  el.list.innerHTML = arr.map((it, i) => {
    let d = ''; try { d = new Date(it.t).toLocaleDateString(loc, { day: 'numeric', month: 'short' }); } catch (e) {}
    const snip = (it.text || '').replace(/^## .*\n/gm, '').replace(/\s+/g, ' ').slice(0, 140);
    return '<div class="item"><div><b>' + esc(itemTitle(it)) + ' <span class="tag" style="margin-left:6px">' + esc((it.out || 'ms').toUpperCase()) + '</span></b><small>' + esc(d + ' · ' + snip) + '</small></div><div class="ib"><button type="button" data-a="copy" data-i="' + i + '">' + esc(U.it_copy[l]) + '</button><button type="button" data-a="open" data-i="' + i + '">' + esc(U.it_open[l]) + '</button><button type="button" data-a="del" data-i="' + i + '" aria-label="' + esc(U.it_del[l]) + '">✕</button></div></div>';
  }).join('') + '<button type="button" class="padam-semua" data-a="clear">' + esc(U.clear[l]) + '</button>';
}

/* ---------- Acara ---------- */
document.addEventListener('click', e => {
  const b = e.target.closest('button,a'); if (!b) return;
  if (b.dataset.v && b.closest('#uiLang')) { S.ui = b.dataset.v; store.ui = S.ui; persist(); applyUI(); return; }
  if (b.dataset.mode) { S.mode = b.dataset.mode; showMode(); return; }
  if (b.dataset.r) { S.role = b.dataset.r; renderRoles(); renderGrid(); if (S.tpl) renderOut(); return; }
  if (b.classList.contains('tpl')) { openTpl(b.dataset.id); return; }
  if (b.id === 'back') { const free = S.tpl && S.tpl.free; S.tpl = null; show(free ? 'free' : 'tpl'); return; }
  if (b.id === 'freeGo') { const v = el.freeText.value.trim(); if (!v) { el.freeText.focus(); return; } openTpl('free', { need: v }); return; }
  if (b.id === 'btnCopy') { doCopy(); return; }
  if (b.id === 'btnFav') { toggleFav(); return; }
  if (b.dataset.ai) { openAI(b.dataset.ai); return; }
  if (b.dataset.tab) { S.tab = b.dataset.tab; renderStore(); return; }
  if (b.dataset.a) {
    const arr = S.tab === 'fav' ? store.fav : store.hist, it = arr[+b.dataset.i];
    if (b.dataset.a === 'clear') { if (S.tab === 'fav') store.fav = []; else store.hist = []; persist(); renderStore(); renderOut(); return; }
    if (!it) return;
    if (b.dataset.a === 'copy') { copyText(it.text).then(ok => toast(ok ? U.toast_copy[L()] : U.toast_fail[L()])); return; }
    if (b.dataset.a === 'del') { arr.splice(+b.dataset.i, 1); persist(); renderStore(); if (S.tpl) renderOut(); return; }
    if (b.dataset.a === 'open') {
      S.out = it.out === 'en' ? 'en' : 'ms'; el.outLang.value = S.out;
      if (it.role && ROLES.concat('semua').includes(it.role)) { S.role = it.role; renderRoles(); renderGrid(); }
      if (it.id === 'free') { S.mode = 'free'; $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.mode === 'free'))); el.freeText.value = (it.vals && it.vals.need) || ''; }
      else { S.mode = 'tpl'; $$('[data-mode]').forEach(x => x.setAttribute('aria-pressed', String(x.dataset.mode === 'tpl'))); }
      if (getTpl(it.id)) openTpl(it.id, it.vals); else { copyText(it.text).then(() => toast(U.toast_copy[L()])); }
    }
  }
});
el.fields.addEventListener('input', e => { const k = e.target.dataset.f; if (k) { S.vals[k] = e.target.value; renderOut(); } });
el.fields.addEventListener('change', e => { const k = e.target.dataset.f; if (k) { S.vals[k] = e.target.value; renderOut(); } });
el.q.addEventListener('input', () => { S.q = el.q.value; renderGrid(); });
el.outLang.addEventListener('change', () => { S.out = el.outLang.value; store.out = S.out; persist(); if (S.tpl) renderOut(); });

applyUI(); showMode();
})();
