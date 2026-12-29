/* ============================================================
 * bungsaini.digital — checkin.js (penerima tamu di lokasi acara)
 * Link petugas: checkin.html#p=<token>. Token hanya ada di hash
 * (tidak terkirim ke server lewat URL) dan dikirim di body POST.
 * Scan QR memakai BarcodeDetector bawaan peramban (Chrome Android);
 * bila tidak ada, petugas mengetik kode 6 huruf atau mencari nama.
 * ============================================================ */
(function () {
  'use strict';
  const T = window.TSD, $ = T.$, $$ = T.$$, esc = T.esc;
  const token = new URLSearchParams(location.hash.slice(1)).get('p') || '';
  const app = $('#app');
  const st = { info: null, tamu: [], ringkas: { total: 0, hadir: 0, orang: 0 }, filter: 'belum', cari: '', jumlah: 1, v: '', sejak: '', petugas: T.ls.get('ptgNama') || '', sibuk: false };
  const bisaScan = 'BarcodeDetector' in window && navigator.mediaDevices && navigator.mediaDevices.getUserMedia;
  const jam = s => String(s || '').slice(11, 16);

  function pesan(ikon, judul, teks) { app.innerHTML = '<div class="layar-pesan">' + T.ikon(ikon, 56) + '<h2>' + esc(judul) + '</h2><p class="mut">' + esc(teks) + '</p></div>'; }
  if (!token) return pesan('lock', 'Link tidak lengkap', 'Buka link petugas yang dikirim pemilik acara.');

  function terapkan(d) {
    st.info = { judul: d.judul, nama: d.nama, acara: d.acara };
    st.tamu = d.tamu || []; st.ringkas = d.ringkas || st.ringkas; st.v = d.v || ''; st.sejak = d.sekarang || '';
  }
  async function masuk(diam) {
    const r = await T.api('petugas.masuk', { token }, { token: '' });
    if (!r.success) { if (!diam) pesan(r.code === 'AUTH' ? 'lock' : 'info', 'Tidak bisa membuka', r.message || 'Coba muat ulang halaman.'); return; }
    terapkan(r.data);
    if (diam && $('#ci-list')) { gambarRingkas(); gambarList(); } else gambar();
  }

  // ---------------- Tampilan ----------------
  function gambar() {
    const a = st.info.acara;
    app.innerHTML = '<header class="ci-kepala"><div><small>Penerima tamu</small><h1>' + esc(st.info.judul + (st.info.nama ? ' · ' + st.info.nama : '')) + '</h1>' + (a ? '<p>' + esc([a.nama, a.tempat].filter(Boolean).join(' · ')) + '</p>' : '') + '</div><div class="ci-ringkas" id="ci-ringkas"></div></header>' +
      '<main class="ci-badan">' +
      '<section class="ci-aksi kotak">' +
      (bisaScan ? '<button class="btn utama ci-scan" id="ci-scan">' + T.ikon('kamera', 22) + ' Scan QR tamu</button>' : '<p class="info-box">' + T.ikon('info') + '<span>Peramban ini belum mendukung scan QR. Ketik kode di bawah atau cari nama. Untuk scan, buka link ini di <b>Chrome Android</b>.</span></p>') +
      '<form class="ci-kode" id="ci-kode" autocomplete="off"><input class="inp" id="ci-kode-v" maxlength="12" placeholder="Kode tamu, mis. K7M2QX" aria-label="Kode tamu" autocapitalize="characters" spellcheck="false"><button class="btn" type="submit">Check-in</button></form>' +
      '<div class="ci-jumlah"><span>Jumlah orang</span><div class="ci-stepper"><button type="button" data-j="-1" aria-label="Kurangi">−</button><b id="ci-jml">1</b><button type="button" data-j="1" aria-label="Tambah">+</button></div></div>' +
      '<div id="ci-hasil" aria-live="polite"></div></section>' +
      '<section class="kotak"><div class="adm-alat"><label class="cari"><span class="ik">' + T.ikon('search', 18) + '</span><input id="ci-cari" placeholder="Cari nama tamu…" value="' + esc(st.cari) + '"></label></div>' +
      '<div class="chips" id="ci-filter">' + [['belum', 'Belum hadir'], ['sudah', 'Sudah hadir'], ['semua', 'Semua']].map(x => '<button class="chip' + (st.filter === x[0] ? ' aktif' : '') + '" data-f="' + x[0] + '">' + x[1] + '</button>').join('') + '</div>' +
      '<div id="ci-list" class="ci-list"></div>' +
      '<button class="btn garis kecil" id="ci-walkin" style="margin-top:12px">' + T.ikon('plus', 16) + ' Tamu tanpa undangan</button></section>' +
      '<section class="kotak ci-petugas"><label class="fld"><span>Nama petugas (tercatat di setiap check-in)</span><input class="inp" id="ci-ptg" maxlength="40" value="' + esc(st.petugas) + '" placeholder="mis. Meja 1 - Sari"></label></section>' +
      '</main>';
    gambarRingkas(); gambarList();
    if (bisaScan) $('#ci-scan').onclick = bukaScan;
    $('#ci-kode').onsubmit = e => { e.preventDefault(); const v = $('#ci-kode-v').value.trim(); if (v) checkin({ kode: v }).then(ok => { if (ok) $('#ci-kode-v').value = ''; }); };
    $$('[data-j]').forEach(b => { b.onclick = () => { st.jumlah = Math.min(20, Math.max(1, st.jumlah + +b.dataset.j)); $('#ci-jml').textContent = st.jumlah; }; });
    $('#ci-cari').oninput = T.debounce(e => { st.cari = e.target.value; gambarList(); }, 150);
    $('#ci-filter').onclick = e => { const b = e.target.closest('[data-f]'); if (!b) return; st.filter = b.dataset.f; $$('#ci-filter .chip').forEach(x => x.classList.toggle('aktif', x === b)); gambarList(); };
    $('#ci-list').onclick = e => {
      const b = e.target.closest('button'); if (!b) return;
      if (b.dataset.masuk) checkin({ id: b.dataset.masuk });
      if (b.dataset.batal) batal(b.dataset.batal);
    };
    $('#ci-walkin').onclick = async () => { const n = await T.tanya('Tamu tanpa undangan', 'Nama tamu', st.cari || ''); if (n && n.trim()) checkin({ nama: n.trim() }); };
    $('#ci-ptg').oninput = T.debounce(e => { st.petugas = e.target.value.trim(); T.ls.set('ptgNama', st.petugas); }, 300);
  }
  function gambarRingkas() {
    const r = st.ringkas, pct = r.total ? Math.round(r.hadir / r.total * 100) : 0;
    $('#ci-ringkas').innerHTML = '<div><b>' + r.hadir + '</b><small>dari ' + r.total + ' tamu</small></div><div><b>' + r.orang + '</b><small>orang hadir</small></div><i style="--p:' + pct + '%"></i>';
  }
  function gambarList() {
    const q = st.cari.toLowerCase();
    let l = st.tamu.filter(t => (st.filter === 'semua' || (st.filter === 'sudah') === !!t.hadir) && (!q || t.nama.toLowerCase().indexOf(q) > -1 || (t.kode || '').toLowerCase() === q));
    l.sort((a, b) => st.filter === 'sudah' ? String(b.hadir).localeCompare(String(a.hadir)) : a.nama.localeCompare(b.nama, 'id'));
    const lebih = l.length > 150; l = l.slice(0, 150);
    $('#ci-list').innerHTML = l.length ? l.map(t => '<div class="ci-tamu' + (t.hadir ? ' hadir' : '') + '"><div><b>' + esc(t.nama) + '</b><small>' + esc([t.grup, t.kode].filter(Boolean).join(' · ')) + '</small></div>' +
      (t.hadir ? '<span class="badge ok">Hadir ' + jam(t.hadir) + (t.jumlah > 1 ? ' · ' + t.jumlah + ' org' : '') + '</span><button class="ikon-btn" data-batal="' + esc(t.id) + '" aria-label="Batalkan check-in ' + esc(t.nama) + '">' + T.ikon('x', 18) + '</button>'
        : '<button class="btn kecil utama" data-masuk="' + esc(t.id) + '">Check-in</button>') + '</div>').join('') + (lebih ? '<p class="mut kecil" style="text-align:center">Ketik nama untuk mempersempit daftar.</p>' : '')
      : '<div class="kosong-box">' + T.ikon('users') + '<p>' + (q ? 'Tidak ada tamu bernama "' + esc(st.cari) + '". Gunakan tombol Tamu tanpa undangan.' : st.filter === 'sudah' ? 'Belum ada tamu yang check-in.' : 'Semua tamu sudah hadir.') + '</p></div>';
  }
  function gabungTamu(t) {
    const i = st.tamu.findIndex(x => x.id === t.id);
    if (i > -1) st.tamu[i] = t; else st.tamu.push(t);
  }
  function hasil(jenis, judul, teks) {
    const h = $('#ci-hasil'); if (!h) return;
    h.innerHTML = '<div class="ci-hasil ' + jenis + '">' + T.ikon(jenis === 'ok' ? 'check' : 'info', 28) + '<div><b>' + esc(judul) + '</b><span>' + esc(teks) + '</span></div></div>';
    if (navigator.vibrate) navigator.vibrate(jenis === 'ok' ? 60 : [40, 60, 40]);
  }

  // ---------------- Aksi ----------------
  async function checkin(o) {
    if (st.sibuk) return false;
    st.sibuk = true;
    const r = await T.api('petugas.checkin', Object.assign({ token, jumlah: st.jumlah, petugas: st.petugas }, o), { tulis: true, token: '' });
    st.sibuk = false;
    if (!r.success) { hasil('err', 'Tidak berhasil', r.message || 'Coba lagi.'); return false; }
    const t = r.data.tamu; gabungTamu(t); st.ringkas = r.data.ringkas || st.ringkas;
    if (r.data.sudah) hasil('warn', t.nama, 'Sudah check-in pukul ' + jam(t.hadir) + (t.jumlah > 1 ? ' (' + t.jumlah + ' orang)' : '') + '.');
    else hasil('ok', 'Selamat datang, ' + t.nama, (t.jumlah > 1 ? t.jumlah + ' orang · ' : '') + 'pukul ' + jam(t.hadir) + (t.grup ? ' · ' + t.grup : ''));
    st.jumlah = 1; if ($('#ci-jml')) $('#ci-jml').textContent = '1';
    gambarRingkas(); gambarList();
    return true;
  }
  async function batal(id) {
    const t = st.tamu.find(x => x.id === id); if (!t) return;
    if (!await T.konfirmasi('Batalkan check-in <b>' + esc(t.nama) + '</b>?', { ya: 'Batalkan', bahaya: true })) return;
    const r = await T.api('petugas.batal', { token, id }, { tulis: true, token: '' });
    if (!T.hasil(r)) return;
    t.hadir = ''; t.jumlah = 0; st.ringkas = r.data.ringkas || st.ringkas;
    gambarRingkas(); gambarList();
  }

  // ---------------- Scan QR ----------------
  let scan = null;
  async function bukaScan() {
    const lapis = document.createElement('div'); lapis.className = 'ci-kamera';
    lapis.innerHTML = '<video playsinline muted></video><div class="ci-bingkai"><i></i></div><p class="ci-petunjuk">Arahkan ke QR di HP tamu</p><div class="ci-kamera-hasil" aria-live="polite"></div><button class="btn utama ci-tutup">' + T.ikon('x', 18) + ' Selesai</button>';
    document.body.appendChild(lapis);
    const video = lapis.querySelector('video'), out = lapis.querySelector('.ci-kamera-hasil');
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'environment' }, audio: false }); }
    catch (e) { lapis.remove(); hasil('err', 'Kamera tidak bisa dibuka', 'Izinkan akses kamera untuk situs ini, atau ketik kode tamu.'); return; }
    video.srcObject = stream; await video.play().catch(() => {});
    const det = new window.BarcodeDetector({ formats: ['qr_code'] });
    scan = { aktif: true, terakhir: '', t: 0 };
    const tutup = () => { scan.aktif = false; stream.getTracks().forEach(t => t.stop()); lapis.remove(); };
    lapis.querySelector('.ci-tutup').onclick = tutup;
    const loop = async () => {
      if (!scan.aktif) return;
      try {
        const kode = (await det.detect(video)).map(x => x.rawValue).find(v => /^AAD[-:]?[A-Z0-9]{6,8}$/i.test(v || ''));
        if (kode && !st.sibuk && (kode !== scan.terakhir || Date.now() - scan.t > 6000)) {
          scan.terakhir = kode; scan.t = Date.now();
          out.innerHTML = '<span class="spinner"></span>';
          await checkin({ kode });
          out.innerHTML = $('#ci-hasil').innerHTML;
          setTimeout(() => { if (scan.aktif && Date.now() - scan.t >= 2400) out.innerHTML = ''; }, 2500);
        }
      } catch (e) { /* bingkai kosong */ }
      setTimeout(() => requestAnimationFrame(loop), 220);
    };
    loop();
  }

  // ---------------- Sinkron antarpetugas (murah: server balas {sama:true} bila tidak ada perubahan) ----------------
  async function pantau() {
    if (document.visibilityState !== 'visible' || st.sibuk || !st.info) return;
    const r = await T.api('petugas.sapa', { token, v: st.v, sejak: st.sejak }, { token: '' });
    if (!r.success || r.data.sama) return;
    st.v = r.data.v;
    (r.data.baru || []).forEach(t => { gabungTamu(t); if (t.hadir > st.sejak) st.sejak = t.hadir; });
    const lokal = st.tamu.filter(t => t.hadir).length;
    if (r.data.ringkas && (r.data.ringkas.hadir !== lokal || r.data.ringkas.total !== st.tamu.length)) return masuk(true);   // ada pembatalan/tamu baru dari HP lain
    st.ringkas = r.data.ringkas || st.ringkas;
    if ($('#ci-list')) { gambarRingkas(); gambarList(); }
  }
  setInterval(pantau, 12000);
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') pantau(); });

  T.hangatkan('toko');
  masuk(false);
})();
