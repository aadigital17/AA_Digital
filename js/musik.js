/* bungsaini.digital v2.9 — daftar musik latar: muat, cari, dengarkan, saran per acara & tema. */
(function () {
  'use strict';
  const T = window.TSD, esc = T.esc, M = window.TSDMusik = { semua: [] };
  // Lagu yang paling pas untuk tiap tema (nomor tema → id lagu, urut dari yang paling cocok)
  const TEMA = {
    kon: {
      1: 'menuju-rumah langkah-berdua senja-berdua', 2: 'langkah-berdua raih-mimpi langkah-maju', 3: 'lofi-kopi lofi-bintang langkah-berdua', 4: 'karpet-merah simfoni-malam gala-orkestra', 5: 'jazz-malam bossa-malam cinta-pertama', 6: 'pesta-tahun-baru semangat-juang juara-lapangan',
      7: 'surat-untukmu cinta-pertama waltz-lentera', 8: 'ukulele-ceria kartu-pos langkah-berdua', 9: 'pasir-putih senja-berdua bossa-malam', 10: 'campursari-tresna gamelan-pelaminan keroncong-kenangan', 11: 'lilin-malam nur-malam langit-tenang', 12: 'kecapi-pagi degung-priangan menuju-rumah', 13: 'balon-udara happy-birthday ukulele-ceria', 14: 'putri-duyung selam-samudra awan-kecil',
      15: 'canon-in-d biola-senja cinta-pertama', 16: 'ketawang-asmara gamelan-pelaminan campursari-tresna', 17: 'kecapi-pagi degung-priangan jaipong-gembira', 18: 'saluang-malam talempong-ranah gamad-pesisir', 19: 'kecapi-bugis losari-senja pesisir-mandar', 20: 'gambang-betawi stambul-ceria keroncong-kenangan', 21: 'rindik-ubud gending-dewata tari-kembang', 22: 'hasapi-toba gondang-sukacita sulim-samosir', 23: 'senyum-pagi langkah-berdua doa-pagi', 24: 'waltz-kelopak waltz-lentera cinta-pertama', 25: 'mimpi-awan awan-kecil bintang-mungil nina-bobo-brahms', 26: 'barakah-cinta hadrah-bahagia fajar-berkah',
      27: 'talempong-ranah gamad-pesisir saluang-malam', 28: 'gamelan-pelaminan ketawang-asmara campursari-ceria', 29: 'gending-dewata tari-kembang rindik-ubud', 30: 'bambu-toraja kecapi-bugis alun-damai', 31: 'gondang-sukacita sulim-samosir hasapi-toba', 32: 'gambang-betawi stambul-ceria keroncong-senja', 33: 'sungai-musi zapin-melayu', 34: 'gambus-senja rindu-madinah hadrah-bahagia nur-malam', 35: 'gamelan-pelaminan gender-sore ketawang-asmara', 36: 'degung-priangan kecapi-pagi', 37: 'ketawang-asmara gamelan-pelaminan lancaran-kinasih', 38: 'gamad-pesisir talempong-ranah zapin-melayu', 39: 'sasando-rote alun-damai', 40: 'sape-borneo', 41: 'zapin-melayu sungai-musi', 42: 'cendrawasih-pagi danau-sentani tifa-yospan',
      43: 'tenang-fokus pagi-produktif langkah-maju', 44: 'pagi-produktif ide-segar langkah-maju', 45: 'simfoni-malam gala-orkestra swing-kota karpet-merah', 46: 'sirkuit panggung-ide langkah-maju', 47: 'grand-opening gerak-bersama langkah-maju', 48: 'ide-segar pagi-produktif ukulele-ceria',
      49: 'regu-siaga marching-boneka', 50: 'misi-antariksa robot-kecil', 51: 'selam-samudra putri-duyung', 52: 'lembah-dino kebun-ceria', 53: 'jejak-safari kebun-ceria', 54: 'istana-peri taman-rahasia', 55: 'kereta-ceria marching-boneka', 56: 'pasar-malam balon-udara can-can',
      57: 'waltz-lentera waltz-kelopak canon-in-d', 58: 'jazz-malam bossa-malam waltz-lentera', 59: 'menuju-rumah langkah-berdua doa-pagi', 60: 'nur-malam barakah-cinta gambus-senja', 61: 'senja-berdua pasir-putih langkah-berdua', 62: 'malam-kudus the-first-noel jesu-joy amazing-grace',
      63: 'balon-udara ukulele-ceria marching-boneka', 64: 'robot-kecil kebun-ceria senyum-pagi', 65: 'ukulele-ceria pasir-putih balon-udara', 66: 'lofi-kopi alun-damai awan-kecil', 67: 'regu-siaga lembah-dino istana-peri', 68: 'misi-antariksa robot-kecil balon-udara',
      69: 'regu-siaga semangat-juang marching-boneka', 70: 'kebun-ceria senyum-pagi regu-siaga', 71: 'campursari-ceria regu-siaga semangat-juang', 72: 'misi-antariksa regu-siaga lofi-bintang', 73: 'robot-kecil sirkuit regu-siaga', 74: 'jejak-safari regu-siaga kebun-ceria',
      75: 'gamelan-pelaminan campursari-ceria ketawang-asmara', 76: 'degung-priangan jaipong-gembira kecapi-pagi', 77: 'gending-dewata tari-kembang rindik-ubud', 78: 'talempong-ranah gamad-pesisir saluang-malam', 79: 'gondang-sukacita hasapi-toba sulim-samosir', 80: 'zapin-melayu marawis-ceria gambus-senja', 81: 'losari-senja gendang-makassar pesisir-mandar', 82: 'sape-borneo', 83: 'zapin-melayu rebana-raya gambus-senja', 84: 'rebana-raya alun-damai', 85: 'sasando-rote alun-damai', 86: 'katreji-ambon totobuang-ceria', 87: 'tifa-yospan cendrawasih-pagi danau-sentani', 88: 'keroncong-senja kolintang-minahasa langkah-berdua',
      89: 'jazz-malam langkah-berdua menuju-rumah', 90: 'waltz-kelopak taman-rahasia doa-pagi', 91: 'surat-untukmu cinta-pertama waltz-kelopak', 92: 'swing-kota pesta-tahun-baru bossa-malam', 93: 'kartu-pos ukulele-ceria menuju-rumah', 94: 'langkah-berdua sakura-sakura lofi-bintang', 95: 'istana-peri taman-rahasia mimpi-awan', 96: 'lofi-bintang langit-tenang misi-antariksa', 97: 'happy-birthday balon-udara ukulele-ceria', 98: 'lebaran-tiba imlek-ceria pesta-tahun-baru'
    },
    sig: { 1: 'gamelan-pelaminan ketawang-asmara gender-sore', 2: 'janji-suci cahaya-matamu canon-in-d', 3: 'waltz-lentera detik-berdua cinta-pertama', 4: 'cinta-pertama surat-untukmu canon-in-d', 5: 'bridal-chorus janji-di-altar canon-in-d', 6: 'sape-borneo cendrawasih-pagi senja-berdua', 7: 'senja-berdua biola-senja cinta-pertama', 8: 'gending-dewata rindik-ubud tari-kembang', 9: 'rindu-madinah nur-malam barakah-cinta', 10: 'malam-kudus hark-the-herald joy-to-the-world', 11: 'pesta-tahun-baru panggung-ide sirkuit', 12: 'ukulele-ceria kebun-ceria happy-birthday', 13: 'waltz-kelopak taman-rahasia cinta-pertama', 14: 'sakura-sakura musim-semi waltz-kelopak', 15: 'kebun-ceria morning-mood senyum-pagi', 16: 'cahaya-matamu waltz-kelopak surat-untukmu', 17: 'kotak-musik waltz-lentera minuet-in-g', 18: 'kebun-ceria ukulele-ceria balon-udara', 19: 'awan-kecil lofi-bintang mimpi-awan', 20: 'ukulele-ceria kebun-ceria marching-boneka', 21: 'gamelan-pelaminan campursari-tresna lancaran-kinasih', 22: 'istana-peri mimpi-awan kotak-musik', 23: 'sungai-bulan danau-angsa biola-senja', 24: 'oud-malam gambus-senja barakah-cinta' },
    KADO: { 1: 'kotak-musik minuet-in-g fur-elise', 2: 'pasar-malam can-can ukulele-ceria', 3: 'kotak-musik mimpi-awan awan-kecil', 4: 'lofi-hujan lofi-bintang awan-kecil', 5: 'happy-birthday balon-udara ukulele-ceria', 6: 'misi-antariksa robot-kecil', 7: 'cinta-pertama surat-untukmu waltz-lentera', 8: 'regu-siaga jejak-safari marching-boneka', 9: 'pasar-malam ide-segar robot-kecil', 10: 'istana-peri taman-rahasia kotak-musik', 11: 'robot-kecil marching-boneka balon-udara', 12: 'regu-siaga misi-antariksa semangat-juang', 13: 'gamelan-pelaminan campursari-ceria gending-dewata', 14: 'lofi-kopi swing-kota kartu-pos', 15: 'surat-untukmu waltz-kelopak cinta-pertama', 16: 'swing-kota jazz-malam menuju-rumah', 17: 'kartu-pos senyum-pagi kebun-ceria', 18: 'lofi-bintang detik-berdua langit-tenang', 19: 'ide-segar pasar-malam can-can', 20: 'pesta-tahun-baru waltz-lentera auld-lang-syne', 21: 'minuet-in-g jesu-joy simfoni-malam', 22: 'rindu-pulang menuju-rumah kotak-musik',
      23: 'robot-kecil balon-udara ukulele-ceria', 24: 'lofi-kopi alun-damai awan-kecil', 25: 'regu-siaga semangat-juang marching-boneka', 26: 'ide-segar regu-siaga swing-kota', 27: 'ketawang-asmara gamelan-pelaminan degung-priangan', 28: 'keroncong-senja kecapi-pagi gender-sore', 29: 'kartu-pos lofi-kopi senja-berdua', 30: 'pesta-tahun-baru ukulele-ceria ide-segar', 31: 'surat-untukmu cinta-pertama waltz-kelopak', 32: 'alun-damai senyum-pagi rindu-pulang', 33: 'langkah-maju swing-kota jazz-malam', 34: 'detik-berdua prelude-in-c cinta-pertama', 35: 'rindu-pulang kasih-setia menuju-rumah', 36: 'kebun-ceria senyum-pagi taman-rahasia', 37: 'lofi-bintang cahaya-matamu waltz-lentera', 38: 'lofi-bintang misi-antariksa langit-tenang', 39: 'marching-boneka juara-lapangan semangat-juang', 40: 'swing-kota ide-segar lofi-kopi', 41: 'lebaran-tiba imlek-ceria joy-to-the-world pesta-tahun-baru', 42: 'happy-birthday balon-udara ukulele-ceria', 43: 'langkah-maju gerak-bersama juara-lapangan', 44: 'jesu-joy tenang-fokus simfoni-malam' },
    KALENDER: { 1: 'lofi-kopi kartu-pos langkah-berdua', 2: 'alun-damai kebun-ceria awan-kecil', 3: 'kereta-ceria marching-boneka ukulele-ceria', 4: 'lofi-bintang waltz-lentera misi-antariksa', 5: 'jejak-safari regu-siaga kebun-ceria', 6: 'kotak-musik kartu-pos lofi-hujan', 7: 'kebun-ceria senyum-pagi balon-udara', 8: 'regu-siaga semangat-juang marching-boneka', 9: 'keroncong-senja degung-priangan campursari-ceria', 10: 'gender-sore kecapi-pagi keroncong-kenangan', 11: 'waltz-kelopak musim-semi morning-mood', 12: 'taman-rahasia alun-damai senyum-pagi', 13: 'pagi-produktif langkah-maju ide-segar', 14: 'ide-segar pagi-produktif ukulele-ceria', 15: 'lofi-kopi swing-kota kartu-pos', 16: 'robot-kecil lofi-bintang pasar-malam', 17: 'langit-tenang lofi-bintang prelude-in-c', 18: 'misi-antariksa raih-mimpi lofi-bintang', 19: 'menuju-rumah pasir-putih kartu-pos', 20: 'jejak-safari kebun-ceria regu-siaga', 21: 'tenang-fokus pagi-produktif lofi-kopi', 22: 'langkah-maju kartu-pos senyum-pagi', 23: 'menuju-rumah ukulele-ceria senyum-pagi', 24: 'nur-malam jalan-cahaya rindu-madinah' },
    tema: { klasik: 'cinta-pertama surat-untukmu canon-in-d', islami: 'barakah-cinta nur-malam hadrah-bahagia', nusantara: 'gamelan-pelaminan degung-priangan keroncong-kenangan', bunga: 'waltz-kelopak waltz-lentera cinta-pertama', anak: 'balon-udara ukulele-ceria happy-birthday', modern: 'langkah-berdua menuju-rumah lofi-kopi', sport: 'juara-lapangan semangat-juang', kantor: 'langkah-maju gerak-bersama tenang-fokus', sekolah: 'langkah-toga mars-kelulusan raih-mimpi', perayaan: 'jingle-bells the-first-noel joy-to-the-world' }
  };
  // Beberapa acara punya lagu wajib yang selalu diutamakan
  const ACARA = { ultah: 'happy-birthday', wisuda: 'mars-kelulusan langkah-toga', natal: 'malam-kudus jingle-bells the-first-noel', tahunbaru: 'pesta-tahun-baru auld-lang-syne', tahlilan: 'mengenang doa-pagi pelita-hati', olahraga: 'semangat-juang juara-lapangan', juara: 'semangat-juang mars-kelulusan', lebaran: 'lebaran-tiba hadrah-bahagia gambus-senja', ramadhan: 'nur-malam hening-sahur gambus-senja', halalbihalal: 'lebaran-tiba hadrah-bahagia', bukber: 'gambus-senja rindu-madinah', aqiqah: 'doa-pagi mimpi-awan awan-kecil', khitanan: 'hadrah-bahagia rebana-raya', baptisan: 'kasih-setia amazing-grace', komuni: 'kasih-setia amazing-grace', peresmian: 'grand-opening gerak-bersama', seminar: 'pagi-produktif ide-segar', gala: 'karpet-merah gala-orkestra', rapattahunan: 'langkah-maju', perpisahan: 'auld-lang-syne largo-dunia-baru', reuni: 'when-the-saints ukulele-ceria', terimakasih: 'kartu-pos surat-untukmu senyum-pagi', semangat: 'semangat-juang raih-mimpi senyum-pagi', maaf: 'surat-untukmu lofi-hujan peluk-hujan', ortu: 'rindu-pulang kasih-setia menuju-rumah', keluarga: 'menuju-rumah kebun-ceria senyum-pagi', target: 'pagi-produktif tenang-fokus langkah-maju', anak: 'balon-udara robot-kecil kebun-ceria', ibadah: 'nur-malam doa-pagi jalan-cahaya', tabungan: 'langkah-maju lofi-kopi kartu-pos' };

  const JENIS = { 'Pernikahan & Romantis': 'pernikahan pertunangan pemberkatan anniversary', 'Piano & Biola': 'pertunangan anniversary', 'Islami': 'khitanan halalbihalal bukber ramadhan lebaran', 'Jawa, Sunda & Bali': 'tedaksiten mepandes', 'Anak & Ulang Tahun': 'ultah', 'Bayi & Lembut': 'aqiqah tigabulanan baptisan', 'Kantor & Seminar': 'seminar peresmian rapattahunan target', 'Gala & Malam Penghargaan': 'gala', 'Wisuda & Prestasi': 'wisuda olahraga juara', 'Natal & Tahun Baru': 'natal tahunbaru', 'Teduh & Doa': 'tahlilan komuni melaspas', 'Kado & Kalender': 'harih umum terimakasih maaf ortu tabungan keluarga' };

  M.muat = () => M._p || (M._p = fetch('assets/music/list.json?v=22').then(r => r.ok ? r.json() : []).then(l => (M.semua = (Array.isArray(l) ? l : []).filter(m => m && m.id && m.judul))).catch(() => { M._p = null; return []; }));
  M.cari = id => M.semua.find(m => m.id === id);
  M.untukLini = lini => M.semua.filter(m => !lini || !m.lini || [].concat(m.lini).indexOf(lini) > -1);
  M.menit = d => d ? Math.floor(d / 60) + ':' + String(Math.round(d % 60)).padStart(2, '0') : '';
  M.saran = function (kode, kat, n) {
    const f = typeof kode === 'string' ? (window.Engine ? Engine.parse(kode) : null) : kode, lini = (f && f.lini) || 'UNDANGAN';
    const jajar = f ? (f.kon ? (f.K === 98 ? ['lebaran-tiba hadrah-bahagia rebana-raya', 'imlek-ceria lentera-merah mo-li-hua', 'pesta-tahun-baru semangat-juang auld-lang-syne'][f.V - 1] : TEMA.kon[f.K]) : f.sig ? TEMA.sig[f.S] : f.sp ? TEMA[lini][f.X] : TEMA.tema[f.tema]) : '', tm = String(jajar || '').split(' '), ac = String(ACARA[kat] || '').split(' ');
    const agama = window.Engine && f ? Engine.agamaDari(kat, f) : '', kuat = f && (f.kon || f.sig || f.sp) ? 5 : 3;
    const skor = M.untukLini(lini).map((m, i) => {
      const k = m.kategori || [], cocok = !kat || k.indexOf(kat) > -1; let s = cocok ? 3 : 0;
      const a = tm.indexOf(m.id), b = ac.indexOf(m.id);
      if (a > -1) s += kuat - a * .6; if (b > -1) s += 3.4 - b * .4;
      if (cocok && kat && String(JENIS[m.sub] || '').split(' ').indexOf(kat) > -1) s += 1;
      if (agama === 'islami' && m.sub === 'Islami') s += 1.5; if (agama !== 'islami' && m.sub === 'Islami' && a < 0 && b < 0) s -= 2;
      if (f && f.ku && f.X === 41 && a > -1) s += a === f.V - 1 ? 6 : -4;
      if (kat === 'tahlilan' && b < 0) s -= 6; if (kat === 'natal' && m.sub === 'Natal & Tahun Baru') s += 1;
      return { m, s, i };
    }).filter(x => x.s >= 3).sort((x, y) => y.s - x.s || x.i - y.i);
    return skor.slice(0, n || 5).map(x => x.m);
  };

  // ---------- Pemutar tunggal ----------
  let au = null, kini = '';
  const tanda = () => {
    const main = !!(au && !au.paused);
    document.querySelectorAll('[data-dengar]').forEach(b => { const s = main && b.dataset.dengar === kini; b.classList.toggle('main', s); b.setAttribute('aria-pressed', s); b.setAttribute('aria-label', (s ? 'Hentikan ' : 'Dengarkan ') + (b.dataset.judul || 'lagu')); });
  };
  M.henti = () => { if (au) au.pause(); tanda(); };
  M.putar = function (id) {
    if (!id) return;
    if (!au) {
      au = new Audio(); au.preload = 'none';
      ['play', 'pause', 'ended'].forEach(e => au.addEventListener(e, tanda));
      au.addEventListener('timeupdate', () => document.querySelectorAll('[data-dengar].main').forEach(b => b.style.setProperty('--maju', (au.duration ? au.currentTime / au.duration * 100 : 0) + '%')));
      au.addEventListener('error', () => { if (au.getAttribute('src')) T.toast('Lagu belum bisa diputar. Periksa koneksi lalu coba lagi.', 'err'); tanda(); });
    }
    if (kini === id && !au.paused) return M.henti();
    document.querySelectorAll('audio').forEach(a => a.pause());
    if (kini !== id) { kini = id; au.src = /^(https?:|data:|blob:)/.test(id) ? id : 'assets/music/' + id + '.mp3'; }
    au.play().catch(() => {}); tanda();
  };
  document.addEventListener('click', e => { const b = e.target.closest('[data-dengar]'); if (b) { e.preventDefault(); e.stopPropagation(); M.putar(b.dataset.dengar); } }, true);
  addEventListener('hashchange', M.henti);
  document.addEventListener('visibilitychange', () => { if (document.hidden) M.henti(); });

  M.tombol = m => '<button type="button" class="ms-putar" data-dengar="' + esc(m.id) + '" data-judul="' + esc(m.judul) + '" aria-label="Dengarkan ' + esc(m.judul) + '" aria-pressed="false"><svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true"><path class="a" d="M8 5v14l11-7z"/><path class="b" d="M7 5h4v14H7zM13 5h4v14h-4z"/></svg></button>';
  M.baris = (m, o) => '<li class="ms-lagu' + (o.dipilih === m.id ? ' dipilih' : '') + '">' + M.tombol(m) + '<div><b>' + esc(m.judul) + '</b><small>' + esc([m.artis && m.artis !== 'bungsaini.digital' ? m.artis.replace(' · aransemen bungsaini.digital', '') : '', m.sub, M.menit(m.dur)].filter(Boolean).join(' · ')) + '</small></div>' +
    (o.pilih ? '<button type="button" class="btn kecil ' + (o.dipilih === m.id ? 'garis' : 'utama') + '" data-pakailagu="' + esc(m.id) + '">' + (o.dipilih === m.id ? '✓ Dipakai' : 'Pakai') + '</button>' : '<span class="ms-mood">' + (m.mood || []).map(x => '<i>' + esc(x) + '</i>').join('') + '</span>') + '</li>';

  /** Pasang daftar lagu ke elemen. o: { lini, kode, kategori, dipilih, pilih(id), semuaKategori } */
  M.pasang = async function (el, o) {
    o = o || {}; el.innerHTML = T.skeleton ? T.skeleton(4, 'baris') : '';
    await M.muat();
    const isi = M.untukLini(o.lini), st = { q: '', sub: o.kode || o.kategori ? '__saran' : '', acara: '' };
    if (!isi.length) { el.innerHTML = '<div class="kosong-box"><p>Daftar lagu belum bisa dimuat. Periksa koneksi lalu buka lagi.</p></div>'; return; }
    const saran = o.kode || o.kategori ? M.saran(o.kode || { lini: o.lini }, o.kategori, 8) : [];
    if (!saran.length) st.sub = '';
    const sub = isi.reduce((a, m) => a.indexOf(m.sub) < 0 ? a.concat(m.sub) : a, []);
    const acara = o.acara || [];
    el.innerHTML = '<div class="ms-alat"><label class="cari"><span class="sr">Cari lagu</span>' + T.ikon('search', 18) + '<input type="search" placeholder="Cari judul, suasana, atau acara…" autocomplete="off"></label>' +
      (acara.length ? '<label class="ms-acara"><span class="sr">Untuk acara</span><select><option value="">Semua acara</option>' + acara.map(k => '<option value="' + esc(k.id) + '">' + esc(k.nama) + '</option>').join('') + '</select></label>' : '') + '</div>' +
      '<div class="chips ms-chip" role="group" aria-label="Jenis lagu"></div><p class="mut kecil ms-jumlah" aria-live="polite"></p><ul class="ms-daftar"></ul>';
    const chip = el.querySelector('.ms-chip'), ul = el.querySelector('.ms-daftar');
    const gambar = () => {
      chip.innerHTML = (saran.length ? [['__saran', '✨ Cocok untukmu']] : []).concat([['', 'Semua (' + isi.length + ')']], sub.map(s => [s, s])).map(c => '<button type="button" class="chip ' + (st.sub === c[0] ? 'aktif' : '') + '" data-sub="' + esc(c[0]) + '" aria-pressed="' + (st.sub === c[0]) + '">' + esc(c[1]) + '</button>').join('');
      const q = st.q.toLowerCase().split(/\s+/).filter(Boolean);
      let L = st.sub === '__saran' && !q.length ? saran : isi.filter(m => q.length || !st.sub || st.sub === '__saran' || m.sub === st.sub);
      if (st.acara) { const cocok = M.saran({ lini: o.lini || 'UNDANGAN' }, st.acara, 99), ada = L.filter(m => (m.kategori || []).indexOf(st.acara) > -1); L = ada.sort((a, b) => (cocok.indexOf(a) + 1 || 99) - (cocok.indexOf(b) + 1 || 99)); }
      if (q.length) L = L.filter(m => { const t = [m.judul, m.artis, m.sub, (m.mood || []).join(' '), (m.kategori || []).join(' ')].join(' ').toLowerCase(); return q.every(w => t.indexOf(w) > -1); });
      el.querySelector('.ms-jumlah').textContent = L.length + ' lagu' + (st.sub === '__saran' && !q.length ? ' yang paling pas dengan tema dan acaramu' : '');
      ul.innerHTML = L.length ? L.map(m => M.baris(m, o)).join('') : '<li class="ms-kosong">Tidak ada lagu yang cocok. Coba kata lain atau pilih Semua.</li>';
      tanda();
    };
    chip.onclick = e => { const b = e.target.closest('[data-sub]'); if (b) { st.sub = b.dataset.sub; gambar(); } };
    el.querySelector('input').oninput = T.debounce(e => { st.q = e.target.value.trim(); gambar(); }, 180);
    const sel = el.querySelector('.ms-acara select'); if (sel) sel.onchange = () => { st.acara = sel.value; gambar(); };
    if (o.pilih) ul.onclick = e => { const b = e.target.closest('[data-pakailagu]'); if (b) { o.dipilih = b.dataset.pakailagu; o.pilih(b.dataset.pakailagu); } };
    gambar();
  };
  /** Jendela pilih lagu. Mengembalikan id lagu, '' (tanpa musik), atau null (batal). */
  M.pilih = o => T.modal({
    judul: 'Pilih musik latar', lebar: 'lebar', isi: '<div class="ms-kotak"></div>', tombol: [{ teks: 'Tanpa musik', kelas: 'garis', nilai: '' }, { teks: 'Tutup', kelas: 'garis', nilai: null }],
    onBuka: (el, tutup) => M.pasang(el.querySelector('.ms-kotak'), Object.assign({}, o, { pilih: tutup }))
  }).then(v => { M.henti(); return v; });
})();
