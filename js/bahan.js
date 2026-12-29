/* ============================================================
 * bungsaini.digital — bahan.js
 * Formulir bahan website untuk pembeli jasa (bahan.html).
 *   ?k=ID.KUNCI          link pribadi: lanjut mengisi atau melihat status
 *   ?p=profil / ?j=toko  mulai baru dari link DP di Lynk.id
 *   ?contoh=toko         melihat formulirnya saja, tidak ada yang disimpan
 * Pertanyaan ada di jasa-tanya.js. Jawaban disimpan sedikit demi sedikit (hanya yang berubah).
 * ============================================================ */
(function () {
  'use strict';
  const T = window.TSD, J = window.TSDJasa, Q = window.TSDTanya, $ = T.$, $$ = T.$$, esc = T.esc, app = $('#app'), U = new URLSearchParams(location.search);
  const S = { k: '', d: null, langkah: 0, ubah: {}, kirim: false, t: null, coba: 0, contoh: false, wa: '', unggah: [] };
  const LS = 'bahan_link', TER = Q.terserah;
  const rec = () => ({ id: S.d.id, nama: S.d.nama, usaha: S.d.usaha, paket: S.d.paket, jenis: S.d.jenis, tambahan: S.d.tambahan, isi: S.d.isi, berkas: S.d.berkas });
  const api = (a, d, o) => T.api(a, d, Object.assign({ tulis: a !== 'jasa.muat', token: '' }, o));

  // ================= MULAI =================
  function layarMulai() {
    const lama = (T.ls.get(LS) || []).slice(0, 3), pk = J.getPaket(U.get('p')) ? U.get('p') : '', j0 = J.getJenis(U.get('j')) ? U.get('j') : (pk ? J.jenis.find(j => j.paket === pk).id : 'toko');
    const opsi = L => L.map(j => '<option value="' + j.id + '"' + (j.id === j0 ? ' selected' : '') + '>' + esc(j.nama) + '</option>').join('');
    const pilihJenis = pk ? '<optgroup label="Paket ' + esc(J.getPaket(pk).nama) + '">' + opsi(J.jenis.filter(j => j.paket === pk)) + '</optgroup>' : J.kelompok.map(g => '<optgroup label="' + esc(g[1]) + '">' + opsi(J.jenis.filter(j => j.kel === g[0])) + '</optgroup>').join('');
    app.innerHTML = '<div class="bh-mulai"><section class="bh-sapa"><h1>Isi bahan website-mu</h1><p>Sekitar 15 sampai 25 menit, dan bisa dicicil. Jawabanmu tersimpan otomatis.</p><div class="bh-siap"><h2>Siapkan ini dulu</h2><ul id="bh-siap"></ul><p>Belum lengkap? Mulai saja, sisanya boleh menyusul.</p></div></section>' +
      '<form class="bh-kartu" id="bh-mulai" novalidate>' + (lama.length ? '<div class="bh-lama"><b>Lanjutkan isian sebelumnya</b>' + lama.map(x => '<a href="?k=' + esc(x.k) + '">' + esc(x.n) + '<small>' + esc(T.tgl(x.t)) + '</small></a>').join('') + '</div>' : '') +
      '<label class="fld"><span>Website apa yang kamu pesan?</span><select name="jenis">' + pilihJenis + '<option value="lain">Lainnya, belum ada di daftar</option></select></label>' +
      '<label class="fld" id="bh-paket" hidden><span>Paket yang kamu pilih</span><select name="paket">' + J.paket.map(p => '<option value="' + p.id + '"' + (p.id === (pk || 'jualan') ? ' selected' : '') + '>' + esc(p.nama) + '</option>').join('') + '</select></label>' +
      '<label class="fld"><span>Namamu</span><input name="nama" required maxlength="60" autocomplete="name" placeholder="contoh: Rani Kusuma"></label><label class="fld"><span>WhatsApp</span><input name="wa" required inputmode="tel" autocomplete="tel" maxlength="20" placeholder="contoh: 081234567890"></label>' +
      '<label class="fld"><span>Email</span><input name="email" type="email" required autocomplete="email" maxlength="100" placeholder="contoh: nama@gmail.com"><small>Link formulirmu kami kirim ke sini.</small></label><label class="fld"><span>Nama atau email saat membayar DP</span><input name="dibayar" maxlength="80" placeholder="Kosongkan bila sama"><small>Supaya pembayaranmu cepat kami temukan.</small></label>' +
      '<input class="bh-jebak" name="situs" tabindex="-1" autocomplete="off" aria-hidden="true"><p class="bh-salah" id="bh-salah" role="alert"></p><button class="btn utama besar blok">Mulai Isi</button><p class="mut kecil">Belum memesan? <a href="./#/jasa/hitung">Hitung biayanya dulu</a>.</p></form></div>';
    const F = $('#bh-mulai'), E = F.elements, siap = () => { const lain = E.jenis.value === 'lain'; $('#bh-paket').hidden = !lain; $('#bh-siap').innerHTML = Q.siapkan({ jenis: E.jenis.value, paket: E.paket.value }).map(x => '<li>' + esc(x) + '</li>').join(''); };
    E.jenis.onchange = E.paket.onchange = siap; siap();
    F.onsubmit = async e => {
      e.preventDefault(); const v = n => E[n].value.trim(), salah = (n, t) => { $('#bh-salah').textContent = t; E[n].focus(); };
      if (v('nama').length < 2) return salah('nama', 'Isi namamu dulu.'); if (!T.hpValid(v('wa'))) return salah('wa', 'Nomor WhatsApp belum benar. Contoh: 081234567890.'); if (!T.emailValid(v('email'))) return salah('email', 'Format email belum benar.');
      const jenis = v('jenis'), r = { jenis, paket: Q.paketDari({ jenis, paket: v('paket') }) }, b = F.querySelector('.btn'); $('#bh-salah').textContent = ''; b.disabled = true; b.innerHTML = '<span class="spinner"></span> Menyiapkan';
      const h = await api('jasa.mulai', Object.assign({ nama: v('nama'), wa: v('wa'), email: v('email'), dibayar: v('dibayar'), situs: v('situs'), item: Q.namaPilihan(r) }, r));
      b.disabled = false; b.textContent = 'Mulai Isi'; if (!h.success || !h.data) { $('#bh-salah').textContent = h.message || 'Belum berhasil. Coba lagi.'; return; }
      S.k = h.data.k; S.d = h.data.data; history.replaceState(null, '', '?k=' + S.k); ingat(); S.baru = true; layarIsi(0);
    };
  }
  function ingat() { if (S.contoh) return; const L = (T.ls.get(LS) || []).filter(x => x.k !== S.k); L.unshift({ k: S.k, n: S.d.item, t: new Date().toISOString() }); T.ls.set(LS, L.slice(0, 5)); }

  // ================= SIMPAN =================
  const lokal = () => 'bahan_' + S.d.id;
  function catat(t, kelas) { const e = $('#bh-simpan'); e.textContent = t; e.className = kelas || ''; }
  function ubah(k, v) {
    if (Q.kosong(v)) { delete S.d.isi[k]; v = null; } else S.d.isi[k] = v;
    if (S.contoh) return tandai(k); S.ubah[k] = v; T.ls.set(lokal(), S.ubah); catat('Menyimpan…'); clearTimeout(S.t); S.t = setTimeout(simpan, 1800); tandai(k);
  }
  async function simpan(o) {
    clearTimeout(S.t); if (S.contoh) return true; const kirim = o && o.kirim;
    if (S.kirim) { await S.kirim; } if (!kirim && !Object.keys(S.ubah).length) return true;
    const paket = S.ubah; S.ubah = {};
    const janji = api('jasa.simpan', { k: S.k, isi: paket, persen: Q.periksa(rec()).persen, kirim: !!kirim }); S.kirim = janji; const r = await janji; S.kirim = false;
    if (r.success) { S.coba = 0; if (!Object.keys(S.ubah).length) T.ls.del(lokal()); else T.ls.set(lokal(), S.ubah); S.d.status = r.data.status; S.d.dikirim = r.data.dikirim; catat('Tersimpan ' + new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }), 'ok'); return true; }
    S.ubah = Object.assign({}, paket, S.ubah); T.ls.set(lokal(), S.ubah);
    if (r.code === 'TERKUNCI') { T.toast(r.message, 'err'); await muat(); return false; } if (r.code === 'LINK') { layarGagal(r.message); return false; }
    catat('Belum tersimpan', 'err'); if (kirim) T.toast(r.message || 'Belum terkirim. Coba lagi.', 'err'); else { S.coba++; clearTimeout(S.t); S.t = setTimeout(simpan, Math.min(60000, 4000 * S.coba)); } return false;
  }
  addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && S.d && Object.keys(S.ubah).length) simpan(); });
  addEventListener('beforeunload', e => { if (S.unggah.some(u => u.jalan)) { e.preventDefault(); e.returnValue = ''; } });

  // ================= ISIAN =================
  const bagian = () => Q.susun(rec()), punya = k => S.d.berkas.filter(b => b.k === k);
  const RAHASIA = /(kata ?sandi|password|passwd|\bpin\b)\s*[:=]\s*\S+/i;
  function layarIsi(i) {
    const B = bagian(), n = B.length; S.langkah = Math.max(0, Math.min(i, n));
    if (S.langkah === n) return layarKirim(); const b = B[S.langkah], isi = S.d.isi, tampil = b.isi.filter(q => Q.tampilkan(q, isi)), wajib = tampil.filter(q => q.w), boleh = tampil.filter(q => !q.w && !wajib.some(w => w.atau === q.k));
    const susun = q => kotak(q) + (q.atau ? kotak(b.isi.find(x => x.k === q.atau), true) : '');
    app.innerHTML = rangka(B, '<header class="bh-judul"><h1 tabindex="-1">' + esc(b.nama) + '</h1><p>' + esc(b.ket) + '</p></header>' + (S.baru && S.langkah === 0 ? kotakLink() : '') + '<div class="bh-soal">' + wajib.map(susun).join('') + '</div>' +
      (boleh.length ? '<details class="bh-boleh"' + (boleh.some(q => Q.terjawab(q, rec())) || S.buka ? ' open' : '') + '><summary>Boleh dilewati <small>' + boleh.length + ' pertanyaan</small></summary><div class="bh-soal">' + boleh.map(q => kotak(q)).join('') + '</div></details>' : '') +
      '<div class="bh-kaki">' + (S.langkah ? '<button type="button" class="btn garis" data-ke="' + (S.langkah - 1) + '">Kembali</button>' : '<span></span>') + '<button type="button" class="btn utama besar" data-ke="' + (S.langkah + 1) + '">' + (S.langkah === n - 1 ? 'Periksa Isian' : 'Lanjut') + '</button></div>');
    pasang(b); tampil.forEach(q => tandai(q.k)); geserRel();
  }
  /** HP: bagian yang aktif selalu terlihat di baris langkah. */
  function geserRel() { const o = $('.bh-rel ol'), a = $('.bh-rel [aria-current]'); if (o && a && o.scrollWidth > o.clientWidth) o.scrollLeft = a.parentElement.offsetLeft - o.offsetLeft - 20; }
  function rangka(B, dalam) {
    const r = rec(), c = Q.periksa(r), kur = {}; c.kurang.forEach(x => { kur[x.bagian] = (kur[x.bagian] || 0) + 1; });
    return '<div class="bh-kerangka"><nav class="bh-rel" aria-label="Bagian formulir"><div class="bh-info"><b>' + esc(S.d.item) + '</b><small>' + (S.contoh ? 'Contoh formulir, tidak disimpan' : 'Nomor ' + esc(S.d.id)) + '</small></div><div class="bh-bar" role="progressbar" aria-valuenow="' + c.persen + '" aria-valuemin="0" aria-valuemax="100" aria-label="Kelengkapan"><i style="width:' + c.persen + '%"></i></div><small class="bh-persen"><b>' + c.persen + '%</b> yang wajib sudah terisi</small><ol>' +
      B.concat([{ id: 'kirim', nama: 'Periksa & kirim' }]).map((b, i) => '<li><button type="button" data-ke="' + i + '"' + (i === S.langkah ? ' aria-current="step"' : '') + ' class="' + (b.id !== 'kirim' && !kur[b.id] ? 'beres' : '') + '"><i>' + (b.id !== 'kirim' && !kur[b.id] ? T.ikon('check', 14) : i + 1) + '</i><span>' + esc(b.nama) + '</span>' + (kur[b.id] ? '<em aria-label="' + kur[b.id] + ' belum diisi">' + kur[b.id] + '</em>' : '') + '</button></li>').join('') + '</ol></nav><section class="bh-kartu bh-form">' + dalam + '</section></div>';
  }
  const kotakLink = () => '<div class="bh-link"><b>Simpan link formulirmu</b><p>Pakai link ini untuk melanjutkan dari HP atau laptop lain. Jangan dibagikan ke orang lain.</p><div><button type="button" class="btn garis kecil" id="bh-salin">Salin link</button><a class="btn garis kecil" target="_blank" rel="noopener" href="' + esc(T.waLink(S.d.wa, 'Link formulir website ' + S.d.item + ':\n' + location.href)) + '">Kirim ke WhatsApp sendiri</a></div></div>';
  const contohTeks = q => q.c && typeof q.c === 'string' ? 'contoh: ' + q.c : '';

  function kotak(q, atau) {
    const v = S.d.isi[q.k], ter = v === TER, id = 'q-' + q.k, ds = q.h || q.hBatas ? ' aria-describedby="' + id + '-h"' : '', nm = ' id="' + id + '-i" data-q="' + q.k + '"' + ds; let x = '';
    if (q.t === 'c') return '<div class="bh-q bh-centang" id="' + id + '" data-w="' + (q.w || 0) + '"><label><input type="checkbox"' + nm + (v ? ' checked' : '') + '><span>' + esc(q.l) + '</span></label></div>';
    if (q.t === 'a') x = '<textarea' + nm + ' rows="' + (contohTeks(q).split('\n').length > 2 ? 4 : 3) + '" maxlength="3000" placeholder="' + esc(contohTeks(q)) + '">' + esc(ter ? '' : v || '') + '</textarea>';
    else if (['t', 'w', 'e', 'd'].includes(q.t)) x = '<input' + nm + ' type="' + ({ e: 'email', d: 'date' }[q.t] || 'text') + '"' + (q.t === 'w' ? ' inputmode="tel" autocomplete="tel"' : '') + (q.t === 'd' ? ' min="' + new Date().toISOString().slice(0, 10) + '"' : ' maxlength="300"') + ' placeholder="' + esc(contohTeks(q)) + '" value="' + esc(ter ? '' : v || '') + '">';
    else if (q.t === 'p' || q.t === 'b') {
      const A = Array.isArray(v) ? v : ter || !v ? [] : [v], O = q.o.concat(q.t === 'b' ? A.filter(a => !q.o.includes(a)) : []);
      x = '<div class="bh-pil" role="group" aria-labelledby="' + id + '-l">' + O.map(o => '<label><input type="' + (q.t === 'p' ? 'radio' : 'checkbox') + '" name="' + q.k + '" data-q="' + q.k + '" value="' + esc(o) + '"' + (A.includes(o) ? ' checked' : '') + '><span>' + esc(o) + '</span></label>').join('') + '</div>' + (q.lain ? '<div class="bh-lain"><input type="text" data-lain="' + q.k + '" maxlength="60" aria-label="Tambah pilihan lain untuk ' + esc(q.l) + '" placeholder="Belum ada? Tulis di sini"><button type="button" class="btn garis kecil" data-tambah="' + q.k + '">Tambah</button></div>' : '');
    } else if (q.t === 'r') x = '<div class="bh-tabel" data-r="' + q.k + '"></div>';
    else if (q.t === 'f') x = '<label class="bh-taruh"><input type="file" multiple data-f="' + q.k + '"' + ds + ' aria-labelledby="' + id + '-l">' + T.ikon('upload', 22) + '<b>Pilih berkas</b><small>atau seret ke sini, paling besar 8 MB per berkas</small></label><ul class="bh-berkas" data-daftar="' + q.k + '"></ul>';
    const tunggal = ['a', 't', 'w', 'e', 'd'].includes(q.t);
    return '<div class="bh-q' + (atau ? ' bh-atau' : '') + '" id="' + id + '" data-w="' + (q.w || 0) + '">' + (atau ? '<span class="bh-kata">atau</span>' : '') + (tunggal ? '<label class="bh-l" id="' + id + '-l" for="' + id + '-i">' : '<div class="bh-l" id="' + id + '-l">') + esc(q.l) + (tunggal ? '</label>' : '</div>') + (q.h || q.hBatas ? '<small class="bh-h" id="' + id + '-h">' + esc([q.hBatas, q.h].filter(Boolean).join(' ')) + '</small>' : '') + x +
      (q.s ? '<label class="bh-ter"><input type="checkbox" data-ter="' + q.k + '"' + (ter ? ' checked' : '') + '><span>' + esc(q.s) + '</span></label>' : '') + '<p class="bh-galat" role="alert" hidden></p></div>';
  }
  const galat = (k, t) => { const g = $('#q-' + k + ' .bh-galat'); if (g) { g.textContent = t || ''; g.hidden = !t; } };
  function tandai(k) {
    const e = $('#q-' + k), q = cariQ(k); if (e && q) { e.classList.toggle('isi', Q.terjawab(q, rec()) && q.t !== 'c'); e.classList.toggle('ter', S.d.isi[k] === TER); }
    const c = Q.periksa(rec()), b = $('.bh-bar'); if (b) { b.setAttribute('aria-valuenow', c.persen); b.firstElementChild.style.width = c.persen + '%'; $('.bh-persen b').textContent = c.persen + '%'; }
  }
  const cariQ = k => bagian().reduce((a, b) => a || b.isi.find(q => q.k === k), null);

  function gambarTabel(q) {
    const w = $('[data-r="' + q.k + '"]'); if (!w) return; const v = S.d.isi[q.k], R = Array.isArray(v) && v.length ? v.map(x => q.kol.map((_, i) => x[i] || '')) : [q.kol.map(() => '')];
    const baris = (x, i) => '<div class="bh-baris" data-i="' + i + '">' + q.kol.map((c, n) => '<label><span>' + esc(c) + '</span><input type="text" maxlength="300" data-sel="' + n + '" value="' + esc(x[n]) + '" placeholder="' + esc(i === 0 && q.c ? 'contoh: ' + q.c[n] : '') + '"></label>').join('') + '<button type="button" class="bh-x" data-buang="' + i + '" aria-label="Hapus baris ' + (i + 1) + '">' + T.ikon('x', 16) + '</button></div>';
    w.style.setProperty('--n', q.kol.length); w.innerHTML = R.map(baris).join('') + (R.length < (q.maks || 40) ? '<button type="button" class="btn garis kecil" data-baris="1">Tambah baris</button>' : '<small class="bh-h">Sudah sampai batas ' + q.maks + ' baris.</small>') + '<small class="bh-h bh-tempel">Punya di Excel? Salin sel-selnya, lalu tempel di kolom pertama.</small>';
    const ambil = () => $$('.bh-baris', w).map(b => $$('[data-sel]', b).map(i => i.value.trim())), simp = A => { const X = A.filter(x => x.some(Boolean)); ubah(q.k, X.length ? X : null); };
    w.oninput = () => simp(ambil());
    w.onpaste = e => { const t = (e.clipboardData || window.clipboardData).getData('text'); if (!/\t|\n/.test(t.trim()) || !e.target.dataset.sel) return; e.preventDefault(); const A = ambil(), i0 = +e.target.closest('.bh-baris').dataset.i, k0 = +e.target.dataset.sel; t.replace(/\r/g, '').split('\n').filter(l => l.trim()).slice(0, (q.maks || 40) - i0).forEach((l, i) => { const s = l.split('\t'); A[i0 + i] = A[i0 + i] || q.kol.map(() => ''); s.forEach((c, n) => { if (k0 + n < q.kol.length) A[i0 + i][k0 + n] = c.trim().slice(0, 300); }); }); simp(A); gambarTabel(q); T.toast('Baris dari Excel ditempel.', 'ok'); };
    w.onclick = e => { const x = e.target.closest('button'); if (!x) return; const A = ambil(); if (x.dataset.buang !== undefined) { A.splice(+x.dataset.buang, 1); simp(A); gambarTabel(q); } else if (x.dataset.baris) { simp(A); A.push(q.kol.map(() => '')); S.d.isi[q.k] = A; gambarTabel(q); const f = $$('.bh-baris', w).pop().querySelector('input'); f.focus(); } };
  }
  function gambarBerkas(k) {
    const w = $('[data-daftar="' + k + '"]'); if (!w) return; const uk = n => n > 1e6 ? (n / 1048576).toFixed(1).replace('.', ',') + ' MB' : Math.max(1, Math.round(n / 1024)) + ' KB';
    w.innerHTML = punya(k).map(b => '<li>' + T.ikon('check', 16) + '<span>' + esc(b.nama) + '<small>' + uk(b.uk) + '</small></span><button type="button" class="bh-x" data-hapus="' + esc(b.id) + '" aria-label="Hapus ' + esc(b.nama) + '">' + T.ikon('x', 16) + '</button></li>').join('') + S.unggah.filter(u => u.k === k).map(u => '<li class="' + (u.galat ? 'err' : 'jalan') + '">' + (u.galat ? T.ikon('x', 16) : '<span class="spinner"></span>') + '<span>' + esc(u.nama) + '<small>' + esc(u.galat || (u.jalan ? 'Mengunggah…' : 'Menunggu giliran')) + '</small></span>' + (u.galat ? '<button type="button" class="bh-x" data-tutup="' + u.id + '" aria-label="Tutup pesan ' + esc(u.nama) + '">' + T.ikon('x', 16) + '</button>' : '') + '</li>').join('');
  }
  function tambahBerkas(q, files) {
    const sisa = (q.maks || 10) - punya(q.k).length - S.unggah.filter(u => u.k === q.k && !u.galat).length; let F = [...files]; if (F.length > sisa) { T.toast('Bagian ini memuat sampai ' + (q.maks || 10) + ' berkas.', 'err'); F = F.slice(0, Math.max(0, sisa)); }
    F.forEach(f => S.unggah.push({ id: T.reqId(), k: q.k, asli: q.asli, nama: f.name, f, galat: '', jalan: false })); if (S.d.isi[q.k] === TER) { ubah(q.k, null); const t = $('[data-ter="' + q.k + '"]'); if (t) t.checked = false; } gambarBerkas(q.k); jalankanUnggah();
  }
  let sibuk = false;
  async function jalankanUnggah() {
    if (sibuk) return; sibuk = true; let u;
    while ((u = S.unggah.find(x => !x.galat && !x.jalan))) {
      u.jalan = true; gambarBerkas(u.k);
      try {
        const eks = /\.(jpe?g|png|webp|gif|svg|heic|pdf|docx?|xlsx?|csv|pptx?|txt|ai|cdr|psd|eps|zip|mp4|mov)$/i.test(u.nama); if (!eks) throw Error('Jenis berkas ini belum bisa diunggah.');
        let b; if (!u.asli && /^image\/(jpeg|png|webp)$/.test(u.f.type)) b = await T.kompresGambar(u.f, 2000, .86).catch(() => null);
        if (!b) { if (u.f.size > 8.3e6) throw Error('Lebih dari 8 MB. Taruh di Google Drive, lalu tempel linknya di Catatan lain.'); b = await T.fileB64(u.f); }
        if (S.contoh) S.d.berkas.push({ id: u.id, k: u.k, nama: u.nama, uk: u.f.size });
        else { const r = await api('jasa.unggah', { k: S.k, kunci: u.k, nama: u.nama, mime: b.mime || u.f.type, b64: b.b64 }, { timeout: 180000 }); if (!r.success) throw Error(r.message || 'Belum terunggah. Coba lagi.'); S.d.berkas.push(r.data); }
        S.unggah = S.unggah.filter(x => x !== u);
      } catch (e) { u.jalan = false; u.galat = e.message; }
      gambarBerkas(u.k); tandai(u.k); const ind = bagian().reduce((a, x) => a || x.isi.find(q => q.atau === u.k), null); if (ind) tandai(ind.k);
    }
    sibuk = false; if (!S.contoh) { catat('Tersimpan', 'ok'); }
  }

  function pasang(b) {
    b.isi.forEach(q => { if (q.t === 'r') gambarTabel(q); if (q.t === 'f') gambarBerkas(q.k); });
    const soal = $('.bh-form');
    soal.oninput = e => {
      const k = e.target.dataset.q; if (!k || e.target.type === 'radio' || e.target.type === 'checkbox') return; const q = cariQ(k), v = e.target.value.trim(), t = $('[data-ter="' + k + '"]');
      if (RAHASIA.test(v)) return galat(k, 'Sepertinya ada kata sandi di sini. Hapus dulu, ya. Kami tidak pernah memintanya.'); galat(k, ''); if (t && v) t.checked = false; if (q.t === 'd' && v && !/^\d{4}-\d{2}-\d{2}$/.test(v)) return; ubah(k, v);
    };
    soal.addEventListener('focusout', e => { const k = e.target.dataset && e.target.dataset.q, v = (e.target.value || '').trim(); if (!k || !v) return; const q = cariQ(k); if (!q) return; if (q.t === 'w' && !T.hpValid(v)) galat(k, 'Nomor WhatsApp belum benar. Contoh: 081234567890.'); if (q.t === 'e' && !T.emailValid(v)) galat(k, 'Format email belum benar.'); });
    soal.onchange = e => {
      const x = e.target, ter = x.dataset.ter;
      if (ter) { const q = cariQ(ter); if (x.checked) { if ('atwed'.includes(q.t)) $('#q-' + ter + '-i').value = ''; $$('#q-' + ter + ' .bh-pil input').forEach(i => { i.checked = false; }); ubah(ter, TER); } else ubah(ter, null); return; }
      if (x.dataset.f) { tambahBerkas(cariQ(x.dataset.f), x.files); x.value = ''; return; }
      const k = x.dataset.q; if (!k || (x.type !== 'radio' && x.type !== 'checkbox')) return; const q = cariQ(k);
      if (q.t === 'c') { ubah(k, x.checked); return; }
      if (q.t === 'b') { const A = $$('#q-' + k + ' .bh-pil input:checked').map(i => i.value); if (q.maks && A.length > q.maks) { x.checked = false; galat(k, 'Paling banyak ' + q.maks + ' pilihan.' + (q.batas ? ' Mau lebih? Bisa ditambah, tanyakan ke admin.' : '')); return; } galat(k, ''); ubah(k, A); } else ubah(k, x.value);
      const t = $('[data-ter="' + k + '"]'); if (t) t.checked = false;
      if (b.isi.some(y => y.jika && y.jika[0] === k)) { S.buka = !!($('.bh-boleh') || {}).open; const y = scrollY; layarIsi(S.langkah); scrollTo({ top: y, behavior: 'instant' }); const f = $('#q-' + k + ' input:checked'); if (f) f.focus({ preventScroll: true }); }
    };
    soal.onkeydown = e => { if (e.key === 'Enter' && e.target.dataset.lain) { e.preventDefault(); $('[data-tambah="' + e.target.dataset.lain + '"]').click(); } };
    soal.addEventListener('click', async e => {
      const x = e.target.closest('button'); if (!x) return;
      if (x.id === 'bh-salin') return T.salin(location.href, 'Link tersalin.');
      if (x.dataset.tambah) { const k = x.dataset.tambah, i = $('[data-lain="' + k + '"]'), t = i.value.trim(), q = cariQ(k); if (!t) return i.focus(); const A = (Array.isArray(S.d.isi[k]) ? S.d.isi[k] : []).slice(); if (q.maks && A.length >= q.maks) return galat(k, 'Paling banyak ' + q.maks + ' pilihan. Mau lebih? Bisa ditambah, tanyakan ke admin.'); if (!A.includes(t)) A.push(t); ubah(k, A); const p = $('#q-' + k); p.outerHTML = kotak(q); tandai(k); $('[data-lain="' + k + '"]').focus(); return; }
      if (x.dataset.tutup) { const u = S.unggah.find(z => z.id === x.dataset.tutup); S.unggah = S.unggah.filter(z => z !== u); return gambarBerkas(u.k); }
      if (x.dataset.hapus) { const z = S.d.berkas.find(y => y.id === x.dataset.hapus); if (!z) return; x.disabled = true; if (!S.contoh) { const r = await api('jasa.hapusBerkas', { k: S.k, id: z.id }); if (!r.success) { x.disabled = false; return T.toast(r.message, 'err'); } } S.d.berkas = S.d.berkas.filter(y => y !== z); gambarBerkas(z.k); tandai(z.k); }
    });
    $$('.bh-taruh').forEach(l => { const k = l.querySelector('input').dataset.f; ['dragover', 'dragenter'].forEach(n => l.addEventListener(n, e => { e.preventDefault(); l.classList.add('atas'); })); ['dragleave', 'drop'].forEach(n => l.addEventListener(n, () => l.classList.remove('atas'))); l.addEventListener('drop', e => { e.preventDefault(); tambahBerkas(cariQ(k), e.dataTransfer.files); }); });
  }
  app.addEventListener('click', e => { const x = e.target.closest('[data-ke]'); if (!x) return; S.buka = false; simpan(); S.baru = false; layarIsi(+x.dataset.ke); const s = x.dataset.soal && $('#q-' + x.dataset.soal); scrollTo({ top: 0, behavior: 'instant' }); if (s) { const d = s.closest('details'); if (d) d.open = true; s.scrollIntoView({ block: 'center' }); const f = s.querySelector('input,textarea'); if (f) f.focus({ preventScroll: true }); } else { const h = $('.bh-judul h1'); if (h) h.focus({ preventScroll: true }); } });

  // ================= PERIKSA & KIRIM =================
  function layarKirim() {
    const B = bagian(), r = rec(), c = Q.periksa(r), kur = c.kurang.filter(x => !/^setuju_/.test(x.k)), pend = S.unggah.some(u => !u.galat);
    app.innerHTML = rangka(B, '<header class="bh-judul"><h1 tabindex="-1">Periksa & kirim</h1><p>' + (kur.length ? 'Masih ada yang kosong. Boleh dikirim dulu, lalu dilengkapi lewat link yang sama.' : 'Semua yang wajib sudah terisi. Tinggal dikirim.') + '</p></header>' +
      (kur.length ? '<div class="bh-kurang"><b>' + kur.length + ' belum diisi</b><ul>' + kur.map(x => '<li><button type="button" data-ke="' + B.findIndex(b => b.id === x.bagian) + '" data-soal="' + x.k + '">' + esc(x.l) + '</button></li>').join('') + '</ul></div>' : '') +
      '<div class="bh-ringkas">' + B.map((b, i) => { const X = b.isi.filter(q => q.t !== 'c' && Q.tampilkan(q, S.d.isi)).map(q => [q, Q.teksJawab(q, r)]).filter(x => x[1]); return '<details><summary>' + esc(b.nama) + '<small>' + X.length + ' jawaban</small></summary><dl>' + X.map(x => '<div><dt>' + esc(x[0].l) + '</dt><dd>' + esc(x[1]) + '</dd></div>').join('') + '</dl><button type="button" class="btn garis kecil" data-ke="' + i + '">Ubah</button></details>'; }).join('') + '</div>' +
      '<div class="bh-setuju">' + ['setuju_hak', 'setuju_data'].map(k => kotak(Q.akun.isi.find(q => q.k === k))).join('') + '</div><p class="bh-salah" id="bh-salah" role="alert"></p><div class="bh-kaki"><button type="button" class="btn garis" data-ke="' + (B.length - 1) + '">Kembali</button><button type="button" class="btn utama besar" id="bh-kirim"' + (pend ? ' disabled' : '') + '>' + (pend ? 'Menunggu unggahan…' : kur.length ? 'Kirim, Sisanya Menyusul' : 'Kirim Bahan') + '</button></div>');
    pasang({ isi: [] }); geserRel();
    if (pend) { const t = setInterval(() => { if (!$('#bh-kirim') || !S.unggah.some(u => !u.galat)) { clearInterval(t); if ($('#bh-kirim')) layarKirim(); } }, 700); }
    $('#bh-kirim').onclick = async e => {
      if (!S.d.isi.setuju_hak || !S.d.isi.setuju_data) { $('#bh-salah').textContent = 'Centang dua pernyataan di atas dulu.'; $('.bh-setuju input:not(:checked)').focus(); return; }
      if (S.contoh) return T.toast('Ini contoh formulir, jadi tidak dikirim.', 'info'); const b = e.currentTarget; b.disabled = true; b.innerHTML = '<span class="spinner"></span> Mengirim'; const ok = await simpan({ kirim: true }); if (ok) { layarStatus(true); scrollTo({ top: 0, behavior: 'instant' }); } else if ($('#bh-kirim')) { b.disabled = false; b.textContent = 'Kirim Lagi'; }
    };
  }

  // ================= STATUS =================
  function layarStatus(baru) {
    const d = S.d, r = rec(), c = Q.periksa(r), kur = c.kurang.filter(x => !/^setuju_/.test(x.k)), urut = ['MASUK', 'DIKERJAKAN', 'UJICOBA', 'SELESAI'], pos = urut.indexOf(d.status === 'KURANG' ? 'MASUK' : d.status), nama = ['Bahan diterima', 'Dikerjakan', 'Kamu coba', 'Selesai'];
    const wa = t => S.wa ? '<a class="btn ' + (d.hasil ? 'garis' : 'utama') + '" target="_blank" rel="noopener" href="' + esc(T.waLink(S.wa, t)) + '">' + T.ikon('wa', 18) + ' ' : '', pesan = d.status === 'UJICOBA' ? 'Halo admin, ini revisi untuk website ' + d.id + ':\n1. \n2. \n3. ' : 'Halo admin, bahan website ' + d.id + ' (' + d.item + ') sudah saya kirim.';
    app.innerHTML = '<div class="bh-status"><section class="bh-kartu"><h1 tabindex="-1">' + (baru ? 'Bahanmu sudah kami terima' : esc(Q.status[d.status] || d.status)) + '</h1><p>' + (baru ? 'Kami periksa dulu, lalu kami kabari lewat WhatsApp. Lama kerja mulai dihitung setelah DP dan bahannya lengkap.' : esc(Q.statusPembeli[d.status] || '')) + '</p>' +
      (d.status !== 'BATAL' ? '<ol class="bh-tahap">' + nama.map((n, i) => '<li class="' + (i < pos || d.status === 'SELESAI' ? 'beres' : i === pos ? 'kini' : '') + '"' + (i === pos ? ' aria-current="step"' : '') + '><i>' + (i < pos || d.status === 'SELESAI' ? T.ikon('check', 14) : i + 1) + '</i>' + n + '</li>').join('') + '</ol>' : '') +
      '<dl class="bh-data"><div><dt>Pesanan</dt><dd>' + esc(d.item) + '</dd></div><div><dt>Nomor</dt><dd>' + esc(d.id) + '</dd></div>' + (d.target ? '<div><dt>Perkiraan selesai</dt><dd>' + esc(T.tgl(d.target)) + '</dd></div>' : '') + (d.total ? '<div><dt>Biaya</dt><dd>' + T.rp(d.total) + (d.bayar === 'LUNAS' ? ', lunas' : d.dp ? ', DP ' + T.rp(d.dp) : '') + '</dd></div>' : '') + '</dl>' +
      (kur.length && d.bolehIsi ? '<div class="bh-kurang"><b>' + kur.length + ' bahan masih kami tunggu</b><ul>' + kur.slice(0, 8).map(x => '<li>' + esc(x.l) + '</li>').join('') + (kur.length > 8 ? '<li>dan ' + (kur.length - 8) + ' lainnya</li>' : '') + '</ul></div>' : '') +
      '<div class="bh-aksi">' + (d.hasil ? '<a class="btn utama" target="_blank" rel="noopener" href="' + esc(d.hasil) + '">Buka website-mu</a>' : '') + (S.wa ? wa(pesan) + (d.status === 'UJICOBA' ? 'Kirim revisi' : 'Kabari admin') + '</a>' : '') + (d.bolehIsi ? '<button type="button" class="btn garis" data-ke="0">' + (kur.length ? 'Lengkapi bahan' : 'Ubah jawaban') + '</button>' : '') + '<button type="button" class="btn garis" id="bh-salin2">Salin link ini</button></div></section></div>';
    $('#bh-salin2').onclick = () => T.salin(location.href, 'Link tersalin.'); const h = $('.bh-status h1'); if (h) h.focus({ preventScroll: true });
  }
  function layarGagal(t) { app.innerHTML = '<div class="bh-status"><section class="bh-kartu"><h1>Formulirnya belum bisa dibuka</h1><p>' + esc(t) + '</p><div class="bh-aksi"><button type="button" class="btn utama" id="bh-ulang">Coba lagi</button><a class="btn garis" href="bahan.html">Mulai dari awal</a></div></section></div>'; $('#bh-ulang').onclick = () => location.reload(); }

  async function muat() {
    const r = await api('jasa.muat', { k: S.k }); if (!r.success) return layarGagal(r.message || 'Periksa sambungan internetmu, lalu coba lagi.');
    S.d = r.data; ingat(); const tunda = S.d.bolehIsi && T.ls.get(lokal()); if (tunda && Object.keys(tunda).length) { Object.keys(tunda).forEach(k => { if (tunda[k] === null) delete S.d.isi[k]; else S.d.isi[k] = tunda[k]; }); S.ubah = tunda; simpan(); }
    if (S.d.status === 'DRAF') { const c = Q.periksa(rec()).kurang[0], B = bagian(); layarIsi(c && S.d.persen !== 0 && Object.keys(S.d.isi).length > 4 ? Math.max(0, B.findIndex(b => b.id === c.bagian)) : 0); } else layarStatus(false);
  }
  T.config().then(c => { S.wa = (c && c.WA_ADMIN_PUBLIK) || ''; }).catch(() => { });
  const co = U.get('contoh');
  if (co !== null) { const jenis = J.getJenis(co) ? co : 'lain', r = { jenis, paket: Q.paketDari({ jenis, paket: U.get('p') || 'profil' }) }, tb = {}; (U.get('t') || '').split(',').filter(Boolean).forEach(x => { tb[x] = 1; }); S.contoh = true; S.d = Object.assign({ id: '', nama: '', wa: '', item: Q.namaPilihan(r), tambahan: tb, isi: {}, berkas: [], status: 'DRAF', bolehIsi: true }, r); layarIsi(0); }
  else if (U.get('k')) { S.k = U.get('k'); muat(); } else layarMulai();
  window.TSDBahan = { S, simpan, layarIsi };
})();
