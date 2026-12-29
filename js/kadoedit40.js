/**
 * kadoedit40.js — Bagian editor Kado Spesial (v4.0): konsep siap pakai, 4 cara membuka, dan permainan di dalam kado.
 *   const KE = TSDKadoEdit(alat)  → KE.form() · KE.klik(e) · KE.ubah(e) · KE.baru(path) · KE.siap() · KE.gabung(kunciServer)
 */
window.TSDKadoEdit = function (A) {
  'use strict';
  const { st, T, fld, kotak, fotoSatu, fitur, bisaEdit, gambarForm, kotor, dis } = A, KN = window.TSDKunci, MN = window.TSDMain40, KS = window.TSDKonsep, esc = T.esc || MN.esc;
  const IK = { langsung: '🎁', tanya: '💬', misteri: '🔐', game: '🎮' }, GRUP = { kartu: '💌', kejutan: '🎉', game: '🎮', cerita: '📖', waktu: '🗓️', janji: '🎟️' };
  let buka = 0;
  const maks = () => { const f = fitur(); return +f.main || (f.musik_sendiri ? 10 : f.voice || f.video ? 5 : 2); }, D = () => st.data, idBaru = () => 'l' + Math.random().toString(36).slice(2, 7);
  const LANGKAH = t => ({ id: idBaru(), t: '', tipe: t || 'teks', jawab: '', opsi: ['', '', '', ''], benar: '', p: '', foto: '' });
  function siap() {
    const d = D(); if (!Array.isArray(d.main)) d.main = []; let k = d.kunci; if (!k || typeof k !== 'object') k = d.kunci = {};
    if (!Array.isArray(k.langkah)) k.langkah = []; if (!Array.isArray(k.semangat)) k.semangat = []; if (!k.game || typeof k.game !== 'object') k.game = {}; k.game = Object.assign({ j: 'puzzle', kata: '', petunjuk: '', foto: '', bentuk: 'hati', sulit: 'mudah' }, k.game); k.langkah.forEach(x => { if (!x.id) x.id = idBaru(); if (x.tipe === 'pilih') { x.opsi = (x.opsi || []).concat(['', '', '', '']).slice(0, 4); } });
    // kado lama: satu pertanyaan kunci dipindah menjadi langkah pertama hanya bila jawabannya diisi ulang; selain itu tetap berlaku apa adanya
    if (!k.mode) k.mode = k.tanya ? 'tanya' : 'langsung'; if (k.bantu === undefined || k.bantu === '') k.bantu = 2; if (k.lewati === undefined) k.lewati = true;
    if (d.konsep && !d.main.length && !d.konsepPakai && KS && KS.cari(d.konsep)) terapkan(d.konsep, true);
  }
  function terapkan(id, senyap) {
    const p = KS.siapkan(id, maks()); if (!p) return; const d = D(); d.konsep = id; d.konsepPakai = 1; d.main = p.main; if (fitur().kunci !== false) d.kunci = Object.assign({ tanya: '', ada: false }, p.kunci); if (!d.musik || !senyap) d.musik = p.musik; buka = 0;
    if (!senyap) { gambarForm(); kotor(); T.toast('Konsep “' + KS.cari(id).n + '” terpasang. Sekarang ganti isinya dengan cerita kalian.', 'ok'); } else setTimeout(kotor, 300);
  }
  // ---------------- tampilan
  const btn = (attr, isi, k) => bisaEdit() ? '<button type="button" class="btn kecil ' + (k || 'garis') + '" ' + attr + '>' + isi + '</button>' : '';
  function langkahHtml(x, i) {
    const p = 'd.kunci.langkah.' + i, ada = x.ada && !x.jawab, tp = x.tipe || 'teks', K = D().kunci.langkah.length;
    let isi = fld(p + '.tipe', 'Bentuk jawaban', { tipe: 'select', lebar: 'setengah', opsi: Object.keys(KN.TIPE).map(k => [k, KN.TIPE[k]]) }) + fld(p + '.t', tp === 'sandi' ? 'Kalimat pengantar' : 'Pertanyaan ' + (K > 1 ? i + 1 : ''), { maks: 240, ph: { teks: 'Di mana kita pertama makan bakso bareng?', pilih: 'Minuman yang selalu kupesan?', angka: 'Tanggal dan bulan kita jadian?', sandi: 'Pesan ini diacak. Pecahkan!' }[tp] });
    if (tp === 'pilih') isi += '<fieldset class="ke-opsi"><legend>Pilihan jawaban <small>Tandai yang benar</small></legend>' + (x.opsi || ['', '', '', '']).map((o, n) => '<label><input type="radio" name="bn-' + x.id + '" data-kbenar="' + i + '" value="' + n + '"' + (String(x.benar) === String(n) ? ' checked' : '') + dis() + ' aria-label="Jawaban benar nomor ' + (n + 1) + '"><input type="text" data-p="' + p + '.opsi.' + n + '" maxlength="80" value="' + esc(o) + '" placeholder="Pilihan ' + 'ABCD'[n] + '"' + dis() + '></label>').join('') + '</fieldset>';
    else isi += fld(p + '.jawab', { teks: 'Jawaban', angka: 'Kode (3–6 angka)', sandi: 'Tulisan aslinya' }[tp], { lebar: 'setengah', maks: tp === 'angka' ? 6 : 120, ph: ada ? '•••• tersimpan (isi untuk mengganti)' : { teks: 'Bandung / Kota Kembang', angka: '1402', sandi: 'AKU KANGEN' }[tp], bantu: { teks: 'Beberapa jawaban dipisah garis miring. Huruf besar/kecil dan spasi tidak masalah.', angka: 'Muncul sebagai brankas dengan tombol angka.', sandi: 'Hurufnya diacak otomatis, penerima memutar roda sandi.' }[tp] });
    return '<div class="sub-item">' + (bisaEdit() ? '<button type="button" class="ikon-btn hapus-item" data-khapusl="' + i + '" aria-label="Hapus pertanyaan">' + T.ikon('trash', 18) + '</button>' : '') + '<div class="form-grid">' + isi + fld(p + '.p', 'Petunjuk (opsional)', { lebar: 'setengah', maks: 160, ph: 'Ada payung birunya' }) + fotoSatu(p + '.foto', 'Foto petunjuk (opsional)') + '</div></div>';
  }
  const kurang = () => D().kunci.langkah.filter(x => !x.ada && !(x.tipe === 'pilih' ? x.benar !== '' && x.benar !== undefined && (x.opsi || [])[+x.benar] : String(x.jawab || '').trim())).length, teksKurang = () => kurang() + ' pertanyaan belum punya jawaban, jadi belum ikut mengunci kado.';
  const ketik = () => { const e = document.querySelector('.ke-kurang'); if (e) { e.hidden = !kurang(); e.querySelector('span').textContent = teksKurang(); } };
  function kunciHtml() {
    if (fitur().kunci === false) return ''; const k = D().kunci, m = k.mode, multi = m === 'tanya' || m === 'misteri', lama = k.tanya && !k.langkah.length;
    let h = '<div class="ke-mode" role="radiogroup" aria-label="Cara membuka kado">' + Object.keys(KN.MODE).map(x => '<button type="button" role="radio" aria-checked="' + (x === m) + '" class="' + (x === m ? 'on' : '') + '" data-kmode="' + x + '"' + (bisaEdit() ? '' : ' disabled') + '><i aria-hidden="true">' + IK[x] + '</i><b>' + KN.MODE[x][0] + '</b><small>' + KN.MODE[x][1] + '</small></button>').join('') + '</div>';
    if (m !== 'langsung') h += '<div class="form-grid">' + fld('d.kunci.ajak', 'Kalimat ajakan (opsional)', { maks: 140, ph: m === 'misteri' ? 'Detektif, giliranmu.' : 'Cuma kita berdua yang tahu.' }) + '</div>';
    if (multi) {
      if (lama) h += '<div class="info-box">' + T.ikon('info') + '<span>Pertanyaan lama masih berlaku: <b>' + esc(k.tanya) + '</b>. Tambahkan pertanyaan baru bila ingin menggantinya.</span></div>';
      h += k.langkah.map(langkahHtml).join('') + (k.langkah.length < 5 ? '<div class="ke-baris">' + btn('data-ktambahl', T.ikon('plus', 16) + (m === 'misteri' ? ' Tambah petunjuk' : ' Tambah pertanyaan'), k.langkah.length ? 'garis' : 'utama') + (k.langkah.length ? '<small class="mut">Dijawab berurutan, maksimal 5.</small>' : '') + '</div>' : '');
      h += '<div class="info-box peringatan ke-kurang"' + (kurang() ? '' : ' hidden') + '>' + T.ikon('info') + '<span>' + teksKurang() + '</span></div>';
    } else if (m === 'game') {
      const g = k.game; h += '<div class="form-grid">' + fld('d.kunci.game.j', 'Permainan', { tipe: 'select', lebar: 'setengah', opsi: Object.keys(KN.GAME).map(x => [x, KN.GAME[x]]) }) + (g.j === 'titik' ? fld('d.kunci.game.bentuk', 'Bentuk gambar', { tipe: 'select', lebar: 'setengah', opsi: MN.M.titik.f.o[1] }) : g.j === 'kata' ? fld('d.kunci.game.kata', 'Kata rahasia (3–12 huruf)', { lebar: 'setengah', maks: 12, ph: 'SAYANG' }) : fld('d.kunci.game.sulit', 'Tingkat', { tipe: 'select', lebar: 'setengah', opsi: [['mudah', 'Mudah'], ['susah', 'Menantang']] })) + fld('d.kunci.game.petunjuk', 'Petunjuk permainan', { maks: 120, ph: g.j === 'kata' ? 'Panggilanku buat kamu' : 'Susun dulu, baru boleh lihat isinya.' }) + (g.j === 'puzzle' ? fotoSatu('d.kunci.game.foto', 'Foto untuk puzzle') : '') + '</div>';
    }
    if (m !== 'langsung') h += '<details class="ke-det"><summary>Bantuan kalau salah terus</summary><div class="form-grid">' + (multi ? fld('d.kunci.bantu', 'Petunjuk muncul', { tipe: 'select', num: true, lebar: 'setengah', opsi: [[0, 'Sejak awal'], [1, 'Setelah 1 kali salah'], [2, 'Setelah 2 kali salah'], [3, 'Setelah 3 kali salah'], [5, 'Setelah 5 kali salah']] }) : '') + fld('d.kunci.lewati', 'Boleh menyerah', { tipe: 'switch', lebar: 'setengah', bantu: multi ? 'Setelah 5 kali salah muncul tombol “buka saja”.' : 'Setelah 40 detik muncul tombol “bukakan saja”.' }) + [0, 1, 2].map(i => fld('d.kunci.semangat.' + i, 'Kata penyemangat ' + (i + 1), { lebar: 'setengah', maks: 100, ph: KN.SEMANGAT[i] })).join('') + '</div></details>';
    return '<div class="kotak"><h3>Cara membuka kado</h3><p class="mut kecil ke-ket">Jawaban disimpan sebagai sandi, tidak ada yang bisa mengintip lewat link.</p>' + h + '</div>';
  }
  function fMain(m, i) {
    const S = MN.M[m.j], F = S.f, p = 'd.main.' + i, X = F.x; if (!Array.isArray(m.x)) m.x = [];
    let h = '<div class="form-grid">' + (F.judul ? fld(p + '.judul', 'Judul', { maks: 80, lebar: F.o ? 'setengah' : '' }) : '') + (F.o ? fld(p + '.o', F.o[0], { tipe: 'select', lebar: 'setengah', opsi: F.o[1] }) : '') + (F.teks ? fld(p + '.teks', F.teks, { tipe: 'textarea', rows: m.j === 'surat' ? 5 : 2, maks: 700 }) : '') + (F.foto ? fotoSatu(p + '.foto', F.foto) : '') + '</div>';
    if (X) h += m.x.map((q, n) => '<div class="sub-item">' + (X.urut || !bisaEdit() ? '' : '<button type="button" class="ikon-btn hapus-item" data-khapusx="' + i + '.' + n + '" aria-label="Hapus isi">' + T.ikon('trash', 18) + '</button>') + '<div class="form-grid">' + (X.urut ? '<b class="ke-urut">' + X.urut[n] + '</b>' : '') + (X.t ? fld(p + '.x.' + n + '.t', X.t, { tipe: 'date', lebar: 'setengah' }) : '') + ['c', 'a', 'b', 'd'].filter(z => X[z] && (z !== 'c' || X.t)).concat(X.c && !X.t ? ['c'] : []).filter((z, k, a) => a.indexOf(z) === k).map(z => fld(p + '.x.' + n + '.' + z, X[z], { lebar: z === 'a' && !X.b && !X.t || (X.t && z === 'a') ? '' : 'setengah', maks: z === 'c' || z === 'd' ? 140 : 300, tipe: X.urut && z === 'b' ? 'textarea' : 'text', rows: 2 })).join('') + (X.f ? fotoSatu(p + '.x.' + n + '.f', X.f) : '') + '</div></div>').join('') + (!X.urut && m.x.length < X.maks ? '<div class="ke-baris">' + btn('data-ktambahx="' + i + '"', T.ikon('plus', 16) + ' Tambah isi') + '<small class="mut">' + m.x.length + ' dari ' + X.maks + '</small></div>' : '');
    return h + (F.akhir ? '<div class="form-grid">' + fld(p + '.akhir', typeof F.akhir === 'string' ? F.akhir : 'Kalimat setelah selesai (opsional)', { maks: 240 }) + '</div>' : '');
  }
  function mainHtml() {
    const L = D().main, n = maks();
    return '<div class="kotak"><h3>Permainan di dalam kado <small class="mut">(' + L.length + '/' + n + ')</small></h3><p class="mut kecil ke-ket">Dimainkan berurutan setelah kado terbuka, lalu pesan utama muncul dengan kembang api.</p>' +
      L.map((m, i) => MN.M[m.j] ? '<div class="ke-main' + (buka === i ? ' on' : '') + '"><div class="ke-kpl"><button type="button" class="ke-nm" data-kbuka="' + i + '" aria-expanded="' + (buka === i) + '"><i>' + (i + 1) + '</i><span><b>' + esc(m.judul || MN.M[m.j].n) + '</b><small>' + MN.M[m.j].n + '</small></span></button>' + (bisaEdit() ? '<span class="ke-alat">' + (i ? '<button type="button" class="ikon-btn" data-knaik="' + i + '" aria-label="Pindah ke atas">↑</button>' : '') + (i < L.length - 1 ? '<button type="button" class="ikon-btn" data-kturun="' + i + '" aria-label="Pindah ke bawah">↓</button>' : '') + '<button type="button" class="ikon-btn" data-khapusm="' + i + '" aria-label="Hapus permainan">' + T.ikon('trash', 18) + '</button></span>' : '') + '</div>' + (buka === i ? '<div class="ke-isi">' + fMain(m, i) + '</div>' : '') + '</div>' : '').join('') +
      (L.length < n ? '<div class="ke-baris">' + btn('data-ktambahm', T.ikon('plus', 16) + ' Tambah permainan', L.length ? 'garis' : 'utama') + '</div>' : n < 10 ? '<p class="mut kecil ke-ket">Batas paket ini ' + n + ' permainan. Paket di atasnya bisa lebih banyak.</p>' : '') + '</div>';
  }
  function konsepHtml() {
    if (!KS || !bisaEdit()) return ''; const k = KS.cari(D().konsep);
    return '<div class="kotak ke-konsep"><div><h3>' + (k ? 'Konsep: ' + esc(k.n) : 'Mulai dari konsep siap pakai') + '</h3><p class="mut kecil">' + (k ? esc(k.jual) : KS.D.length + ' konsep berisi cara buka, permainan, dan lagu. Tinggal ganti isinya.') + '</p></div>' + btn('data-kkonsep', k ? 'Ganti konsep' : 'Pilih konsep', k ? 'garis' : 'utama') + '</div>';
  }
  const form = () => { siap(); return konsepHtml() + kunciHtml() + mainHtml(); };
  // ---------------- jendela pilih
  function pilihMain() {
    const ada = D().main.map(m => m.j), G = MN.KEL; let tutup;
    T.modal({ judul: 'Tambah permainan', isi: '<div class="ke-pilih">' + Object.keys(G).map(g => '<h4>' + GRUP[g] + ' ' + G[g] + '</h4><div>' + Object.keys(MN.M).filter(j => MN.M[j].k === g).map(j => '<button type="button" data-j="' + j + '"><b>' + MN.M[j].n + (ada.indexOf(j) > -1 ? ' <em>dipakai</em>' : '') + '</b><small>' + MN.M[j].d + '</small></button>').join('') + '</div>').join('') + '</div>', lebar: 'lebar', onBuka: (m, t) => { tutup = t; m.addEventListener('click', e => { const b = e.target.closest('[data-j]'); if (!b) return; D().main.push(MN.baru(b.dataset.j)); buka = D().main.length - 1; (tutup || (() => { const x = m.querySelector('[data-tutup],.modal-tutup'); if (x) x.click(); }))(); gambarForm(); kotor(); }); } });
  }
  function pilihKonsep() {
    const U = KS.UNTUK, KL = KS.KEL; let f = { k: '', u: '', q: '' };
    const daftar = () => KS.D.filter(d => (!f.k || d.k === f.k) && (!f.u || d.u.indexOf(f.u) > -1) && (!f.q || (d.n + ' ' + d.jual).toLowerCase().indexOf(f.q) > -1)).map(d => '<button type="button" data-id="' + d.id + '"><b>' + esc(d.n) + '</b><small>' + d.main.map(m => MN.M[m.j].n).join(' + ') + ' · ' + KS.MODE[d.kunci.mode] + '</small><span>' + esc(d.jual) + '</span></button>').join('') || '<p class="mut">Tidak ada yang cocok. Kurangi saringannya.</p>';
    T.modal({ judul: 'Pilih konsep kado', isi: '<div class="ke-saring"><input type="search" class="inp" placeholder="Cari konsep" aria-label="Cari konsep"><select class="inp" data-s="k" aria-label="Jenis"><option value="">Semua jenis</option>' + Object.keys(KL).map(k => '<option value="' + k + '">' + KL[k] + '</option>').join('') + '</select><select class="inp" data-s="u" aria-label="Untuk siapa"><option value="">Untuk siapa saja</option>' + Object.keys(U).map(k => '<option value="' + k + '">' + U[k] + '</option>').join('') + '</select></div><div class="ke-pilih ke-kons"><div>' + daftar() + '</div></div>', lebar: 'lebar', onBuka: (m, t) => {
      const g = () => { m.querySelector('.ke-kons>div').innerHTML = daftar(); }; m.querySelector('input[type=search]').oninput = e => { f.q = e.target.value.trim().toLowerCase(); g(); }; m.querySelectorAll('select').forEach(s => { s.onchange = () => { f[s.dataset.s] = s.value; g(); }; });
      m.addEventListener('click', async e => { const b = e.target.closest('[data-id]'); if (!b) return; const id = b.dataset.id; (t || (() => { const x = m.querySelector('[data-tutup],.modal-tutup'); if (x) x.click(); }))(); if (D().main.length && !await T.konfirmasi('Cara buka dan permainan yang sekarang akan diganti dengan isi konsep ini. Lanjut?')) return; terapkan(id); });
    } });
  }
  // ---------------- peristiwa
  function klik(e) {
    const b = e.target.closest('[data-kmode],[data-ktambahl],[data-khapusl],[data-ktambahm],[data-khapusm],[data-kbuka],[data-knaik],[data-kturun],[data-ktambahx],[data-khapusx],[data-kkonsep]'); if (!b) return false; const a = b.dataset, d = D(), L = d.main; e.preventDefault();
    if (a.kmode) { d.kunci.mode = a.kmode; if ((a.kmode === 'tanya' || a.kmode === 'misteri') && !d.kunci.langkah.length && !d.kunci.tanya) d.kunci.langkah.push(LANGKAH(a.kmode === 'misteri' ? 'angka' : 'teks')); }
    else if (a.ktambahl !== undefined) d.kunci.langkah.push(LANGKAH(d.kunci.mode === 'misteri' ? ['angka', 'sandi', 'teks'][d.kunci.langkah.length % 3] : 'teks'));
    else if (a.khapusl) d.kunci.langkah.splice(+a.khapusl, 1);
    else if (a.ktambahm !== undefined) { pilihMain(); return true; }
    else if (a.kkonsep !== undefined) { pilihKonsep(); return true; }
    else if (a.kbuka) { buka = buka === +a.kbuka ? -1 : +a.kbuka; gambarForm(); return true; }
    else if (a.khapusm) { T.konfirmasi('Hapus permainan ini?').then(y => { if (!y) return; L.splice(+a.khapusm, 1); if (!L.length) d.konsep = ''; buka = -1; gambarForm(); kotor(); }); return true; }
    else if (a.knaik || a.kturun) { const i = +(a.knaik || a.kturun), j = a.knaik ? i - 1 : i + 1; [L[i], L[j]] = [L[j], L[i]]; buka = j; }
    else if (a.ktambahx) { const m = L[+a.ktambahx], hr = m.j === 'harian' || m.j === 'kapsul', ak = m.x[m.x.length - 1]; const q = { a: '', b: '', c: '', d: '', f: '', t: '' }; if (hr) { const t = new Date((ak && ak.t ? Date.parse(ak.t) : Date.now() + 7 * 36e5) + (ak ? 864e5 : 0)); q.t = t.toISOString().slice(0, 10); } m.x.push(q); }
    else if (a.khapusx) { const p = a.khapusx.split('.'); L[+p[0]].x.splice(+p[1], 1); }
    gambarForm(); kotor(); return true;
  }
  function ubah(e) { const el = e.target, a = el.dataset || {}; if (a.kbenar !== undefined) { D().kunci.langkah[+a.kbenar].benar = +el.value; ketik(); kotor(); return true; } if (/^d\.kunci\.(langkah\.\d+\.tipe|game\.j)$/.test(a.p || '')) { const m = a.p.match(/langkah\.(\d+)/); if (m) { const x = D().kunci.langkah[+m[1]]; x.ada = false; x.jawab = ''; x.benar = ''; x.opsi = (x.opsi || []).concat(['', '', '', '']).slice(0, 4); } gambarForm(); return true; } return false; }
  /** Setelah simpan: jawaban dibuang dari peramban, tanda "tersimpan" diambil dari server. */
  function gabung(k) { const d = D(); if (!k || !d.kunci) return false; d.kunci.ada = k.ada; d.kunci.tanya = k.tanya || ''; let ub = false; (d.kunci.langkah || []).forEach(x => { const s = (k.langkah || []).find(z => z.id === x.id); if (!s) return; if (x.jawab || x.ada !== s.ada) ub = true; x.ada = !!s.ada; if (x.jawab) x.jawab = ''; if (s.benar !== undefined && s.benar !== '') x.benar = s.benar; }); return ub; }
  return { form, ketik, klik, ubah, siap, gabung, terapkan };
};
