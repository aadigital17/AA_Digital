/* ============================================================
 * bungsaini.digital — core.js
 * API client (POST text/plain, timeout, retry, reqId idempoten,
 * dedupe in-flight, batch otomatis), SWR cache localStorage,
 * router SPA hash, UI kit (toast, modal, form, tabel, ikon).
 * ============================================================ */
(function () {
  'use strict';
  const C = window.APP_CONFIG || {};
  const T = { GAS: C.GAS_URL || '', versi: '1.0.0' };
  /** Nama merek dengan bagian belakang berwarna: bungsaini + .digital. */
  T.merek = n => T.esc(n).replace(/(\.[a-z]+)$/i, '<i>$1</i>');
  /** Ambil gambar (same-origin) sebagai data URL untuk jsPDF; null bila gagal. */
  T.gambarDataUrl = url => fetch(url).then(r => r.ok ? r.blob() : null).then(b => b ? new Promise(res => { const fr = new FileReader(); fr.onload = () => res(fr.result); fr.onerror = () => res(null); fr.readAsDataURL(b); }) : null).catch(() => null);
  T.siapKonfig = () => !!T.GAS && !/GANTI|XXXX/.test(T.GAS);
  const NS = 'tsd:v1:';

  // ---------------- Storage aman ----------------
  T.ls = {
    get(k) { try { return JSON.parse(localStorage.getItem(NS + k)); } catch (e) { return null; } },
    set(k, v) { try { localStorage.setItem(NS + k, JSON.stringify(v)); } catch (e) { /* penuh/diblokir */ } },
    del(k) { try { localStorage.removeItem(NS + k); } catch (e) { /* abaikan */ } }
  };
  T.reqId = () => (window.crypto && crypto.randomUUID ? crypto.randomUUID() : Date.now().toString(36) + Math.random().toString(36).slice(2, 10));

  // ---------------- Event bus ----------------
  const ev = {};
  T.on = (n, f) => { (ev[n] = ev[n] || []).push(f); };
  T.emit = (n, d) => (ev[n] || []).forEach(f => { try { f(d); } catch (e) { console.error(e); } });

  // ---------------- Telemetri (Prinsip 0) ----------------
  T.Perf = {
    log: [],
    catat(a, total, server) {
      const o = { a, total: Math.round(total), server: server || 0, net: Math.round(total - (server || 0)), t: Date.now() };
      this.log.push(o); if (this.log.length > 60) this.log.shift();
      if (total > 3000) console.warn('[Perf] lambat', o);
    },
    ringkas() { const l = this.log; if (!l.length) return null; const avg = k => Math.round(l.reduce((s, x) => s + x[k], 0) / l.length); return { n: l.length, total: avg('total'), server: avg('server'), net: avg('net') }; }
  };

  // ---------------- Sesi ----------------
  T.sesiKey = 'sesi';
  T.token = () => (T.ls.get(T.sesiKey) || {}).token || '';
  T.simpanSesi = (o) => T.ls.set(T.sesiKey, o);
  T.hapusSesi = () => T.ls.del(T.sesiKey);

  // ---------------- API + lapisan data (standar gas-scale-turbo2) ----------------
  // BACA  : cache memori per pengguna (30 dtk segar), basi → tampil seketika + segarkan di latar,
  //         permintaan identik menumpang (dedupe), semua baca pada tik yang sama digabung jadi 1 'batch' (≤10),
  //         30 entri terbaru disimpan di sessionStorage agar F5 tidak menunggu server.
  // TULIS : reqId idempoten, tidak pernah diulang saat jaringan putus, SERVER BUSY diulang otomatis,
  //         setelah tulis semua cache wajib ambil baru, kecuali yang diisi _sesudah (0 panggilan tambahan).
  const SEGAR_MS = 30000;
  const TANPA_CACHE = new Set(['ping', 'pesanan.status', 'template.job', 'notif.proses', 'notif.kuras', 'notif.antrean', 'auth.darurat', 'media.ambil', 'kwitansi.data', 'kwitansi.verify',
    'import.pindai', 'blast.preview', 'petugas.masuk', 'petugas.sapa', 'db.status', 'db.tes', 'db.sql', 'lihat.get', 'webhook.log', 'laporan.pesanan', 'laporan.proyek', 'unduh.ambil', 'promo.cek', 'pembayaran.bukti', 'jasa.muat']);
  const CD = {}, inflight = {};
  let epoch = 0, uidC = null;
  const tunggu = ms => new Promise(r => setTimeout(r, ms));
  const salinData = v => (v && typeof v === 'object' ? JSON.parse(JSON.stringify(v)) : v);   // halaman boleh mengubah hasil tanpa merusak cache
  const hashS = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0; return h; };
  const kunciC = (a, d) => a + '|' + JSON.stringify(d || {});
  function penggunaC() {
    const u = (T.token() || '').slice(-16);
    if (u === uidC) return;
    Object.keys(CD).forEach(k => delete CD[k]);
    uidC = u;
    try { const o = JSON.parse(sessionStorage.getItem('swr2:' + u) || '{}'); Object.keys(o).forEach(k => { o[k].basi = true; CD[k] = o[k]; }); } catch (e) { /* abaikan */ }
  }
  let tSimpan = null;
  function tulisSesiC() {
    clearTimeout(tSimpan); tSimpan = null;
    if (uidC === null) return;
    try { const o = {}; Object.keys(CD).filter(k => !CD[k].tulis).sort((a, b) => CD[b].t - CD[a].t).slice(0, 30).forEach(k => { o[k] = CD[k]; }); sessionStorage.setItem('swr2:' + uidC, JSON.stringify(o)); } catch (e) { /* penuh */ }
  }
  function simpanSesiC() { clearTimeout(tSimpan); tSimpan = setTimeout(tulisSesiC, 1200); }
  // F5/tutup tab sebelum jeda simpan habis: tulis sekarang agar muat ulang tetap instan
  window.addEventListener('pagehide', () => { if (tSimpan) tulisSesiC(); });
  T.cacheHapus = () => { clearTimeout(tSimpan); tSimpan = null; Object.keys(CD).forEach(k => delete CD[k]); epoch++; try { Object.keys(sessionStorage).filter(k => k.indexOf('swr2:') === 0).forEach(k => sessionStorage.removeItem(k)); } catch (e) { /* abaikan */ } };
  // Tulis + baca ulang dalam 1 panggilan (turbo2 §3.10) untuk semua halaman yang memasang T.sesudahOtomatis:
  // baca yang dipakai halaman aktif dicatat; saat menyimpan, server menjalankannya di eksekusi yang sama
  // dan hasilnya langsung mengisi cache → daftar terbarui tanpa panggilan kedua.
  let bacaHal = [];
  T.sesudahOtomatis = false;
  T.bacaHalReset = () => { bacaHal = []; };
  function catatBaca(action, data) {
    if (!T.sesudahOtomatis) return;
    const k = kunciC(action, data);
    bacaHal = bacaHal.filter(x => kunciC(x[0], x[1]) !== k).concat([[action, JSON.parse(JSON.stringify(data))]]).slice(-6);
  }
  T.api = function (action, data, opts) {
    opts = opts || {};
    if (!T.siapKonfig()) return Promise.resolve({ success: false, message: 'Konfigurasi belum lengkap: isi GAS_URL di js/config.js.', konfig: true });
    const body = { action, data: Object.assign({}, data || {}), token: opts.token !== undefined ? opts.token : T.token() };
    if (opts.tulis) {
      epoch++;
      if (!opts.sesudah && T.sesudahOtomatis && opts.token === undefined && bacaHal.length) opts.sesudah = bacaHal.slice();
      if (opts.sesudah) body.data._sesudah = opts.sesudah;
      body.reqId = opts.reqId || T.reqId();
      return kirim(body, true, opts).then(r => {
        if (r && r.success) setelahTulis(opts.sesudah, r.sesudah);
        if (r && r.nq) kurasNotif();
        return r;
      });
    }
    const bisa = !TANPA_CACHE.has(action) && opts.token === undefined;
    if (bisa) { penggunaC(); catatBaca(action, body.data); }
    const k = kunciC(action, body.data), e = bisa && CD[k];
    if (e && !e.tulis && !opts.segar) {
      if (e.basi || Date.now() - e.t > SEGAR_MS) ambil(action, body, k, true, bisa);
      return Promise.resolve(salinData(e.r));
    }
    if (opts.segar) body.data._fresh = true;
    return ambil(action, body, k, false, bisa).then(salinData);
  };
  function ambil(action, body, k, latar, bisa) {
    const ep = epoch, kk = ep + '|' + k + '|' + (body.token ? body.token.slice(-8) : '');
    if (inflight[kk]) return inflight[kk];
    const p = (bisa ? antreBaca(action, body.data) : kirim(body, false, {})).then(r => {
      delete inflight[kk];
      if (r && r.nq) kurasNotif();
      if (!bisa || !r || !r.success) return r;
      if (ep !== epoch && latar) return r;                         // hasil latar dari sebelum TULIS: buang
      const lama = CD[k], h = hashS(JSON.stringify(r.data));
      CD[k] = { r: { success: true, data: r.data, message: r.message || '' }, t: Date.now(), h };
      simpanSesiC();
      if (latar && lama && lama.h !== h) T.emit('segar', { action });   // halaman menggambar ulang diam-diam
      return r;
    }, er => { delete inflight[kk]; throw er; });
    inflight[kk] = p;
    return p;
  }
  function setelahTulis(minta, hasil) {
    Object.keys(CD).forEach(k => { CD[k].tulis = true; });
    (hasil || []).forEach((r, i) => { const q = minta && minta[i]; if (r && r.success && q) CD[kunciC(q[0], q[1])] = { r: { success: true, data: r.data, message: r.message || '' }, t: Date.now(), h: hashS(JSON.stringify(r.data)) }; });
    simpanSesiC();
  }
  /** Isi cache dengan data yang sudah dibawa respons lain (mis. boot yang ikut login) → 0 panggilan tambahan. */
  T.cacheIsi = function (action, data, hasil) {
    penggunaC();
    CD[kunciC(action, data || {})] = { r: { success: true, data: hasil, message: '' }, t: Date.now(), h: hashS(JSON.stringify(hasil)) };
    simpanSesiC();
  };
  /** Ambil lebih dulu (idle) atau segera (niat: kursor/jari mendekati menu). daftar = [[aksi, data], ...] */
  T.prefetch = function (daftar, segera) {
    const f = () => { penggunaC(); daftar.forEach(x => { const k = kunciC(x[0], x[1] || {}), e = CD[k]; if (!e || e.tulis || e.basi || Date.now() - e.t > SEGAR_MS) ambil(x[0], { action: x[0], data: x[1] || {}, token: T.token() }, k, !!e, true); }); };
    if (segera) f(); else if (window.requestIdleCallback) requestIdleCallback(f, { timeout: 2500 }); else setTimeout(f, 900);
  };
  let tKuras = null;
  function kurasNotif() { clearTimeout(tKuras); tKuras = setTimeout(() => { kirim({ action: 'notif.kuras', data: {}, token: '' }, false, {}).catch(() => {}); }, 600); }
  /** Ping ringan agar mesin & cache server hangat selagi pengguna mengetik (maks 1×/4 menit per lingkup). */
  T.hangatkan = function (lingkup) {
    if (!T.siapKonfig()) return;
    try { const k = 'warm_' + lingkup, t = +sessionStorage.getItem(k) || 0; if (Date.now() - t < 240000) return; sessionStorage.setItem(k, Date.now()); fetch(T.GAS + '?w=' + lingkup, { mode: 'no-cors' }).catch(() => {}); } catch (e) { /* abaikan */ }
  };
  async function kirim(body, tulis, opts) {
    const coba = tulis ? 2 : 3, batas = opts.timeout || (tulis ? 90000 : 25000);
    let err = null;
    for (let i = 0; i < coba + 1; i++) {
      const ac = new AbortController(), tm = setTimeout(() => ac.abort(), batas), t0 = performance.now();
      try {
        const res = await fetch(T.GAS, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify(body), redirect: 'follow', signal: ac.signal });
        clearTimeout(tm);
        if (res.status === 429 || res.status >= 500) throw new Error('HTTP ' + res.status);
        const j = await res.json();
        T.Perf.catat(body.action, performance.now() - t0, j.ms);
        if (j && j.code === 'BUSY' && i < coba) { await tunggu(700 * (i + 1)); continue; }   // tulis belum terjadi → aman diulang
        if (j && j.code === 'AUTH') T.emit('auth', j);
        return j;
      } catch (e) {
        clearTimeout(tm); err = e;
        if (!navigator.onLine) break;
        if (tulis) break;                                            // TULIS tidak diulang saat jaringan putus (reqId tetap melindungi)
        if (i < coba - 1) await tunggu(600 * (i + 1)); else break;
      }
    }
    return { success: false, offline: !navigator.onLine, message: !navigator.onLine ? 'Anda sedang offline. Periksa koneksi internet.' : (err && err.name === 'AbortError' ? 'Server terlalu lama merespons. Coba lagi.' : 'Koneksi ke server gagal. Coba lagi.') };
  }
  /** Penggabung: semua baca pada tik yang sama → 1 request 'batch' (maks 10). */
  let antrean = [], terjadwal = false;
  function antreBaca(action, data) {
    return new Promise(resolve => {
      antrean.push({ action, data: data || {}, resolve });
      if (!terjadwal) { terjadwal = true; setTimeout(flushBaca, 0); }
    });
  }
  T.baca = (action, data) => T.api(action, data);
  function flushBaca() {
    terjadwal = false;
    while (antrean.length) {
      const q = antrean.splice(0, 10);
      if (q.length === 1) { kirim({ action: q[0].action, data: q[0].data, token: T.token() }, false, {}).then(q[0].resolve); continue; }
      kirim({ action: 'batch', token: T.token(), data: {}, calls: q.map(x => ({ action: x.action, data: x.data })) }, false, {}).then(r => {
        if (r.success) q.forEach((x, i) => { const y = r.data[i] || { success: false, message: 'Tidak ada respons.' }; if (y.code === 'AUTH') T.emit('auth', y); x.resolve(y); });
        else q.forEach(x => x.resolve(r));
      });
    }
  }

  // ---------------- SWR cache ----------------
  const hash = s => { let h = 5381; for (let i = 0; i < s.length; i++) h = (h * 33) ^ s.charCodeAt(i); return (h >>> 0).toString(36); };
  /** Tampilkan cache seketika, segarkan di latar bila basi (ttl ms). onData(v, dariCache) hanya dipanggil bila data berubah. */
  T.swr = function (key, ttl, fetcher, onData) {
    const c = T.ls.get('swr:' + key);
    if (c && c.v !== undefined) onData(c.v, true);
    if (c && Date.now() - c.t < ttl) return Promise.resolve(c.v);
    return fetcher().then(v => {
      if (v === undefined || v === null) return c ? c.v : null;
      const s = JSON.stringify(v), h = hash(s);
      T.ls.set('swr:' + key, { v, t: Date.now(), h });
      if (!c || c.h !== h) onData(v, false);
      return v;
    });
  };
  T.swrHapus = key => T.ls.del('swr:' + key);

  // ---------------- DOM & format ----------------
  T.$ = (s, r) => (r || document).querySelector(s);
  T.$$ = (s, r) => Array.from((r || document).querySelectorAll(s));
  T.esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  T.rp = n => 'Rp' + Math.round(Number(n) || 0).toLocaleString('id-ID');
  const BLN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des'];
  T.tgl = (s, jam) => {
    if (!s) return '-';
    const m = String(s).match(/^(\d{4})-(\d{2})-(\d{2})(?:T(\d{2}):(\d{2}))?/);
    if (!m) return String(s);
    if (+m[1] >= 9000) return 'Selamanya';   // paket Lifetime (tayang selamanya)
    return +m[3] + ' ' + BLN[+m[2] - 1] + ' ' + m[1] + (jam && m[4] ? ' ' + m[4] + '.' + m[5] : '');
  };
  T.debounce = (f, ms) => { let t; return function () { const a = arguments; clearTimeout(t); t = setTimeout(() => f.apply(this, a), ms); }; };
  T.salin = (teks, pesan) => {
    const ok = () => T.toast(pesan || 'Disalin ke clipboard', 'ok');
    if (navigator.clipboard && window.isSecureContext) navigator.clipboard.writeText(teks).then(ok, () => fallback());
    else fallback();
    function fallback() { const ta = document.createElement('textarea'); ta.value = teks; document.body.appendChild(ta); ta.select(); try { document.execCommand('copy'); ok(); } catch (e) { prompt('Salin:', teks); } ta.remove(); }
  };
  T.waLink = (nomor, teks) => 'https://wa.me/' + String(nomor || '').replace(/^0/, '62').replace(/\D/g, '') + (teks ? '?text=' + encodeURIComponent(teks) : '');
  T.waBagikan = teks => 'https://wa.me/?text=' + encodeURIComponent(teks);
  T.hp08 = v => { let s = String(v || '').replace(/\D/g, ''); if (s.startsWith('62')) s = '0' + s.slice(2); else if (s.startsWith('8')) s = '0' + s; return s; };
  T.hpValid = v => /^08\d{8,13}$/.test(T.hp08(v));
  T.emailValid = v => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(String(v || '').trim());

  // ---------------- Script lazy ----------------
  const _scr = {};
  T.muatScript = url => _scr[url] || (_scr[url] = new Promise((res, rej) => { const s = document.createElement('script'); s.src = url; s.async = true; s.onload = res; s.onerror = () => { delete _scr[url]; rej(new Error('Gagal memuat ' + url)); }; document.head.appendChild(s); }));
  T.LIB = {
    chart: 'https://cdn.jsdelivr.net/npm/chart.js@4.4.1/dist/chart.umd.js',
    xlsx: 'https://cdn.jsdelivr.net/npm/xlsx@0.18.5/dist/xlsx.full.min.js',
    jspdf: 'https://cdn.jsdelivr.net/npm/jspdf@2.5.1/dist/jspdf.umd.min.js',
    autotable: 'https://cdn.jsdelivr.net/npm/jspdf-autotable@3.8.2/dist/jspdf.plugin.autotable.min.js',
    qrcode: 'https://cdn.jsdelivr.net/npm/qrcodejs@1.0.0/qrcode.min.js',
    html2canvas: 'https://cdn.jsdelivr.net/npm/html2canvas@1.4.1/dist/html2canvas.min.js'
  };

  // ---------------- Gambar: kompres di browser ----------------
  T.kompresGambar = function (file, sisi, mutu) {
    sisi = sisi || 1600; mutu = mutu || 0.82;
    return new Promise((res, rej) => {
      if (!/^image\//.test(file.type)) return rej(new Error('File harus gambar.'));
      const url = URL.createObjectURL(file), img = new Image();
      img.onload = () => {
        let w = img.naturalWidth, h = img.naturalHeight;
        const k = Math.min(1, sisi / Math.max(w, h)); w = Math.round(w * k); h = Math.round(h * k);
        const cv = document.createElement('canvas'); cv.width = w; cv.height = h;
        const ctx = cv.getContext('2d'); ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, w, h); ctx.drawImage(img, 0, 0, w, h);
        let q = mutu, dataUrl = cv.toDataURL('image/jpeg', q);
        while (dataUrl.length > 1900000 && q > 0.4) { q -= 0.1; dataUrl = cv.toDataURL('image/jpeg', q); }
        URL.revokeObjectURL(url);
        res({ dataUrl, b64: dataUrl.split(',')[1], mime: 'image/jpeg', w, h });
      };
      img.onerror = () => { URL.revokeObjectURL(url); rej(new Error('Gambar tidak bisa dibaca.')); };
      img.src = url;
    });
  };
  T.fileB64 = file => new Promise((res, rej) => { const fr = new FileReader(); fr.onload = () => res({ b64: String(fr.result).split(',')[1], mime: file.type || 'application/octet-stream', dataUrl: fr.result, nama: file.name }); fr.onerror = rej; fr.readAsDataURL(file); });

  // ---------------- Toast ----------------
  T.toast = function (msg, tipe, ms) {
    let box = T.$('#toast-box');
    if (!box) { box = document.createElement('div'); box.id = 'toast-box'; box.setAttribute('role', 'status'); box.setAttribute('aria-live', 'polite'); document.body.appendChild(box); }
    const t = document.createElement('div');
    t.className = 'toast ' + (tipe || 'info');
    t.innerHTML = '<span class="ti">' + T.ikon(tipe === 'ok' ? 'check' : tipe === 'err' ? 'x' : 'info') + '</span><span>' + T.esc(msg) + '</span>';
    box.appendChild(t);
    requestAnimationFrame(() => t.classList.add('on'));
    setTimeout(() => { t.classList.remove('on'); setTimeout(() => t.remove(), 300); }, ms || (tipe === 'err' ? 5000 : 3000));
  };
  T.hasil = (r, ok) => { if (r && r.success) { if (r.message || ok) T.toast(r.message || ok, 'ok'); return true; } T.toast((r && r.message) || 'Gagal.', 'err'); return false; };

  // ---------------- Modal ----------------
  T.modal = function (o) {
    return new Promise(resolve => {
      const m = document.createElement('div');
      m.className = 'modal-latar';
      m.innerHTML = '<div class="modal ' + (o.lebar || '') + '" role="dialog" aria-modal="true" aria-label="' + T.esc(o.judul || 'Dialog') + '">' +
        '<div class="modal-kepala"><h3>' + T.esc(o.judul || '') + '</h3><button class="ikon-btn tutup-modal" aria-label="Tutup">' + T.ikon('x') + '</button></div>' +
        '<div class="modal-isi">' + (o.isi || '') + '</div>' +
        (o.tombol && o.tombol.length ? '<div class="modal-kaki">' + o.tombol.map((b, i) => '<button class="btn ' + (b.kelas || '') + '" data-i="' + i + '">' + T.esc(b.teks) + '</button>').join('') + '</div>' : '') + '</div>';
      document.body.appendChild(m);
      document.body.classList.add('kunci-scroll');
      requestAnimationFrame(() => m.classList.add('on'));
      const tutup = v => { m.classList.remove('on'); setTimeout(() => { m.remove(); if (!T.$('.modal-latar')) document.body.classList.remove('kunci-scroll'); }, 200); document.removeEventListener('keydown', esc); resolve(v); };
      const esc = e => { if (e.key === 'Escape') tutup(null); };
      document.addEventListener('keydown', esc);
      m.addEventListener('click', e => { if (e.target === m) tutup(null); });
      m.querySelector('.tutup-modal').onclick = () => tutup(null);
      T.$$('.modal-kaki .btn', m).forEach(b => {
        b.onclick = async () => {
          const def = o.tombol[+b.dataset.i];
          if (def.aksi) {
            b.disabled = true; const teks = b.textContent; b.innerHTML = '<span class="spinner"></span>';
            const v = await def.aksi(m.querySelector('.modal'));
            b.disabled = false; b.textContent = teks;
            if (v === false) return;
            return tutup(v === undefined ? def.nilai : v);
          }
          tutup(def.nilai);
        };
      });
      if (o.onBuka) o.onBuka(m.querySelector('.modal'), tutup);
      const f = m.querySelector('input,select,textarea,button:not(.tutup-modal)'); if (f) setTimeout(() => f.focus(), 50);
    });
  };
  T.konfirmasi = (pesan, opsi) => T.modal({ judul: (opsi && opsi.judul) || 'Konfirmasi', isi: '<p>' + pesan + '</p>', tombol: [{ teks: 'Batal', kelas: 'garis', nilai: false }, { teks: (opsi && opsi.ya) || 'Ya, lanjutkan', kelas: (opsi && opsi.bahaya) ? 'bahaya' : 'utama', nilai: true }] }).then(v => !!v);
  T.tanya = (judul, label, def, opsi) => T.modal({ judul, isi: '<label class="fld"><span>' + T.esc(label) + '</span>' + ((opsi && opsi.multi) ? '<textarea id="tanya-v" rows="3">' + T.esc(def || '') + '</textarea>' : '<input id="tanya-v" value="' + T.esc(def || '') + '">') + '</label>', tombol: [{ teks: 'Batal', kelas: 'garis', nilai: null }, { teks: (opsi && opsi.ya) || 'Simpan', kelas: 'utama', aksi: el => el.querySelector('#tanya-v').value }] });

  // ---------------- Form builder ----------------
  /** fields: [{k,label,tipe,opsi,ph,bantu,wajib,lebar,min,max,maks,rows}] */
  T.form = function (fields, nilai) {
    nilai = nilai || {};
    return '<div class="form-grid">' + fields.map(f => {
      if (f.tipe === 'judul') return '<h4 class="form-judul penuh">' + T.esc(f.label) + '</h4>';
      if (f.tipe === 'html') return '<div class="penuh">' + f.html + '</div>';
      const v = nilai[f.k] === undefined || nilai[f.k] === null ? (f.def === undefined ? '' : f.def) : nilai[f.k];
      const id = 'f-' + f.k.replace(/\W/g, '_') + '-' + Math.random().toString(36).slice(2, 6);
      const attr = ' id="' + id + '" name="' + T.esc(f.k) + '"' + (f.wajib ? ' required' : '') + (f.ph ? ' placeholder="' + T.esc(f.ph) + '"' : '') + (f.maks ? ' maxlength="' + f.maks + '"' : '') + (f.min !== undefined ? ' min="' + f.min + '"' : '') + (f.max !== undefined ? ' max="' + f.max + '"' : '') + (f.ro ? ' readonly' : '') + (f.auto ? ' autocomplete="' + f.auto + '"' : '');
      let input;
      if (f.tipe === 'textarea') input = '<textarea' + attr + ' rows="' + (f.rows || 3) + '">' + T.esc(v) + '</textarea>';
      else if (f.tipe === 'select') input = '<select' + attr + '>' + (f.opsi || []).map(o => { const [ov, ol] = Array.isArray(o) ? o : [o, o]; return '<option value="' + T.esc(ov) + '"' + (String(ov) === String(v) ? ' selected' : '') + '>' + T.esc(ol) + '</option>'; }).join('') + '</select>';
      else if (f.tipe === 'switch' || f.tipe === 'checkbox') return '<label class="switch-fld ' + (f.lebar || '') + '"><input type="checkbox"' + attr + (v === true || v === 'YA' || v === 'true' ? ' checked' : '') + '><span class="switch"></span><span><b>' + T.esc(f.label) + '</b>' + (f.bantu ? '<small>' + T.esc(f.bantu) + '</small>' : '') + '</span></label>';
      else input = '<input type="' + (f.tipe || 'text') + '"' + attr + ' value="' + T.esc(v) + '">';
      return '<label class="fld ' + (f.lebar || '') + '" for="' + id + '"><span>' + T.esc(f.label) + (f.wajib ? ' <i class="wajib">*</i>' : '') + '</span>' + input + (f.bantu ? '<small>' + T.esc(f.bantu) + '</small>' : '') + '</label>';
    }).join('') + '</div>';
  };
  T.bacaForm = function (root) {
    const o = {};
    T.$$('[name]', root).forEach(el => {
      if (el.type === 'checkbox') o[el.name] = el.checked;
      else if (el.type === 'number') o[el.name] = el.value === '' ? '' : Number(el.value);
      else o[el.name] = el.value.trim();
    });
    return o;
  };
  T.validasi = function (root) {
    const el = T.$$('[required]', root).find(x => (x.type === 'checkbox' ? !x.checked : !String(x.value).trim()));
    if (el) { el.focus(); el.classList.add('salah'); setTimeout(() => el.classList.remove('salah'), 2000); T.toast('Lengkapi kolom yang wajib diisi.', 'err'); return false; }
    return true;
  };

  // ---------------- Tabel ----------------
  /** cols: [{k,label,fmt(v,row),kelas}], opts: {aksi:(row)=>html, pilih:true, kunci:'id', kosong:'...'} */
  T.tabel = function (cols, rows, opts) {
    opts = opts || {};
    if (!rows || !rows.length) return '<div class="kosong-box">' + T.ikon('inbox') + '<p>' + T.esc(opts.kosong || 'Belum ada data.') + '</p></div>';
    return '<div class="tabel-wrap"><table class="tabel"><thead><tr>' + (opts.pilih ? '<th class="cek"><input type="checkbox" class="pilih-semua" aria-label="Pilih semua"></th>' : '') +
      cols.map(c => '<th class="' + (c.kelas || '') + '">' + T.esc(c.label) + '</th>').join('') + (opts.aksi ? '<th class="aksi-k">Aksi</th>' : '') + '</tr></thead><tbody>' +
      rows.map(r => '<tr data-id="' + T.esc(r[opts.kunci || 'id']) + '">' + (opts.pilih ? '<td class="cek"><input type="checkbox" class="pilih" value="' + T.esc(r[opts.kunci || 'id']) + '" aria-label="Pilih"></td>' : '') +
        cols.map(c => '<td class="' + (c.kelas || '') + '" data-label="' + T.esc(c.label) + '">' + (c.fmt ? c.fmt(r[c.k], r) : T.esc(r[c.k])) + '</td>').join('') + (opts.aksi ? '<td class="aksi-k">' + opts.aksi(r) + '</td>' : '') + '</tr>').join('') +
      '</tbody></table></div>';
  };
  T.pilihan = root => T.$$('.pilih:checked', root).map(x => x.value);
  T.pasangPilihSemua = root => { const a = T.$('.pilih-semua', root); if (a) a.onchange = () => T.$$('.pilih', root).forEach(x => { x.checked = a.checked; x.dispatchEvent(new Event('change', { bubbles: true })); }); };
  T.badge = (teks, tipe) => '<span class="badge ' + (tipe || '') + '">' + T.esc(teks) + '</span>';
  T.STATUS = { MENUNGGU: ['Menunggu bayar', 'warn'], MENUNGGU_VERIFIKASI: ['Perlu verifikasi', 'info'], LUNAS: ['Lunas', 'ok'], BATAL: ['Batal', 'mut'], KEDALUWARSA: ['Kedaluwarsa', 'mut'] };
  T.badgeStatus = s => T.badge((T.STATUS[s] || [s])[0], (T.STATUS[s] || [])[1]);
  T.skeleton = (n, cls) => Array.from({ length: n || 6 }, () => '<div class="skel ' + (cls || '') + '"></div>').join('');

  // ---------------- CSV ----------------
  T.csv = function (rows, cols) {
    const e = v => { const s = String(v == null ? '' : v); return /[",\n;]/.test(s) ? '"' + s.replace(/"/g, '""') + '"' : s; };
    return [cols.map(c => e(c.label)).join(',')].concat(rows.map(r => cols.map(c => e(c.fmtCsv ? c.fmtCsv(r[c.k], r) : r[c.k])).join(','))).join('\n');
  };
  T.unduhTeks = (nama, teks, mime) => { const b = new Blob(['﻿' + teks], { type: mime || 'text/csv;charset=utf-8' }), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nama; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000); };
  T.parseCsv = function (teks) {
    const baris = [], sep = (teks.split('\n')[0].match(/;/g) || []).length > (teks.split('\n')[0].match(/,/g) || []).length ? ';' : ',';
    let row = [], cur = '', q = false;
    for (let i = 0; i < teks.length; i++) {
      const ch = teks[i];
      if (q) { if (ch === '"' && teks[i + 1] === '"') { cur += '"'; i++; } else if (ch === '"') q = false; else cur += ch; }
      else if (ch === '"') q = true; else if (ch === sep) { row.push(cur); cur = ''; }
      else if (ch === '\n' || ch === '\r') { if (ch === '\r' && teks[i + 1] === '\n') i++; row.push(cur); cur = ''; if (row.join('') !== '') baris.push(row); row = []; }
      else cur += ch;
    }
    row.push(cur); if (row.join('') !== '') baris.push(row);
    const h = (baris.shift() || []).map(x => x.replace(/^﻿/, '').trim());
    return baris.map(r => { const o = {}; h.forEach((k, i) => { o[k] = (r[i] || '').trim(); }); return o; });
  };

  // ---------------- Router SPA (halaman "hidup") ----------------
  T.router = function (routes, opts) {
    opts = opts || {};
    let akhir = null;
    const jalan = () => {
      const h = location.hash.replace(/^#/, '') || '/';
      const parts = h.split('?')[0].split('/').filter(Boolean);
      const kunci = '/' + (parts[0] || '');
      const fn = routes[kunci] || routes['*'];
      T.$$('[data-hal]').forEach(x => { x.hidden = true; });
      akhir = fn ? [fn, parts.slice(1), new URLSearchParams(h.split('?')[1] || '')] : null;
      T.bacaHalReset();
      if (fn) fn(akhir[1], akhir[2]);
      if (opts.setelah) opts.setelah(kunci);
      if (!opts.tanpaScroll) window.scrollTo({ top: 0 });
    };
    window.addEventListener('hashchange', jalan);
    jalan();
    // diam(): jalankan ulang halaman aktif tanpa menyembunyikan/menggulir (dipakai saat data latar berubah)
    return { ulang: jalan, diam: () => { if (akhir) akhir[0](akhir[1], akhir[2], { diam: true }); } };
  };
  T.tampil = id => { const el = document.getElementById(id); if (el) el.hidden = false; return el; };
  T.go = h => { if (location.hash === h) window.dispatchEvent(new HashChangeEvent('hashchange')); else location.hash = h; };

  // ---------------- Offline banner ----------------
  function bannerOffline() {
    let b = T.$('#offline-banner');
    if (!navigator.onLine) {
      if (!b) { b = document.createElement('div'); b.id = 'offline-banner'; b.textContent = 'Anda sedang offline — data terakhir tetap ditampilkan.'; document.body.appendChild(b); }
    } else if (b) b.remove();
  }
  window.addEventListener('online', bannerOffline);
  window.addEventListener('offline', bannerOffline);

  // ---------------- Ikon (subset SVG, tanpa library) ----------------
  const P = {
    home: '<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/>', grid: '<rect x="3" y="3" width="7" height="7" rx="2"/><rect x="14" y="3" width="7" height="7" rx="2"/><rect x="3" y="14" width="7" height="7" rx="2"/><rect x="14" y="14" width="7" height="7" rx="2"/>',
    share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="M8.700 10.700l6.600-4M8.700 13.300l6.600 4"/>',
    filter: '<path d="M4 6h16M7 12h10M10 18h4"/>',
    search: '<circle cx="11" cy="11" r="7"/><path d="M21 21l-4.3-4.3"/>', user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>', users: '<circle cx="9" cy="8" r="4"/><path d="M2 21c0-4 3-6 7-6s7 2 7 6"/><path d="M16 4a4 4 0 0 1 0 8M22 21c0-3-2-5-4-6"/>',
    settings: '<circle cx="12" cy="12" r="3"/><path d="M19.4 15a1.7 1.7 0 0 0 .3 1.8l.1.1a2 2 0 1 1-2.8 2.8l-.1-.1a1.7 1.7 0 0 0-1.8-.3 1.7 1.7 0 0 0-1 1.5V21a2 2 0 1 1-4 0v-.1a1.7 1.7 0 0 0-1.1-1.5 1.7 1.7 0 0 0-1.8.3l-.1.1a2 2 0 1 1-2.8-2.8l.1-.1a1.7 1.7 0 0 0 .3-1.8 1.7 1.7 0 0 0-1.5-1H3a2 2 0 1 1 0-4h.1a1.7 1.7 0 0 0 1.5-1.1 1.7 1.7 0 0 0-.3-1.8l-.1-.1a2 2 0 1 1 2.8-2.8l.1.1a1.7 1.7 0 0 0 1.8.3H9a1.7 1.7 0 0 0 1-1.5V3a2 2 0 1 1 4 0v.1a1.7 1.7 0 0 0 1 1.5 1.7 1.7 0 0 0 1.8-.3l.1-.1a2 2 0 1 1 2.8 2.8l-.1.1a1.7 1.7 0 0 0-.3 1.8V9a1.7 1.7 0 0 0 1.5 1H21a2 2 0 1 1 0 4h-.1a1.7 1.7 0 0 0-1.5 1z"/>',
    chart: '<path d="M3 3v18h18"/><path d="M7 15l4-4 3 3 5-6"/>', mail: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 6 9-6"/>',
    wa: '<path d="M20 12a8 8 0 0 1-11.9 7L4 20l1.1-3.9A8 8 0 1 1 20 12z"/><path d="M9 9.5c.5 2 2 3.6 4 4.3l1.2-1.2 2 .8c-.2 1.3-1.3 2-2.5 1.8A7 7 0 0 1 8 9.3C7.9 8 8.6 7 9.8 6.8l.8 2z"/>',
    check: '<path d="M5 12l5 5L20 7"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>', plus: '<path d="M12 5v14M5 12h14"/>', edit: '<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="M14 6l4 4"/>',
    trash: '<path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3"/>', copy: '<rect x="9" y="9" width="11" height="11" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h8"/>',
    download: '<path d="M12 3v12M7 10l5 5 5-5M5 21h14"/>', upload: '<path d="M12 21V9M7 14l5-5 5 5M5 3h14"/>', eye: '<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
    lock: '<rect x="5" y="11" width="14" height="10" rx="2"/><path d="M8 11V7a4 4 0 0 1 8 0v4"/>', gift: '<rect x="3" y="8" width="18" height="5" rx="1"/><path d="M5 13v8h14v-8M12 8v13M12 8S9 3 7 4.5 8 8 12 8zM12 8s3-5 5-3.5S16 8 12 8z"/>',
    envelope: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 7l9 7 9-7"/>', calendar: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    file: '<path d="M14 3H6v18h12V7z"/><path d="M14 3v4h4"/>', refresh: '<path d="M20 11a8 8 0 0 0-14.3-4.9L4 8M4 4v4h4M4 13a8 8 0 0 0 14.3 4.9L20 16M20 20v-4h-4"/>',
    logout: '<path d="M15 4h4v16h-4M10 17l5-5-5-5M15 12H3"/>', menu: '<path d="M4 6h16M4 12h16M4 18h16"/>', kiri: '<path d="M15 6l-6 6 6 6"/>', kanan: '<path d="M9 6l6 6-6 6"/>',
    star: '<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>', bell: '<path d="M6 8a6 6 0 1 1 12 0c0 7 3 8 3 8H3s3-1 3-8M10 20a2 2 0 0 0 4 0"/>',
    link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>', filter: '<path d="M3 5h18l-7 8v6l-4 2v-8z"/>',
    image: '<rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="M21 16l-5-5-9 9"/>', send: '<path d="M22 2L11 13M22 2l-7 20-4-9-9-4z"/>', play: '<path d="M7 4l13 8-13 8z"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5v.5"/>', inbox: '<path d="M3 13h5l2 3h4l2-3h5"/><path d="M5 5h14l2 8v6H3v-6z"/>', card: '<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M3 10h18"/>',
    tag: '<path d="M3 12V3h9l9 9-9 9z"/><circle cx="7.5" cy="7.5" r="1.5"/>', package: '<path d="M12 3l9 5v8l-9 5-9-5V8z"/><path d="M3 8l9 5 9-5M12 13v8"/>', sparkle: '<path d="M12 3l1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8z"/><path d="M19 15l.7 2.3L22 18l-2.3.7L19 21l-.7-2.3L16 18l2.3-.7z"/>',
    shield: '<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>', database: '<ellipse cx="12" cy="5" rx="8" ry="3"/><path d="M4 5v14c0 1.7 3.6 3 8 3s8-1.3 8-3V5M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3"/>',
    list: '<path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>', phone: '<rect x="6" y="2" width="12" height="20" rx="3"/><path d="M11 18h2"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>', music: '<path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/>', kamera: '<path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z"/><circle cx="12" cy="13" r="4"/>', qr: '<rect x="3" y="3" width="7" height="7"/><rect x="14" y="3" width="7" height="7"/><rect x="3" y="14" width="7" height="7"/><path d="M14 14h3v3h-3zM20 14v.01M14 20h.01M17 17h4v4h-4z"/>', layar: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8M12 17v4"/>'
  };
  T.ikon = (n, s) => '<svg class="ik" viewBox="0 0 24 24" width="' + (s || 20) + '" height="' + (s || 20) + '" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[n] || P.info) + '</svg>';

  // ---------------- Konfigurasi publik (cache) ----------------
  T.config = function () {
    if (T._cfg) return T._cfg;
    T._cfg = new Promise(res => {
      const c = T.ls.get('cfg');
      if (c && Date.now() - c.t < 3600e3) return res(c.v);
      T.api('app.config').then(r => { if (r.success) { T.ls.set('cfg', { v: r.data, t: Date.now() }); res(r.data); } else res(c ? c.v : {}); });
    });
    return T._cfg;
  };

  window.TSD = T;
})();
