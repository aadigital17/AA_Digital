/* ============================================================
 * bungsaini.digital — admin.js (panel admin SPA)
 * Bootstrap 1 panggilan · halaman "hidup" (render sekali, data SWR)
 * · optimistic UI · polling adaptif hanya saat tab aktif.
 * ============================================================ */
(function () {
  'use strict';
  const T = window.TSD, E = window.Engine, $ = T.$, $$ = T.$$, esc = T.esc;
  T.sesiKey = 'sesi';
  const A = $('#akar');
  const S = { me: null, boot: null, data: {}, hal: {}, poll: null, jedaPoll: 30000, job: false };
  const LINI_OPSI = [['', 'Semua lini'], ['UNDANGAN', 'Undangan'], ['KADO', 'Kado'], ['KALENDER', 'Kalender'], ['UNDUHAN', 'Unduhan']];
  const SHEET_IMPORT = ['Template', 'Paket', 'Promo', 'PromoAkun', 'Produk_Unduhan', 'Pengaturan', 'KlaimPromo', 'Pesanan', 'Pembayaran', 'Proyek', 'Tamu', 'RSVP_Ucapan', 'Kado_Log', 'Kalender_Isi', 'Kalender_Klaim', 'Unduhan_Log', 'CRM_Kontak', 'CRM_Interaksi', 'Log_Aktivitas'];
  const owner = () => S.me && S.me.role === 'OWNER';
  const MENU = [
    ['', 'Utama'], ['dashboard', 'home', 'Dashboard'], ['pesanan', 'card', 'Pesanan'], ['verifikasi', 'check', 'Verifikasi bayar', 'verifikasi'], ['proyek', 'edit', 'Proyek klien'], ['jasa', 'phone', 'Jasa website', 'jasa'],
    ['', 'Katalog'], ['studio', 'sparkle', 'Studio template'], ['paket', 'package', 'Paket & harga'], ['promo', 'tag', 'Promo'], ['follower', 'users', 'Promo follower', 'follower'], ['produk', 'download', 'Produk unduhan'],
    ['', 'Pelanggan'], ['masukan', 'inbox', 'Saran & masukan', 'masukan'], ['ulasan', 'star', 'Ulasan & rating'], ['kontak', 'users', 'Kontak (CRM)'], ['blast', 'send', 'Blast WhatsApp'], ['notif', 'bell', 'Notifikasi'],
    ['', 'Sistem'], ['laporan', 'chart', 'Laporan'], ['import', 'database', 'Import data', '', true], ['database', 'database', 'Database', '', true], ['pengaturan', 'settings', 'Pengaturan'], ['log', 'list', 'Log aktivitas']
  ];

  // ================= LOGIN =================
  function layarLogin(darurat) {
    A.innerHTML = '<div class="layar-login"><form class="kartu-login" id="f-login"><a class="logo" href="index.html"><img class="logo-img" src="assets/brand/logo-128.png" alt="Logo bungsaini.digital" width="40" height="40">Admin bungsaini<i>.digital</i></a><p class="mut" style="text-align:center;margin-bottom:18px">' + (darurat ? 'Akses darurat (hanya bila login biasa tidak bisa).' : 'Masuk untuk mengelola toko.') + '</p>' +
      T.form(darurat ? [{ k: 'username', label: 'Nama pengguna', wajib: true, auto: 'username' }, { k: 'password', label: 'Kata sandi', tipe: 'password', wajib: true, auto: 'current-password' }] : [{ k: 'email', label: 'Email', tipe: 'email', wajib: true, auto: 'username' }, { k: 'password', label: 'Kata sandi', tipe: 'password', wajib: true, auto: 'current-password' }]) +
      '<button class="btn utama blok" style="margin-top:16px">Masuk</button><p class="pesan-pin" id="login-msg" style="text-align:center;margin-top:10px"></p>' + (!T.siapKonfig() ? '<div class="info-box err">Isi GAS_URL di js/config.js terlebih dulu.</div>' : '') + '</form></div>';
    $('#f-login').onsubmit = async e => {
      e.preventDefault();
      const d = T.bacaForm(e.target), btn = e.target.querySelector('button');
      btn.disabled = true; btn.innerHTML = '<span class="spinner"></span>';
      const r = await T.api(darurat ? 'auth.darurat' : 'auth.login', d, { tulis: !darurat, token: '' });
      btn.disabled = false; btn.textContent = 'Masuk';
      if (!r.success) { $('#login-msg').textContent = r.message; return; }
      T.simpanSesi({ token: r.data.token, me: r.data.me });
      S.me = r.data.me; S.boot = r.data.boot;
      if (r.data.boot) T.cacheIsi('admin.boot', {}, r.data.boot);   // login → dashboard: 1 panggilan saja
      history.replaceState(null, '', location.pathname + '#/dashboard');
      aplikasi();
    };
  }
  T.on('auth', () => { T.cacheHapus(); T.hapusSesi(); clearInterval(S.poll); T.toast('Sesi berakhir. Silakan masuk kembali.', 'err'); layarLogin(false); });

  // ================= SHELL =================
  function aplikasi() {
    A.innerHTML = '<div class="adm"><aside class="sidebar" id="sidebar"><a class="logo" href="index.html" target="_blank"><img class="logo-img" src="assets/brand/logo-128.png" alt="Logo bungsaini.digital" width="40" height="40"><span id="sb-nama">bungsaini<i>.digital</i></span></a><nav class="menu-adm" id="menu-adm">' +
      MENU.filter(m => !m[4] || owner()).map(m => m[0] === '' ? '<div class="grup">' + m[1] + '</div>' : '<a href="#/' + m[0] + '" data-m="' + m[0] + '">' + T.ikon(m[1], 18) + '<span>' + m[2] + '</span>' + (m[3] ? '<span class="jumlah" id="cnt-' + m[3] + '" hidden></span>' : '') + '</a>').join('') +
      '</nav><div style="margin-top:18px;padding:12px;border-top:1px solid var(--line)"><b class="kecil">' + esc(S.me.nama || S.me.email) + '</b><br><small class="mut">' + esc(S.me.role) + (S.me.darurat ? ' · darurat' : '') + '</small><button class="btn kecil garis blok" id="btn-keluar" style="margin-top:8px">' + T.ikon('logout', 16) + ' Keluar</button></div></aside>' +
      '<div class="adm-utama"><header class="adm-kepala"><button class="ikon-btn" id="sb-buka" aria-label="Menu">' + T.ikon('menu') + '</button><h1 id="adm-judul">Dashboard</h1><a class="btn kecil garis" href="index.html" target="_blank">' + T.ikon('eye', 16) + ' Lihat toko</a></header><div class="adm-isi" id="adm-isi"></div></div></div>';
    $('#btn-keluar').onclick = () => { T.cacheHapus(); T.hapusSesi(); location.hash = ''; layarLogin(false); };
    const sb = $('#sidebar');
    $('#sb-buka').onclick = () => { sb.classList.add('buka'); const l = document.createElement('div'); l.className = 'lapis-sidebar'; l.onclick = () => { sb.classList.remove('buka'); l.remove(); }; document.body.appendChild(l); };
    $$('#menu-adm a').forEach(a => a.addEventListener('click', () => { sb.classList.remove('buka'); const l = $('.lapis-sidebar'); if (l) l.remove(); }));
    if (S.boot) terapkanBoot(S.boot);
    T.sesudahOtomatis = true;
    const rt = T.router({
      '/dashboard': halDashboard, '/pesanan': halPesanan, '/verifikasi': halVerifikasi, '/proyek': halProyek, '/studio': halStudio, '/paket': halPaket, '/promo': halPromo, '/follower': halFollower, '/produk': halProduk, '/masukan': halMasukan, '/jasa': p => window.TSDAdminJasa(p, { halaman, muat, owner, S }),
      '/kontak': halKontak, '/blast': halBlast, '/notif': halNotif, '/laporan': halLaporan, '/import': halImport, '/pengaturan': halPengaturan, '/log': halLog, '/ulasan': halUlasan, '/database': halDatabase, '*': halDashboard
    }, { setelah: k => { $$('#menu-adm a').forEach(a => a.classList.toggle('aktif', '/' + a.dataset.m === k)); const m = MENU.find(x => '/' + x[0] === k); $('#adm-judul').textContent = m ? m[2] : 'Dashboard'; } });
    mulaiPolling();
    // turbo2: data latar berubah → gambar ulang halaman aktif diam-diam (posisi gulir tetap)
    let tSegar = null;
    T.on('segar', () => { clearTimeout(tSegar); tSegar = setTimeout(() => { if (!$('.modal-latar')) rt.diam(); }, 150); });
    pasangPrefetch();
  }
  /** Ambil lebih dulu: data menu yang paling sering dibuka (idle) + menu yang didekati kursor/jari (niat). */
  const MUAT = {
    dashboard: () => [['admin.boot', {}]], pesanan: () => [['pesanan.list', { status: '', lini: '', q: '', dari: '', sampai: '' }]], verifikasi: () => [['pembayaran.antrean', {}]], proyek: () => [['proyek.list', { lini: '', q: '' }]],
    paket: () => [['paket.semua', {}]], promo: () => [['promo.list', {}]], follower: () => [['promo.klaim.list', { status: 'MENUNGGU' }]], produk: () => [['produk.list', {}]], masukan: () => [['masukan.list', {}]], jasa: () => [['jasa.list', {}]], blast: () => [['blast.list', {}]],
    notif: () => [['notif.setting', {}]], pengaturan: () => [['pengaturan.get', {}]], ulasan: () => [['ulasan.list', { status: '' }]], log: () => [['log.list', { q: '' }]]
  };
  function pasangPrefetch() {
    T.hangatkan('admin');
    T.prefetch(['pesanan', 'verifikasi', 'proyek', 'paket'].reduce((a, id) => a.concat(MUAT[id]()), []));
    const niat = {};
    ['mouseover', 'touchstart', 'focusin'].forEach(ev => document.addEventListener(ev, e => {
      const a = e.target.closest && e.target.closest('#menu-adm a[data-m]'); if (!a) return;
      const id = a.dataset.m, f = MUAT[id];
      if (!f || Date.now() - (niat[id] || 0) < 30000) return;
      niat[id] = Date.now(); T.prefetch(f(), true);
    }, { passive: true }));
  }
  function halaman(id) {
    const isi = $('#adm-isi');
    Object.values(S.hal).forEach(el => { el.hidden = true; });
    if (!S.hal[id]) { const el = document.createElement('div'); el.id = 'p-' + id; isi.appendChild(el); S.hal[id] = el; el.dataset.baru = '1'; }
    S.hal[id].hidden = false;
    const baru = S.hal[id].dataset.baru === '1'; S.hal[id].dataset.baru = '';
    return { el: S.hal[id], baru };
  }
  function terapkanBoot(b) {
    S.boot = b;
    $('#sb-nama').innerHTML = T.merek((b.sistem && b.sistem.namaToko) || 'bungsaini.digital');
    const c = $('#cnt-verifikasi'); if (c) { c.textContent = b.metrik.verifikasi; c.hidden = !b.metrik.verifikasi; }
    const cm = $('#cnt-masukan'); if (cm && b.metrik) { cm.textContent = b.metrik.masukanBaru || 0; cm.hidden = !b.metrik.masukanBaru; }
    const cj = $('#cnt-jasa'); if (cj && b.metrik) { cj.textContent = b.metrik.jasaMasuk || 0; cj.hidden = !b.metrik.jasaMasuk; }
    const cf = $('#cnt-follower'); if (cf) { cf.textContent = b.metrik.klaimPromo || 0; cf.hidden = !b.metrik.klaimPromo; }
  }
  function mulaiPolling() {
    clearInterval(S.poll);
    let diam = 0;
    ['click', 'keydown'].forEach(ev => document.addEventListener(ev, () => { diam = 0; }));
    S.poll = setInterval(async () => {
      if (document.visibilityState !== 'visible' || !T.token()) return;
      diam += 30;
      if (diam > 120 && diam % 60 !== 0) return; // diam lama → jarangkan
      const r = await T.api('admin.boot');
      if (r.success) { terapkanBoot(r.data); if (!S.hal.dashboard || !S.hal.dashboard.hidden) gambarDashboard(); }
    }, 30000);
  }
  const muat = (key, aksi, data, gambar) => { if (S.data[key]) gambar(S.data[key], true); return T.api(aksi, data).then(r => { if (r.success) { S.data[key] = r.data; gambar(r.data, false); } else T.toast(r.message, 'err'); return r; }); };

  // ================= DASHBOARD =================
  function halDashboard() {
    const { el } = halaman('dashboard');
    if (!S.boot) el.innerHTML = '<div class="metrik-grid">' + T.skeleton(6, 'kartu') + '</div>';
    else gambarDashboard();
    T.api('admin.boot').then(r => { if (r.success) { terapkanBoot(r.data); gambarDashboard(); } });
  }
  function gambarDashboard() {
    const el = S.hal.dashboard, b = S.boot; if (!el || !b) return;
    const m = b.metrik, s = b.sistem;
    const cek = [[s.urlToko, 'URL toko diisi', 'pengaturan'], [s.githubSiap, 'Katalog statis GitHub terhubung', 'pengaturan'], [s.fonnteAda, 'Token Fonnte (WhatsApp) diisi', 'pengaturan'], [s.waAktif || s.emailAktif, 'Notifikasi aktif', 'notif'], [m.templateTerbit > 0, 'Template sudah diterbitkan', 'studio']];
    el.innerHTML = (s.katalogKotor ? '<div class="info-box warn" style="margin-bottom:14px">' + T.ikon('refresh') + '<span style="flex:1">Ada perubahan template/paket yang belum diterbitkan ke katalog publik.</span><button class="btn kecil utama" id="db-terbit">Terbitkan katalog</button></div>' : '') +
      '<div class="metrik-grid"><div class="metrik biru"><small>' + T.ikon('chart', 16) + ' Omzet bulan ini</small><b>' + T.rp(m.omzetBulan) + '</b></div><div class="metrik"><small>Lunas bulan ini</small><b>' + m.lunasBulan + '</b></div><div class="metrik"><small>Hari ini</small><b>' + m.hariIni + ' · ' + T.rp(m.omzetHariIni) + '</b></div>' +
      '<a class="metrik" href="#/verifikasi" style="text-decoration:none;color:inherit"><small>Perlu verifikasi</small><b style="color:' + (m.verifikasi ? 'var(--warn)' : 'inherit') + '">' + m.verifikasi + ' bukti</b></a><a class="metrik" href="#/pesanan" style="text-decoration:none;color:inherit"><small>Menunggu bayar</small><b>' + m.menunggu + '</b></a><div class="metrik"><small>Proyek tayang</small><b>' + m.proyekAktif + '</b></div><div class="metrik"><small>Template terbit</small><b>' + m.templateTerbit.toLocaleString('id-ID') + '</b></div></div>' +
      '<div class="dua-kolom" style="margin-top:16px"><div class="kotak"><h3>Omzet 30 hari</h3><div class="grafik"><canvas id="g-30"></canvas></div></div><div class="kotak"><h3>Cek sistem</h3><div class="cek-sistem">' + cek.map(c => '<div class="' + (c[0] ? '' : 'belum') + '">' + T.ikon(c[0] ? 'check' : 'info', 18) + '<span style="flex:1">' + c[1] + '</span>' + (c[0] ? '' : '<a class="btn kecil" href="#/' + c[2] + '">Atur</a>') + '</div>').join('') + '</div><p class="mut kecil" style="margin-top:12px">Versi ' + esc(s.versi) + (T.Perf.ringkas() ? ' · respons rata-rata ' + T.Perf.ringkas().total + ' ms' : '') + '</p></div></div>' +
      '<div class="kotak" style="margin-top:16px"><div class="adm-alat"><h3 style="flex:1;margin:0">Pesanan terbaru</h3><a class="btn kecil" href="#/pesanan">Semua pesanan</a></div>' + T.tabel([{ k: 'kode', label: 'Kode', fmt: v => '<code>' + esc(v) + '</code>' }, { k: 'nama', label: 'Pembeli' }, { k: 'paket', label: 'Item' }, { k: 'nominal', label: 'Total', kelas: 'angka', fmt: v => T.rp(v) }, { k: 'status', label: 'Status', fmt: v => T.badgeStatus(v) }, { k: 'tanggal', label: 'Waktu', fmt: v => T.tgl(v, true) }], b.terbaru, { kunci: 'kode', kosong: 'Belum ada pesanan.' }) + '</div>';
    const bt = $('#db-terbit'); if (bt) bt.onclick = () => terbitkanKatalog(bt);
    grafik('g-30', { type: 'line', data: { labels: b.seri.map(x => T.tgl(x[0]).replace(/ \d{4}$/, '')), datasets: [{ label: 'Omzet', data: b.seri.map(x => x[1]), borderColor: '#1D4ED8', backgroundColor: 'rgba(29,78,216,.12)', fill: true, tension: .35, pointRadius: 0 }] }, options: opsiGrafik(true) });
  }
  const _g = {};
  async function grafik(id, cfg) {
    try { await T.muatScript(T.LIB.chart); } catch (e) { return; }
    const cv = document.getElementById(id); if (!cv) return;
    if (_g[id]) { _g[id].data = cfg.data; _g[id].update('none'); if (_g[id].canvas === cv) return; _g[id].destroy(); }
    _g[id] = new window.Chart(cv, cfg);
  }
  function opsiGrafik(rp, tumpuk) {
    return { responsive: true, maintainAspectRatio: false, interaction: { mode: 'index', intersect: false }, plugins: { legend: { display: !!tumpuk, position: 'bottom' }, tooltip: { callbacks: { label: c => c.dataset.label + ': ' + (rp ? T.rp(c.parsed.y) : c.parsed.y) } } },
      scales: { x: { stacked: !!tumpuk, grid: { display: false } }, y: { stacked: !!tumpuk, beginAtZero: true, ticks: { callback: v => rp ? (v >= 1e6 ? (v / 1e6) + ' jt' : v >= 1e3 ? (v / 1e3) + ' rb' : v) : v } } } };
  }
  /** 'semua' | 'tanpa' | null (batal) */
  const tanyaDraft = n => T.modal({ judul: 'Masih ada ' + n.toLocaleString('id-ID') + ' template draft', isi: '<p>Template draft <b>belum ikut katalog</b>. Terbitkan sekalian supaya semuanya tampil di toko?</p>', tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }, { teks: 'Tanpa draft', kelas: 'garis', nilai: 'tanpa' }, { teks: 'Ya, terbitkan semua', kelas: 'utama', nilai: 'semua' }] });
  async function terbitkanKatalog(btn) {
    // v2.7: template draft ditanyakan dulu, supaya tidak ada desain yang tampil tetapi belum ikut katalog
    let denganDraft = false;
    const ms = await T.api('master.list', { _fresh: true }), nd = ms.success ? +ms.data.draft || 0 : 0;
    if (nd) {
      const j = await tanyaDraft(nd); if (!j) return;
      denganDraft = j === 'semua';
    }
    const t = btn ? btn.innerHTML : ''; if (btn) { btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Menerbitkan…'; }
    const r = await T.api('katalog.terbitkan', { denganDraft }, { tulis: true, timeout: 120000 });
    if (btn) { btn.disabled = false; btn.innerHTML = t; }
    if (T.hasil(r)) { if (S.boot) S.boot.sistem.katalogKotor = false; gambarDashboard(); if (document.getElementById('st-grid')) muatTemplate(); }
  }

  // ================= PESANAN =================
  function halPesanan() {
    const { el, baru } = halaman('pesanan');
    if (baru) {
      el.innerHTML = '<div class="adm-alat"><select class="inp" id="ps-status"><option value="">Semua status</option>' + Object.keys(T.STATUS).map(k => '<option value="' + k + '">' + T.STATUS[k][0] + '</option>').join('') + '</select><select class="inp" id="ps-lini">' + LINI_OPSI.map(o => '<option value="' + o[0] + '">' + o[1] + '</option>').join('') + '</select>' +
        '<label class="cari"><span class="ik">' + T.ikon('search', 18) + '</span><input id="ps-q" placeholder="Kode, nama, email, WA…"></label><input type="date" class="inp" id="ps-dari" aria-label="Dari"><input type="date" class="inp" id="ps-sampai" aria-label="Sampai"></div>' +
        '<div class="adm-alat"><button class="btn kecil ok" id="ps-lunas" disabled>' + T.ikon('check', 16) + ' Lunas terpilih</button><button class="btn kecil garis" id="ps-batal" disabled>Batalkan terpilih</button><span style="flex:1"></span><button class="btn kecil utama" id="ps-manual">' + T.ikon('plus', 16) + ' Pesanan manual</button><button class="btn kecil garis" id="ps-csv">' + T.ikon('download', 16) + ' CSV</button></div><div id="ps-rekap" class="chips"></div><div id="ps-tabel">' + T.skeleton(6, 'baris') + '</div>';
      const segar = T.debounce(muatPesanan, 300);
      ['ps-status', 'ps-lini', 'ps-dari', 'ps-sampai'].forEach(id => { $('#' + id).onchange = muatPesanan; });
      $('#ps-q').oninput = segar;
      $('#ps-lunas').onclick = () => lunaskan(T.pilihan($('#ps-tabel')));
      $('#ps-batal').onclick = async () => { const k = T.pilihan($('#ps-tabel')); const a = await T.tanya('Batalkan ' + k.length + ' pesanan', 'Alasan pembatalan', ''); if (a === null) return; if (T.hasil(await T.api('pesanan.batal', { kodes: k, alasan: a }, { tulis: true }))) muatPesanan(); };
      $('#ps-manual').onclick = pesananManual;
      $('#ps-csv').onclick = () => { const d = S.data.pesanan; if (d) T.unduhTeks('pesanan.csv', T.csv(d.items, kolomPesanan().map(c => ({ k: c.k, label: c.label })))); };
    }
    muatPesanan();
  }
  function kolomPesanan() {
    return [{ k: 'kode', label: 'Kode', fmt: v => '<code>' + esc(v) + '</code>' }, { k: 'tanggal', label: 'Waktu', fmt: v => T.tgl(v, true) }, { k: 'nama', label: 'Pembeli', fmt: (v, r) => '<b>' + esc(v) + '</b><br><small class="mut">' + esc(r.wa) + '</small>' }, { k: 'paket', label: 'Item', fmt: (v, r) => esc(v) + (r.template ? '<br><small class="mut">' + esc(r.template) + '</small>' : '') }, { k: 'nominal', label: 'Total', kelas: 'angka', fmt: (v, r) => T.rp(v) + (r.promo ? '<br><small class="mut">' + esc(r.promo) + '</small>' : '') }, { k: 'status', label: 'Status', fmt: v => T.badgeStatus(v) }];
  }
  function muatPesanan() {
    const f = { status: $('#ps-status').value, lini: $('#ps-lini').value, q: $('#ps-q').value.trim(), dari: $('#ps-dari').value, sampai: $('#ps-sampai').value };
    T.api('pesanan.list', f).then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      S.data.pesanan = r.data;
      $('#ps-rekap').innerHTML = Object.keys(r.data.rekap).map(k => T.badge(((T.STATUS[k] || [k])[0]) + ': ' + r.data.rekap[k], (T.STATUS[k] || [])[1])).join('');
      $('#ps-tabel').innerHTML = T.tabel(kolomPesanan(), r.data.items, {
        kunci: 'kode', pilih: true, kosong: 'Tidak ada pesanan yang cocok.',
        aksi: p => '<button class="ikon-btn" data-detail="' + p.kode + '" aria-label="Detail">' + T.ikon('eye', 18) + '</button>' + (['MENUNGGU', 'MENUNGGU_VERIFIKASI', 'KEDALUWARSA'].indexOf(p.status) > -1 ? '<button class="btn kecil ok" data-lunas="' + p.kode + '">Lunas</button>' : '')
      });
      const t = $('#ps-tabel table'); if (t) t.classList.add('kartu-hp');
      T.pasangPilihSemua($('#ps-tabel'));
      $('#ps-tabel').onchange = () => { const n = T.pilihan($('#ps-tabel')).length; $('#ps-lunas').disabled = !n; $('#ps-batal').disabled = !n; };
      $$('[data-lunas]', $('#ps-tabel')).forEach(b => { b.onclick = () => lunaskan([b.dataset.lunas]); });
      $$('[data-detail]', $('#ps-tabel')).forEach(b => { b.onclick = () => detailPesanan(r.data.items.find(x => x.kode === b.dataset.detail)); });
    });
  }
  async function lunaskan(kodes, grup) {
    if (!kodes.length && !grup) return;
    if (!await T.konfirmasi('Tandai <b>' + (grup ? 'semua pesanan dalam bukti ini' : kodes.length + ' pesanan') + '</b> sebagai LUNAS? Link akses & kwitansi akan dikirim otomatis ke pembeli.', { ya: 'Ya, tandai lunas' })) return false;
    const r = await T.api('pesanan.lunas', grup ? { grup } : { kodes }, { tulis: true, timeout: 120000 });
    if (!T.hasil(r)) return false;
    tampilAkses(r.data);
    if (S.hal.pesanan && !S.hal.pesanan.hidden) muatPesanan();
    T.api('admin.boot').then(x => { if (x.success) terapkanBoot(x.data); });
    return true;
  }
  function tampilAkses(list) {
    T.modal({
      judul: 'Pesanan lunas ✓', isi: '<p class="mut" style="margin-bottom:10px">Link sudah dikirim otomatis bila notifikasi aktif. Salin bila ingin mengirim manual:</p>' + list.map(h => '<div class="kotak" style="padding:14px"><b>' + esc(h.kode) + '</b> · <small>' + esc(h.no_kwitansi) + '</small>' +
        Object.keys(h.aksesPublik || {}).map(k => '<div class="adm-alat" style="margin:8px 0 0"><span class="badge">' + esc({ edit: 'Editor (pribadi)', publik: 'Halaman publik', unduh: 'Link unduh' }[k] || k) + '</span><input class="inp" readonly value="' + esc(h.aksesPublik[k]) + '" style="flex:1"><button class="btn kecil" data-salin="' + esc(h.aksesPublik[k]) + '">' + T.ikon('copy', 16) + '</button></div>').join('') + '</div>').join(''),
      tombol: [{ teks: 'Selesai', kelas: 'utama', nilai: true }], onBuka: m => $$('[data-salin]', m).forEach(b => { b.onclick = () => T.salin(b.dataset.salin); })
    });
  }
  function detailPesanan(p) {
    if (!p) return;
    const baris = [['Kode', p.kode], ['Status', (T.STATUS[p.status] || [p.status])[0]], ['Waktu', T.tgl(p.tanggal, true)], ['Pembeli', p.nama], ['Email', p.email], ['WhatsApp', p.wa], ['Item', p.paket], ['Template', p.template], ['Kategori', p.kategori], ['Total', T.rp(p.nominal)], ['Potongan', p.potongan ? T.rp(p.potongan) + ' (' + p.promo + ')' : '-'], ['Lunas', p.lunas ? T.tgl(p.lunas, true) + ' oleh ' + p.oleh : '-'], ['Kwitansi', p.kwitansi || '-'], ['Proyek', p.proyek || '-'], ['Sumber', p.sumber], ['Catatan', p.catatan || '-']];
    const tombol = [{ teks: 'Tutup', kelas: 'garis', nilai: null }];
    if (p.wa) tombol.unshift({ teks: 'Chat WA', kelas: 'garis', aksi: () => { window.open(T.waLink(p.wa, 'Halo ' + p.nama + ', terkait pesanan ' + p.kode + '…'), '_blank'); return false; } });
    if (p.status === 'MENUNGGU_VERIFIKASI') tombol.unshift({ teks: 'Tolak', kelas: 'bahaya', aksi: async () => { const c = await T.tanya('Tolak konfirmasi', 'Catatan untuk pembeli', 'Pembayaran belum kami terima.'); if (c === null) return false; if (T.hasil(await T.api('pesanan.tolak', { kodes: [p.kode], catatan: c }, { tulis: true }))) muatPesanan(); } });
    if (['MENUNGGU', 'MENUNGGU_VERIFIKASI', 'KEDALUWARSA'].indexOf(p.status) > -1) tombol.push({ teks: 'Tandai lunas', kelas: 'ok', aksi: async () => { const ok = await lunaskan([p.kode]); return ok ? true : false; } });
    if (p.proyek) tombol.unshift({ teks: 'Buka proyek', kelas: 'garis', aksi: () => { location.hash = '#/proyek'; setTimeout(() => detailProyek(p.proyek), 300); } });
    T.modal({ judul: 'Detail pesanan', isi: '<div class="ringkas">' + baris.map(b => '<div><span class="mut">' + b[0] + '</span><span style="text-align:right">' + esc(b[1] || '-') + '</span></div>').join('') + '</div>', tombol });
  }
  async function pesananManual() {
    const pk = await T.api('paket.semua'), pr = await T.api('produk.list');
    const opsi = (pk.data || []).filter(p => p.status === 'AKTIF').map(p => ['P:' + p.id_paket, p.nama + ' — ' + T.rp(p.harga)]).concat((pr.data || []).filter(p => p.status === 'AKTIF').map(p => ['D:' + p.id_produk, '[Unduhan] ' + p.nama + ' — ' + T.rp(p.harga)]));
    T.modal({
      judul: 'Pesanan manual', isi: '<p class="mut kecil" style="margin-bottom:10px">Untuk penjualan transfer langsung / offline. Bila ditandai lunas, link akses langsung dibuat.</p>' + T.form([
        { k: 'nama', label: 'Nama pembeli', wajib: true }, { k: 'email', label: 'Email', tipe: 'email', wajib: true, lebar: 'setengah' }, { k: 'wa', label: 'WhatsApp', tipe: 'tel', wajib: true, lebar: 'setengah' },
        { k: 'item', label: 'Paket / produk', tipe: 'select', opsi }, { k: 'kode_template', label: 'Kode template (untuk undangan/kado/kalender)', ph: 'UND-L01-P01-O1' }, { k: 'kategori', label: 'Kategori (opsional)', ph: 'pernikahan / ultah / …', lebar: 'setengah' }, { k: 'promo', label: 'Kode promo (opsional)', lebar: 'setengah' },
        { k: 'catatan', label: 'Catatan', tipe: 'textarea', rows: 2 }, { k: 'lunas', label: 'Langsung tandai lunas', tipe: 'switch', def: true }]),
      tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }, { teks: 'Buat pesanan', kelas: 'utama', aksi: async m => {
        if (!T.validasi(m)) return false;
        const d = T.bacaForm(m), it = d.item.split(':');
        const r = await T.api('pesanan.manual', Object.assign(d, it[0] === 'P' ? { id_paket: it[1] } : { id_produk: it[1] }), { tulis: true });
        if (!T.hasil(r)) return false;
        if (r.data.akses) tampilAkses([{ kode: r.data.kode, no_kwitansi: '', aksesPublik: r.data.akses }]);
        muatPesanan();
      } }]
    });
  }

  // ================= VERIFIKASI =================
  function halVerifikasi() {
    const { el } = halaman('verifikasi');
    el.innerHTML = '<div id="vf-list">' + T.skeleton(3, 'kartu') + '</div><div class="kotak" style="margin-top:16px"><div class="adm-alat"><h3 style="flex:1;margin:0">Log webhook Lynk.id</h3><button class="btn kecil garis" id="vf-wh">Muat</button></div><div id="vf-whbox"></div></div>';
    $('#vf-wh').onclick = async () => {
      const r = await T.api('webhook.log');
      if (!r.success) return T.toast(r.message, 'err');
      $('#vf-whbox').innerHTML = '<p class="mut kecil" style="margin-bottom:8px">Status webhook: ' + (r.data.aktif ? T.badge('Aktif', 'ok') : T.badge('Nonaktif', 'mut')) + '</p>' + T.tabel([{ k: 'waktu', label: 'Waktu', fmt: v => T.tgl(v, true) }, { k: 'status', label: 'Status', fmt: v => T.badge(v, v === 'COCOK' ? 'ok' : v === 'DUPLIKAT' ? 'mut' : 'warn') }, { k: 'kode_cocok', label: 'Pesanan' }, { k: 'nominal', label: 'Nominal', fmt: v => T.rp(v) }, { k: 'email', label: 'Email' }], r.data.items, { kunci: 'id', kosong: 'Belum ada webhook masuk.' });
    };
    muatVerifikasi();
  }
  function muatVerifikasi() {
    T.api('pembayaran.antrean').then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      const c = $('#cnt-verifikasi'); if (c) { c.textContent = r.data.jumlahBukti; c.hidden = !r.data.jumlahBukti; }
      $('#vf-list').innerHTML = r.data.items.length ? r.data.items.map(g => '<div class="kotak" data-grup="' + esc(g.grup) + '"><div class="adm-alat"><div style="flex:1"><b>' + esc(g.email) + '</b><br><small class="mut">' + T.tgl(g.tanggal, true) + (g.ref ? ' · Ref: ' + esc(g.ref) : '') + '</small></div><b style="font-family:var(--fj);font-size:1.3rem;color:var(--pr)">' + T.rp(g.total) + '</b></div>' +
        T.tabel([{ k: 'kode', label: 'Kode', fmt: v => '<code>' + esc(v) + '</code>' }, { k: 'nama', label: 'Pembeli' }, { k: 'item', label: 'Item' }, { k: 'nominal', label: 'Nominal', kelas: 'angka', fmt: v => T.rp(v) }], g.pesanan, { kunci: 'kode' }) +
        (g.catatan ? '<p class="mut kecil" style="margin-top:8px">Catatan pembeli: ' + esc(g.catatan) + '</p>' : '') + '<div class="bukti-box"></div>' +
        '<div class="adm-alat" style="margin-top:12px">' + (g.bukti ? '<button class="btn kecil garis" data-bukti="' + esc(g.bukti) + '">' + T.ikon('image', 16) + ' Lihat bukti</button>' : '<span class="mut kecil">Tanpa gambar bukti — cek ref di dashboard Lynk.id</span>') + '<span style="flex:1"></span><button class="btn kecil bahaya" data-tolak="' + esc(g.grup) + '">Tolak</button><button class="btn ok" data-lunasg="' + esc(g.grup) + '">' + T.ikon('check', 18) + ' Lunas semua (' + g.pesanan.length + ')</button></div></div>').join('')
        : '<div class="kosong-box">' + T.ikon('check') + '<p>Tidak ada pembayaran yang menunggu verifikasi. 🎉</p></div>';
      $$('[data-bukti]').forEach(b => { const kartu = b.closest('[data-grup]'); b.onclick = async () => { b.disabled = true; b.innerHTML = '<span class="spinner"></span>'; const x = await T.api('pembayaran.bukti', { bukti_id: b.dataset.bukti }); if (!x.success) { b.disabled = false; b.textContent = 'Lihat bukti'; return T.toast(x.message, 'err'); } kartu.querySelector('.bukti-box').innerHTML = '<img class="bukti-img" src="data:' + x.data.mime + ';base64,' + x.data.b64 + '" alt="Bukti bayar">'; b.remove(); }; });
      $$('[data-lunasg]').forEach(b => { b.onclick = async () => { const kartu = b.closest('[data-grup]'); kartu.style.opacity = .5; const ok = await lunaskan([], b.dataset.lunasg); if (ok) kartu.remove(); else kartu.style.opacity = 1; if (!$('[data-grup]')) muatVerifikasi(); }; });
      $$('[data-tolak]').forEach(b => { b.onclick = async () => { const c = await T.tanya('Tolak konfirmasi', 'Catatan untuk pembeli', 'Pembayaran belum kami terima. Mohon cek kembali.', { multi: true }); if (c === null) return; if (T.hasil(await T.api('pesanan.tolak', { grup: b.dataset.tolak, catatan: c }, { tulis: true }))) muatVerifikasi(); }; });
    });
  }

  // ================= PROYEK =================
  function halProyek() {
    const { el, baru } = halaman('proyek');
    if (baru) {
      el.innerHTML = '<div class="adm-alat"><select class="inp" id="pj-lini">' + LINI_OPSI.slice(0, 4).map(o => '<option value="' + o[0] + '">' + o[1] + '</option>').join('') + '</select><label class="cari"><span class="ik">' + T.ikon('search', 18) + '</span><input id="pj-q" placeholder="Nama, slug, kode pesanan…"></label></div><div id="pj-tabel">' + T.skeleton(6, 'baris') + '</div>';
      $('#pj-lini').onchange = muatProyek; $('#pj-q').oninput = T.debounce(muatProyek, 300);
    }
    muatProyek();
  }
  function muatProyek() {
    T.api('proyek.list', { lini: $('#pj-lini').value, q: $('#pj-q').value.trim() }).then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      S.data.proyek = r.data;
      $('#pj-tabel').innerHTML = T.tabel([{ k: 'nama', label: 'Klien', fmt: (v, p) => '<b>' + esc(v) + '</b><br><small class="mut">' + esc(p.kode) + '</small>' }, { k: 'lini', label: 'Lini', fmt: v => T.badge(v, 'info') }, { k: 'slug', label: 'Alamat', fmt: v => '<code>' + esc(v) + '</code>' }, { k: 'terbit', label: 'Terbit', fmt: v => v ? T.badge('Terbit', 'ok') : T.badge('Draf', 'mut') }, { k: 'aktif', label: 'Edit s.d.', fmt: v => T.tgl(v) }, { k: 'status', label: 'Status', fmt: v => T.badge(v, v === 'AKTIF' ? 'ok' : 'err') }],
        r.data, { kunci: 'id', kosong: 'Belum ada proyek.', aksi: p => '<button class="btn kecil" data-pj="' + p.id + '">Kelola</button>' });
      const t = $('#pj-tabel table'); if (t) t.classList.add('kartu-hp');
      $$('[data-pj]').forEach(b => { b.onclick = () => detailProyek(b.dataset.pj); });
    });
  }
  async function detailProyek(id) {
    const r = await T.api('proyek.get', { id });
    if (!r.success) return T.toast(r.message, 'err');
    const b = r.data, p = b.proyek;
    T.modal({
      judul: 'Proyek ' + p.nama, lebar: 'lebar', isi: '<div style="display:grid;grid-template-columns:110px 1fr;gap:16px;align-items:start"><div style="border-radius:14px;overflow:hidden;border:1px solid var(--line)">' + E.thumb(p.kode) + '</div><div class="ringkas">' +
        [['Lini', p.lini], ['Template', p.kode], ['Pesanan', p.kodePesanan], ['Paket', p.paket], ['Email / WA', p.email + ' · ' + p.wa], ['Edit sampai', T.tgl(p.aktifSampai, true)], ['Tayang sampai', T.tgl(p.tayangSampai, true)], ['PIN', p.pinAda ? 'Sudah dibuat' : 'Belum dibuat'], ['Status', p.status + (p.terbit ? ' · terbit' : ' · draf')], ['Revisi', !p.revisi || !p.revisi.batas ? 'Tanpa batas' : (p.revisi.pakai + ' dari ' + p.revisi.total + ' terpakai' + (p.revisi.buka ? ' · sedang terbuka' : ''))]].map(x => '<div><span class="mut">' + x[0] + '</span><span>' + esc(x[1]) + '</span></div>').join('') +
        '</div></div><div class="adm-alat" style="margin-top:14px"><a class="btn kecil" target="_blank" rel="noopener" href="' + esc(b.linkPublik) + '">' + T.ikon('eye', 16) + ' Halaman publik</a><a class="btn kecil" href="edit.html#admin=' + esc(p.id) + '">' + T.ikon('edit', 16) + ' Edit atas nama klien</a></div>',
      tombol: [
        { teks: 'Link akses baru', kelas: 'garis', aksi: async () => { const kirim = await T.konfirmasi('Buat link akses baru? Link lama langsung tidak berlaku. Kirim otomatis ke WA/email klien?', { ya: 'Buat & kirim' }); const x = await T.api('proyek.aksesBaru', { id, kirim }, { tulis: true }); if (T.hasil(x)) tampilAkses([{ kode: p.kodePesanan, no_kwitansi: '', aksesPublik: { edit: x.data.link } }]); return false; } },
        { teks: 'Reset PIN', kelas: 'garis', aksi: async () => { if (await T.konfirmasi('Reset PIN klien? Klien membuat PIN baru saat membuka link.')) T.hasil(await T.api('proyek.resetPin', { id }, { tulis: true })); return false; } },
        { teks: '+ Revisi', kelas: 'garis', aksi: async () => { const n = await T.tanya('Tambah kesempatan revisi', 'Berapa kali revisi tambahan untuk klien ini? (mis. setelah klien membayar biaya revisi)', '1'); if (n === null) return false; T.hasil(await T.api('proyek.revisi.tambah', { id, jumlah: +n }, { tulis: true })); return false; } },
        { teks: 'Perpanjang', kelas: 'garis', aksi: async () => { const h = await T.tanya('Perpanjang masa aktif', 'Tambah hari edit (tayang ikut diperpanjang sama)', '30'); if (h === null) return false; T.hasil(await T.api('proyek.perpanjang', { id, hari: +h, tayangHari: +h }, { tulis: true })); muatProyek(); return false; } },
        { teks: '♾ Tayang selamanya', kelas: 'garis', aksi: async () => { if (String(p.tayangSampai).slice(0, 4) >= '9000') { T.toast('Halaman ini sudah tayang selamanya.', 'ok'); return false; } if (!await T.konfirmasi('Jadikan halaman ini tayang selamanya (upgrade Lifetime)? Masa edit tidak berubah.', { ya: 'Jadikan selamanya' })) return false; T.hasil(await T.api('proyek.perpanjang', { id, selamanya: true }, { tulis: true })); muatProyek(); return false; } },
        { teks: p.status === 'AKTIF' ? 'Nonaktifkan' : 'Aktifkan', kelas: p.status === 'AKTIF' ? 'bahaya' : 'ok', aksi: async () => { if (!await T.konfirmasi(p.status === 'AKTIF' ? 'Nonaktifkan proyek? Halaman publik & editor tidak bisa dibuka.' : 'Aktifkan kembali proyek?', { bahaya: p.status === 'AKTIF' })) return false; if (T.hasil(await T.api('proyek.status', { id, status: p.status === 'AKTIF' ? 'NONAKTIF' : 'AKTIF' }, { tulis: true }))) muatProyek(); } }
      ].concat(owner() && p.status !== 'DIHAPUS' ? [
        { teks: 'Hapus data permanen', kelas: 'bahaya', aksi: async () => { const k = await T.tanya('Hapus data proyek permanen', 'Untuk permintaan hapus data dari klien. Isi proyek, data tamu, RSVP, dan media akan dihapus dan tidak bisa dikembalikan. Ketik slug proyek untuk konfirmasi: ' + p.slug, ''); if (k === null) return false; if (T.hasil(await T.api('proyek.hapus', { id, konfirmasi: k }, { tulis: true }))) { muatProyek(); return true; } return false; } }
      ] : [])
    });
  }

  // ================= STUDIO TEMPLATE =================
  const ST = { lini: 'UNDANGAN', status: '', q: '', page: 1 };
  /** Jumlah template kurasi (sama dengan generator di server). */
  const totalKurasi = (lini, lm) => lini !== 'UNDANGAN' ? E.kodeKhusus(lini).length : E.D.signature.reduce((s, t) => s + t.varian.length, 0) + E.D.konsep.reduce((s, t) => s + t.varian.length, 0) + E.D.ornamen.reduce((s, o) => s + E.tema(o.tema).palet.length, 0) * Math.min(lm || E.N.L, E.N.L);
  const rb = n => n.toLocaleString('id-ID');
  function halStudio() {
    const { el, baru } = halaman('studio');
    E.muatSemuaFont();
    if (baru) {
      el.innerHTML = '<div class="dua-kolom"><div class="kotak"><h3>Generator template massal</h3><p class="mut kecil" style="margin:-6px 0 12px">Membuat kombinasi layout × palet × ornamen/animasi dalam 10 tema. Setiap ornamen hanya dipasangkan dengan palet yang cocok untuk temanya, dan kombinasi yang kontrasnya kurang dari 4,5:1 otomatis ditolak. Aman diulang (tidak menggandakan).</p>' +
        T.form([{ k: 'lini', label: 'Lini', tipe: 'select', opsi: [['SEMUA', 'Semua (' + rb(totalKurasi('UNDANGAN') + totalKurasi('KADO') + totalKurasi('KALENDER')) + ')'], ['UNDANGAN', 'Undangan (' + rb(totalKurasi('UNDANGAN')) + ')'], ['KADO', 'Kado (' + rb(totalKurasi('KADO')) + ')'], ['KALENDER', 'Kalender (' + rb(totalKurasi('KALENDER')) + ')']], lebar: 'setengah' }, { k: 'layoutMaks', label: 'Jumlah layout undangan', tipe: 'number', min: 1, max: E.N.L, def: E.N.L, lebar: 'setengah', bantu: 'Fase 1: isi 8 (semua ' + E.D.cover.length + ' cover, ≈' + rb(totalKurasi('UNDANGAN', 8)) + ' undangan)' }, { k: 'terbitkan', label: 'Langsung terbitkan', tipe: 'switch', def: true, bantu: 'Bila mati, hasil masuk DRAFT untuk ditinjau dulu' }]) +
        '<button class="btn utama" id="gen-jalan" style="margin-top:12px">' + T.ikon('sparkle', 18) + ' Jalankan generator</button><div id="gen-prog" style="margin-top:14px"></div></div>' +
        '<div class="kotak"><h3>Katalog publik</h3><div id="st-rekap" class="cek-sistem"></div><button class="btn utama blok" id="st-terbit" style="margin-top:12px">' + T.ikon('refresh', 18) + ' Terbitkan katalog</button><p class="mut kecil" style="margin-top:8px" id="st-gh"></p></div></div>' +
        '<div class="kotak" style="margin-top:16px"><div class="adm-alat"><div class="chips" id="st-lini" style="padding:0"></div><select class="inp" id="st-status"><option value="">Semua status</option><option value="TERBIT">Terbit</option><option value="DRAFT">Draft</option><option value="ARSIP">Arsip</option></select><label class="cari"><span class="ik">' + T.ikon('search', 18) + '</span><input id="st-q" placeholder="Kode / nama / tag"></label></div>' +
        '<div class="adm-alat"><button class="btn kecil ok" data-st="TERBIT">Terbitkan terpilih</button><button class="btn kecil garis" data-st="DRAFT">Jadikan draft</button><button class="btn kecil garis" data-st="ARSIP">Arsipkan</button><button class="btn kecil" id="st-semua-draft">Terbitkan semua draft</button><span class="mut kecil" id="st-info" style="margin-left:auto"></span></div><div class="grid-tpl" id="st-grid"></div><div class="muat-lagi adm-alat" style="justify-content:center"><button class="btn kecil" id="st-prev">' + T.ikon('kiri', 16) + '</button><span id="st-hal" class="mut kecil"></span><button class="btn kecil" id="st-next">' + T.ikon('kanan', 16) + '</button></div></div>';
      $('#st-lini').innerHTML = ['UNDANGAN', 'KADO', 'KALENDER'].map(l => '<button class="chip' + (l === ST.lini ? ' aktif' : '') + '" data-l="' + l + '">' + l[0] + l.slice(1).toLowerCase() + '</button>').join('');
      $('#st-lini').onclick = e => { const b = e.target.closest('[data-l]'); if (!b) return; ST.lini = b.dataset.l; ST.page = 1; $$('#st-lini .chip').forEach(x => x.classList.toggle('aktif', x === b)); muatTemplate(); };
      $('#st-status').onchange = e => { ST.status = e.target.value; ST.page = 1; muatTemplate(); };
      $('#st-q').oninput = T.debounce(e => { ST.q = e.target.value.trim(); ST.page = 1; muatTemplate(); }, 300);
      $('#st-prev').onclick = () => { if (ST.page > 1) { ST.page--; muatTemplate(); } };
      $('#st-next').onclick = () => { ST.page++; muatTemplate(); };
      $$('[data-st]', el).forEach(b => { b.onclick = async () => { const k = T.$$('.pilih-tpl:checked', el).map(x => x.value); if (!k.length) return T.toast('Pilih template dulu.', 'err'); if (T.hasil(await T.api('template.status', { kodes: k, status: b.dataset.st }, { tulis: true }))) muatTemplate(); }; });
      $('#st-semua-draft').onclick = async () => { if (await T.konfirmasi('Terbitkan semua template DRAFT di lini ' + ST.lini + '?')) if (T.hasil(await T.api('template.status', { semuaDraft: true, lini: ST.lini, status: 'TERBIT' }, { tulis: true }))) muatTemplate(); };
      $('#st-terbit').onclick = () => terbitkanKatalog($('#st-terbit')).then(muatMaster);
      $('#gen-jalan').onclick = jalankanGenerator;
    }
    muatMaster(); muatTemplate();
  }
  function muatMaster() {
    T.api('master.list').then(r => {
      if (!r.success) return;
      $('#st-gh').innerHTML = r.data.githubSiap ? '✓ GitHub terhubung: katalog statis super cepat.' : '⚠ GitHub belum diatur — katalog dilayani dari cache server. Isi token di Pengaturan → Integrasi.';
      if (r.data.kotor) $('#st-terbit').classList.add('utama');
      if (r.data.job && r.data.job.status === 'BERJALAN' && !S.job) lanjutGenerator(r.data.job);
      else gambarJob(r.data.job);
    });
  }
  function muatTemplate() {
    T.api('template.list', { lini: ST.lini, status: ST.status, q: ST.q, page: ST.page, size: 60 }).then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      const d = r.data, rk = d.rekap, maks = Math.max(1, Math.ceil(d.total / d.size));
      if (ST.page > maks) { ST.page = maks; }
      $('#st-rekap').innerHTML = ['UNDANGAN', 'KADO', 'KALENDER'].map(l => '<div>' + T.ikon(l === 'UNDANGAN' ? 'envelope' : l === 'KADO' ? 'gift' : 'calendar', 18) + '<span style="flex:1">' + l[0] + l.slice(1).toLowerCase() + '</span>' + T.badge((rk[l + '|TERBIT'] || 0) + ' terbit', 'ok') + T.badge((rk[l + '|DRAFT'] || 0) + ' draft', 'mut') + '</div>').join('');
      $('#st-info').textContent = d.total.toLocaleString('id-ID') + ' template';
      $('#st-hal').textContent = 'Hal ' + ST.page + ' / ' + maks;
      $('#st-grid').innerHTML = d.items.length ? d.items.map(t => '<label class="kartu-tpl" style="cursor:pointer"><input type="checkbox" class="pilih-tpl" value="' + t.kode + '">' + E.thumb(t.kode) + '<span class="meta"><b>' + esc(t.nama) + '</b><small>' + esc(t.kode) + ' · ' + T.badge(t.status, t.status === 'TERBIT' ? 'ok' : 'mut') + (t.skor ? ' · ' + t.skor + ' terjual' : '') + '</small></span></label>').join('')
        : '<div class="kosong-box" style="grid-column:1/-1">' + T.ikon('sparkle') + '<p>Belum ada template. Jalankan generator di atas.</p></div>';
    });
  }
  async function jalankanGenerator() {
    const f = T.bacaForm($('#p-studio .kotak'));
    if (!await T.konfirmasi('Jalankan generator untuk <b>' + f.lini + '</b>? Proses berjalan bertahap (batch 200) dan tetap lanjut di latar belakang bila halaman ditutup.')) return;
    $('#gen-jalan').disabled = true;
    const r = await T.api('template.generate', { lini: f.lini, layoutMaks: f.layoutMaks, terbitkan: f.terbitkan }, { tulis: true, timeout: 120000 });
    if (!T.hasil(r)) { $('#gen-jalan').disabled = false; return; }
    lanjutGenerator(r.data);
  }
  async function lanjutGenerator(job) {
    S.job = true; $('#gen-jalan').disabled = true;
    while (job && job.status === 'BERJALAN' && !$('#p-studio').hidden) {
      gambarJob(job);
      const r = await T.api('template.generate', { lanjut: true }, { tulis: true, timeout: 120000 });
      if (!r.success) { T.toast(r.message, 'err'); break; }
      job = r.data;
    }
    S.job = false; $('#gen-jalan').disabled = false; gambarJob(job);
    if (job && job.status === 'SELESAI') { T.toast('Generator selesai: ' + job.dibuat + ' template baru.', 'ok'); muatTemplate(); muatMaster(); }
  }
  function gambarJob(j) {
    const box = $('#gen-prog'); if (!box) return;
    if (!j) { box.innerHTML = ''; return; }
    const tot = { UNDANGAN: totalKurasi('UNDANGAN', j.layoutMaks), KADO: totalKurasi('KADO'), KALENDER: totalKurasi('KALENDER') }, semua = j.lini.reduce((s, l) => s + tot[l], 0);
    const sudah = j.lini.slice(0, j.pos).reduce((s, l) => s + tot[l], 0) + (j.cursor || 0), pct = j.status === 'SELESAI' ? 100 : Math.min(99, Math.round(sudah / semua * 100));
    box.innerHTML = '<div class="progres"><i style="width:' + pct + '%"></i></div><p class="mut kecil" style="margin-top:6px">' + (j.status === 'BERJALAN' ? 'Berjalan ' + pct + '% · lini ' + (j.lini[j.pos] || '-') : 'Terakhir: ' + j.status + (j.selesai ? ' ' + T.tgl(j.selesai, true) : '')) + ' · dibuat ' + j.dibuat + ' · dilewati ' + j.dilewati + ' · ditolak (kontras) ' + j.ditolak + '</p>';
  }

  // ================= PAKET =================
  const FITUR = [['foto', 'Jumlah foto', 'number'], ['video', 'Jumlah video (0 = tidak ada; kado: 1 = boleh)', 'number'], ['tamu', 'Maks tamu (undangan; 0 = sepuasnya s.d. 3.000)', 'number'], ['revisi', 'Kesempatan revisi setelah terbit (0 = tanpa batas)', 'number'],
    ['tayang_setelah_acara', 'Tayang N hari setelah acara (0 = pakai masa tayang)', 'number'], ['maks_amplop', 'Maks amplop (kalender)', 'number'], ['musik', 'Musik latar', 'switch'], ['musik_sendiri', 'Musik sendiri: unggah MP3 / link lagu', 'switch'], ['lagu_kami', 'Jumlah lagu di bagian Lagu Kami, YouTube/Spotify (0 = tidak ada, maks 5)', 'number'], ['branding', 'Tampilkan branding toko', 'switch'], ['cerita', 'Cerita cinta (undangan)', 'switch'],
    ['hadiah', 'Amplop digital: rekening, e-wallet & QRIS', 'switch'], ['checkin', 'QR check-in tamu & layar sapa (undangan)', 'switch'], ['ganti_tema', 'Bebas ganti tema kapan pun (Lifetime)', 'switch'], ['voice', 'Voice note (kado)', 'switch'], ['kunci', 'Kunci pertanyaan (kado)', 'switch'], ['jadwal', 'Jadwal buka (kado)', 'switch'], ['signature', 'Boleh pakai Seri Signature (undangan)', 'switch']];
  const FITUR_BAWAAN = { checkin: true, musik_sendiri: true, lagu_kami: 3 };
  function halPaket() {
    const { el } = halaman('paket');
    el.innerHTML = '<div class="adm-alat"><span class="mut kecil" style="flex:1">Satu paket = satu produk di Lynk.id. Salin link produk Lynk.id ke kolom link pembayaran.</span><button class="btn utama kecil" id="pk-baru">' + T.ikon('plus', 16) + ' Paket baru</button></div><div id="pk-tabel">' + T.skeleton(4, 'baris') + '</div>';
    $('#pk-baru').onclick = () => formPaket({ status: 'AKTIF', fitur: { foto: 6, musik: true, branding: true } });
    muat('paket', 'paket.semua', {}, list => {
      $('#pk-tabel').innerHTML = T.tabel([{ k: 'id_paket', label: 'ID', fmt: v => '<code>' + esc(v) + '</code>' }, { k: 'lini', label: 'Lini', fmt: v => T.badge(v, 'info') }, { k: 'nama', label: 'Nama' }, { k: 'harga', label: 'Harga', kelas: 'angka', fmt: v => T.rp(v) }, { k: 'masa_tayang_hari', label: 'Tayang', fmt: v => String(v) === '0' ? T.badge('♾ Selamanya', 'info') : esc(v) + ' hari' }, { k: 'link_lynk', label: 'Link bayar', fmt: v => v ? T.badge('Terisi', 'ok') : T.badge('Belum', 'warn') }, { k: 'link_lynk_promo', label: 'Link promo', fmt: v => v ? T.badge('Terisi', 'ok') : '<span class="mut kecil">—</span>' }, { k: 'status', label: 'Status', fmt: v => T.badge(v, v === 'AKTIF' ? 'ok' : 'mut') }], list, { kunci: 'id_paket', aksi: p => '<button class="btn kecil" data-pk="' + esc(p.id_paket) + '">Ubah</button>' });
      $$('[data-pk]').forEach(b => { b.onclick = () => formPaket(list.find(x => x.id_paket === b.dataset.pk)); });
    });
  }
  function formPaket(p) {
    const fitur = p.fitur || {};
    T.modal({
      judul: p.id_paket ? 'Ubah paket' : 'Paket baru', lebar: 'lebar', isi: T.form([
        { k: 'id_paket', label: 'ID paket', wajib: true, lebar: 'setengah', ph: 'UND-GOLD', ro: !!p.id_paket }, { k: 'lini', label: 'Lini', tipe: 'select', opsi: LINI_OPSI.slice(1, 4), lebar: 'setengah' },
        { k: 'nama', label: 'Nama paket', wajib: true, lebar: 'setengah' }, { k: 'harga', label: 'Harga (Rp)', tipe: 'number', min: 0, wajib: true, lebar: 'setengah' },
        { k: 'link_lynk', label: 'Link produk Lynk.id', tipe: 'url', ph: 'https://lynk.id/tokoanda/produk', bantu: 'Harga di Lynk.id harus sama dengan harga paket.' },
        { k: 'link_lynk_promo', label: 'Link Lynk.id harga promo follower (opsional)', tipe: 'url', ph: 'https://lynk.id/tokoanda/produk-follower', bantu: 'Produk Lynk.id terpisah dengan harga setelah diskon follower. Kosong = paket ini tidak ikut promo follower.' },
        { k: 'masa_aktif_hari', label: 'Masa edit (hari)', tipe: 'number', min: 1, lebar: 'setengah' }, { k: 'masa_tayang_hari', label: 'Masa tayang (hari)', tipe: 'number', min: 0, lebar: 'setengah', bantu: 'Diabaikan bila "Tayang selamanya" dinyalakan.' },
        { k: 'selamanya', label: '♾ Tayang selamanya (paket Lifetime)', tipe: 'switch' },
        { k: 'urutan', label: 'Urutan', tipe: 'number', lebar: 'setengah' }, { k: 'status', label: 'Status', tipe: 'select', opsi: [['AKTIF', 'Aktif'], ['NONAKTIF', 'Nonaktif'], ['ARSIP', 'Arsip']], lebar: 'setengah' },
        { k: 'deskripsi', label: 'Deskripsi singkat', tipe: 'textarea', rows: 2 },
        { tipe: 'judul', label: 'Kartu harga di toko' },
        { k: 'label', label: 'Label pita (opsional)', lebar: 'setengah', ph: 'Paling Diminati / Best Value', maks: 40 }, { k: 'sorot', label: 'Sorot kartu ini (terpilih lebih dulu)', tipe: 'switch', lebar: 'setengah' },
        { k: 'slogan', label: 'Kalimat jual singkat', ph: 'Hanya tambah Rp50.000, fitur jauh lebih lengkap!', maks: 120 },
        { k: 'harga_coret', label: 'Harga coret / harga normal (Rp, opsional)', tipe: 'number', min: 0, lebar: 'setengah', bantu: 'Isi hanya bila memang harga normal yang pernah/akan berlaku. Harus lebih tinggi dari harga jual.' }, { k: 'promo_sampai', label: 'Harga peluncuran berlaku s.d.', tipe: 'date', lebar: 'setengah', bantu: 'Setelah tanggal ini harga coret otomatis disembunyikan.' },
        { k: 'keunggulan', label: 'Poin keunggulan (satu baris = satu poin)', tipe: 'textarea', rows: 5, bantu: 'Teks sebelum tanda titik dua ditebalkan, mis. "Undang sepuasnya: nama tamu tanpa batas".' },
        { tipe: 'judul', label: 'Fitur paket' }, { k: 'f_tema', label: 'Batasi ke tema dasar (id dipisah koma, kosong = semua tema)', ph: 'klasik, modern, bunga', bantu: 'Paket bertema dasar tidak bisa memakai Seri Konsep, Ilustrasi & Signature. Id tema: ' + E.D.tema.map(t => t.id).join(', ') + '.' }
      ].concat(FITUR.map(f => ({ k: 'f_' + f[0], label: f[1], tipe: f[2], lebar: 'setengah', min: 0 }))), Object.assign({}, p, { selamanya: String(p.masa_tayang_hari) === '0', sorot: p.sorot === 'YA', f_tema: Array.isArray(fitur.tema) ? fitur.tema.join(', ') : '' }, ...FITUR.map(f => { const v = fitur[f[0]] === undefined ? FITUR_BAWAAN[f[0]] : fitur[f[0]]; return { ['f_' + f[0]]: v === undefined ? (f[2] === 'switch' ? false : '') : (f[2] === 'number' && v === true ? 1 : v) }; }))),
      tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }].concat(p.id_paket && owner() ? [{ teks: 'Arsipkan', kelas: 'bahaya', aksi: async () => { if (!await T.konfirmasi('Arsipkan paket ini?', { bahaya: true })) return false; if (T.hasil(await T.api('paket.hapus', { id_paket: p.id_paket }, { tulis: true }))) halPaket(); } }] : []).concat([{ teks: 'Simpan', kelas: 'utama', aksi: async m => {
        if (!T.validasi(m)) return false;
        const d = T.bacaForm(m), f = {};
        // Angka 0 tetap disimpan: tamu 0 = sepuasnya, video 0 = tanpa video, revisi 0 = tanpa batas
        FITUR.forEach(x => { const v = d['f_' + x[0]]; delete d['f_' + x[0]]; if (x[2] === 'number') { if (v !== '' && v !== null && v !== undefined && !isNaN(Number(v))) f[x[0]] = Number(v); } else f[x[0]] = !!v; });
        const tm = String(d.f_tema || '').split(',').map(x => x.trim().toLowerCase()).filter(x => E.D.tema.some(t => t.id === x)); delete d.f_tema;
        if (tm.length) f.tema = tm;
        d.fitur = f;
        if (!T.hasil(await T.api('paket.simpan', d, { tulis: true }))) return false;
        delete S.data.paket; halPaket();
      } }])
    });
  }

  // ================= PROMO =================
  function halPromo() {
    const { el } = halaman('promo');
    el.innerHTML = '<div class="adm-alat"><span class="mut kecil" style="flex:1">Promo GRATIS langsung melunaskan pesanan. Untuk PERSEN/NOMINAL, buat <b>voucher dengan kode yang sama</b> di Lynk.id (menu Voucher). Pembeli otomatis diarahkan memasukkannya saat bayar.</span><button class="btn utama kecil" id="pm-baru">' + T.ikon('plus', 16) + ' Promo baru</button></div><div id="pm-tabel">' + T.skeleton(3, 'baris') + '</div>';
    $('#pm-baru').onclick = () => formPromo({ tipe: 'PERSEN', berlaku: 'SEMUA', aktif: 'YA' });
    muat('promo', 'promo.list', {}, list => {
      $('#pm-tabel').innerHTML = T.tabel([{ k: 'kode', label: 'Kode', fmt: v => '<code>' + esc(v) + '</code>' }, { k: 'tipe', label: 'Tipe' }, { k: 'nilai', label: 'Nilai', fmt: (v, p) => p.tipe === 'PERSEN' ? v + '%' : p.tipe === 'NOMINAL' ? T.rp(v) : '100%' }, { k: 'berlaku', label: 'Berlaku' }, { k: 'terpakai', label: 'Terpakai', fmt: (v, p) => (v || 0) + (Number(p.kuota) ? ' / ' + p.kuota : '') }, { k: 'sampai', label: 'Sampai', fmt: v => v ? T.tgl(v) : '∞' }, { k: 'aktif', label: 'Status', fmt: v => T.badge(v === 'YA' ? 'Aktif' : 'Nonaktif', v === 'YA' ? 'ok' : 'mut') }], list, { kunci: 'kode', aksi: p => '<button class="btn kecil" data-pm="' + esc(p.kode) + '">Ubah</button>' });
      $$('[data-pm]').forEach(b => { b.onclick = () => formPromo(list.find(x => x.kode === b.dataset.pm)); });
    });
  }
  function formPromo(p) {
    T.modal({
      judul: p.kode ? 'Ubah promo' : 'Promo baru', isi: T.form([{ k: 'kode', label: 'Kode', wajib: true, lebar: 'setengah', ro: !!p.kode }, { k: 'tipe', label: 'Tipe', tipe: 'select', opsi: [['PERSEN', 'Persen'], ['NOMINAL', 'Nominal (Rp)'], ['GRATIS', 'Gratis']], lebar: 'setengah' }, { k: 'nilai', label: 'Nilai', tipe: 'number', min: 0, lebar: 'setengah' },
        { k: 'berlaku', label: 'Berlaku untuk', lebar: 'setengah', ph: 'SEMUA / UNDANGAN / PAKET:UND-BASIC', bantu: 'SEMUA, UNDANGAN, KADO, KALENDER, UNDUHAN, PAKET:<id>, PRODUK:<id>' }, { k: 'mulai', label: 'Mulai', tipe: 'date', lebar: 'setengah' }, { k: 'sampai', label: 'Sampai', tipe: 'date', lebar: 'setengah' },
        { k: 'kuota', label: 'Kuota (0 = tanpa batas)', tipe: 'number', min: 0, lebar: 'setengah' }, { k: 'voucher_lynk', label: 'Kode voucher di Lynk.id', lebar: 'setengah', ph: 'kosong = sama dengan kode di atas', bantu: 'Isi hanya bila kode di Lynk.id ditulis berbeda.' }, { k: 'link_lynk', label: 'Link Lynk.id khusus promo (opsional)', tipe: 'url', lebar: 'setengah', bantu: 'Hanya untuk kode yang berlaku di satu produk.' }, { k: 'catatan', label: 'Catatan', tipe: 'textarea', rows: 2 }, { k: 'aktif', label: 'Aktif', tipe: 'switch' }], p),
      tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }].concat(p.kode ? [{ teks: 'Nonaktifkan', kelas: 'bahaya', aksi: async () => { if (T.hasil(await T.api('promo.hapus', { kode: p.kode }, { tulis: true }))) { delete S.data.promo; halPromo(); } } }] : []).concat([{ teks: 'Simpan', kelas: 'utama', aksi: async m => { if (!T.validasi(m)) return false; if (!T.hasil(await T.api('promo.simpan', T.bacaForm(m), { tulis: true }))) return false; delete S.data.promo; halPromo(); } }])
    });
  }

  // ================= PROMO FOLLOWER =================
  const PLAT_OPSI = [['INSTAGRAM', 'Instagram'], ['TIKTOK', 'TikTok'], ['YOUTUBE', 'YouTube'], ['FACEBOOK', 'Facebook'], ['THREADS', 'Threads'], ['X', 'X (Twitter)'], ['LAINNYA', 'Lainnya']];
  const PLAT_NAMA = Object.fromEntries(PLAT_OPSI);
  const PROFIL = { INSTAGRAM: u => 'https://www.instagram.com/' + u + '/', TIKTOK: u => 'https://www.tiktok.com/@' + u, YOUTUBE: u => 'https://www.youtube.com/@' + u, FACEBOOK: u => 'https://www.facebook.com/' + u, THREADS: u => 'https://www.threads.net/@' + u, X: u => 'https://x.com/' + u };
  const ST_KLAIM = { MENUNGGU: ['Menunggu dicek', 'warn'], DISETUJUI: ['Disetujui', 'ok'], DIPAKAI: ['Sudah dipakai', 'info'], DITOLAK: ['Ditolak', 'err'], DIBATALKAN: ['Dibatalkan', 'mut'] };
  let FOL = null;
  function halFollower() {
    const { el, baru } = halaman('follower');
    if (baru) {
      el.innerHTML = '<div id="fol-ringkas"></div>' +
        '<div class="adm-alat" style="margin-top:14px"><select class="inp" id="fol-st" style="width:auto"><option value="MENUNGGU" selected>Menunggu dicek</option><option value="DISETUJUI">Disetujui</option><option value="DIPAKAI">Sudah dipakai</option><option value="DITOLAK">Ditolak</option><option value="DIBATALKAN">Dibatalkan</option><option value="">Semua</option></select><span class="mut kecil" style="flex:1">Buka profil pembeli & daftar pengikut akun toko, centang yang sudah dicek, lalu setujui. Kode FOL-… terkirim otomatis ke WA/email pembeli.</span></div>' +
        '<div id="fol-tabel">' + T.skeleton(3, 'baris') + '</div>' +
        '<div class="kotak" style="margin-top:16px"><div class="adm-alat" style="margin:0 0 10px"><h3 style="flex:1">Akun syarat follow / subscribe</h3><button class="btn kecil utama" id="fol-akun-baru">' + T.ikon('plus', 16) + ' Tambah akun</button></div><div id="fol-akun"></div></div>' +
        '<div class="kotak" style="margin-top:16px" id="fol-set"></div>';
      $('#fol-st').onchange = muatFollower;
      $('#fol-akun-baru').onclick = () => formAkunPromo({ platform: 'INSTAGRAM', wajib: true, urutan: ((FOL && FOL.akun.length) || 0) + 1 });
    }
    muatFollower();
  }
  async function muatFollower() {
    const r = await T.api('promo.klaim.list', { status: $('#fol-st').value });
    if (!r.success) return T.toast(r.message, 'err');
    FOL = r.data;
    const h = FOL.hitung || {}, st = FOL.set;
    const cf = $('#cnt-follower'); if (cf) { cf.textContent = h.MENUNGGU || 0; cf.hidden = !h.MENUNGGU; }
    $('#fol-ringkas').innerHTML = '<div class="metrik-grid">' +
      [['Menunggu dicek', h.MENUNGGU || 0, 'warn'], ['Kode aktif', h.DISETUJUI || 0, 'ok'], ['Sudah dipakai', h.DIPAKAI || 0, ''], ['Ditolak / batal', (h.DITOLAK || 0) + (h.DIBATALKAN || 0), '']].map(x => '<div class="metrik"><small>' + x[0] + '</small><b' + (x[2] ? ' style="color:var(--' + x[2] + ')"' : '') + '>' + x[1] + '</b></div>').join('') + '</div>' +
      (!st.aktif ? '<div class="info-box warn" style="margin-top:10px">Promo follower sedang <b>nonaktif</b>. Halaman promo di toko tidak menerima klaim.</div>' : '');
    $('#fol-tabel').innerHTML = T.tabel([
      { k: 'tanggal', label: 'Masuk', fmt: v => T.tgl(v, true) },
      { k: 'nama', label: 'Pembeli', fmt: (v, k) => '<b>' + esc(v) + '</b><br><small class="mut">' + esc(k.email) + ' · ' + esc(k.wa) + '</small>' },
      { k: 'akun', label: 'Username', fmt: v => Object.keys(v || {}).map(p => '<small class="mut">' + esc(PLAT_NAMA[p] || p) + '</small> <a href="' + esc((PROFIL[p] || (u => '#'))(v[p])) + '" target="_blank" rel="noopener">@' + esc(v[p]) + '</a>').join('<br>') },
      { k: 'status', label: 'Status', fmt: (v, k) => T.badge((ST_KLAIM[v] || [v])[0], (ST_KLAIM[v] || [])[1]) + (k.kode ? '<br><code>' + esc(k.kode) + '</code>' : '') + (k.alasan ? '<br><small class="mut">' + esc(k.alasan) + '</small>' : '') }
    ], FOL.items, { kunci: 'id', kosong: 'Tidak ada klaim di status ini.', aksi: k => '<button class="btn kecil' + (k.status === 'MENUNGGU' ? ' utama' : '') + '" data-klaim="' + esc(k.id) + '">' + (k.status === 'MENUNGGU' ? 'Periksa' : 'Detail') + '</button>' });
    $$('[data-klaim]').forEach(b => { b.onclick = () => periksaKlaim(FOL.items.find(x => x.id === b.dataset.klaim)); });
    $('#fol-akun').innerHTML = T.tabel([
      { k: 'urutan', label: '#', fmt: (v, a) => esc(FOL.akun.indexOf(a) + 1) },
      { k: 'platform', label: 'Platform', fmt: v => esc(PLAT_NAMA[v] || v) },
      { k: 'handle', label: 'Akun', fmt: (v, a) => '<a href="' + esc(a.url) + '" target="_blank" rel="noopener">@' + esc(v) + '</a>' },
      { k: 'wajib', label: 'Wajib', fmt: v => v ? T.badge('Wajib', 'info') : T.badge('Opsional', '') }
    ], FOL.akun, { kunci: 'id', kosong: 'Belum ada akun. Tambahkan akun Instagram/TikTok/YouTube toko.', aksi: a => '<button class="btn kecil" data-akun-ubah="' + esc(a.id) + '">Ubah</button> <button class="btn kecil garis" data-akun-hapus="' + esc(a.id) + '">Keluarkan</button>' });
    $$('[data-akun-ubah]').forEach(b => { b.onclick = () => { const a = FOL.akun.find(x => x.id === b.dataset.akunUbah); formAkunPromo({ id_akun: a.id, platform: a.platform, handle: a.handle, url: a.url, wajib: a.wajib, urutan: FOL.akun.indexOf(a) + 1 }); }; });
    $$('[data-akun-hapus]').forEach(b => { b.onclick = async () => { if (!await T.konfirmasi('Keluarkan akun ini dari syarat promo? Klaim yang sudah masuk tidak berubah.')) return; if (T.hasil(await T.api('promo.akun.hapus', { id_akun: b.dataset.akunHapus }, { tulis: true }))) muatFollower(); }; });
    const setBox = $('#fol-set');
    setBox.innerHTML = '<h3>Pengaturan promo</h3><p class="mut kecil" style="margin:4px 0 12px">Potongan berlaku untuk kode yang disetujui setelah perubahan. Kode lama tetap memakai potongan saat disetujui. Harga promo dibayar lewat <b>Link Lynk.id harga promo follower</b> di menu Paket &amp; harga.</p>' +
      (owner() ? T.form([
        { k: 'PROMO_FOLLOW_AKTIF', label: 'Promo aktif', tipe: 'switch' }, { k: 'PROMO_FOLLOW_JUDUL', label: 'Judul halaman promo', maks: 80 },
        { k: 'PROMO_FOLLOW_TIPE', label: 'Jenis potongan', tipe: 'select', opsi: [['PERSEN', 'Persen (%)'], ['NOMINAL', 'Nominal (Rp)']], lebar: 'setengah' }, { k: 'PROMO_FOLLOW_NILAI', label: 'Besar potongan', tipe: 'number', min: 0, lebar: 'setengah' },
        { k: 'PROMO_FOLLOW_BERLAKU', label: 'Berlaku untuk', lebar: 'setengah', bantu: 'SEMUA, UNDANGAN, KADO, KALENDER, UNDUHAN, atau PAKET:UND-BASIC' }, { k: 'PROMO_FOLLOW_HARI', label: 'Masa berlaku kode (hari)', tipe: 'number', min: 1, lebar: 'setengah' },
        { k: 'PROMO_FOLLOW_KUOTA', label: 'Kuota kode (0 = tanpa batas)', tipe: 'number', min: 0, lebar: 'setengah' }, { k: 'PROMO_FOLLOW_BUKTI_MIN', label: 'Minimal tangkapan layar', tipe: 'number', min: 0, max: 6, lebar: 'setengah' }
      ], { PROMO_FOLLOW_AKTIF: st.aktif, PROMO_FOLLOW_JUDUL: st.judul, PROMO_FOLLOW_TIPE: st.tipe, PROMO_FOLLOW_NILAI: st.nilai, PROMO_FOLLOW_BERLAKU: st.berlaku, PROMO_FOLLOW_HARI: st.hari, PROMO_FOLLOW_KUOTA: st.kuota, PROMO_FOLLOW_BUKTI_MIN: st.buktiMin }) + '<button class="btn utama" id="fol-simpan" style="margin-top:12px">Simpan pengaturan</button>'
        : '<p>Potongan: <b>' + (st.tipe === 'NOMINAL' ? T.rp(st.nilai) : st.nilai + '%') + '</b> · berlaku ' + esc(st.berlaku) + ' · kode ' + st.hari + ' hari · kuota ' + (st.kuota || '∞') + '</p><p class="mut kecil">Hanya Owner yang bisa mengubah pengaturan ini.</p>');
    const fs = $('#fol-simpan');
    if (fs) fs.onclick = async () => { const d = T.bacaForm(setBox); d.PROMO_FOLLOW_AKTIF = d.PROMO_FOLLOW_AKTIF ? 'YA' : 'TIDAK'; if (T.hasil(await T.api('pengaturan.simpan', { setting: d }, { tulis: true }))) muatFollower(); };
  }
  function formAkunPromo(a) {
    T.modal({
      judul: a.id_akun ? 'Ubah akun syarat' : 'Tambah akun syarat', isi: T.form([
        { k: 'platform', label: 'Platform', tipe: 'select', opsi: PLAT_OPSI, lebar: 'setengah' }, { k: 'handle', label: 'Username / handle (tanpa @)', wajib: true, lebar: 'setengah', ph: 'bungsaini.digital' },
        { k: 'url', label: 'Link akun (opsional)', tipe: 'url', bantu: 'Kosongkan agar dibuat otomatis dari username.' },
        { k: 'urutan', label: 'Urutan tampil', tipe: 'number', min: 1, lebar: 'setengah' }, { k: 'wajib', label: 'Wajib diikuti', tipe: 'switch', lebar: 'setengah' }
      ], a),
      tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }, { teks: 'Simpan', kelas: 'utama', aksi: async m => { if (!T.validasi(m)) return false; const d = Object.assign(T.bacaForm(m), { id_akun: a.id_akun || '' }); if (!T.hasil(await T.api('promo.akun.simpan', d, { tulis: true }))) return false; muatFollower(); } }]
    });
  }
  function periksaKlaim(k) {
    const akun = (FOL && FOL.akun) || [];
    const cekAwal = new Set(k.cek || []);
    const linkPengikut = a => a.platform === 'INSTAGRAM' ? 'https://www.instagram.com/' + a.handle + '/followers/' : a.url;
    const bisa = k.status === 'MENUNGGU';
    const isi = '<div class="ringkas">' + [['Pembeli', k.nama], ['Email', k.email], ['WhatsApp', k.wa], ['Masuk', T.tgl(k.tanggal, true)], ['Status', (ST_KLAIM[k.status] || [k.status])[0] + (k.kode ? ' · ' + k.kode : '')]].concat(k.sampai ? [['Kode berlaku sampai', T.tgl(k.sampai, true)]] : []).concat(k.dicekOleh ? [['Dicek oleh', k.dicekOleh + ' · ' + T.tgl(k.dicekPada, true)]] : []).map(x => '<div><span class="mut">' + x[0] + '</span><span>' + esc(x[1]) + '</span></div>').join('') + '</div>' +
      '<h4 style="margin:14px 0 6px">Akun pembeli</h4><div class="adm-alat" style="margin:0">' + Object.keys(k.akun || {}).map(p => '<a class="btn kecil garis" target="_blank" rel="noopener" href="' + esc((PROFIL[p] || (u => '#'))(k.akun[p])) + '">' + esc(PLAT_NAMA[p] || p) + ': @' + esc(k.akun[p]) + ' ↗</a>').join('') + '</div>' +
      '<h4 style="margin:14px 0 6px">Bukti tangkapan layar (' + k.bukti + ')</h4><div class="bukti-grid" id="kl-bukti">' + (k.bukti ? Array.from({ length: k.bukti }, (_, i) => '<span class="bukti-it" data-bi="' + i + '"><span class="spinner"></span></span>').join('') : '<span class="mut kecil">Tanpa gambar.</span>') + '</div>' +
      '<h4 style="margin:14px 0 6px">Centang setelah dicek di daftar pengikut</h4><p class="mut kecil" style="margin-bottom:8px">Instagram: buka daftar <b>Pengikut</b> lalu cari username pembeli. TikTok: profil → <b>Pengikut</b>. YouTube: YouTube Studio → <b>Dasbor → Subscriber terbaru</b> (hanya subscriber yang langganannya publik). Bila tidak bisa dipastikan, gunakan tangkapan layar.</p>' +
      '<div class="cek-akun">' + akun.map(a => { const u = (k.akun || {})[a.platform]; return '<label class="cek-baris"><input type="checkbox" value="' + esc(a.id) + '"' + (cekAwal.has(a.id) ? ' checked' : '') + (bisa ? '' : ' disabled') + '><span><b>' + esc(PLAT_NAMA[a.platform] || a.platform) + ' @' + esc(a.handle) + '</b>' + (a.wajib ? '' : ' <small class="mut">(opsional)</small>') + '<br><small class="mut">' + (u ? 'cari @' + esc(u) + ' di pengikut' : 'pembeli tidak mengisi username ' + esc(PLAT_NAMA[a.platform] || a.platform)) + '</small></span><a class="btn kecil garis" target="_blank" rel="noopener" href="' + esc(linkPengikut(a)) + '">Buka ↗</a></label>'; }).join('') + '</div>';
    const tombol = [{ teks: 'Tutup', kelas: 'garis', nilai: null }];
    if (bisa) {
      tombol.push({ teks: 'Tolak', kelas: 'bahaya', aksi: async m => { const al = await T.tanya('Tolak klaim', 'Alasan (dikirim ke pembeli)', 'Akun Anda belum terlihat di daftar pengikut @…', { multi: true }); if (al === null) return false; const cek = T.$$('.cek-akun input:checked', m).map(x => x.value); if (!T.hasil(await T.api('promo.klaim.putus', { id_klaim: k.id, aksi: 'TOLAK', alasan: al, cek }, { tulis: true }))) return false; muatFollower(); } });
      tombol.push({ teks: 'Setujui & kirim kode', kelas: 'utama', aksi: async m => { const cek = T.$$('.cek-akun input:checked', m).map(x => x.value); const kurang = akun.filter(a => a.wajib && cek.indexOf(a.id) === -1); if (kurang.length) { T.toast('Centang dulu: ' + kurang.map(a => '@' + a.handle).join(', '), 'err'); return false; } const r = await T.api('promo.klaim.putus', { id_klaim: k.id, aksi: 'SETUJUI', cek }, { tulis: true }); if (!T.hasil(r)) return false; muatFollower(); } });
    } else if (k.status === 'DISETUJUI') {
      tombol.push({ teks: 'Batalkan kode', kelas: 'bahaya', aksi: async () => { const al = await T.tanya('Batalkan kode ' + k.kode, 'Alasan (dikirim ke pembeli)', 'Akun tidak lagi mengikuti semua akun yang disyaratkan.', { multi: true }); if (al === null) return false; if (!T.hasil(await T.api('promo.klaim.putus', { id_klaim: k.id, aksi: 'BATALKAN', alasan: al }, { tulis: true }))) return false; muatFollower(); } });
    }
    T.modal({ judul: 'Klaim ' + k.id, lebar: 'lebar', isi, tombol });
    // muat bukti satu per satu
    $$('#kl-bukti [data-bi]').forEach(async sp => {
      const x = await T.api('promo.klaim.bukti', { id_klaim: k.id, i: +sp.dataset.bi });
      if (!x.success) { sp.textContent = '!'; return; }
      const src = 'data:' + x.data.mime + ';base64,' + x.data.b64;
      sp.innerHTML = '<a href="' + src + '" target="_blank" rel="noopener"><img src="' + src + '" alt="Bukti ' + (+sp.dataset.bi + 1) + '"></a>';
      sp.querySelector('a').onclick = e => { e.preventDefault(); const w = window.open(); if (w) w.document.write('<title>Bukti</title><img src="' + src + '" style="max-width:100%">'); };
    });
  }

  // ================= PRODUK =================
  function halProduk() {
    const { el } = halaman('produk');
    el.innerHTML = '<div class="kotak" id="pd-bawaan" style="margin-bottom:14px;display:flex;gap:14px;align-items:center;flex-wrap:wrap"><span class="ik-besar" style="color:var(--pr)">' + T.ikon('package', 28) + '</span><div style="flex:1;min-width:220px"><h3 style="margin:0 0 4px">Produk siap jual bungsaini.digital</h3><p class="mut kecil" style="margin:0" id="pd-bawaan-st">55 produk: template PowerPoint, Word, Excel & planner yang bisa diedit, alat pelatih, alat belajar, e-book, game, dan 9 paket hemat. Sekali pasang, file & sampul langsung terisi.</p></div><button class="btn utama kecil" id="pd-pasang">' + T.ikon('download', 16) + ' Pasang produk siap jual</button></div>' +
      '<div class="adm-alat"><span class="mut kecil" style="flex:1">File besar (&gt;10 MB): unggah ke Google Drive akun pemilik skrip, lalu tempel ID/URL file. File tetap privat.</span><button class="btn utama kecil" id="pd-baru">' + T.ikon('plus', 16) + ' Produk baru</button></div><div id="pd-tabel">' + T.skeleton(3, 'baris') + '</div>';
    $('#pd-baru').onclick = () => formProduk({ status: 'AKTIF' });
    $('#pd-pasang').onclick = pasangBawaan;
    muat('produk', 'produk.list', {}, list => {
      const bw = (list || []).filter(p => /^DL-B\d+$/.test(p.id_produk) && (p.file_id || (p.isi && p.status === 'AKTIF'))).length;
      if (bw) { $('#pd-bawaan-st').textContent = bw + ' dari 55 produk siap jual sudah terpasang. Isi link Lynk.id tiap produk lewat tombol Ubah, atau klik Perbarui bila ada file baru.'; $('#pd-pasang').innerHTML = T.ikon('refresh', 16) + ' Perbarui'; }
      $('#pd-tabel').innerHTML = T.tabel([{ k: 'gambar_id', label: 'Sampul', fmt: v => v ? '<img src="https://drive.google.com/thumbnail?id=' + encodeURIComponent(v) + '&sz=w120" alt="" style="width:44px;height:44px;border-radius:8px;object-fit:cover;display:block" referrerpolicy="no-referrer">' : '—' }, { k: 'id_produk', label: 'ID', fmt: v => '<code>' + esc(v) + '</code>' }, { k: 'nama', label: 'Produk' }, { k: 'kategori', label: 'Kategori' }, { k: 'harga', label: 'Harga', kelas: 'angka', fmt: v => T.rp(v) }, { k: 'ukuran_mb', label: 'Ukuran', fmt: v => (v || 0) + ' MB' }, { k: 'file_id', label: 'File', fmt: (v, r) => r && r.isi ? T.badge('Paket: ' + r.isi.split(',').length + ' produk', 'info') : v ? T.badge('Terisi', 'ok') : T.badge('Belum', 'warn') }, { k: 'link_lynk', label: 'Link bayar', fmt: v => v ? T.badge('Terisi', 'ok') : T.badge('Belum', 'warn') }, { k: 'status', label: 'Status', fmt: v => T.badge(v, v === 'AKTIF' ? 'ok' : 'mut') }], list, { kunci: 'id_produk', aksi: p => '<button class="btn kecil" data-pd="' + esc(p.id_produk) + '">Ubah</button>' });
      $$('[data-pd]').forEach(b => { b.onclick = () => formProduk(list.find(x => x.id_produk === b.dataset.pd)); });
    });
  }
  async function pasangBawaan() {
    const info = await T.api('produk.bawaanInfo', {}, { segar: true });
    if (!T.hasil(info)) return;
    const d = info.data;
    T.modal({
      judul: 'Pasang produk siap jual', isi:
        '<ol class="kecil" style="margin:0 0 12px;padding-left:20px;display:grid;gap:8px">' +
        '<li>Siapkan file zip produk berikut. Jangan diekstrak.<ul style="margin:6px 0 0;padding-left:16px;display:grid;gap:4px">' + (d.zips || [{ nama: d.zip, ada: d.zipAda, jumlah: d.total }]).map(z => '<li><b>' + esc(z.nama) + '</b> · ' + z.jumlah + ' produk ' + (z.ada ? T.badge('Sudah ada', 'ok') : T.badge('Belum ada', 'warn')) + '</li>').join('') + '</ul></li>' +
        '<li>Buka <a href="' + esc(d.folderUrl) + '" target="_blank" rel="noopener">folder Drive 📂 Produk_Unduhan</a>, lalu unggah file zip itu ke sana. Zip yang sudah pernah dipasang tidak perlu diunggah lagi.</li>' +
        '<li>Klik <b>Pasang sekarang</b>. Proses ±30–60 detik. File produk tetap privat; sampul dibuat bisa dilihat publik agar tampil di toko.</li>' +
        '<li>Setelah terpasang, isi <b>link produk Lynk.id</b> tiap produk lewat tombol <b>Ubah</b>. Katalog Jasa harganya Rp0 sehingga langsung terkirim tanpa bayar.</li></ol>' +
        '<label class="kecil" style="display:flex;gap:8px;align-items:center"><input type="checkbox" id="pd-timpa"> Timpa nama, deskripsi, harga & file dengan versi bawaan (isian link Lynk.id tetap)</label>' +
        '<p class="mut kecil" style="margin:10px 0 0">Terpasang: ' + d.terpasang + ' dari ' + d.total + ' produk.</p>',
      tombol: [{ teks: 'Tutup', kelas: 'garis', nilai: null }, { teks: 'Pasang sekarang', kelas: 'utama', aksi: async m => {
        const t = m.querySelector('#pd-timpa').checked;
        T.toast('Memasang produk… jangan tutup halaman.', 'info');
        const r = await T.api('produk.bawaan', { timpa: t }, { tulis: true, timeout: 330000 });
        if (!T.hasil(r)) { if (r && r.folderUrl) window.open(r.folderUrl, '_blank', 'noopener'); return false; }
        delete S.data.produk; halProduk();
      } }]
    });
  }
  function formProduk(p) {
    T.modal({
      judul: p.id_produk ? 'Ubah produk' : 'Produk baru', lebar: 'lebar', isi: T.form([{ k: 'nama', label: 'Nama produk', wajib: true }, { k: 'deskripsi', label: 'Deskripsi', tipe: 'textarea', rows: 3 }, { k: 'harga', label: 'Harga (Rp)', tipe: 'number', min: 0, wajib: true, lebar: 'setengah' }, { k: 'kategori', label: 'Kategori', lebar: 'setengah' },
        { k: 'link_lynk', label: 'Link produk Lynk.id', tipe: 'url' }, { k: 'link_lynk_promo', label: 'Link Lynk.id harga promo follower (opsional)', tipe: 'url' }, { k: 'file_id', label: 'ID / URL file Google Drive', bantu: 'Atau unggah file kecil di bawah' }, { k: 'gambar_id', label: 'ID gambar sampul (opsional)', lebar: 'setengah' }, { k: 'urutan', label: 'Urutan', tipe: 'number', lebar: 'setengah' }, { k: 'status', label: 'Status', tipe: 'select', opsi: [['AKTIF', 'Aktif'], ['NONAKTIF', 'Nonaktif']], lebar: 'setengah' },
        { k: 'petunjuk', label: 'Petunjuk pakai yang ditampilkan', tipe: 'select', opsi: [['', 'Otomatis'], ['ppt', 'PowerPoint'], ['word', 'Word'], ['excel', 'Excel'], ['pdf', 'PDF'], ['gambar', 'Gambar'], ['game', 'Game'], ['belajar', 'Alat belajar']], lebar: 'setengah' },
        { k: 'isi', label: 'Isi paket gabungan (opsional)', bantu: 'Isi ID produk dipisah koma, misalnya DL-B24, DL-B14. Kosongkan untuk produk satuan. Harga coret dihitung otomatis dari jumlah harga satuannya.' }], p) +
        '<div class="adm-alat" style="margin-top:12px"><label class="btn kecil garis">' + T.ikon('upload', 16) + ' Unggah file produk (≤10 MB)<input type="file" id="pd-file" hidden></label><label class="btn kecil garis">' + T.ikon('image', 16) + ' Unggah gambar sampul<input type="file" accept="image/*" id="pd-gbr" hidden></label><span class="mut kecil" id="pd-up"></span></div>',
      onBuka: m => {
        $('#pd-file', m).onchange = async e => { const f = e.target.files[0]; if (!f) return; if (f.size > 10.5e6) return T.toast('File terlalu besar. Unggah ke Drive lalu tempel ID.', 'err'); $('#pd-up', m).textContent = 'Mengunggah…'; const b = await T.fileB64(f); const r = await T.api('produk.upload', { b64: b.b64, mime: b.mime, nama: f.name }, { tulis: true, timeout: 180000 }); $('#pd-up', m).textContent = ''; if (T.hasil(r, 'File terunggah.')) m.querySelector('[name=file_id]').value = r.data.file_id; };
        $('#pd-gbr', m).onchange = async e => { const f = e.target.files[0]; if (!f) return; const k = await T.kompresGambar(f, 1200, .82); const r = await T.api('produk.upload', { b64: k.b64, mime: k.mime, nama: 'sampul.jpg', gambar: true }, { tulis: true }); if (T.hasil(r, 'Gambar terunggah.')) m.querySelector('[name=gambar_id]').value = r.data.file_id; };
      },
      tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }, { teks: 'Simpan', kelas: 'utama', aksi: async m => { if (!T.validasi(m)) return false; if (!T.hasil(await T.api('produk.simpan', Object.assign({ id_produk: p.id_produk }, T.bacaForm(m)), { tulis: true }))) return false; delete S.data.produk; halProduk(); } }]
    });
  }

  // ================= KONTAK (CRM) =================
  function halKontak() {
    const { el, baru } = halaman('kontak');
    if (baru) {
      el.innerHTML = '<div class="adm-alat"><button class="btn kecil utama" id="kt-sync">' + T.ikon('refresh', 16) + ' Sinkron dari pesanan</button><button class="btn kecil garis" id="kt-cek">' + T.ikon('wa', 16) + ' Cek nomor WA (50)</button><button class="btn kecil garis" id="kt-baru">' + T.ikon('plus', 16) + ' Kontak</button><button class="btn kecil garis" id="kt-csv">' + T.ikon('download', 16) + ' CSV</button></div>' +
        '<div class="adm-alat"><select class="inp" id="kt-seg"><option value="">Semua segmen</option></select><select class="inp" id="kt-wa"><option value="">Status WA</option><option>Terdaftar</option><option>Tidak Terdaftar</option></select><select class="inp" id="kt-opt"><option value="">Opt-out: semua</option><option value="TIDAK">Menerima blast</option><option value="YA">Opt-out</option></select><label class="cari"><span class="ik">' + T.ikon('search', 18) + '</span><input id="kt-q" placeholder="Nama, WA, email, tag…"></label></div><div id="kt-tabel">' + T.skeleton(6, 'baris') + '</div>';
      ['kt-seg', 'kt-wa', 'kt-opt'].forEach(id => { $('#' + id).onchange = muatKontak; });
      $('#kt-q').oninput = T.debounce(muatKontak, 300);
      $('#kt-sync').onclick = async () => { if (T.hasil(await T.api('kontak.sync', {}, { tulis: true }))) muatKontak(); };
      $('#kt-cek').onclick = async () => { if (T.hasil(await T.api('kontak.cekWA', {}, { tulis: true, timeout: 120000 }))) muatKontak(); };
      $('#kt-baru').onclick = () => formKontak({});
      $('#kt-csv').onclick = () => { const d = S.data.kontak; if (d) T.unduhTeks('kontak.csv', T.csv(d.items, ['Nama', 'NoWA', 'Email', 'Segmen', 'Tag', 'StatusWA', 'OptOut', 'JumlahPesan'].map(k => ({ k, label: k })))); };
    }
    muatKontak();
  }
  function muatKontak() {
    T.api('kontak.list', { segmen: $('#kt-seg').value, statusWA: $('#kt-wa').value, optout: $('#kt-opt').value, q: $('#kt-q').value.trim() }).then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      S.data.kontak = r.data;
      const sel = $('#kt-seg'), v = sel.value;
      sel.innerHTML = '<option value="">Semua segmen</option>' + Object.keys(r.data.segmen).map(s => '<option' + (s === v ? ' selected' : '') + '>' + esc(s) + '</option>').join('');
      $('#kt-tabel').innerHTML = '<p class="mut kecil" style="margin-bottom:8px">' + r.data.total + ' kontak</p>' + T.tabel([{ k: 'Nama', label: 'Nama', fmt: (v, k) => '<b>' + esc(v) + '</b><br><small class="mut">' + esc(k.Email) + '</small>' }, { k: 'NoWA', label: 'WA' }, { k: 'Segmen', label: 'Segmen', fmt: v => String(v || '').split(';').filter(Boolean).map(s => T.badge(s, 'info')).join(' ') }, { k: 'Tag', label: 'Tag' }, { k: 'StatusWA', label: 'Status WA', fmt: v => v ? T.badge(v, v === 'Terdaftar' ? 'ok' : 'err') : '-' }, { k: 'OptOut', label: 'Opt-out', fmt: v => v === 'YA' ? T.badge('Opt-out', 'warn') : '' }, { k: 'JumlahPesan', label: 'Pesanan', kelas: 'angka' }],
        r.data.items, { kunci: 'KontakID', aksi: k => '<button class="btn kecil" data-kt="' + esc(k.KontakID) + '">Ubah</button>' });
      const t = $('#kt-tabel table'); if (t) t.classList.add('kartu-hp');
      $$('[data-kt]').forEach(b => { b.onclick = () => formKontak(r.data.items.find(x => x.KontakID === b.dataset.kt)); });
    });
  }
  function formKontak(k) {
    T.modal({
      judul: k.KontakID ? 'Kontak: ' + k.Nama : 'Kontak baru', lebar: 'lebar', isi: T.form([{ k: 'Nama', label: 'Nama', wajib: true, lebar: 'setengah' }, { k: 'NoWA', label: 'WhatsApp', lebar: 'setengah' }, { k: 'Email', label: 'Email', tipe: 'email', lebar: 'setengah' }, { k: 'Segmen', label: 'Segmen (pisah ;)', lebar: 'setengah' }, { k: 'Tag', label: 'Tag (pisah koma)' }, { k: 'Catatan', label: 'Catatan', tipe: 'textarea', rows: 2 }, { k: 'OptOut', label: 'Opt-out dari blast', tipe: 'switch' }, { tipe: 'judul', label: 'Catat interaksi (opsional)' }, { k: 'i_kanal', label: 'Kanal', tipe: 'select', opsi: ['Telepon', 'WhatsApp', 'Email', 'Tatap muka'], lebar: 'setengah' }, { k: 'i_ringkasan', label: 'Ringkasan', lebar: 'setengah' }], Object.assign({}, k, { OptOut: k.OptOut === 'YA' })) + '<div id="kt-int" style="margin-top:12px"></div>',
      onBuka: async m => { if (!k.KontakID) return; const r = await T.api('kontak.interaksi', { id: k.KontakID }); if (r.success && r.data.length) $('#kt-int', m).innerHTML = '<h4 class="form-judul">Riwayat</h4>' + r.data.slice(0, 15).map(i => '<div class="tamu-baris"><small class="mut">' + T.tgl(i.Tanggal, true) + '</small><span>' + esc(i.Kanal) + ' · ' + esc(i.Ringkasan) + '</span></div>').join(''); },
      tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }].concat(k.NoWA ? [{ teks: 'Chat WA', kelas: 'garis', aksi: () => { window.open(T.waLink(k.NoWA, 'Halo ' + k.Nama + ','), '_blank'); return false; } }] : []).concat([{ teks: 'Simpan', kelas: 'utama', aksi: async m => {
        const d = T.bacaForm(m); d.KontakID = k.KontakID;
        if (d.i_ringkasan) d.interaksi = { kanal: d.i_kanal, ringkasan: d.i_ringkasan };
        delete d.i_kanal; delete d.i_ringkasan;
        if (!T.hasil(await T.api('kontak.simpan', d, { tulis: true }))) return false; muatKontak();
      } }])
    });
  }

  // ================= BLAST =================
  function halBlast() {
    const { el, baru } = halaman('blast');
    if (baru) {
      el.innerHTML = '<div class="dua-kolom"><form class="kotak" id="bl-form"><h3>Blast WhatsApp baru</h3><p class="mut kecil" style="margin:-6px 0 12px">Dikirim bertahap per menit dengan jeda acak (anti-banned). Kontak opt-out & nomor tidak terdaftar otomatis dikecualikan.</p>' +
        T.form([{ k: 'judul', label: 'Judul (internal)', ph: 'Promo Lebaran' }, { k: 'pesan', label: 'Pesan', tipe: 'textarea', rows: 6, wajib: true, bantu: 'Gunakan {nama} untuk nama kontak, {toko} untuk nama toko.' }, { k: 'segmen', label: 'Segmen sasaran', lebar: 'setengah', ph: 'Kosongkan = semua' }, { k: 'tag', label: 'Tag sasaran', lebar: 'setengah' }, { k: 'ukuranBatch', label: 'Pesan per menit', tipe: 'select', opsi: [[10, '10 (paling aman)'], [20, '20'], [50, '50']], lebar: 'setengah', def: 20 }, { k: 'jeda', label: 'Jeda antar pesan (detik)', tipe: 'number', min: 3, max: 8, def: 5, lebar: 'setengah' }]) +
        '<div class="adm-alat" style="margin-top:12px"><button type="button" class="btn garis" id="bl-prev">' + T.ikon('users', 16) + ' Hitung penerima</button><button class="btn utama">' + T.ikon('send', 16) + ' Kirim blast</button></div><p class="mut kecil" id="bl-info"></p></form><div class="kotak"><h3>Riwayat blast</h3><div id="bl-list"></div></div></div>';
      const sasaran = () => { const d = T.bacaForm($('#bl-form')); return { segmen: d.segmen, tag: d.tag }; };
      $('#bl-prev').onclick = async () => { const r = await T.api('blast.preview', { sasaran: sasaran() }); if (r.success) $('#bl-info').innerHTML = '<b>' + r.data.total + '</b> penerima. Contoh: ' + r.data.contoh.map(c => esc(c.nama) + ' (' + esc(c.wa) + ')').join(', '); };
      $('#bl-form').onsubmit = async e => {
        e.preventDefault(); if (!T.validasi(e.target)) return;
        const d = T.bacaForm(e.target);
        if (!await T.konfirmasi('Kirim blast ke kontak sasaran sekarang?')) return;
        if (T.hasil(await T.api('blast.buat', { judul: d.judul, pesan: d.pesan, sasaran: sasaran(), ukuranBatch: +d.ukuranBatch, jeda: +d.jeda }, { tulis: true }))) { e.target.reset(); muatBlast(); }
      };
    }
    muatBlast();
  }
  function muatBlast() {
    T.api('blast.list').then(r => {
      if (!r.success) return;
      $('#bl-list').innerHTML = r.data.length ? r.data.map(b => { const tot = +b.Total || 0, sel = (+b.Terkirim || 0) + (+b.Gagal || 0); return '<div class="sub-item"><div class="adm-alat" style="margin:0"><b style="flex:1">' + esc(b.Judul) + '</b>' + T.badge(b.Status, b.Status === 'Selesai' ? 'ok' : b.Status === 'Berjalan' ? 'info' : 'mut') + (b.Status === 'Berjalan' ? '<button class="btn kecil bahaya" data-stop="' + esc(b.BlastID) + '">Hentikan</button>' : '') + '</div><div class="progres" style="margin:8px 0"><i style="width:' + (tot ? Math.round(sel / tot * 100) : 0) + '%"></i></div><small class="mut">' + b.Terkirim + ' terkirim · ' + b.Gagal + ' gagal · ' + tot + ' total · ' + T.tgl(b.Tanggal, true) + '</small></div>'; }).join('') : '<p class="mut">Belum ada blast.</p>';
      $$('[data-stop]').forEach(x => { x.onclick = async () => { if (await T.konfirmasi('Hentikan blast ini?', { bahaya: true })) if (T.hasil(await T.api('blast.stop', { id: x.dataset.stop }, { tulis: true }))) muatBlast(); }; });
      if (r.data.some(b => b.Status === 'Berjalan')) setTimeout(() => { if (!$('#p-blast').hidden) muatBlast(); }, 20000);
    });
  }

  // ================= NOTIFIKASI =================
  function halNotif() {
    const { el } = halaman('notif');
    el.innerHTML = T.skeleton(3, 'kartu');
    T.api('notif.setting').then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      const d = r.data, M = d.matriks;
      el.innerHTML = '<div class="dua-kolom"><div class="kotak"><h3>Saklar utama</h3>' + T.form([{ k: 'waAktif', label: 'Notifikasi WhatsApp (Fonnte)', tipe: 'switch', bantu: d.fonnte.ada ? 'Token: ' + d.fonnte.samar : 'Token Fonnte belum diisi (Pengaturan → Integrasi)' }, { k: 'emailAktif', label: 'Notifikasi email', tipe: 'switch', bantu: 'Sisa kuota email hari ini: ' + (d.kuotaEmail >= 0 ? d.kuotaEmail : '-') }, { k: 'waAdmin', label: 'WA admin (penerima notifikasi pesanan)', tipe: 'tel', lebar: 'setengah' }, { k: 'emailAdmin', label: 'Email admin', tipe: 'email', lebar: 'setengah' }], d) + '</div>' +
        '<div class="kotak"><h3>Antrean</h3><div class="cek-sistem"><div>' + T.ikon('info', 18) + '<span style="flex:1">Antri</span><b>' + (d.rekap.Antri || 0) + '</b></div><div>' + T.ikon('check', 18) + '<span style="flex:1">Terkirim</span><b>' + (d.rekap.Terkirim || 0) + '</b></div><div class="belum">' + T.ikon('x', 18) + '<span style="flex:1">Gagal</span><b>' + (d.rekap.Gagal || 0) + '</b></div></div>' +
        '<div class="adm-alat" style="margin-top:12px"><button class="btn kecil" id="nt-proses">' + T.ikon('send', 16) + ' Proses sekarang</button><button class="btn kecil garis" id="nt-log">Lihat log</button></div><h4 class="form-judul">Tes kirim</h4><div class="adm-alat"><select class="inp" id="nt-kanal"><option value="WA">WA</option><option value="EMAIL">Email</option></select><input class="inp" id="nt-tujuan" placeholder="08… / email" style="flex:1"><button class="btn kecil" id="nt-tes">Tes</button></div></div></div>' +
        '<div class="kotak" style="margin-top:16px"><h3>Matriks per kejadian</h3>' + T.tabel([{ k: 'label', label: 'Kejadian' }, { k: 'target', label: 'Penerima', fmt: v => T.badge(v, 'info') }, { k: 'wa', label: 'WA', kelas: 'cek', fmt: (v, x) => '<input type="checkbox" data-m="' + x.id + '" data-k="wa"' + (v ? ' checked' : '') + '>' }, { k: 'email', label: 'Email', kelas: 'cek', fmt: (v, x) => '<input type="checkbox" data-m="' + x.id + '" data-k="email"' + (v ? ' checked' : '') + '>' }],
          Object.keys(M).map(k => Object.assign({ id: k }, M[k])), { kunci: 'id', aksi: x => '<button class="btn kecil garis" data-tpl="' + x.id + '">Edit pesan</button>' }) +
        '<div class="adm-alat" style="margin-top:12px"><button class="btn utama" id="nt-simpan"' + (owner() ? '' : ' disabled title="Khusus Owner"') + '>Simpan pengaturan notifikasi</button></div><div id="nt-logbox"></div></div>';
      const tpl = {};
      $$('[data-tpl]', el).forEach(b => { b.onclick = async () => { const k = b.dataset.tpl, cur = tpl[k] || { subjek: M[k].subjek, pesan: M[k].pesan }; const v = await T.modal({ judul: M[k].label, isi: T.form([{ k: 'subjek', label: 'Subjek email' }, { k: 'pesan', label: 'Pesan', tipe: 'textarea', rows: 8, bantu: 'Variabel: {nama} {toko} {kode} {item} {nominal} {linkBayar} {linkStatus} {aksesTeks} {linkKwitansi} {judul} {penerima} {linkEdit} — sesuai kejadian. *teks* = tebal di WA.' }], cur), tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }, { teks: 'Pakai', kelas: 'utama', aksi: m => T.bacaForm(m) }] }); if (v) tpl[k] = v; }; });
      $('#nt-simpan').onclick = async () => {
        const f = T.bacaForm(el.querySelector('.kotak')), matriks = {};
        $$('[data-m]', el).forEach(c => { (matriks[c.dataset.m] = matriks[c.dataset.m] || {})[c.dataset.k] = c.checked; });
        T.hasil(await T.api('notif.simpan', { waAktif: f.waAktif, emailAktif: f.emailAktif, waAdmin: f.waAdmin, emailAdmin: f.emailAdmin, matriks, template: tpl }, { tulis: true }));
      };
      $('#nt-proses').onclick = async () => { const x = await T.api('notif.proses'); if (x.success) T.toast('Terkirim ' + x.data.dikirim + ', gagal ' + (x.data.gagal || 0), 'ok'); };
      $('#nt-tes').onclick = async () => T.hasil(await T.api('notif.tes', { kanal: $('#nt-kanal').value, tujuan: $('#nt-tujuan').value }, { tulis: true }));
      $('#nt-log').onclick = async () => { const x = await T.api('notif.antrean', {}); if (x.success) $('#nt-logbox').innerHTML = '<h4 class="form-judul">200 notifikasi terakhir</h4>' + T.tabel([{ k: 'dibuat', label: 'Waktu', fmt: v => T.tgl(v, true) }, { k: 'kanal', label: 'Kanal' }, { k: 'tujuan', label: 'Tujuan' }, { k: 'event', label: 'Kejadian' }, { k: 'status', label: 'Status', fmt: v => T.badge(v, v === 'Terkirim' ? 'ok' : v === 'Gagal' ? 'err' : 'info') }, { k: 'respon', label: 'Respon' }], x.data, { kunci: 'id' }); };
    });
  }

  // ================= LAPORAN =================
  function halLaporan() {
    const { el, baru } = halaman('laporan');
    if (baru) {
      const hari = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10), awal = new Date(Date.now() - 29 * 864e5 + 7 * 36e5).toISOString().slice(0, 10);
      el.innerHTML = '<div class="adm-alat"><input type="date" class="inp" id="lp-dari" value="' + awal + '"><input type="date" class="inp" id="lp-sampai" value="' + hari + '"><button class="btn kecil utama" id="lp-go">Terapkan</button><span style="flex:1"></span><button class="btn kecil garis" id="lp-xlsx">' + T.ikon('download', 16) + ' Pesanan Excel</button><button class="btn kecil garis" id="lp-pdf">' + T.ikon('file', 16) + ' Pesanan PDF</button><button class="btn kecil garis" id="lp-proyek">' + T.ikon('download', 16) + ' Statistik proyek CSV</button></div><div id="lp-isi">' + T.skeleton(4, 'kartu') + '</div>';
      $('#lp-go').onclick = muatLaporan;
      $('#lp-xlsx').onclick = () => eksporPesanan('xlsx');
      $('#lp-pdf').onclick = () => eksporPesanan('pdf');
      $('#lp-proyek').onclick = async () => { const r = await T.api('laporan.proyek'); if (r.success) T.unduhTeks('statistik-proyek.csv', T.csv(r.data, ['id', 'lini', 'nama', 'slug', 'terbit', 'template', 'tamu', 'dibuka', 'kunjungan', 'hadir', 'tidak', 'ragu', 'ucapan', 'dibalas', 'diklaim', 'ditepati'].map(k => ({ k, label: k })))); };
    }
    muatLaporan();
  }
  function muatLaporan() {
    T.api('laporan.ringkas', { dari: $('#lp-dari').value, sampai: $('#lp-sampai').value }).then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      const d = r.data, s = d.ringkas, warna = { UNDANGAN: '#1D4ED8', KADO: '#38BDF8', KALENDER: '#93C5FD', UNDUHAN: '#F59E0B' };
      $('#lp-isi').innerHTML = '<div class="metrik-grid"><div class="metrik biru"><small>Omzet periode</small><b>' + T.rp(s.omzet) + '</b></div><div class="metrik"><small>Pesanan lunas</small><b>' + s.lunas + '</b></div><div class="metrik"><small>Pesanan dibuat</small><b>' + s.dibuat + '</b></div><div class="metrik"><small>Konversi</small><b>' + s.konversi + '%</b></div><div class="metrik"><small>Total potongan</small><b>' + T.rp(s.potongan) + '</b></div></div>' +
        '<div class="dua-kolom" style="margin-top:16px"><div class="kotak"><h3>Omzet harian per lini</h3><div class="grafik"><canvas id="g-harian"></canvas></div></div><div class="kotak"><h3>12 bulan terakhir</h3><div class="grafik"><canvas id="g-bulan"></canvas></div></div></div>' +
        '<div class="dua-kolom" style="margin-top:16px"><div class="kotak"><h3>Template terlaris</h3>' + T.tabel([{ k: 'kode', label: 'Template', fmt: (v, t) => '<div style="display:flex;gap:10px;align-items:center"><div style="width:40px;border-radius:8px;overflow:hidden;flex-shrink:0">' + E.thumb(v) + '</div><div><b>' + esc(t.nama) + '</b><br><small class="mut">' + esc(v) + '</small></div></div>' }, { k: 'jumlah', label: 'Terjual', kelas: 'angka' }, { k: 'omzet', label: 'Omzet', kelas: 'angka', fmt: v => T.rp(v) }], d.topTemplate, { kunci: 'kode', kosong: 'Belum ada penjualan template di periode ini.' }) + '</div>' +
        '<div class="kotak"><h3>Per paket</h3>' + T.tabel([{ k: 'paket', label: 'Paket' }, { k: 'jumlah', label: 'Jumlah', kelas: 'angka' }, { k: 'omzet', label: 'Omzet', kelas: 'angka', fmt: v => T.rp(v) }], d.perPaket, { kunci: 'paket' }) + (d.promo.length ? '<h4 class="form-judul">Promo terpakai</h4>' + T.tabel([{ k: 'kode', label: 'Kode' }, { k: 'jumlah', label: 'Dipakai', kelas: 'angka' }, { k: 'potongan', label: 'Potongan', kelas: 'angka', fmt: v => T.rp(v) }], d.promo, { kunci: 'kode' }) : '') + '</div></div>';
      E.muatSemuaFont();
      const L4 = ['UNDANGAN', 'KADO', 'KALENDER', 'UNDUHAN'];
      grafik('g-harian', { type: 'bar', data: { labels: d.harian.map(x => T.tgl(x.tanggal).replace(/ \d{4}$/, '')), datasets: L4.map(l => ({ label: l[0] + l.slice(1).toLowerCase(), data: d.harian.map(x => x[l]), backgroundColor: warna[l], borderRadius: 4 })) }, options: opsiGrafik(true, true) });
      grafik('g-bulan', { type: 'bar', data: { labels: d.bulanan.map(x => x.bulan), datasets: L4.map(l => ({ label: l[0] + l.slice(1).toLowerCase(), data: d.bulanan.map(x => x[l]), backgroundColor: warna[l], borderRadius: 4 })) }, options: opsiGrafik(true, true) });
    });
  }
  async function eksporPesanan(jenis) {
    const r = await T.api('laporan.pesanan', { dari: $('#lp-dari').value, sampai: $('#lp-sampai').value });
    if (!r.success) return T.toast(r.message, 'err');
    const rows = r.data.items, nama = 'pesanan_' + $('#lp-dari').value + '_' + $('#lp-sampai').value;
    const kol = [['kode', 'Kode'], ['tanggal', 'Tanggal'], ['nama', 'Nama'], ['email', 'Email'], ['wa', 'WA'], ['lini', 'Lini'], ['paket', 'Paket'], ['template', 'Template'], ['nominal', 'Nominal'], ['potongan', 'Potongan'], ['promo', 'Promo'], ['status', 'Status'], ['lunas', 'Tgl lunas'], ['kwitansi', 'Kwitansi'], ['sumber', 'Sumber']];
    try {
      if (jenis === 'xlsx') {
        await T.muatScript(T.LIB.xlsx);
        const ws = window.XLSX.utils.json_to_sheet(rows.map(x => { const o = {}; kol.forEach(k => { o[k[1]] = x[k[0]]; }); return o; }));
        const wb = window.XLSX.utils.book_new(); window.XLSX.utils.book_append_sheet(wb, ws, 'Pesanan'); window.XLSX.writeFile(wb, nama + '.xlsx');
      } else {
        await T.muatScript(T.LIB.jspdf); await T.muatScript(T.LIB.autotable);
        const doc = new window.jspdf.jsPDF({ orientation: 'landscape', unit: 'mm', format: 'a4' });
        doc.setFontSize(14); doc.text('Laporan Pesanan ' + $('#lp-dari').value + ' s.d. ' + $('#lp-sampai').value, 14, 14);
        doc.autoTable({ startY: 20, head: [['Kode', 'Tanggal', 'Nama', 'Paket', 'Nominal', 'Status', 'Kwitansi']], body: rows.map(x => [x.kode, T.tgl(x.tanggal, true), x.nama, x.paket, T.rp(x.nominal), x.status, x.kwitansi || '']), styles: { fontSize: 8 }, headStyles: { fillColor: [29, 78, 216] } });
        doc.save(nama + '.pdf');
      }
    } catch (e) { T.toast('Gagal ekspor: ' + e.message, 'err'); }
  }

  // ================= IMPORT =================
  function halImport() {
    const { el } = halaman('import');
    if (!owner()) { el.innerHTML = '<div class="info-box warn">Menu ini khusus Owner.</div>'; return; }
    el.innerHTML = '<div class="kotak"><h3>Import dari spreadsheet app lama / instans lain</h3><p class="mut kecil" style="margin:-6px 0 12px">Sumber hanya DIBACA. Aman diulang: data yang sama tidak digandakan. Jalankan sekali lagi tepat sebelum pindah (delta sync).</p>' +
      T.form([{ k: 'source', label: 'URL / ID spreadsheet sumber', wajib: true, ph: 'https://docs.google.com/spreadsheets/d/…' }, { k: 'overwrite', label: 'Timpa data yang sudah ada (template, paket, isi proyek)', tipe: 'switch', bantu: 'Default mati: hanya menambah data baru & memperbarui pesanan yang masih menunggu.' }]) +
      '<h4 class="form-judul">Sheet yang diimpor</h4><div class="chips" style="flex-wrap:wrap">' + SHEET_IMPORT.map(s => '<label class="chip"><input type="checkbox" class="imp-sheet" value="' + s + '"' + (s === 'Log_Aktivitas' ? '' : ' checked') + '> ' + s + '</label>').join('') + '</div>' +
      '<div class="adm-alat" style="margin-top:12px"><button class="btn garis" id="imp-pindai">' + T.ikon('search', 16) + ' Pindai (dry-run)</button><button class="btn utama" id="imp-jalan">' + T.ikon('database', 16) + ' Jalankan import</button></div><div id="imp-hasil"></div></div>' +
      '<div class="kotak"><h3>Import CSV</h3><p class="mut kecil" style="margin:-6px 0 12px">Kontak (kolom: nama, wa, email, tag, segmen) atau riwayat penjualan dari luar, mis. ekspor Lynk.id (kolom: tanggal, nama, email, wa, produk, total, refId).</p><div class="adm-alat"><select class="inp" id="csv-jenis"><option value="kontak">Kontak</option><option value="penjualan">Riwayat penjualan</option></select><label class="btn garis">' + T.ikon('upload', 16) + ' Pilih file CSV<input type="file" accept=".csv,text/csv" id="csv-file" hidden></label><button class="btn kecil garis" id="csv-contoh">Unduh contoh</button></div><div id="csv-hasil"></div></div>';
    const kirim = async dry => {
      const f = T.bacaForm(el.querySelector('.kotak'));
      if (!f.source) return T.toast('Isi URL spreadsheet sumber.', 'err');
      const sheets = $$('.imp-sheet:checked', el).map(x => x.value);
      if (!dry && !await T.konfirmasi('Jalankan import sungguhan dari spreadsheet sumber?')) return;
      $('#imp-hasil').innerHTML = '<p class="mut" style="margin-top:12px"><span class="spinner"></span> ' + (dry ? 'Memindai…' : 'Mengimpor…') + '</p>';
      const r = await T.api(dry ? 'import.pindai' : 'import.jalankan', { source: f.source, sheets, overwrite: f.overwrite }, { tulis: !dry, timeout: 360000 });
      if (!r.success) { $('#imp-hasil').innerHTML = '<div class="info-box err" style="margin-top:12px">' + esc(r.message) + '</div>'; return; }
      gambarHasilImport($('#imp-hasil'), r.data, r.message);
    };
    $('#imp-pindai').onclick = () => kirim(true);
    $('#imp-jalan').onclick = () => kirim(false);
    let rows = null;
    $('#csv-file').onchange = async e => {
      const file = e.target.files[0]; if (!file) return;
      rows = T.parseCsv(await file.text());
      $('#csv-hasil').innerHTML = '<p class="mut kecil" style="margin-top:10px">' + rows.length + ' baris terbaca. Kolom: ' + esc(Object.keys(rows[0] || {}).join(', ')) + '</p><div class="adm-alat"><button class="btn kecil garis" id="csv-dry">Pindai</button><button class="btn kecil utama" id="csv-go">Import</button></div><div id="csv-res"></div>';
      const go = async dry => { const r = await T.api('import.csv', { jenis: $('#csv-jenis').value, rows, dryRun: dry }, { tulis: true, timeout: 180000 }); if (!r.success) return T.toast(r.message, 'err'); gambarHasilImport($('#csv-res'), r.data, dry ? 'Pindai selesai (tidak ada yang ditulis).' : 'Import selesai.'); };
      $('#csv-dry').onclick = () => go(true); $('#csv-go').onclick = () => go(false);
    };
    $('#csv-contoh').onclick = () => T.unduhTeks($('#csv-jenis').value === 'kontak' ? 'contoh-kontak.csv' : 'contoh-penjualan.csv', $('#csv-jenis').value === 'kontak' ? 'nama,wa,email,tag,segmen\nBudi Santoso,081234567890,budi@contoh.com,vip,Pelanggan lama' : 'tanggal,nama,email,wa,produk,total,refId\n2026-10-01 10:00,Siti,siti@contoh.com,081211112222,Undangan Basic,49000,LYNK-001');
  }
  function gambarHasilImport(box, d, pesan) {
    const rep = d.report || {};
    box.innerHTML = '<div class="info-box ' + (d.dryRun ? '' : 'ok') + '" style="margin-top:12px">' + esc(pesan || '') + (d.source ? ' Sumber: <b>' + esc(d.source.nama) + '</b>' : '') + '</div>' +
      T.tabel([{ k: 's', label: 'Data' }, { k: 'sumber', label: 'Di sumber', kelas: 'angka' }, { k: 'ditambah', label: 'Ditambah', kelas: 'angka' }, { k: 'diperbarui', label: 'Diperbarui', kelas: 'angka' }, { k: 'dilewati', label: 'Dilewati', kelas: 'angka' }], Object.keys(rep).map(k => Object.assign({ s: k }, rep[k])), { kunci: 's' }) +
      ((d.warnings || []).length ? '<div class="info-box warn" style="margin-top:10px"><ul style="padding-left:16px">' + d.warnings.map(w => '<li>' + esc(w) + '</li>').join('') + '</ul></div>' : '');
  }

  // ================= PENGATURAN =================
  function halPengaturan() {
    const { el } = halaman('pengaturan');
    el.innerHTML = T.skeleton(3, 'kartu');
    T.api('pengaturan.get').then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      const d = r.data, s = d.setting, ket = d.keterangan;
      const umum = ['NAMA_TOKO', 'URL_TOKO', 'WA_ADMIN', 'EMAIL_ADMIN', 'INSTRUKSI_BAYAR', 'BRANDING_TEKS', 'JAM_KEDALUWARSA', 'JAM_PENGINGAT_BAYAR', 'JAM_PENGINGAT_ADMIN', 'BATAS_UNDUH', 'HARI_BERLAKU_UNDUH', 'MAKS_MB_UNDUH_GAS', 'GITHUB_BRANCH', 'KATALOG_DIR', 'ULASAN_OTOMATIS'];
      const label = { ULASAN_OTOMATIS: 'Ulasan ★4–5 langsung tampil', NAMA_TOKO: 'Nama toko', URL_TOKO: 'Alamat website (mis. https://bungsaini.my.id/)', WA_ADMIN: 'WA admin', EMAIL_ADMIN: 'Email admin', INSTRUKSI_BAYAR: 'Instruksi pembayaran', BRANDING_TEKS: 'Teks branding', JAM_KEDALUWARSA: 'Kedaluwarsa pesanan (jam)', JAM_PENGINGAT_BAYAR: 'Ingatkan pembeli (jam)', JAM_PENGINGAT_ADMIN: 'Ingatkan admin (jam)', BATAS_UNDUH: 'Batas unduh', HARI_BERLAKU_UNDUH: 'Link unduh berlaku (hari)', MAKS_MB_UNDUH_GAS: 'Maks MB unduh via GAS', GITHUB_BRANCH: 'Branch GitHub', KATALOG_DIR: 'Folder katalog' };
      el.innerHTML = '<form class="kotak" id="set-umum"><h3>Umum</h3>' + T.form(umum.map(k => ({ k, label: label[k] || k, bantu: ket[k], tipe: k === 'INSTRUKSI_BAYAR' ? 'textarea' : k === 'ULASAN_OTOMATIS' ? 'select' : /^(JAM|BATAS|HARI|MAKS)/.test(k) ? 'number' : k === 'URL_TOKO' ? 'url' : 'text', lebar: k === 'INSTRUKSI_BAYAR' || k === 'URL_TOKO' ? '' : 'setengah', min: 1, opsi: k === 'ULASAN_OTOMATIS' ? [['TIDAK', 'Tidak, tunggu persetujuan admin'], ['YA', 'Ya']] : undefined })), s) +
        '<button class="btn utama" style="margin-top:12px"' + (owner() ? '' : ' disabled') + '>Simpan</button></form>' +
        (owner() ? '<div class="kotak"><h3>Integrasi (rahasia)</h3><p class="mut kecil" style="margin:-6px 0 12px">Disimpan di Script Properties, tidak pernah dikirim balik utuh. Kosongkan kolom = tidak berubah.</p>' +
          [['FONNTE_TOKEN', 'Token Fonnte (WhatsApp)', 'password'], ['GITHUB_TOKEN', 'GitHub token (repo)', 'password'], ['GITHUB_REPO', 'Repo frontend (username/nama-repo)', 'text'], ['LYNK_MERCHANT_KEY', 'Merchant key Lynk.id (opsional)', 'password']].map(x => '<div class="adm-alat"><div style="min-width:220px"><b class="kecil">' + x[1] + '</b><br>' + (d.rahasia[x[0]].ada ? T.badge(d.rahasia[x[0]].samar, 'ok') : T.badge('Belum diisi', 'warn')) + '</div><input class="inp" type="' + x[2] + '" autocomplete="off" data-rahasia="' + x[0] + '" placeholder="' + (d.rahasia[x[0]].ada ? 'Isi untuk mengganti' : 'Tempel di sini') + '" style="flex:1"><button class="btn kecil" data-simpanr="' + x[0] + '">Simpan</button>' + (d.rahasia[x[0]].ada ? '<button class="btn kecil garis" data-hapusr="' + x[0] + '">Hapus</button>' : '') + '</div>').join('') + '</div>' +
          '<div class="kotak"><h3>Webhook Lynk.id (tahap 2)</h3>' + T.form([{ k: 'WEBHOOK_AKTIF', label: 'Terima webhook otomatis', tipe: 'switch', def: s.WEBHOOK_AKTIF === 'YA' }], { WEBHOOK_AKTIF: s.WEBHOOK_AKTIF === 'YA' }) +
          '<label class="fld" style="margin-top:10px"><span>URL webhook (rahasiakan)</span><div class="adm-alat" style="margin:0"><input class="inp" readonly value="' + esc(d.webhookUrl || '') + '" style="flex:1"><button class="btn kecil" id="wh-salin">' + T.ikon('copy', 16) + '</button><button class="btn kecil garis" id="wh-baru">Buat URL baru</button></div><small>Apps Script tidak bisa membaca header X-Lynk-Signature, jadi keamanan memakai token rahasia di URL + pencocokan kode/email/nominal. Webhook yang tidak cocok persis 1 pesanan dicatat "PERLU_CEK".</small></label></div>' +
          '<div class="kotak"><div class="adm-alat"><h3 style="flex:1;margin:0">Akun admin</h3><button class="btn kecil utama" id="adm-baru">' + T.ikon('plus', 16) + ' Admin</button></div><div id="adm-list"></div></div>' : '') +
        '<div class="kotak"><h3>Akun saya</h3>' + T.form([{ k: 'lama', label: 'Sandi lama', tipe: 'password', lebar: 'setengah', auto: 'current-password' }, { k: 'baru', label: 'Sandi baru (≥10, huruf+angka)', tipe: 'password', lebar: 'setengah', auto: 'new-password' }]) + '<div class="adm-alat" style="margin-top:12px"><button class="btn" id="ganti-sandi">Ganti sandi</button><button class="btn garis" id="keluar-semua">' + T.ikon('logout', 16) + ' Keluar dari semua perangkat</button></div></div>' +
        '<div class="kotak"><h3>Info sistem</h3><div class="ringkas"><div><span class="mut">Versi</span><span>' + esc(d.sistem.versi) + '</span></div><div><span class="mut">URL /exec</span><span style="word-break:break-all;text-align:right">' + esc(d.sistem.urlExec || '-') + '</span></div><div><span class="mut">Respons rata-rata (sesi ini)</span><span>' + (T.Perf.ringkas() ? T.Perf.ringkas().total + ' ms (server ' + T.Perf.ringkas().server + ' ms)' : '-') + '</span></div></div></div>';
      $('#set-umum').onsubmit = async e => { e.preventDefault(); if (T.hasil(await T.api('pengaturan.simpan', { setting: T.bacaForm(e.target) }, { tulis: true }))) T.ls.del('cfg'); };
      if (owner()) {
        $$('[data-simpanr]', el).forEach(b => { b.onclick = async () => { const inp = el.querySelector('[data-rahasia="' + b.dataset.simpanr + '"]'); if (!inp.value.trim()) return T.toast('Isi nilainya dulu.', 'err'); const x = await T.api('rahasia.simpan', { kunci: b.dataset.simpanr, nilai: inp.value.trim() }, { tulis: true }); inp.value = ''; if (T.hasil(x)) halPengaturan(); }; });
        $$('[data-hapusr]', el).forEach(b => { b.onclick = async () => { if (!await T.konfirmasi('Hapus ' + b.dataset.hapusr + '?', { bahaya: true })) return; if (T.hasil(await T.api('rahasia.simpan', { kunci: b.dataset.hapusr, nilai: '__HAPUS__' }, { tulis: true }))) halPengaturan(); }; });
        el.querySelector('[name=WEBHOOK_AKTIF]').onchange = async e => T.hasil(await T.api('pengaturan.simpan', { setting: { WEBHOOK_AKTIF: e.target.checked ? 'YA' : 'TIDAK' } }, { tulis: true }));
        $('#wh-salin').onclick = () => T.salin(d.webhookUrl || '', 'URL webhook disalin');
        $('#wh-baru').onclick = async () => { if (!await T.konfirmasi('URL lama tidak berlaku lagi. Perbarui juga di dashboard Lynk.id. Lanjutkan?')) return; if (T.hasil(await T.api('webhook.urlBaru', {}, { tulis: true }))) halPengaturan(); };
        $('#adm-baru').onclick = () => formAdmin({ peran: 'ADMIN', status: 'AKTIF' });
        T.api('admin.list').then(x => { if (!x.success) return; $('#adm-list').innerHTML = T.tabel([{ k: 'email', label: 'Email' }, { k: 'nama', label: 'Nama' }, { k: 'peran', label: 'Peran', fmt: v => T.badge(v, v === 'OWNER' ? 'info' : '') }, { k: 'status', label: 'Status', fmt: v => T.badge(v, v === 'AKTIF' ? 'ok' : 'mut') }, { k: 'login', label: 'Login terakhir', fmt: v => T.tgl(v, true) }], x.data, { kunci: 'email', aksi: a => '<button class="btn kecil" data-adm="' + esc(a.email) + '">Ubah</button>' }); $$('[data-adm]').forEach(b => { b.onclick = () => formAdmin(x.data.find(a => a.email === b.dataset.adm)); }); });
      }
      $('#ganti-sandi').onclick = async () => { const f = T.bacaForm($('#ganti-sandi').closest('.kotak')); const x = await T.api('auth.gantiSandi', f, { tulis: true }); if (T.hasil(x)) { T.hapusSesi(); layarLogin(false); } };
      $('#keluar-semua').onclick = async () => { if (!await T.konfirmasi('Keluarkan semua sesi (termasuk perangkat ini)?')) return; await T.api('auth.keluar', {}, { tulis: true }); T.hapusSesi(); layarLogin(false); };
    });
  }
  function formAdmin(a) {
    T.modal({
      judul: a.email ? 'Ubah admin' : 'Admin baru', isi: T.form([{ k: 'email', label: 'Email', tipe: 'email', wajib: true, ro: !!a.email }, { k: 'nama', label: 'Nama', lebar: 'setengah' }, { k: 'wa', label: 'WA', lebar: 'setengah' }, { k: 'peran', label: 'Peran', tipe: 'select', opsi: [['ADMIN', 'Admin'], ['OWNER', 'Owner']], lebar: 'setengah' }, { k: 'status', label: 'Status', tipe: 'select', opsi: [['AKTIF', 'Aktif'], ['NONAKTIF', 'Nonaktif']], lebar: 'setengah' }].concat(a.email ? [{ k: 'resetSandi', label: 'Reset sandi (buat sandi sementara baru)', tipe: 'switch' }] : []), a),
      tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }, { teks: 'Simpan', kelas: 'utama', aksi: async m => { if (!T.validasi(m)) return false; const x = await T.api('admin.simpan', T.bacaForm(m), { tulis: true }); if (!x.success) { T.toast(x.message, 'err'); return false; } if (x.data.sandi) await T.modal({ judul: 'Sandi sementara', isi: '<p>Berikan ke <b>' + esc(x.data.email) + '</b> (hanya tampil sekali):</p><div class="kode-besar" style="margin-top:10px">' + esc(x.data.sandi) + '</div>', tombol: [{ teks: 'Salin & tutup', kelas: 'utama', aksi: () => T.salin(x.data.sandi) }] }); else T.toast(x.message, 'ok'); halPengaturan(); } }]
    });
  }

  // ================= LOG =================
  function halLog() {
    const { el, baru } = halaman('log');
    if (baru) { el.innerHTML = '<div class="adm-alat"><label class="cari"><span class="ik">' + T.ikon('search', 18) + '</span><input id="lg-q" placeholder="Aksi, pelaku, target…"></label></div><div id="lg-tabel"></div>'; $('#lg-q').oninput = T.debounce(muatLog, 300); }
    muatLog();
  }
  function muatLog() {
    T.api('log.list', { q: $('#lg-q').value.trim() }).then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      $('#lg-tabel').innerHTML = T.tabel([{ k: 'waktu', label: 'Waktu', fmt: v => T.tgl(v, true) }, { k: 'pelaku', label: 'Pelaku' }, { k: 'aksi', label: 'Aksi', fmt: v => '<code>' + esc(v) + '</code>' }, { k: 'target', label: 'Target' }, { k: 'detail', label: 'Detail', fmt: v => '<small class="mut">' + esc(String(v || '').slice(0, 120)) + '</small>' }], r.data, { kunci: 'waktu', kosong: 'Belum ada log.' });
    });
  }

  // ================= ULASAN & RATING =================
  function halUlasan() {
    const { el, baru } = halaman('ulasan');
    if (baru) {
      el.innerHTML = '<p class="mut" style="margin:-4px 0 12px">Ulasan dari klien setelah undangan/kado mereka jadi. Yang ditampilkan ikut membentuk rating ★ di katalog dan halaman template.</p>' +
        '<div class="adm-alat"><select class="inp" id="ul-st" style="width:auto"><option value="">Semua</option><option value="MENUNGGU" selected>Menunggu persetujuan</option><option value="TAMPIL">Tampil</option><option value="SEMBUNYI">Disembunyikan</option></select>' +
        '<button class="btn kecil ok" id="ul-tampil" disabled>' + T.ikon('check', 16) + ' Tampilkan terpilih</button><button class="btn kecil garis" id="ul-sembunyi" disabled>Sembunyikan terpilih</button></div><div id="ul-tabel"></div>';
      $('#ul-st').onchange = muatUlasan;
      const ubah = async st => { const ids = T.pilihan($('#ul-tabel')); if (!ids.length) return; if (T.hasil(await T.api('ulasan.status', { ids, status: st }, { tulis: true, sesudah: [['ulasan.list', { status: $('#ul-st').value }]] }))) muatUlasan(); };
      $('#ul-tampil').onclick = () => ubah('TAMPIL'); $('#ul-sembunyi').onclick = () => ubah('SEMBUNYI');
    }
    muatUlasan();
  }
  // ================= SARAN & MASUKAN =================
  const WARNA_MS = { BARU: 'info', DIBACA: 'mut', DIPROSES: 'warn', SELESAI: 'ok', ARSIP: 'mut' }, MUKA = ['', '😞', '😕', '🙂', '😊', '🤩'];
  function halMasukan() {
    const { el, baru } = halaman('masukan');
    if (baru) el.innerHTML = '<p class="mut" style="margin:-4px 0 12px">Masukan dari halaman <a href="index.html#/masukan" target="_blank">Saran & masukan</a>. Balas langsung dari sini, atau tampilkan ringkasannya di website agar pengunjung tahu usulannya dikerjakan.</p><div class="ms-rekap" id="ms-rekap"></div>' +
      '<div class="adm-alat"><select class="inp" id="ms-st" style="width:auto"></select><select class="inp" id="ms-jn" style="width:auto"></select><button class="btn kecil garis" id="ms-csv">' + T.ikon('download', 16) + ' CSV</button></div><div class="ms-kartu" id="ms-kartu">' + T.skeleton(3, 'kartu') + '</div>';
    muat('masukan', 'masukan.list', {}, d => {
      const isi = (id, semua, o) => { const x = $(id), v = x.value; x.innerHTML = '<option value="">' + semua + '</option>' + Object.keys(o).map(k => '<option value="' + k + '">' + esc(o[k]) + '</option>').join(''); x.value = v; };
      isi('#ms-st', 'Semua status', d.status); isi('#ms-jn', 'Semua jenis', d.label);
      $('#ms-rekap').innerHTML = '<div><b>' + d.items.length + '</b><small>masukan</small></div><div><b>' + (d.rekap.BARU || 0) + '</b><small>belum dibaca</small></div><div><b>' + (d.rata ? MUKA[Math.round(d.rata)] + ' ' + String(d.rata).replace('.', ',') : '–') + '</b><small>rata-rata puas (' + d.jumlahNilai + ')</small></div>' + Object.keys(d.jenis).map(k => '<div><b>' + d.jenis[k] + '</b><small>' + esc(d.label[k] || k) + '</small></div>').join('');
      const gambar = () => {
        const st = $('#ms-st').value, jn = $('#ms-jn').value, t = d.items.filter(m => (!st || m.status === st) && (!jn || m.jenis === jn) && (st === 'ARSIP' || m.status !== 'ARSIP'));
        $('#ms-kartu').innerHTML = t.length ? t.map(m => '<article class="' + (m.status === 'BARU' ? 'baru' : '') + '"><header>' + T.badge(d.status[m.status] || m.status, WARNA_MS[m.status]) + '<b>' + esc(m.jenisLabel) + '</b>' + (m.puas ? '<span title="Kepuasan ' + esc(m.puas) + ' dari 5">' + MUKA[+m.puas] + '</span>' : '') + '<span style="margin-left:auto">' + T.tgl(m.waktu, true) + '</span></header><div class="teks">' + esc(m.isi) + '</div>' +
          '<small class="mut">' + esc(m.nama || 'Tanpa nama') + (m.wa ? ' · <a href="https://wa.me/62' + esc(m.wa.slice(1)) + '" target="_blank" rel="noopener">' + esc(m.wa) + '</a>' : '') + (m.email ? ' · ' + esc(m.email) : '') + (m.halaman ? ' · dari ' + esc(m.halaman) : '') + '</small>' +
          (m.balasan ? '<div class="balas"><b>Balasan:</b> ' + esc(m.balasan) + '</div>' : '') + (m.tampil === 'YA' ? '<small>' + T.badge('Tampil di website', 'ok') + ' ' + esc(m.publik) + '</small>' : '') +
          '<div class="adm-alat" style="margin:0"><button class="btn kecil utama" data-ms="' + esc(m.id_masukan) + '">Tanggapi</button>' + (m.status === 'BARU' ? '<button class="btn kecil garis" data-baca="' + esc(m.id_masukan) + '">Tandai dibaca</button>' : '') + '</div></article>').join('') : '<div class="kosong-box" style="grid-column:1/-1">' + T.ikon('inbox') + '<p>Belum ada masukan di sini.</p></div>';
        $$('[data-baca]').forEach(b => { b.onclick = async () => { b.disabled = true; if (T.hasil(await T.api('masukan.ubah', { id: b.dataset.baca, status: 'DIBACA' }, { tulis: true }))) segarMasukan(); }; });
        $$('[data-ms]').forEach(b => { b.onclick = () => formMasukan(d.items.find(m => m.id_masukan === b.dataset.ms), d); });
      };
      $('#ms-st').onchange = $('#ms-jn').onchange = gambar; gambar();
      $('#ms-csv').onclick = () => { const k = ['waktu', 'jenisLabel', 'puas', 'isi', 'nama', 'wa', 'email', 'status', 'balasan'], q = v => '"' + String(v == null ? '' : v).replace(/^([=+\-@])/, "'$1").replace(/"/g, '""') + '"'; T.unduhTeks('saran-masukan.csv', '\ufeff' + k.join(',') + '\n' + d.items.map(m => k.map(x => q(m[x])).join(',')).join('\n')); };
    });
  }
  function segarMasukan() { delete S.data.masukan; halMasukan(); const c = $('#cnt-masukan'); if (c) { const n = Math.max(0, (+c.textContent || 0) - 1); c.textContent = n; c.hidden = !n; } }
  function formMasukan(m, d) {
    const bisa = m.wa || m.email;
    T.modal({
      judul: 'Tanggapi masukan', lebar: 'lebar', isi: '<div class="info-box" style="margin-bottom:14px"><span style="white-space:pre-wrap">' + esc(m.isi) + '</span></div>' + T.form([{ k: 'status', label: 'Status', tipe: 'select', opsi: Object.keys(d.status).map(k => [k, d.status[k]]) },
        { k: 'balasan', label: bisa ? 'Balas ke ' + [m.wa && 'WhatsApp', m.email && 'email'].filter(Boolean).join(' & ') + ' (opsional)' : 'Balasan (pengirim tidak meninggalkan kontak)', tipe: 'textarea', rows: 4, bantu: bisa ? 'Dikirim lewat antrean notifikasi sesuai kanal yang aktif.' : '' },
        { k: 'publik', label: 'Ringkasan untuk website (opsional)', bantu: 'Contoh: "Tema adat Bugis untuk undangan". Jangan menulis nama atau kontak pengirim.' }, { k: 'tampil', label: 'Tampilkan ringkasan di website', tipe: 'select', opsi: [['TIDAK', 'Tidak'], ['YA', 'Ya']] }], { status: m.status === 'BARU' ? 'DIBACA' : m.status, publik: m.publik, tampil: m.tampil || 'TIDAK' }),
      onBuka: x => { if (!bisa) x.querySelector('[name=balasan]').disabled = true; },
      tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }, { teks: 'Simpan', kelas: 'utama', aksi: async x => { if (!T.hasil(await T.api('masukan.ubah', Object.assign({ id: m.id_masukan }, T.bacaForm(x)), { tulis: true }))) return false; segarMasukan(); } }]
    });
  }

  const bintang = n => '<span class="bintang" aria-label="' + n + ' bintang">' + '★'.repeat(n) + '<i>' + '★'.repeat(5 - n) + '</i></span>';
  function muatUlasan() {
    T.api('ulasan.list', { status: $('#ul-st').value }).then(r => {
      if (!r.success) return T.toast(r.message, 'err');
      $('#ul-tabel').innerHTML = T.tabel([{ k: 'waktu', label: 'Waktu', fmt: v => T.tgl(v, true) }, { k: 'nama', label: 'Nama' }, { k: 'bintang', label: 'Rating', fmt: v => bintang(v) }, { k: 'ulasan', label: 'Ulasan', fmt: v => '<span style="white-space:normal">' + esc(v || '-') + '</span>' },
        { k: 'kode', label: 'Template', fmt: v => '<a href="index.html#/t/' + esc(v) + '" target="_blank"><code>' + esc(v) + '</code></a>' }, { k: 'status', label: 'Status', fmt: v => T.badge(v, v === 'TAMPIL' ? 'ok' : v === 'MENUNGGU' ? 'warn' : '') }], r.data, { pilih: true, kosong: 'Tidak ada ulasan.' });
      T.pasangPilihSemua($('#ul-tabel'));
      const sinkron = () => { const n = T.pilihan($('#ul-tabel')).length; $('#ul-tampil').disabled = $('#ul-sembunyi').disabled = !n; };
      $('#ul-tabel').onchange = sinkron; sinkron();
    });
  }

  // ================= DATABASE (Sheets ⇄ Supabase) =================
  function halDatabase() {
    const { el } = halaman('database');
    el.innerHTML = T.skeleton(3, 'baris');
    T.api('db.status').then(r => { if (r.success) gambarDatabase(el, r.data); else el.innerHTML = '<div class="info-box err">' + esc(r.message) + '</div>'; });
  }
  function gambarDatabase(el, s) {
    const sb = s.mode === 'SUPABASE', j = s.job;
    el.innerHTML = '<div class="dua-kolom"><div class="kotak"><h3>Mode database</h3>' +
      '<div class="mode-db"><div class="' + (!sb ? 'aktif' : '') + '"><b>Google Sheets</b><small>Bawaan, gratis, cocok sampai ribuan pesanan.</small></div><div class="' + (sb ? 'aktif' : '') + '"><b>Supabase (PostgreSQL)</b><small>Untuk data besar. Data tetap diakses lewat server Apps Script.</small></div></div>' +
      '<p class="mut kecil" style="margin-top:10px">Mode sekarang: ' + T.badge(sb ? 'Supabase' : 'Google Sheets', 'ok') + '. Kode aplikasi, alamat, dan login tidak berubah saat mode diganti.</p>' +
      '<h4 class="form-judul">1. Hubungkan Supabase</h4><ol class="langkah-db"><li>Buat proyek gratis di <a href="https://supabase.com/dashboard/new" target="_blank" rel="noopener">supabase.com</a>.</li><li>Buka <b>SQL Editor → New query</b>, tempel SQL setup di bawah, klik <b>Run</b>. Aman dijalankan ulang setelah update aplikasi.</li><li>Di <b>Project Settings → API Keys</b>, salin URL proyek dan <b>service_role / secret key</b>, lalu simpan di sini.</li></ol>' +
      '<div class="adm-alat"><button class="btn kecil" id="db-sql">' + T.ikon('copy', 16) + ' Salin SQL setup</button></div>' +
      '<div class="form-grid" style="margin-top:12px"><label class="fld"><span>URL proyek Supabase</span><input class="inp" id="db-url" placeholder="https://xxxx.supabase.co" value="' + esc(s.url || '') + '"></label>' +
      '<label class="fld"><span>Service key ' + (s.kunciAda ? T.badge('tersimpan ' + s.kunciSamar, 'ok') : '') + '</span><input class="inp" id="db-key" type="password" autocomplete="off" placeholder="' + (s.kunciAda ? 'Kosongkan bila tidak diganti' : 'eyJ… atau sb_secret_…') + '"><small>Disimpan di Script Properties (bukan di Sheets/kode). Hanya server yang memakainya.</small></label></div>' +
      '<div class="adm-alat"><button class="btn kecil utama" id="db-simpan">Simpan koneksi</button><button class="btn kecil garis" id="db-tes">Tes koneksi & bandingkan</button></div><div id="db-hasil"></div></div>' +
      '<div class="kotak"><h3>2. Salin data & pindah mode</h3>' +
      (!sb ? '<p class="mut kecil">Salin semua data Sheets ke Supabase. Aman diulang: hanya baris yang berubah yang dikirim. Saat tombol pindah ditekan, sistem menyamakan data terakhir sekali lagi lalu langsung pindah, jadi tidak ada data yang tertinggal.</p>' +
        '<div class="adm-alat"><button class="btn kecil utama" id="db-salin">' + T.ikon('upload', 16) + ' Salin Sheets → Supabase</button><button class="btn kecil ok" id="db-pindah"' + (j && j.arah === 'KE_SUPABASE' && j.status === 'SELESAI' ? '' : ' disabled') + '>Pindah ke Supabase</button></div>'
        : '<p class="mut kecil">Data baru tersimpan langsung di Supabase. Bila ingin kembali ke Google Sheets, sistem menyalin semua data Supabase ke Sheets lebih dulu.</p><div class="adm-alat"><button class="btn kecil garis" id="db-salin-balik">Salin Supabase → Sheets</button><button class="btn kecil bahaya" id="db-kembali">Kembali ke Google Sheets</button></div>') +
      '<div id="db-job">' + (j ? laporanSalin(j) : '') + '</div><div class="info-box" style="margin-top:12px">' + T.ikon('info') + '<span>Saran: lakukan pemindahan saat toko sepi. Selama proses (biasanya 1–3 menit), simpan data lain menunggu sebentar.</span></div></div></div>';
    $('#db-sql').onclick = async () => { const r = await T.api('db.sql'); if (r.success) T.salin(r.data.sql, 'SQL setup disalin. Tempel di Supabase → SQL Editor.'); };
    $('#db-simpan').onclick = async () => {
      const url = $('#db-url').value.trim().replace(/\/+$/, ''), key = $('#db-key').value.trim();
      if (url && !T.hasil(await T.api('rahasia.simpan', { kunci: 'SUPABASE_URL', nilai: url }, { tulis: true }))) return;
      if (key && !T.hasil(await T.api('rahasia.simpan', { kunci: 'SUPABASE_SERVICE_KEY', nilai: key }, { tulis: true }))) return;
      $('#db-key').value = ''; halDatabase();
    };
    $('#db-tes').onclick = async () => {
      $('#db-hasil').innerHTML = T.skeleton(2, 'baris');
      const r = await T.api('db.tes');
      if (!r.success) { $('#db-hasil').innerHTML = '<div class="info-box err">' + esc(r.message) + '</div>'; return; }
      $('#db-hasil').innerHTML = '<div class="info-box ' + (r.data.belumAda ? 'warn' : 'ok') + '">' + esc(r.message) + '</div>' + T.tabel([{ k: 'tabel', label: 'Tabel' }, { k: 'sheets', label: 'Sheets', kelas: 'kanan' }, { k: 'supabase', label: 'Supabase', kelas: 'kanan', fmt: v => v === null ? '<span class="mut">belum ada</span>' : v }, { k: 'sama', label: '', fmt: v => v ? '✓' : '' }], r.data.tabel, { kunci: 'tabel' });
    };
    const jalankan = async (arah, btn) => {
      btn.disabled = true; const t = btn.innerHTML; btn.innerHTML = '<span class="spinner"></span> Menyalin…';
      let r = await T.api('db.migrasi', { arah }, { tulis: true, timeout: 330000 });
      while (r.success && r.data.status === 'BERJALAN') { $('#db-job').innerHTML = laporanSalin(r.data); r = await T.api('db.migrasi', { lanjut: true }, { tulis: true, timeout: 330000 }); }
      btn.disabled = false; btn.innerHTML = t;
      if (T.hasil(r)) halDatabase();
    };
    const pindah = async (mode, btn) => {
      if (!await T.konfirmasi(mode === 'SUPABASE' ? 'Pindahkan database ke Supabase? Data disamakan sekali lagi, lalu semua data baru disimpan di Supabase.' : 'Kembali ke Google Sheets? Data Supabase disalin ke Sheets lebih dulu.', { ya: 'Ya, pindah' })) return;
      btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Menyamakan…';
      const r = await T.api('db.mode', { mode }, { tulis: true, timeout: 330000 });
      if (T.hasil(r)) { T.cacheHapus(); halDatabase(); } else { btn.disabled = false; btn.textContent = 'Coba lagi'; }
    };
    if ($('#db-salin')) $('#db-salin').onclick = e => jalankan('KE_SUPABASE', e.currentTarget);
    if ($('#db-salin-balik')) $('#db-salin-balik').onclick = e => jalankan('KE_SHEETS', e.currentTarget);
    if ($('#db-pindah')) $('#db-pindah').onclick = e => pindah('SUPABASE', e.currentTarget);
    if ($('#db-kembali')) $('#db-kembali').onclick = e => pindah('SHEETS', e.currentTarget);
  }
  function laporanSalin(j) {
    const total = j.laporan.reduce((s, x) => s + x.baris, 0), kirim = j.laporan.reduce((s, x) => s + x.dikirim, 0);
    return '<h4 class="form-judul">Salin terakhir: ' + (j.arah === 'KE_SUPABASE' ? 'Sheets → Supabase' : 'Supabase → Sheets') + ' · ' + T.badge(j.status, j.status === 'SELESAI' ? 'ok' : 'warn') + '</h4><p class="mut kecil">' + j.laporan.length + ' tabel · ' + total.toLocaleString('id-ID') + ' baris · ' + kirim.toLocaleString('id-ID') + ' dikirim' + (j.selesai ? ' · ' + T.tgl(j.selesai, true) : '') + '</p>' +
      (j.laporan.some(x => x.ganda) ? '<div class="info-box warn">' + T.ikon('info') + '<span>Ada baris dengan kunci ganda yang dilewati: ' + j.laporan.filter(x => x.ganda).map(x => esc(x.tabel) + ' (' + x.ganda + ')').join(', ') + '.</span></div>' : '');
  }

  // ================= MULAI =================
  const ses = T.ls.get('sesi');
  if (location.hash === '#darurat') layarLogin(true);
  else if (ses && ses.token) { S.me = ses.me; aplikasi(); }
  else layarLogin(false);
})();
