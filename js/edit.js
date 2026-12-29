/* ============================================================
 * bungsaini.digital — edit.js (editor klien & edit-atas-nama oleh admin)
 * Masuk: link #k=<token> + PIN 6 digit · Pratinjau langsung · Simpan otomatis
 * Optimistic UI: pratinjau berubah seketika, simpan di latar belakang.
 * ============================================================ */
(function () {
  'use strict';
  const T = window.TSD, E = window.Engine, $ = T.$, $$ = T.$$, esc = T.esc;
  const L = $('#layar');
  const H = new URLSearchParams(location.hash.slice(1));
  const ADMIN_ID = H.get('admin'), KLINK = H.get('k');
  if (KLINK || ADMIN_ID) history.replaceState(null, '', location.pathname + location.search);
  T.sesiKey = ADMIN_ID ? 'sesi' : 'sesiKlien';
  const ADMIN = !!ADMIN_ID;
  const st = { boot: null, data: null, kal: null, dirty: false, menyimpan: false, antre: false, upload: 0, tab: 'isi', ctrl: null, musik: [], stat: null, tamu: null, uid: 0, cari: '' };
  const KATEGORI_KAL = [['pesan', 'Pesan / surat'], ['uang', 'Uang / angpao'], ['pengalaman', 'Pengalaman (makan, jalan-jalan)'], ['barang', 'Barang / hadiah fisik'], ['kupon', 'Kupon (pijat, traktir, dll)']];

  // ---------- Util path ----------
  const root = () => ({ d: st.data, k: st.kal });
  function getPath(o, p) { return p.split('.').reduce((a, k) => (a == null ? a : a[k]), o); }
  function setPath(o, p, v) { const ks = p.split('.'); let a = o; for (let i = 0; i < ks.length - 1; i++) { if (a[ks[i]] == null) a[ks[i]] = /^\d+$/.test(ks[i + 1]) ? [] : {}; a = a[ks[i]]; } a[ks[ks.length - 1]] = v; }
  function gantiId(o, dari, ke) { if (Array.isArray(o)) o.forEach((x, i) => { if (x === dari) o[i] = ke; else if (x && typeof x === 'object') gantiId(x, dari, ke); }); else if (o && typeof o === 'object') Object.keys(o).forEach(k => { if (o[k] === dari) o[k] = ke; else if (o[k] && typeof o[k] === 'object') gantiId(o[k], dari, ke); }); }
  const jam = () => new Date().toTimeString().slice(0, 5);
  async function sha(s) { const b = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return Array.from(new Uint8Array(b)).map(x => x.toString(16).padStart(2, '0')).join(''); }
  const lini = () => st.boot.proyek.lini;
  const fitur = () => st.boot.fitur || {};
  const rev = () => st.boot.proyek.revisi || {};
  const bisaEdit = () => ADMIN || (st.boot.proyek.bisaEdit && !rev().terkunci);
  const bolehGantiTema = () => ADMIN || bisaEdit() || !!fitur().ganti_tema;
  const maksVideo = () => { const v = fitur().video; return v === undefined || v === true ? 1 : Math.max(0, +v || 0); };
  /** Aturan template per paket (sama dengan server cekTemplatePaket_). */
  const tplBoleh = f => { if (ADMIN || !f) return true; const fi = fitur(); if (f.sig && !fi.signature) return false; if (f.lini === 'KALENDER') return f.kb ? !!fi.bulanan : !(fi.bulanan && !fi.maks_amplop); const tm = Array.isArray(fi.tema) ? fi.tema : []; return !(tm.length && (f.sig || f.kon || tm.indexOf(f.tema) === -1)); };
  const bisaUnggah = () => !ADMIN && bisaEdit();
  const dis = () => (bisaEdit() ? '' : ' disabled');
  const disT = () => (ADMIN || st.boot.proyek.bisaEdit ? '' : ' disabled'); // daftar tamu tidak ikut terkunci revisi

  // ---------- Layar pesan & masuk ----------
  function layarPesan(ikon, judul, teks, aksi) {
    L.innerHTML = '<div class="layar-pin"><div class="kartu-pin">' + '<div style="color:var(--pr)">' + T.ikon(ikon, 52) + '</div><h2 style="margin:10px 0 6px">' + esc(judul) + '</h2><p class="mut">' + esc(teks) + '</p>' + (aksi ? '<div style="margin-top:16px;display:grid;gap:8px">' + aksi + '</div>' : '') + '</div></div>';
  }
  async function mulai() {
    if (!T.siapKonfig()) return layarPesan('settings', 'Konfigurasi belum lengkap', 'Isi GAS_URL di js/config.js.');
    if (ADMIN) { if (!T.token()) return layarPesan('lock', 'Sesi admin tidak ditemukan', 'Masuk ke panel admin terlebih dulu.', '<a class="btn utama" href="admin.html">Ke panel admin</a>'); return bootAdmin(); }
    const ses = T.ls.get('sesiKlien');
    if (KLINK) {
      let kh = ''; try { if (window.crypto && crypto.subtle) kh = await sha(KLINK); } catch (e) { /* abaikan */ }
      if (ses && ses.token && kh && ses.kh === kh) return bootKlien();
      return masuk(KLINK, kh);
    }
    if (ses && ses.token) return bootKlien();
    layarPesan('link', 'Buka dari link editor Anda', 'Link editor pribadi dikirim ke WhatsApp/email setelah pembayaran lunas. Lupa link? Minta kirim ulang dari halaman cek pesanan.', '<a class="btn utama" href="index.html#/pesanan">Cek pesanan saya</a>');
  }
  async function masuk(k, kh, ekstra) {
    if (!ekstra) layarPesan('lock', 'Memeriksa link…', 'Mohon tunggu sebentar.');
    const r = await T.api('klien.masuk', Object.assign({ k }, ekstra || {}), { tulis: true, token: '' });
    if (!r.success) {
      if (ekstra) return { gagal: r };
      return layarPesan('lock', 'Link tidak bisa dipakai', r.message, '<a class="btn utama" href="index.html#/pesanan">Minta link baru</a>');
    }
    if (r.data.perluPinBaru || r.data.perluPin) {
      if (ekstra) return { gagal: { message: 'PIN belum lengkap. Coba lagi.' } };
      return layarPin(r.data.perluPinBaru ? 'buat' : 'masuk', k, kh, r.data.nama);
    }
    T.ls.set('sesiKlien', { token: r.data.token, kh });
    st.boot = r.data.boot; T.ls.set('bootKlien', st.boot);
    if (ekstra) return { ok: true };
    renderEditor();
  }
  function layarPin(mode, k, kh, nama) {
    let pin = '', pertama = '', tahap = mode === 'buat' ? 1 : 0, sibuk = false;
    const judul = () => mode === 'masuk' ? 'Masukkan PIN Anda' : tahap === 1 ? 'Buat PIN 6 digit' : 'Ulangi PIN';
    L.innerHTML = '<div class="layar-pin"><div class="kartu-pin"><div style="color:var(--pr)">' + T.ikon('lock', 44) + '</div><p class="mut" style="margin-top:8px">Halo, ' + esc(nama || 'Kak') + ' 👋</p><h2 id="pin-judul" style="margin:4px 0">' + judul() + '</h2>' +
      '<p class="mut kecil">' + (mode === 'buat' ? 'PIN melindungi editor bila link tersebar. Jangan bagikan ke siapa pun.' : 'PIN yang Anda buat saat pertama membuka editor.') + '</p>' +
      '<div class="titik-pin" id="titik">' + '<i></i>'.repeat(6) + '</div><p class="pesan-pin" id="pin-msg" role="status"></p>' +
      '<input id="pin-input" inputmode="numeric" autocomplete="one-time-code" maxlength="6" class="sr" aria-label="PIN">' +
      '<div class="keypad">' + [1, 2, 3, 4, 5, 6, 7, 8, 9, '', 0, '⌫'].map(x => x === '' ? '<span></span>' : '<button data-k="' + x + '" aria-label="' + (x === '⌫' ? 'Hapus' : x) + '">' + x + '</button>').join('') + '</div>' +
      (mode === 'masuk' ? '<p class="mut kecil" style="margin-top:14px">Lupa PIN? Hubungi admin untuk reset.</p>' : '') + '</div></div>';
    const titik = () => $$('#titik i').forEach((t, i) => t.classList.toggle('isi', i < pin.length));
    const msg = m => { $('#pin-msg').textContent = m || ''; };
    const goyang = () => { const t = $('#titik'); t.classList.remove('goyang'); void t.offsetWidth; t.classList.add('goyang'); };
    async function lengkap() {
      if (pin.length !== 6) { sibuk = false; return; }
      if (mode === 'buat' && tahap === 1) {
        sibuk = false;
        if (/^(\d)\1{5}$/.test(pin) || pin === '123456' || pin === '654321') { msg('PIN terlalu mudah ditebak.'); goyang(); pin = ''; return titik(); }
        pertama = pin; pin = ''; tahap = 2; $('#pin-judul').textContent = judul(); msg(''); return titik();
      }
      if (mode === 'buat' && pin !== pertama) { sibuk = false; msg('PIN tidak sama. Ulangi dari awal.'); goyang(); pin = ''; pertama = ''; tahap = 1; $('#pin-judul').textContent = judul(); return titik(); }
      msg('Memeriksa…');
      const h = await masuk(k, kh, mode === 'buat' ? { pinBaru: pin } : { pin });
      sibuk = false;
      if (!h || h.gagal) { msg(h ? h.gagal.message : 'Gagal masuk. Coba lagi.'); goyang(); pin = ''; titik(); if (mode === 'buat') { tahap = 1; pertama = ''; $('#pin-judul').textContent = judul(); } return; }
      renderEditor();
    }
    function tekan(x) {
      if (sibuk) return;
      if (x === '⌫') pin = pin.slice(0, -1);
      else if (pin.length < 6) pin += x;
      else return;
      titik();
      if (pin.length === 6) { sibuk = true; setTimeout(lengkap, 120); }
    }
    $$('.keypad button').forEach(b => { b.onclick = () => tekan(b.dataset.k); });
    const inp = $('#pin-input');
    document.addEventListener('keydown', function kd(e) {
      if (!document.body.contains(inp)) return document.removeEventListener('keydown', kd);
      if (/^\d$/.test(e.key)) tekan(e.key); else if (e.key === 'Backspace') tekan('⌫');
    });
  }
  async function bootKlien() {
    const c = T.ls.get('bootKlien');
    if (c && c.proyek) { st.boot = c; renderEditor(); }
    else layarPesan('refresh', 'Memuat editor…', 'Mohon tunggu sebentar.');
    const r = await T.api('klien.boot');
    if (!r.success) {
      if (r.code === 'AUTH') { T.ls.del('sesiKlien'); T.ls.del('bootKlien'); return layarPesan('lock', 'Sesi berakhir', r.message, '<a class="btn utama" href="index.html#/pesanan">Minta link baru</a>'); }
      if (!c) layarPesan('info', 'Gagal memuat', r.message, '<button class="btn utama" onclick="location.reload()">Coba lagi</button>');
      return;
    }
    T.ls.set('bootKlien', r.data);
    // data di server lebih baru (diedit dari HP lain): pakai yang dari server
    if (!st.dirty) { if (!c || JSON.stringify(c.data) !== JSON.stringify(r.data.data) || JSON.stringify(c.kalender) !== JSON.stringify(r.data.kalender)) st.data = null; st.boot = r.data; renderEditor(true); }
  }
  async function bootAdmin() {
    layarPesan('refresh', 'Memuat proyek…', 'Mode admin: edit atas nama klien.');
    const r = await T.api('proyek.get', { id: ADMIN_ID });
    if (!r.success) return layarPesan('lock', 'Tidak bisa membuka proyek', r.message, '<a class="btn utama" href="admin.html">Kembali ke admin</a>');
    st.boot = r.data; renderEditor();
  }
  T.on('auth', () => { if (!ADMIN) { T.ls.del('sesiKlien'); layarPesan('lock', 'Sesi berakhir', 'Silakan buka kembali link editor Anda.'); } });

  // ---------- Editor utama ----------
  function renderEditor(segarkan) {
    if (!st.boot || !st.boot.proyek) return layarPesan('info', 'Gagal memuat editor', 'Muat ulang halaman atau buka kembali link editor Anda.', '<button class="btn utama" onclick="location.reload()">Muat ulang</button>');
    const b = st.boot, p = b.proyek;
    if (!segarkan || !st.data) {
      st.data = JSON.parse(JSON.stringify(b.data || {}));
      st.kal = p.lini === 'KALENDER' ? JSON.parse(JSON.stringify(b.kalender || [])) : null;
    }
    if (p.lini === 'KALENDER') isKb() ? siapkanBulanan() : sesuaikanKal();
    const tabs = [['isi', 'edit', 'Isi']];
    if (p.lini === 'KALENDER' && !isKb()) tabs.push(['amplop', 'envelope', 'Amplop']);
    if (!ADMIN && p.lini === 'UNDANGAN') tabs.push(['tamu', 'users', 'Tamu'], ['ucapan', 'mail', 'Ucapan']);
    if (!ADMIN) tabs.push(['stat', 'chart', 'Statistik']);
    tabs.push(['atur', 'settings', 'Pengaturan']);
    if (!tabs.find(t => t[0] === st.tab)) st.tab = 'isi';
    L.innerHTML = '<header class="ed-kepala"><div class="wadah">' + (ADMIN ? '<a class="ikon-btn" href="admin.html#/proyek" aria-label="Kembali">' + T.ikon('kiri') + '</a>' : '<img class="logo-img" src="assets/brand/logo-128.png" alt="Logo bungsaini.digital" width="36" height="36">') +
      '<div class="ed-judul"><b id="ed-nama">' + esc(judulProyek()) + '</b><small>' + esc({ UNDANGAN: 'Undangan', KADO: isKu() ? 'Kartu ucapan' : 'Kado', KALENDER: isKb() ? 'Kalender setahun' : 'Kalender kejutan' }[p.lini]) + ' · ' + (ADMIN ? 'Mode admin' : (p.terbit ? 'Terbit' : 'Draf')) + '</small></div>' +
      '<span class="status-simpan" id="status-simpan"><i></i><span>Tersimpan</span></span>' +
      '<button class="btn kecil" id="btn-simpan">' + T.ikon('check', 16) + ' <span class="sembunyi-hp">Simpan</span></button>' + (ADMIN ? '' : '<button class="btn kecil utama" id="btn-bagikan">' + T.ikon('send', 16) + ' <span class="sembunyi-hp">Bagikan</span></button>') + '</div>' +
      '<nav class="ed-tab">' + tabs.map(t => '<button data-tab="' + t[0] + '" class="' + (st.tab === t[0] ? 'aktif' : '') + '">' + T.ikon(t[1], 16) + t[2] + '</button>').join('') + '</nav></header>' +
      (!ADMIN && !p.bisaEdit ? '<div class="wadah" style="margin-top:12px"><div class="info-box warn">' + T.ikon('lock') + ' Masa edit berakhir ' + T.tgl(p.aktifSampai) + '. ' + (String(p.tayangSampai).slice(0, 4) >= '9000' ? 'Halaman tetap tayang selamanya (paket Lifetime).' : 'Halaman tetap tayang sampai ' + T.tgl(p.tayangSampai) + '. Hubungi admin untuk perpanjang.') + '</div></div>' : '') +
      (!ADMIN && !p.terbit ? '<div class="wadah" style="margin-top:12px;max-width:1400px"><div class="info-box">' + T.ikon('info') + '<span>Halaman belum terbit. Lengkapi isinya, lalu tekan <b>Bagikan → Terbitkan</b>.' + (rev().batas ? ' Sebelum terbit Anda bebas mengedit; setelah terbit tersedia <b>' + rev().total + 'x revisi</b>.' : '') + '</span></div></div>' : '') +
      (!ADMIN && p.bisaEdit && rev().terkunci ? '<div class="wadah" style="margin-top:12px;max-width:1400px"><div class="info-box warn">' + T.ikon('lock') + '<span style="flex:1">Undangan sudah terbit dan terkunci. Sisa revisi: <b>' + rev().sisa + ' dari ' + rev().total + '</b>. Satu kali revisi membuka editor selama 24 jam.</span>' + (rev().sisa > 0 ? '<button class="btn kecil utama" id="buka-revisi">Buka revisi</button>' : '<a class="btn kecil" href="index.html#/pesanan">Hubungi admin</a>') + '</div></div>' : '') +
      (!ADMIN && rev().buka ? '<div class="wadah" style="margin-top:12px;max-width:1400px"><div class="info-box ok">' + T.ikon('edit') + '<span>Revisi terbuka sampai ' + esc(T.tgl(rev().bukaSampai, true)) + '. Sisa kesempatan berikutnya: ' + rev().sisa + '.</span></div></div>' : '') +
      '<div id="ed-isi"></div>';
    $$('.ed-tab button').forEach(x => { x.onclick = () => { st.tab = x.dataset.tab; $$('.ed-tab button').forEach(y => y.classList.toggle('aktif', y === x)); tampilTab(); }; });
    $('#btn-simpan').onclick = () => simpan(true);
    const br = $('#buka-revisi');
    if (br) br.onclick = async () => {
      if (!await T.konfirmasi('Buka revisi sekarang? Ini memakai 1 dari ' + rev().sisa + ' kesempatan revisi tersisa. Editor terbuka selama 24 jam.')) return;
      const r = await T.api('klien.revisi.buka', {}, { tulis: true });
      if (T.hasil(r)) { st.boot.proyek.revisi = r.data.revisi; T.ls.set('bootKlien', st.boot); renderEditor(true); }
    };
    if ($('#btn-bagikan')) $('#btn-bagikan').onclick = bagikan;
    setStatus(st.dirty ? 'kotor' : 'ok', st.dirty ? 'Belum disimpan' : 'Tersimpan');
    tampilTab();
  }
  function judulProyek() {
    const d = st.data || {}, p = st.boot.proyek;
    if (p.lini === 'UNDANGAN') return (d.tokoh || []).map(t => t.panggilan || (t.nama || '').split(' ')[0]).filter(Boolean).join(' & ') || d.judul || 'Undangan saya';
    return d.judul || (p.lini === 'KADO' ? 'Kado digital' : 'Kalender kejutan');
  }
  function setStatus(k, teks) { const s = $('#status-simpan'); if (!s) return; s.className = 'status-simpan ' + (k === 'ok' ? '' : k); s.querySelector('span').textContent = teks; }
  function tampilTab() {
    const box = $('#ed-isi');
    if (st.ctrl && st.tab !== 'isi') { st.ctrl.destroy(); st.ctrl = null; }
    if (st.tab === 'isi') return tabIsi(box);
    if (st.tab === 'amplop') return tabAmplop(box);
    if (st.tab === 'tamu') return tabTamu(box);
    if (st.tab === 'ucapan') return tabUcapan(box);
    if (st.tab === 'stat') return tabStat(box);
    return tabAtur(box);
  }

  // ---------- Builder field terikat path ----------
  function fld(path, label, o) {
    o = o || {};
    const v = getPath(root(), path), id = 'i' + (++st.uid);
    const attr = ' id="' + id + '" data-p="' + path + '"' + (o.maks ? ' maxlength="' + o.maks + '"' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.min ? ' min="' + o.min + '"' : '') + dis();
    if (o.tipe === 'switch') return '<label class="switch-fld ' + (o.lebar || '') + '"><input type="checkbox" data-p="' + path + '" data-bool="1"' + (v !== false ? ' checked' : '') + dis() + '><span class="switch"></span><span><b>' + esc(label) + '</b>' + (o.bantu ? '<small>' + esc(o.bantu) + '</small>' : '') + '</span></label>';
    let inp;
    if (o.tipe === 'textarea') inp = '<textarea' + attr + ' rows="' + (o.rows || 3) + '">' + esc(v || '') + '</textarea>';
    else if (o.tipe === 'select') inp = '<select' + attr + (o.num ? ' data-num="1"' : '') + '>' + o.opsi.map(x => '<option value="' + esc(x[0]) + '"' + (String(x[0]) === String(v) ? ' selected' : '') + '>' + esc(x[1]) + '</option>').join('') + '</select>';
    else inp = '<input type="' + (o.tipe || 'text') + '"' + attr + ' value="' + esc(v == null ? '' : v) + '">';
    return '<label class="fld ' + (o.lebar || '') + '" for="' + id + '"><span>' + esc(label) + '</span>' + inp + (o.bantu ? '<small>' + esc(o.bantu) + '</small>' : '') + '</label>';
  }
  function kotak(judul, isi, bantu) { return '<div class="kotak"><h3>' + esc(judul) + '</h3>' + (bantu ? '<p class="mut kecil" style="margin:-6px 0 12px">' + esc(bantu) + '</p>' : '') + '<div class="form-grid">' + isi + '</div></div>'; }
  // v3.2: desain Kartu Ucapan (ku) dan Kalender Bulanan (kb)
  const fKode = () => (st.boot && E.parse(st.boot.proyek.kode)) || {}, isKu = () => !!fKode().ku, isKb = () => !!fKode().kb;
  function siapkanBulanan() { const D = st.data; ['agenda', 'anggota'].forEach(k => { if (!Array.isArray(D[k])) D[k] = []; }); ['target', 'kebiasaan'].forEach(k => { if (Array.isArray(D[k])) D[k] = D[k].join('\n'); }); if (!D.tabungan || typeof D.tabungan !== 'object') D.tabungan = { nama: '', total: 0, setor: 0 }; if (!D.tahun) D.tahun = new Date().getFullYear(); if (!D.tujuan) D.tujuan = 'keluarga'; }
  const WARNA_ORG = ['#1D4ED8', '#DB2777', '#D97706', '#059669', '#7C3AED', '#DC2626', '#0891B2', '#65A30D'];
  const BARU = {
    'd.agenda': () => ({ t: '', j: '', k: 'keluarga', c: '', u: 0, a: 0 }),
    'd.anggota': () => ({ n: '', c: WARNA_ORG[(st.data.anggota || []).length % 8] }),
    'd.tokoh': () => ({ peran: '', nama: '', panggilan: '', ortu: '', foto: '', ig: '' }),
    'd.acara': () => ({ nama: 'Acara', tanggal: '', mulai: '09:00', selesai: '', zona: 'WIB', tempat: '', alamat: '', peta: '' }),
    'd.cerita': () => ({ judul: '', tanggal: '', isi: '' }),
    'd.hadiah': () => ({ bank: '', norek: '', an: '' }),
    'd.rundown': () => ({ jam: '', kegiatan: '' }),
    'd.pengumuman': () => ({ judul: '', isi: '' }),
    'd.pengisi': () => ({ peran: '', nama: '' }),
    'd.tanya': () => ({ t: '', j: '' }),
    'd.inap': () => ({ nama: '', ket: '', url: '' }),
    'd.kontak': () => ({ nama: '', peran: '', wa: '' }),
    'd.videos': () => ({ url: '', judul: '' }),
    'd.laguKami': () => ({ url: '', judul: '', cerita: '' }),
    'd.dresscode.warna': () => '#C9A96E',
    'd.fasilitas.item': () => ({ nama: '', nilai: '' }),
    'd.sorotan.item': () => ({ nama: '', ket: '', foto: '' })
  };
  function warnaFld(path, maks) {
    const arr = getPath(root(), path) || [];
    return '<div class="fld"><span>Palet warna pakaian <small>(' + arr.length + '/' + maks + ')</small></span><div class="warna-baris">' +
      arr.map((w, i) => '<span class="warna-item"><input type="color" data-p="' + path + '.' + i + '" value="' + esc(/^#[0-9a-f]{6}$/i.test(w) ? w : '#cccccc') + '" aria-label="Warna ' + (i + 1) + '"' + dis() + '>' + (bisaEdit() ? '<button class="ikon-btn" data-hapus="' + path + '" data-i="' + i + '" aria-label="Hapus warna">' + T.ikon('x', 14) + '</button>' : '') + '</span>').join('') +
      (bisaEdit() && arr.length < maks ? '<button class="btn kecil" data-tambah="' + path + '">' + T.ikon('plus', 16) + ' Warna</button>' : '') + '</div><small>Tamu melihat lingkaran warna ini di undangan. Kosongkan judul dan warna bila tidak ada dresscode.</small></div>';
  }
  function repeater(path, judul, itemFn, maks, bantu) {
    const arr = getPath(root(), path) || [];
    return '<div class="kotak"><h3>' + esc(judul) + '</h3>' + (bantu ? '<p class="mut kecil" style="margin:-6px 0 12px">' + esc(bantu) + '</p>' : '') +
      arr.map((it, i) => '<div class="sub-item">' + (bisaEdit() ? '<button class="ikon-btn hapus-item" data-hapus="' + path + '" data-i="' + i + '" aria-label="Hapus">' + T.ikon('trash', 18) + '</button>' : '') + '<div class="form-grid">' + itemFn(path + '.' + i, it, i) + '</div></div>').join('') +
      (bisaEdit() && arr.length < maks ? '<button class="btn kecil" data-tambah="' + path + '" style="margin-top:10px">' + T.ikon('plus', 16) + ' Tambah</button>' : '') + '</div>';
  }
  function miniFoto(id, path, i) {
    const tmp = String(id).indexOf('tmp_') === 0;
    return '<div class="foto-mini' + (tmp ? ' memuat' : '') + '"><img src="' + esc(E.img(id, 300)) + '" alt="" referrerpolicy="no-referrer">' + (tmp ? '<span class="spinner"></span>' : '') + (bisaEdit() && !tmp ? '<button data-hapusfoto="' + path + '" data-i="' + i + '" aria-label="Hapus foto">' + T.ikon('x', 14) + '</button>' : '') + '</div>';
  }
  function fotoSatu(path, label) {
    const v = getPath(root(), path);
    return '<div class="fld"><span>' + esc(label) + '</span><div class="unggah">' + (v ? miniFoto(v, path, -1) : '') + (!v && bisaUnggah() ? '<button class="tambah-foto" data-unggah="' + path + '" data-mode="satu">' + T.ikon('image', 22) + 'Unggah</button>' : '') + (!v && ADMIN ? '<small class="mut">Foto diunggah oleh klien.</small>' : '') + '</div></div>';
  }
  function fotoBanyak(path, label, maks) {
    const arr = getPath(root(), path) || [];
    return '<div class="fld"><span>' + esc(label) + ' <small>(' + arr.length + '/' + maks + ')</small></span><div class="unggah">' + arr.map((id, i) => miniFoto(id, path, i)).join('') +
      (bisaUnggah() && arr.length < maks ? '<button class="tambah-foto" data-unggah="' + path + '" data-mode="banyak" data-maks="' + maks + '">' + T.ikon('plus', 22) + 'Tambah</button>' : '') + '</div><small>Foto dikompres otomatis sebelum diunggah.</small></div>';
  }
  // Musik latar: daftar lagu toko (assets/music/list.json, boleh dikelompokkan lewat "sub" & dibatasi "lini"),
  // plus unggah MP3 / link sendiri untuk paket yang mengizinkan (fitur.musik_sendiri; proyek lama tanpa kunci ini tetap boleh link).
  const bolehMusikSendiri = () => ADMIN || fitur().musik_sendiri !== false;
  function musikFld(path) {
    const v = getPath(root(), path) || '', url = /^https?:/.test(v), drive = /drive\.google\.com\/uc\?/.test(v), judulM = st.data.musikJudul || '';
    const daftar = st.musik.filter(m => m && m.id && (!m.lini || [].concat(m.lini).indexOf(lini()) > -1));
    const grup = {};
    daftar.forEach(m => { const g = m.sub || 'Daftar lagu'; (grup[g] = grup[g] || []).push(m); });
    const opt = (val, teks) => '<option value="' + esc(val) + '"' + ((url ? (drive ? '__file' : '__url') : v) === val ? ' selected' : '') + '>' + esc(teks) + '</option>';
    const sendiri = bolehMusikSendiri();
    let h = opt('', 'Tanpa musik') + Object.keys(grup).map(g => '<optgroup label="' + esc(g) + '">' + grup[g].map(m => opt(m.id, m.judul + (m.artis ? ' — ' + m.artis : ''))).join('') + '</optgroup>').join('');
    if (sendiri) h += '<optgroup label="Lagu sendiri">' + (bisaUnggah() || drive ? opt('__file', drive ? '🎵 ' + (judulM || 'Lagu unggahan Anda') : 'Unggah lagu sendiri (MP3)…') : '') + opt('__url', 'Link MP3 sendiri…') + '</optgroup>';
    else if (url) h += opt('__url', 'Link lama (tidak tersedia di paket ini)');
    const M = window.TSDMusik, m = !url && v && M && M.cari(v), saran = !v && M && st.boot ? M.saran(st.boot.proyek.kode, st.boot.proyek.kategori, 3) : [];
    return '<div class="fld musik-fld"><span>Musik latar</span>' +
      '<div class="mf-kini">' + (v ? M.tombol(m || { id: url ? (E.lokal[v] || v) : v, judul: judulM || 'lagu ini' }) : '<span class="mf-kosong" aria-hidden="true">🎵</span>') + '<div><b>' + esc(m ? m.judul : url ? (judulM || (drive ? 'Lagu unggahan Anda' : 'Lagu dari link')) : v || 'Belum ada musik') + '</b><small>' + esc(m ? [m.sub, M.menit(m.dur)].join(' · ') : url ? 'Lagu sendiri' : 'Pilih dari ' + daftar.length + ' lagu yang sudah tersedia') + '</small></div>' +
      (bisaEdit() ? '<button type="button" class="btn utama kecil" data-daftarlagu="' + path + '">' + (v ? 'Ganti lagu' : 'Pilih lagu') + '</button>' : '') + '</div>' +
      (saran.length && bisaEdit() ? '<div class="mf-saran"><small>✨ Cocok untuk desain ini</small><ul class="ms-daftar">' + saran.map(x => M.baris(x, { pilih: true })).join('').replace(/data-pakailagu="/g, 'data-p-musik="' + path + '" data-pakailagu="') + '</ul></div>' : '') +
      '<select data-musik="' + path + '" aria-label="Musik latar"' + dis() + '>' + h + '</select>' +
      '<input type="url" data-p="' + path + '" placeholder="https://…/lagu.mp3" value="' + esc(url && !drive ? v : '') + '"' + (url && !drive && sendiri ? '' : ' hidden') + dis() + '>' +
      (drive ? '<small>🎵 ' + esc(judulM || 'Lagu unggahan Anda') + (bisaUnggah() ? ' · <a href="#" data-gantimusik="' + path + '">ganti lagu</a>' : '') + '</small>' : '') +
      '<small>' + (sendiri ? 'Punya lagu sendiri? Unggah MP3 maks 8 MB lewat pilihan di atas. Pakai lagu yang Anda berhak gunakan (bebas royalti, berlisensi, atau milik sendiri).' : 'Unggah atau link lagu sendiri tersedia di paket Premium & Lifetime.') + '</small></div>';
  }
  const pakaiLagu = (path, id) => { if (window.TSDMusik) TSDMusik.henti(); setPath(root(), path, id); st.data.musikJudul = ''; gambarForm(); tandaiKotor(); };
  async function daftarLagu(path) {
    const p = st.boot.proyek, v = getPath(root(), path) || '', r = await TSDMusik.pilih({ lini: lini(), kode: p.kode, kategori: p.kategori, dipilih: v });
    if (r === null || r === undefined || r === v) return;
    pakaiLagu(path, r);
    if (r) T.toast('Musik latar: ' + ((TSDMusik.cari(r) || {}).judul || r), 'ok');
  }
  function pilihMusik(path) {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/mpeg,audio/mp3,audio/mp4,audio/x-m4a,audio/aac,audio/ogg,audio/wav,.mp3,.m4a,.aac,.ogg,.wav';
    inp.onchange = async () => {
      const f = inp.files[0]; if (!f) return gambarForm();
      if (f.size > 8 * 1024 * 1024) { T.toast('Ukuran lagu maks 8 MB. Kompres dulu ke MP3 128 kbps.', 'err'); return gambarForm(); }
      st.upload++; setStatus('simpan', 'Mengunggah lagu…');
      const b = await T.fileB64(f), mime = f.type || (/\.mp3$/i.test(f.name) ? 'audio/mpeg' : 'audio/mp4');
      const r = await T.api('klien.upload', { jenis: 'musik', b64: b.b64, mime }, { tulis: true, timeout: 240000 });
      st.upload--;
      if (!T.hasil(r, 'Lagu terunggah.')) return gambarForm();
      setPath(root(), path, r.data.url); st.data.musikJudul = f.name.replace(/\.[^.]+$/, '').slice(0, 80);
      E.lokal[r.data.url] = b.dataUrl; // pratinjau langsung tanpa menunggu Drive
      gambarForm(); tandaiKotor();
    };
    inp.click();
  }


  // ---------- Tab Isi ----------
  function tabIsi(box) {
    const p = st.boot.proyek;
    box.innerHTML = '<div class="ed-badan dua" id="ed-badan"><div class="ed-form" id="ed-form"></div><div class="ed-pratinjau"><div class="bingkai-hp"><div class="layar-hp"><div id="prev-host"></div></div></div><p class="mut kecil" style="text-align:center;margin-top:8px">Pratinjau langsung · ' + esc(E.nama(p.kode)) + '</p></div></div>' +
      '<button class="btn utama tombol-pratinjau-hp" id="toggle-prev">' + T.ikon('eye', 18) + ' Pratinjau</button>';
    gambarForm();
    if (st.ctrl) st.ctrl.destroy();
    st.ctrl = E.mount($('#prev-host'), { kode: p.kode, kategori: p.kategori, mode: 'preview', data: st.data, branding: st.boot.branding, kalender: st.kal, rsvp: [], tamu: p.lini === 'UNDANGAN' ? { nama: 'Tamu Contoh', kode: 'CONTOH' } : null });
    $('#toggle-prev').onclick = () => { const b = $('#ed-badan'); b.classList.toggle('lihat-pratinjau'); $('#toggle-prev').innerHTML = b.classList.contains('lihat-pratinjau') ? T.ikon('edit', 18) + ' Kembali edit' : T.ikon('eye', 18) + ' Pratinjau'; window.scrollTo({ top: 0 }); };
  }
  function gambarForm() {
    const f = $('#ed-form'); if (!f) return;
    const y = window.scrollY;
    f.innerHTML = warnaKotak() + (lini() === 'UNDANGAN' ? formUndangan() : lini() === 'KADO' ? formKado() : isKb() ? formBulanan() : formKalender()); pasangWarna();
    window.scrollTo({ top: y });
  }
  // v3.1: warna dominan, aksen, dan latar bebas diganti; gambar dan motif tema tetap
  let warnaBuka = false;
  const warnaKotak = () => window.TSDWarna ? '<details class="kotak lipat" id="ed-warna"' + (warnaBuka ? ' open' : '') + '><summary><h3>🎨 Warna</h3><small class="mut">' + (E.warnaBersih(st.data.warna) ? 'Memakai warna pilihanmu' : 'Memakai warna bawaan tema, bebas diganti') + '</small></summary><div id="ed-warna-isi"></div></details>' : '';
  function pasangWarna() {
    const el = $('#ed-warna-isi'); if (!el) return; $('#ed-warna').ontoggle = e => { warnaBuka = e.target.open; };
    window.TSDWarna.panel(el, { kode: st.boot.proyek.kode, warna: st.data.warna, kunci: !bisaEdit(), ubah: w => { st.data.warna = w; $('#ed-warna summary small').textContent = E.warnaBersih(w) ? 'Memakai warna pilihanmu' : 'Memakai warna bawaan tema, bebas diganti'; tandaiKotor(); } });
  }
  function formUndangan() {
    const fi = fitur(), zona = [['WIB', 'WIB'], ['WITA', 'WITA'], ['WIT', 'WIT']];
    return kotak('Pembuka', fld('d.judul', 'Judul', { maks: 80, ph: 'The Wedding of' }) + fld('d.sapaan', 'Kalimat pembuka', { tipe: 'textarea', maks: 600 }) + fld('d.hashtag', 'Hashtag', { lebar: 'setengah', maks: 40, ph: '#RaniDimas' }) + '<div class="setengah">' + fotoSatu('d.sampul', 'Foto sampul') + '</div>') +
      repeater('d.tokoh', 'Tokoh', (pp) => fld(pp + '.peran', 'Peran', { lebar: 'setengah', maks: 40 }) + fld(pp + '.nama', 'Nama lengkap', { lebar: 'setengah', maks: 80 }) + fld(pp + '.panggilan', 'Nama panggilan', { lebar: 'setengah', maks: 40 }) + fld(pp + '.ig', 'Instagram (tanpa @)', { lebar: 'setengah', maks: 40 }) + fld(pp + '.ortu', 'Keterangan / orang tua', { tipe: 'textarea', rows: 2, maks: 200 }) + fotoSatu(pp + '.foto', 'Foto'), 4) +
      repeater('d.acara', 'Acara', (pp) => fld(pp + '.nama', 'Nama acara', { lebar: 'setengah', maks: 60 }) + fld(pp + '.tanggal', 'Tanggal', { tipe: 'date', lebar: 'setengah' }) + fld(pp + '.mulai', 'Jam mulai', { tipe: 'time', lebar: 'setengah' }) + fld(pp + '.selesai', 'Selesai', { lebar: 'setengah', ph: '11:00 / Selesai', maks: 10 }) + fld(pp + '.zona', 'Zona waktu', { tipe: 'select', opsi: zona, lebar: 'setengah' }) + fld(pp + '.tempat', 'Nama tempat', { lebar: 'setengah', maks: 120 }) + fld(pp + '.alamat', 'Alamat', { tipe: 'textarea', rows: 2, maks: 300 }) + fld(pp + '.peta', 'Link Google Maps', { tipe: 'url', ph: 'https://maps.app.goo.gl/…' }), 5) +
      gimFld() + acaraFld() + pusakaFld() + karakterFld() +
      kotak('Rute & akses (opsional)', fld('d.rute.umum', 'Kendaraan umum', { tipe: 'textarea', rows: 2, maks: 300, ph: 'Turun di Stasiun …, lanjut ojek ±10 menit.' }) + fld('d.rute.mobil', 'Mobil', { tipe: 'textarea', rows: 2, maks: 300, ph: 'Masuk dari Jl. …, gerbang utama di sisi kiri.' }) + fld('d.rute.motor', 'Sepeda motor', { tipe: 'textarea', rows: 2, maks: 300 }) + fld('d.rute.parkir', 'Parkir', { tipe: 'textarea', rows: 2, maks: 200 }) +
        fld('d.rute.label', 'Tulisan tombol rute', { lebar: 'setengah', maks: 40, ph: 'Rute menghindari jalan kecil' }) + fld('d.rute.tautan', 'Link Google Maps rute', { tipe: 'url', lebar: 'setengah', ph: 'https://maps.app.goo.gl/…' }), 'Isi yang perlu saja. Bagian yang kosong tidak tampil.') +
      kotak('Kutipan', fld('d.kutipan', 'Kutipan / doa', { tipe: 'textarea', maks: 500 }) + fld('d.kutipanSumber', 'Sumber', { maks: 80 })) +
      '<div class="kotak">' + fotoBanyak('d.galeri', 'Galeri foto', fi.foto || 6) + '</div>' +
      (fi.cerita === false ? '' : repeater('d.cerita', 'Cerita kami', (pp) => fld(pp + '.judul', 'Judul', { lebar: 'setengah', maks: 60 }) + fld(pp + '.tanggal', 'Waktu', { lebar: 'setengah', maks: 30, ph: '2021' }) + fld(pp + '.isi', 'Cerita', { tipe: 'textarea', maks: 600 }), 6)) +
      (fi.hadiah === false ? '' : repeater('d.hadiah', 'Tanda kasih (rekening / e-wallet)', (pp) => fld(pp + '.bank', 'Bank / e-wallet', { lebar: 'setengah', maks: 40 }) + fld(pp + '.norek', 'Nomor', { lebar: 'setengah', maks: 40 }) + fld(pp + '.an', 'Atas nama', { maks: 60 }), 4, 'Hanya ditampilkan untuk tamu. Aplikasi tidak memproses transfer.') + kotak('QRIS & alamat kado', '<div class="setengah">' + fotoSatu('d.qris', 'Gambar QRIS (opsional)') + '</div>' + fld('d.alamatKado', 'Alamat kirim kado (opsional)', { tipe: 'textarea', rows: 2, maks: 300, lebar: 'setengah' }), 'Unggah tangkapan layar QRIS dari aplikasi bank/e-wallet Anda. Tamu memindainya sendiri; aplikasi tidak memproses pembayaran.')) +
      repeater('d.rundown', 'Susunan acara (rundown)', (pp) => fld(pp + '.jam', 'Jam', { lebar: 'setengah', maks: 12, ph: '09.00' }) + fld(pp + '.kegiatan', 'Kegiatan', { lebar: 'setengah', maks: 120, ph: 'Akad nikah' }), 20, 'Tampil sebagai linimasa di undangan. Kosongkan bila tidak perlu.') +
      repeater('d.pengisi', 'Pengisi acara / lineup', (pp) => fld(pp + '.peran', 'Peran', { lebar: 'setengah', maks: 40, ph: 'Pembawa acara' }) + fld(pp + '.nama', 'Nama', { lebar: 'setengah', maks: 80, ph: 'Rizky & Nadia' }), 12, 'MC, pengisi sambutan, band, pembicara, atau bintang tamu.') +
      kotak('Dresscode', fld('d.dresscode.judul', 'Tema pakaian', { lebar: 'setengah', maks: 60, ph: 'Formal / Batik' }) + fld('d.dresscode.hindari', 'Mohon hindari (opsional)', { lebar: 'setengah', maks: 80, ph: 'Putih polos' }) + warnaFld('d.dresscode.warna', 5) + fld('d.dresscode.catatan', 'Catatan', { tipe: 'textarea', rows: 2, maks: 200 })) +
      repeater('d.pengumuman', 'Info penting / pengumuman', (pp) => fld(pp + '.judul', 'Judul', { maks: 60, ph: 'Dress code' }) + fld(pp + '.isi', 'Isi', { tipe: 'textarea', maks: 400, ph: 'Nuansa putih & sage. Mohon hadir 15 menit lebih awal.' }), 5) +
      repeater('d.kontak', 'Contact person', (pp) => fld(pp + '.nama', 'Nama', { lebar: 'setengah', maks: 60 }) + fld(pp + '.peran', 'Peran', { lebar: 'setengah', maks: 40, ph: 'Panitia' }) + fld(pp + '.wa', 'Nomor WhatsApp', { tipe: 'tel', lebar: 'setengah', maks: 20, ph: '0812…' }), 4, 'Tamu bisa langsung chat WhatsApp dari undangan.') +
      repeater('d.tanya', 'Tanya jawab (FAQ)', (pp) => fld(pp + '.t', 'Pertanyaan', { maks: 100, ph: 'Boleh membawa anak?' }) + fld(pp + '.j', 'Jawaban', { tipe: 'textarea', rows: 2, maks: 400 }), 6, 'Jawab pertanyaan yang sering muncul agar tidak perlu membalas satu per satu.') +
      repeater('d.inap', 'Penginapan terdekat', (pp) => fld(pp + '.nama', 'Nama penginapan', { lebar: 'setengah', maks: 60 }) + fld(pp + '.ket', 'Keterangan', { lebar: 'setengah', maks: 80, ph: '±5 menit dari lokasi' }) + fld(pp + '.url', 'Link (opsional)', { tipe: 'url', ph: 'https://…' }), 4, 'Membantu tamu dari luar kota.') +
      kotak('Turut mengundang', fld('d.turut', 'Daftar nama (satu baris = satu nama)', { tipe: 'textarea', rows: 4, maks: 800, ph: 'Keluarga Besar Bpk. …' })) +
      kotak('Ketentuan undangan', fld('d.ketentuan', 'Ketentuan (satu baris = satu poin)', { tipe: 'textarea', rows: 4, maks: 800, ph: 'Harap hadir 15 menit sebelum acara.\nUndangan berlaku untuk 2 orang.' })) +
      (maksVideo() ? repeater('d.videos', 'Video (' + maksVideo() + ' maks.)', (pp) => fld(pp + '.url', 'Link YouTube atau Google Drive', { tipe: 'url', ph: 'https://youtu.be/… atau https://drive.google.com/file/d/…' }) + fld(pp + '.judul', 'Judul (opsional)', { maks: 80, ph: 'Pre-wedding di Bromo' }), maksVideo(),
        'Video prewedding/teaser. Untuk Google Drive, atur berbagi ke "Siapa saja yang memiliki link". Video dimuat hanya saat tamu menekan tombol putar.') : '<div class="kotak"><h3>Video</h3><p class="mut kecil">Video pre-wedding tersedia mulai paket Premium. Hubungi admin untuk upgrade paket.</p></div>') +
      kotak('Peta', fld('d.tampilPeta', 'Peta lokasi di kartu acara', { tipe: 'switch', lebar: 'setengah', bantu: 'Tamu menekan "Tampilkan peta" untuk melihat peta Google tanpa keluar dari undangan.' })) +
      kotak('RSVP & tamu', fld('d.menuMakan', 'Pilihan menu hidangan (opsional)', { ph: 'Ayam bakar, Ikan, Vegetarian', bantu: 'Pisahkan dengan koma. Tamu yang hadir memilih salah satu; rekapnya ada di tab Ucapan.' }) +
        (fitur().checkin === false ? '<p class="mut kecil setengah">QR check-in tamu & layar sapa tersedia di paket Lifetime.</p>' : fld('d.tampilQr', 'Kartu tamu ber-QR untuk check-in', { tipe: 'switch', lebar: 'setengah', bantu: 'Muncul di link personal tiap tamu (?to=Nama). Petugas scan di lokasi.' })) +
        fld('d.tampilDok', 'Tombol cepat Ucapan · Kado · QR', { tipe: 'switch', lebar: 'setengah' })) +
      kotak('Musik & tampilan', fld('d.kreditMusik', 'Kredit musik (opsional)', { lebar: 'setengah', maks: 100, ph: 'Judul lagu — Penyanyi' }) + fld('d.format', 'Format tampilan', { tipe: 'select', opsi: [['gulir', 'Gulir biasa (scroll)'], ['story', 'Mode Story (geser per layar, seperti Instagram)'], ['aplikasi', 'Mode Aplikasi (halaman penuh + menu bawah)']], bantu: 'Mode Story maju otomatis per layar. Mode Aplikasi membagi undangan menjadi halaman penuh dengan menu tab di bawah layar.' }) + fld('d.storyAuto', 'Story maju otomatis', { tipe: 'switch', lebar: 'setengah', bantu: 'Matikan bila ingin tamu menggeser sendiri.' }) + musikFld('d.musik') + fld('d.livestream', 'Link siaran langsung', { tipe: 'url', lebar: 'setengah', ph: 'https://youtube.com/…' }) + fld('d.penutup', 'Kalimat penutup', { tipe: 'textarea', maks: 500 }) + fld('d.tampilRsvp', 'Tampilkan form RSVP', { tipe: 'switch', lebar: 'setengah' }) + fld('d.tampilUcapan', 'Tampilkan ucapan tamu', { tipe: 'switch', lebar: 'setengah' }) + fld('d.tampilHitung', 'Tampilkan hitung mundur', { tipe: 'switch', lebar: 'setengah' })) +
      laguFld() + kotak('Pesan WhatsApp untuk tamu', fld('d.pesanWa', 'Template pesan', { tipe: 'textarea', rows: 5, maks: 800, bantu: 'Gunakan {nama} untuk nama tamu dan {link} untuk link undangan personal.' }));
  }
  // v2.8: gim kecil untuk Seri Petualangan Anak
  function gimFld() {
    const f = E.parse(st.boot.proyek.kode); if (!f || !f.pet) return '';
    return kotak('Gim kecil', fld('d.tampilMain', 'Tampilkan gim "Main dulu, yuk!"', { tipe: 'switch', lebar: 'setengah', bantu: 'Tamu mengetuk 10 benda dalam 20 detik. Gambarnya mengikuti tema.' }));
  }
  // v2.8: bagian untuk seminar, workshop, dan pembukaan usaha
  function acaraFld() {
    const D = st.data, f = E.parse(st.boot.proyek.kode) || {}; ['masalah', 'manfaat', 'fasilitas', 'sorotan', 'kuota'].forEach(k => { if (!D[k] || typeof D[k] !== 'object') D[k] = {}; }); ['fasilitas', 'sorotan'].forEach(k => { if (!Array.isArray(D[k].item)) D[k].item = []; }); ['masalah', 'manfaat'].forEach(k => { if (Array.isArray(D[k].item)) D[k].item = D[k].item.join('\n'); });
    const terisi = D.masalah.item || D.manfaat.item || D.fasilitas.item.length || D.sorotan.item.length || D.kuota.total, buka = f.aca || terisi || ['seminar', 'peresmian', 'gathering'].indexOf(st.boot.proyek.kategori) > -1;
    return '<details class="kotak lipat"' + (buka ? ' open' : '') + '><summary><h3>Bagian seminar, workshop & pembukaan usaha</h3><span class="mut kecil">Masalah, manfaat, fasilitas, sorotan, dan sisa kuota. Bagian yang kosong tidak tampil.</span></summary>' +
      (bisaEdit() && !terisi ? '<button type="button" class="btn kecil garis" data-isicontoh style="margin:10px 0">✨ Isi dengan contoh, lalu ubah</button>' : '') +
      kotak('Masalah yang dijawab acara ini', fld('d.masalah.judul', 'Judul bagian', { maks: 80, ph: 'Apakah Anda sering mengalami ini?' }) + fld('d.masalah.item', 'Daftar masalah (satu baris = satu poin)', { tipe: 'textarea', rows: 4, maks: 900, ph: 'Materi sulit diterapkan\nTugas menumpuk' }) + fld('d.masalah.ajakan', 'Kalimat ajakan', { maks: 120, ph: 'Mari cari jalan keluarnya bersama.' })) +
      kotak('Manfaat', fld('d.manfaat.judul', 'Judul bagian', { maks: 80, ph: 'Yang akan Anda dapatkan' }) + fld('d.manfaat.item', 'Daftar manfaat (satu baris = satu poin)', { tipe: 'textarea', rows: 4, maks: 900 })) +
      kotak('Fasilitas', fld('d.fasilitas.judul', 'Judul bagian', { lebar: 'setengah', maks: 80, ph: 'Fasilitas peserta' }) + fld('d.fasilitas.harga', 'Harga yang dibayar peserta', { lebar: 'setengah', maks: 30, ph: 'Gratis / 150000' })) +
      repeater('d.fasilitas.item', 'Daftar fasilitas', (pp) => fld(pp + '.nama', 'Fasilitas', { lebar: 'setengah', maks: 80, ph: 'Sertifikat' }) + fld(pp + '.nilai', 'Nilai dalam rupiah (opsional)', { lebar: 'setengah', maks: 12, ph: '50000' }), 12, 'Bila nilai diisi, totalnya dihitung otomatis. Isi dengan nilai yang sebenarnya.') +
      kotak('Sorotan', fld('d.sorotan.judul', 'Judul bagian', { maks: 80, ph: 'Materi utama / Produk unggulan' })) +
      repeater('d.sorotan.item', 'Daftar sorotan', (pp) => fld(pp + '.nama', 'Nama', { maks: 80 }) + fld(pp + '.ket', 'Keterangan', { tipe: 'textarea', rows: 2, maks: 240 }) + fotoSatu(pp + '.foto', 'Foto (opsional)'), 8, 'Materi, produk, menu, atau pembicara.') +
      kotak('Kuota & reservasi', fld('d.kuota.judul', 'Judul bagian', { lebar: 'setengah', maks: 60, ph: 'Kuota terbatas' }) + fld('d.kuota.batas', 'Batas pendaftaran', { tipe: 'date', lebar: 'setengah' }) + fld('d.kuota.total', 'Jumlah tempat', { lebar: 'setengah', maks: 6, ph: '50' }) + fld('d.kuota.terisi', 'Sudah terisi', { lebar: 'setengah', maks: 6, ph: '32', bantu: 'Perbarui sendiri sesuai pendaftaran yang sebenarnya.' }) + fld('d.kuota.label', 'Tulisan tombol', { lebar: 'setengah', maks: 40, ph: 'Reservasi lewat WhatsApp' }) + fld('d.kuota.wa', 'Nomor WhatsApp reservasi', { tipe: 'tel', lebar: 'setengah', maks: 16, ph: '0812…' }) + fld('d.kuota.catatan', 'Catatan', { tipe: 'textarea', rows: 2, maks: 200 })) + '</details>';
  }
  // v2.8: kalimat pendek yang muncul saat kado dimainkan
  function kataFld() {
    const f = E.parse(st.boot.proyek.kode), k = f && f.sp && f.sx.kunci, bw = k && window.TSDMain && window.TSDMain.KATA[k]; if (!bw) return '';
    if (!Array.isArray(st.data.kata)) st.data.kata = [];
    return kotak('Kalimat saat dimainkan', bw.map((x, i) => fld('d.kata.' + i, ({ toples: 'Harapan di bintang ', buket: 'Kata di bunga ', lapis: 'Tulisan di kotak ', majalah: 'Teks majalah ', album: 'Tulisan album ', popart: 'Ledakan ' }[k] || 'Kalimat ') + (i + 1), { lebar: 'setengah', maks: 60, ph: x })).join(''), 'Kosongkan untuk memakai kalimat bawaan.');
  }
  // Seri Pusaka: suasana siang/malam (tema bangunan) dan bagian cerita rumah / makna kain
  function pusakaFld() {
    const f = E.parse(st.boot.proyek.kode); if (!f || !f.pus) return '';
    const sk = f.kn.gaya === 'sketsa';
    return kotak(sk ? 'Suasana & cerita rumah' : 'Makna kain', (sk ? fld('d.suasana', 'Suasana saat dibuka', { tipe: 'select', lebar: 'setengah', opsi: [['', 'Ikuti jam tamu (malam pukul 18.00–05.00)'], ['siang', 'Selalu siang'], ['malam', 'Selalu malam, lampu menyala']], bantu: 'Tamu tetap bisa menggantinya lewat tombol di sampul.' }) : '') +
      fld('d.tampilMakna', sk ? 'Tampilkan bagian "Cerita Rumah Ini"' : 'Tampilkan bagian "Makna Kain Ini"', { tipe: 'switch', lebar: 'setengah' }));
  }
  // Karakter kartun untuk Seri Lukisan & Pusaka: busana, hijab, warna kulit, atau tanpa karakter
  function karakterFld() {
    const f = E.parse(st.boot.proyek.kode); if (f && f.krt) return tokohKrt(f); if (!f || !(f.luk || f.pus || f.pop || (f.sig && window.TSDMewah && ['kelinci', 'kucing', 'beruang', 'pesta', 'istana'].indexOf(window.TSDMewah.resep(f).tokoh) < 0)) || !window.TSDKarakter) return '';
    if (!st.data.karakter) st.data.karakter = {};
    const B = window.TSDKarakter.BUSANA, kulit = [['terang', 'Terang'], ['kuning', 'Kuning langsat'], ['sawo', 'Sawo matang'], ['gelap', 'Gelap']];
    return kotak('Karakter di undangan', fld('d.karakter.jenis', 'Tokoh yang digambar', { tipe: 'select', lebar: 'setengah', opsi: [['', 'Otomatis (sesuai acara)'], ['pasangan', 'Pasangan'], ['pria', 'Pria sendiri'], ['wanita', 'Wanita sendiri'], ['anakL', 'Anak laki-laki'], ['anakP', 'Anak perempuan'], ['bayi', 'Bayi'], ['wisudaL', 'Wisudawan'], ['wisudaP', 'Wisudawati'], ['tanpa', 'Tanpa karakter (inisial)']] }) +
      fld('d.karakter.busana', 'Busana', { tipe: 'select', lebar: 'setengah', opsi: [['', 'Sesuai tema']].concat(Object.keys(B).map(k => [k, B[k].nama])) }) +
      fld('d.karakter.hijab', 'Hijab', { tipe: 'select', lebar: 'setengah', opsi: [['', 'Otomatis'], ['ya', 'Berhijab'], ['tidak', 'Tanpa hijab']] }) +
      fld('d.karakter.kulitWanita', 'Warna kulit wanita / anak', { tipe: 'select', lebar: 'setengah', opsi: kulit }) + fld('d.karakter.kulitPria', 'Warna kulit pria', { tipe: 'select', lebar: 'setengah', opsi: kulit }),
      'Karakter tampil di sampul dan sebagai pengganti foto yang belum diisi. Bila foto diunggah, foto Anda yang tampil.');
  }
  /** Seri Kartun, Adat Ceria, dan Aneka Gaya: tokohnya chibi, busananya mengikuti tema. */
  function tokohKrt(f) {
    if (!st.data.karakter) st.data.karakter = {};
    const makhluk = f.K < 69 || f.K === 73 || f.K === 74, tanpa = f.K === 89 || f.K === 90 || f.K === 91, kulit = [['', 'Bawaan'], ['terang', 'Terang'], ['kuning', 'Kuning langsat'], ['sawo', 'Sawo matang'], ['gelap', 'Gelap']]; if (makhluk || tanpa) return '';
    return kotak('Tokoh di undangan', fld('d.karakter.jenis', 'Tokoh yang digambar', { tipe: 'select', lebar: 'setengah', opsi: [['', 'Otomatis (sesuai acara)'], ['pasangan', 'Pasangan'], ['pria', 'Pria sendiri'], ['wanita', 'Wanita sendiri'], ['anakL', 'Anak laki-laki'], ['anakP', 'Anak perempuan'], ['bayi', 'Bayi'], ['wisudaL', 'Wisudawan'], ['wisudaP', 'Wisudawati'], ['tanpa', 'Tanpa tokoh']] }) + (f.hro ? '' : fld('d.karakter.hijab', 'Hijab', { tipe: 'select', lebar: 'setengah', opsi: [['', 'Tanpa hijab'], ['ya', 'Berhijab']] })) +
      fld('d.karakter.kulitWanita', 'Warna kulit wanita / anak', { tipe: 'select', lebar: 'setengah', opsi: kulit }) + fld('d.karakter.kulitPria', 'Warna kulit pria', { tipe: 'select', lebar: 'setengah', opsi: kulit }), 'Busana dan aksesorinya mengikuti tema. Bila foto diunggah, foto Anda yang tampil.');
  }
  // ---------- Lagu Kami: link YouTube / Spotify, diputar lewat pemutar resminya ----------
  const maksLagu = () => { const v = fitur().lagu_kami; return v === undefined || v === '' ? 3 : Math.max(0, Math.min(5, +v || 0)); };
  function cekLagu(u) {
    const l = E.laguLink(u); if (l) return '<span class="ok">✓ ' + (l.jenis === 'yt' ? 'Lagu YouTube dikenali' : 'Spotify dikenali (' + ({ track: 'lagu', album: 'album', playlist: 'playlist', artist: 'artis', episode: 'episode' })[l.tipe] + ')') + '</span>';
    if (!String(u || '').trim()) return '<span class="mut">Belum ada link, jadi lagu ini belum tampil untuk tamu.</span>';
    return '<span class="salah">' + (/spotify\.link|spoti\.fi/i.test(u) ? 'Link pendek Spotify belum bisa dibaca. Buka link-nya, lalu salin alamat yang diawali open.spotify.com.' : 'Link belum dikenali. Tempel link lagu dari YouTube, YouTube Music, atau Spotify.') + '</span>';
  }
  function laguFld() {
    const n = maksLagu(), nm = lini() === 'UNDANGAN' ? 'Lagu Kami' : 'Lagu untuknya';
    if (!n) return '';
    return repeater('d.laguKami', nm + ' (' + n + ' maks.)', (pp, it) => fld(pp + '.judul', 'Judul lagu', { maks: 80, ph: 'Judul — Penyanyi' }) +
      fld(pp + '.url', 'Link YouTube atau Spotify', { tipe: 'url', ph: 'https://youtu.be/… atau https://open.spotify.com/track/…' }) +
      '<p class="lg-cek" data-cek="' + pp + '.url">' + cekLagu(it && it.url) + '</p>' + (bisaEdit() ? '<a class="btn kecil garis lg-cari" data-carilagu="' + pp + '" href="https://www.youtube.com/" target="_blank" rel="noopener">Cari di YouTube</a>' : '') +
      fld(pp + '.cerita', 'Cerita di balik lagunya (opsional)', { tipe: 'textarea', rows: 2, maks: 160, ph: 'Lagu yang menemani perjalanan pertama kami.' }), n,
      'Lagu favorit diputar lewat pemutar resmi YouTube atau Spotify setelah tamu mengetuknya. Di Spotify, tamu yang belum masuk akun biasanya hanya mendengar cuplikan. Untuk musik yang menyala otomatis, pakai Musik latar.');
  }
  /** Kata-kata siap pakai per penerima dan momen. Ketuk satu untuk mengisi judul dan pesan. */
  let momenKata = '';
  function kataSiapFld() {
    const U = window.TSDUcapan; if (!U) return ''; const u = st.data.untuk || '', m = momenKata || (E.D.kategori.KADO.some(k => k.id === st.boot.proyek.kategori) ? st.boot.proyek.kategori : 'umum');
    return '<div class="kotak"><h3>Kata-kata</h3><p class="mut kecil" style="margin:-6px 0 10px">Pilih untuk siapa, lalu ketuk kalimat yang pas. Hasilnya masih bisa kamu ubah di bawah.</p><div class="chips wrap">' + Object.keys(U.PENERIMA).map(k => '<button type="button" class="chip' + (k === u ? ' aktif' : '') + '" data-kuntuk="' + k + '"' + dis() + '>' + esc(U.PENERIMA[k]) + '</button>').join('') + '</div>' +
      (u ? '<label class="fld" style="margin-top:10px"><span>Momen</span><select data-kmomen>' + E.D.kategori.KADO.map(k => '<option value="' + k.id + '"' + (k.id === m ? ' selected' : '') + '>' + esc(k.nama) + '</option>').join('') + '</select></label><div class="dt-pilihan">' + U.ambil(u, m).map((a, i) => '<button type="button" data-kisi="' + i + '"' + dis() + '><b>' + esc(a[0]) + '</b><small>' + esc(a[1]) + '</small></button>').join('') + '</div>' : '') + '</div>';
  }
  document.addEventListener('click', e => {
    const b = e.target.closest && e.target.closest('[data-kuntuk],[data-kisi],[data-kcontoh],[data-ktempel],[data-kpng]'); if (!b || !L.contains(b) || b.disabled) return; const U = window.TSDUcapan;
    if (b.dataset.kuntuk) { st.data.untuk = b.dataset.kuntuk; gambarForm(); tandaiKotor(); }
    else if (b.dataset.kisi) { const s = L.querySelector('[data-kmomen]'), a = U.ambil(st.data.untuk, s ? s.value : 'umum')[+b.dataset.kisi]; st.data.judul = a[0]; st.data.pesan = a[1]; gambarForm(); tandaiKotor(); T.toast('Kata-kata dipasang. Silakan ubah sesukamu.', 'ok'); }
    else if (b.hasAttribute('data-kcontoh')) { const c = window.TSDBulan.contoh(st.data.tujuan, +st.data.tahun); Object.assign(st.data, { agenda: c.agenda, target: c.target.join('\n'), kebiasaan: c.kebiasaan.join('\n'), tabungan: c.tabungan }); gambarForm(); tandaiKotor(); }
    else if (b.hasAttribute('data-ktempel')) tempelAgenda();
    else if (b.hasAttribute('data-kpng')) U.buka({ T, kode: st.boot.proyek.kode, data: st.data, berkas: st.boot.proyek.slug });
  });
  document.addEventListener('change', e => { if (e.target.matches && e.target.matches('[data-kmomen]')) { momenKata = e.target.value; gambarForm(); } if (e.target.dataset && e.target.dataset.p === 'd.tujuan' && isKb()) gambarForm(); });
  /** Tempel banyak tanggal sekaligus: "14/02/2027 Ulang tahun Ibu" atau "14 Feb Ulang tahun Ibu". */
  async function tempelAgenda() {
    const BL = { jan: 1, feb: 2, mar: 3, apr: 4, mei: 5, may: 5, jun: 6, jul: 7, agu: 8, agt: 8, aug: 8, sep: 9, okt: 10, oct: 10, nov: 11, des: 12, dec: 12 }, th = +st.data.tahun || 2027, p2 = n => String(n).padStart(2, '0');
    const urai = x => { let m = x.match(/^\s*(\d{1,2})[\/.-](\d{1,2})(?:[\/.-](\d{2,4}))?[\s,:;-]+(.+)$/), d, b, y, j; if (m) { d = +m[1]; b = +m[2]; y = m[3]; j = m[4]; } else { m = x.match(/^\s*(\d{1,2})\s+([a-z]{3})[a-z]*\.?(?:\s+(\d{4}))?[\s,:;-]+(.+)$/i); if (!m || !BL[m[2].toLowerCase()]) return null; d = +m[1]; b = BL[m[2].toLowerCase()]; y = m[3]; j = m[4]; } y = y ? (+y < 100 ? 2000 + +y : +y) : th; if (b < 1 || b > 12 || d < 1 || d > new Date(y, b, 0).getDate()) return null; const ul = /\b(ultah|ulang tahun|milad|birthday)\b/i.test(j); return { t: y + '-' + p2(b) + '-' + p2(d), j: j.trim().slice(0, 60), k: ul ? 'ultah' : /\b(rapat|deadline|kantor|kerja)\b/i.test(j) ? 'kerja' : /\b(bayar|gaji|tagihan|cicilan|pajak|spp)\b/i.test(j) ? 'uang' : /\b(ujian|sekolah|rapor|lomba)\b/i.test(j) ? 'sekolah' : /\b(libur|mudik|jalan|wisata)\b/i.test(j) ? 'liburan' : 'lain', c: '', u: ul ? 1 : 0, a: 0 }; };
    let nilai = ''; await T.modal({ judul: 'Tempel banyak tanggal', isi: '<p class="mut kecil">Satu baris satu tanggal. Tahun boleh dikosongkan.</p><textarea class="inp" id="tp-ag" rows="9" placeholder="14/02 Ulang tahun Ibu&#10;5 Mar Bayar pajak motor&#10;20/03/2027 Mudik ke Solo"></textarea><p class="mut kecil" id="tp-hsl"></p>', tombol: [{ teks: 'Tambahkan', kelas: 'utama', aksi: () => { nilai = document.getElementById('tp-ag').value; } }], onBuka: m => { m.querySelector('#tp-ag').oninput = e => { const b = e.target.value.split('\n').filter(x => x.trim()), n = b.filter(urai).length; m.querySelector('#tp-hsl').textContent = b.length ? n + ' dari ' + b.length + ' baris terbaca.' : ''; }; } });
    const A = nilai.split('\n').map(urai).filter(Boolean); if (!A.length) return; st.data.agenda = (st.data.agenda || []).concat(A).sort((a, b) => a.t < b.t ? -1 : 1).slice(0, 150); gambarForm(); tandaiKotor(); T.toast(A.length + ' tanggal ditambahkan.', 'ok');
  }
  function formBulanan() {
    siapkanBulanan(); const B = window.TSDBulan, D = st.data, org = [[0, 'Semua']].concat((D.anggota || []).map((a, i) => [i + 1, a.n || 'Anggota ' + (i + 1)])), jn = Object.keys(B.JENIS).map(k => [k, B.JENIS[k].join(' ')]), kosong = !(D.agenda || []).length && !String(D.target || '').trim(), th = new Date().getFullYear();
    return (kosong && bisaEdit() ? '<div class="info-box">' + T.ikon('info') + '<span style="flex:1">Masih kosong. Mulai dari contoh, lalu ganti isinya.</span><button type="button" class="btn kecil utama" data-kcontoh>Isi contoh</button></div>' : '') +
      kotak('Kalender', fld('d.judul', 'Judul', { lebar: 'setengah', maks: 80 }) + fld('d.penerima', 'Milik siapa', { lebar: 'setengah', maks: 60, ph: 'Keluarga Pratama' }) + fld('d.tujuan', 'Tujuan', { tipe: 'select', lebar: 'setengah', opsi: Object.keys(B.TUJUAN).map(k => [k, B.TUJUAN[k]]), bantu: 'Mengatur urutan bagian dan kalimat penyemangat tiap bulan.' }) + fld('d.tahun', 'Tahun', { tipe: 'select', num: true, lebar: 'setengah', opsi: [th, th + 1, th + 2].map(y => [y, y]), bantu: +D.tahun === 2027 ? 'Libur nasional dan cuti bersama 2027 sudah terpasang.' : 'Libur resmi terpasang untuk 2027. Tahun lain hanya libur bertanggal tetap.' }) + fld('d.moto', 'Kalimat di bawah kalender (opsional)', { maks: 140, ph: B.MOTO[D.tujuan] ? B.MOTO[D.tujuan][0] : '' })) +
      repeater('d.anggota', 'Anggota (opsional)', pp => fld(pp + '.n', 'Nama', { lebar: 'setengah', maks: 24 }) + fld(pp + '.c', 'Warna penanda', { tipe: 'color', lebar: 'setengah' }), 8, 'Setiap orang punya garis warna sendiri di kalender.') +
      (bisaEdit() ? '<div class="adm-alat" style="margin:4px 0"><button type="button" class="btn kecil garis" data-ktempel>📋 Tempel banyak tanggal sekaligus</button></div>' : '') +
      repeater('d.agenda', 'Tanggal penting (' + (D.agenda || []).length + ')', pp => fld(pp + '.t', 'Tanggal', { tipe: 'date', lebar: 'setengah' }) + fld(pp + '.k', 'Jenis', { tipe: 'select', lebar: 'setengah', opsi: jn }) + fld(pp + '.j', 'Nama acara', { maks: 60, ph: 'Ulang tahun Ibu' }) + fld(pp + '.c', 'Catatan (opsional)', { lebar: 'setengah', maks: 120 }) + ((D.anggota || []).length ? fld(pp + '.a', 'Untuk siapa', { tipe: 'select', num: true, lebar: 'setengah', opsi: org }) : '') + fld(pp + '.u', 'Berulang tiap tahun', { tipe: 'select', num: true, lebar: 'setengah', opsi: [[0, 'Tidak'], [1, 'Ya, setiap tahun']] }), 150) +
      kotak('Target & kebiasaan', fld('d.target', 'Target (satu baris satu target)', { tipe: 'textarea', rows: 6, maks: 4000, ph: '3 | Mudik bertemu Nenek\n6 | Liburan ke pantai\nFoto keluarga', bantu: 'Awali dengan nomor bulan dan garis tegak supaya muncul di bulan itu, contoh: 3 | Mudik. Tanpa nomor, target tampil setiap bulan.' }) + fld('d.kebiasaan', 'Kebiasaan harian (maks. 6 baris)', { tipe: 'textarea', rows: 3, maks: 300, ph: 'Olahraga 20 menit\nMembaca 10 halaman' })) +
      kotak('Tabungan (opsional)', fld('d.tabungan.nama', 'Untuk apa', { maks: 50, ph: 'Liburan ke Jepang' }) + fld('d.tabungan.total', 'Jumlah target (Rp)', { tipe: 'number', num: true, lebar: 'setengah' }) + fld('d.tabungan.setor', 'Setoran per bulan (Rp)', { tipe: 'number', num: true, lebar: 'setengah' }), 'Kosongkan jumlah target bila tidak dipakai. Centang setoran dilakukan di halaman kalender.') + kotak('Musik', musikFld('d.musik'));
  }
  // v4.0: cara membuka, permainan, dan konsep kado (kadoedit40.js)
  let KEd = null; const KE = () => KEd || (window.TSDKadoEdit ? KEd = window.TSDKadoEdit({ st, T, fld, kotak, fotoSatu, fitur, bisaEdit, dis, gambarForm, kotor: tandaiKotor }) : null);
  function formKado() {
    const fi = fitur();
    return kataSiapFld() + kotak(isKu() ? 'Isi kartu' : 'Kado', fld('d.pengirim', 'Dari (pengirim)', { lebar: 'setengah', maks: 60 }) + fld('d.penerima', 'Untuk (penerima)', { lebar: 'setengah', maks: 60, bantu: 'Bisa diganti per orang lewat link ?to=Nama' }) + fld('d.judul', 'Judul', { maks: 80 }) + fld('d.pesan', 'Pesan / ucapan', { tipe: 'textarea', rows: 6, maks: 2000 })) + kataFld() +
      '<div class="kotak">' + fotoBanyak('d.foto', 'Foto', fi.foto || 5) + '</div>' +
      ((fi.video || fi.voice) ? '<div class="kotak"><h3>Video & suara</h3><div class="form-grid">' + (fi.video ? fld('d.video', 'Link video YouTube', { tipe: 'url', ph: 'https://youtu.be/…' }) : '') + (fi.voice ? voiceFld() : '') + '</div></div>' : '<div class="info-box">' + T.ikon('info') + ' Video & voice note tersedia di paket Plus.</div>') +
      kotak('Hadiah di dalam kado', fld('d.voucher.kode', 'Kode voucher / hadiah', { lebar: 'setengah', maks: 60, ph: 'KOPI-7H2Q' }) + fld('d.voucher.ket', 'Keterangan', { lebar: 'setengah', maks: 200, ph: 'Voucher kopi favoritmu' }) + fld('d.tautan.label', 'Label tombol tautan', { lebar: 'setengah', maks: 60, ph: 'Buka hadiah' }) + fld('d.tautan.url', 'Tautan (opsional)', { tipe: 'url', lebar: 'setengah', ph: 'https://…' }), 'Untuk angpao, tulis nominal & info e-wallet di pesan. Aplikasi tidak memindahkan uang.') +
      (KE() ? KE().form() : '') + laguFld() + kotak('Waktu, musik, dan balasan', (fi.jadwal === false ? '' : fld('d.jadwal', 'Jadwal buka (WIB)', { tipe: 'datetime-local', lebar: 'setengah', bantu: 'Kosongkan bila bisa langsung dibuka. Dijaga jam server.' })) +
        musikFld('d.musik') + fld('d.tampilBalas', 'Penerima boleh membalas', { tipe: 'switch', lebar: 'setengah' })) + (isKu() ? '<div class="kotak"><h3>Gambar siap kirim</h3><p class="mut kecil" style="margin:-6px 0 10px">Bagian depan dan isi kartu dalam bentuk PNG untuk WhatsApp, feed, dan Story.</p><button type="button" class="btn" data-kpng>' + T.ikon('image', 16) + ' Unduh gambar kartu</button></div>' : '');
  }
  function voiceFld() {
    const v = st.data.voice;
    if (v) return '<div class="fld setengah"><span>Voice note</span><div class="unggah">' + (E.lokal[v] ? '<audio controls src="' + esc(E.lokal[v]) + '" style="max-width:220px"></audio>' : T.badge('Tersimpan', 'ok')) + (bisaEdit() ? '<button class="btn kecil garis" data-hapusvoice>Hapus</button>' : '') + '</div></div>';
    return '<div class="fld setengah"><span>Voice note</span><div class="unggah">' + (bisaUnggah() ? '<button class="btn kecil" data-rekam>' + T.ikon('mic', 16) + ' Rekam</button><button class="btn kecil garis" data-unggahvoice>' + T.ikon('upload', 16) + ' Unggah</button>' : '') + '</div><small>Maks 60 detik / ±2 MB.</small></div>';
  }
  function formKalender() {
    const maks = fitur().maks_amplop || 7, jml = [7, 14, 25, 30].filter(n => n <= maks).map(n => [n, n + ' amplop']);
    const mode = st.data.mode;
    return kotak('Layar pembuka', fld('d.pengirim', 'Dari', { lebar: 'setengah', maks: 60 }) + fld('d.penerima', 'Untuk', { lebar: 'setengah', maks: 60 }) + fld('d.judul', 'Judul', { maks: 80 }) + fld('d.sub', 'Kalimat ajakan', { tipe: 'textarea', rows: 2, maks: 200 }) + fld('d.loading', 'Teks saat memuat', { lebar: 'setengah', maks: 80, ph: 'Menghubungkan sinyal rindu…' }) + '<div class="setengah">' + fotoSatu('d.foto', 'Foto pembuka') + '</div>') +
      kotak('Aturan main', fld('d.jumlah', 'Jumlah amplop', { tipe: 'select', opsi: jml, num: true, lebar: 'setengah' }) + fld('d.mode', 'Cara membuka', { tipe: 'select', opsi: [['harian', 'Harian (1 hari 1 amplop)'], ['bebas', 'Bebas (semua langsung)'], ['hariH', 'Sekaligus di hari H']], lebar: 'setengah' }) +
        (mode === 'harian' ? fld('d.mulai', 'Tanggal amplop pertama', { tipe: 'date', lebar: 'setengah', bantu: 'Amplop ke-n terbuka hari ke-n (jam server WIB).' }) : '') + (mode === 'hariH' ? fld('d.hariH', 'Tanggal hari H', { tipe: 'date', lebar: 'setengah' }) : '') +
        musikFld('d.musik') + fld('d.penutup', 'Kalimat penutup', { tipe: 'textarea', rows: 2, maks: 300 })) + laguFld() +
      '<div class="info-box">' + T.ikon('envelope') + '<span>Isi hadiah tiap amplop di tab <b>Amplop</b>.</span></div>';
  }

  // ---------- Event form (delegasi) ----------
  const pratinjau = T.debounce(() => { if (st.ctrl) st.ctrl.update(st.data, { kalender: st.kal }); const n = $('#ed-nama'); if (n) n.textContent = judulProyek(); }, 250);
  const autoSimpan = T.debounce(() => simpan(false), 8000);
  function tandaiKotor() { st.dirty = true; setStatus('kotor', 'Belum disimpan'); autoSimpan(); pratinjau(); }
  document.addEventListener('input', e => {
    const el = e.target;
    if (!el.dataset || !el.dataset.p || !L.contains(el)) return;
    let v = el.dataset.bool ? el.checked : el.value;
    if (el.dataset.num) v = Number(v);
    setPath(root(), el.dataset.p, v); if (KEd && /^d\.kunci\./.test(el.dataset.p)) KEd.ketik();
    if (/laguKami\.\d+\.url$/.test(el.dataset.p)) { const c = L.querySelector('[data-cek="' + el.dataset.p + '"]'); if (c) c.innerHTML = cekLagu(v); }
    tandaiKotor();
  });
  document.addEventListener('pointerdown', e => { const a = e.target.closest && e.target.closest('[data-carilagu]'); if (a) { const x = getPath(root(), a.dataset.carilagu) || {}; a.href = x.judul ? 'https://www.youtube.com/results?search_query=' + encodeURIComponent(x.judul) : 'https://www.youtube.com/'; } }, true);
  document.addEventListener('change', e => {
    const el = e.target;
    if (KEd && L.contains(el) && KEd.ubah(e)) return;
    if (el.dataset && el.dataset.bool && L.contains(el)) { setPath(root(), el.dataset.p, el.checked); tandaiKotor(); }
    if (el.dataset && el.dataset.musik) {
      const inp = el.parentElement.querySelector('input[type=url]');
      if (el.value === '__url') { inp.hidden = false; inp.focus(); return; }
      if (el.value === '__file') { if (!/drive\.google\.com\/uc\?/.test(getPath(root(), el.dataset.musik) || '')) pilihMusik(el.dataset.musik); return; }
      inp.hidden = true; inp.value = ''; st.data.musikJudul = ''; setPath(root(), el.dataset.musik, el.value); tandaiKotor();
    }
    if (el.dataset && (el.dataset.p === 'd.mode' || el.dataset.p === 'd.jumlah')) { sesuaikanKal(); gambarForm(); }
  });
  document.addEventListener('click', async e => {
    if (KEd && L.contains(e.target) && KEd.klik(e)) return;
    const t = e.target.closest('[data-tambah],[data-hapus],[data-unggah],[data-hapusfoto],[data-rekam],[data-unggahvoice],[data-hapusvoice],[data-gantimusik],[data-isicontoh],[data-daftarlagu],[data-p-musik]');
    if (!t || !L.contains(t)) return;
    e.preventDefault();
    if (t.dataset.tambah) { const arr = getPath(root(), t.dataset.tambah) || []; arr.push(BARU[t.dataset.tambah]()); setPath(root(), t.dataset.tambah, arr); gambarForm(); tandaiKotor(); return; }
    if (t.dataset.hapus) { if (!await T.konfirmasi('Hapus bagian ini?')) return; getPath(root(), t.dataset.hapus).splice(+t.dataset.i, 1); gambarForm(); tandaiKotor(); return; }
    if (t.dataset.hapusfoto) { const i = +t.dataset.i; if (i < 0) setPath(root(), t.dataset.hapusfoto, ''); else getPath(root(), t.dataset.hapusfoto).splice(i, 1); rerenderSetelahFoto(); tandaiKotor(); return; }
    if (t.hasAttribute('data-isicontoh')) { Object.assign(st.data, E.contohAcara(st.boot.proyek.kategori)); st.data.kuota.wa = ''; gambarForm(); tandaiKotor(); return; }
    if (t.dataset.daftarlagu) return daftarLagu(t.dataset.daftarlagu);
    if (t.dataset.pMusik) return pakaiLagu(t.dataset.pMusik, t.dataset.pakailagu);
    if (t.dataset.gantimusik) return pilihMusik(t.dataset.gantimusik);
    if (t.dataset.unggah !== undefined) return pilihFoto(t.dataset.unggah, t.dataset.mode, +t.dataset.maks || 1);
    if (t.hasAttribute('data-hapusvoice')) { st.data.voice = ''; gambarForm(); tandaiKotor(); return; }
    if (t.hasAttribute('data-unggahvoice')) return pilihAudio();
    if (t.hasAttribute('data-rekam')) return rekamSuara(t);
  });
  function rerenderSetelahFoto() { if (st.tab === 'amplop') tabAmplop($('#ed-isi')); else gambarForm(); pratinjau(); }

  // ---------- Unggah foto (optimistic) ----------
  function pilihFoto(path, mode, maks) {
    const inp = document.createElement('input');
    inp.type = 'file'; inp.accept = 'image/*'; if (mode === 'banyak') inp.multiple = true;
    inp.onchange = async () => {
      let files = Array.from(inp.files || []);
      if (mode === 'banyak') { const ada = (getPath(root(), path) || []).length; files = files.slice(0, Math.max(maks - ada, 0)); if (!files.length) return T.toast('Batas foto paket sudah tercapai.', 'err'); }
      for (const f of files.slice(0, mode === 'banyak' ? 20 : 1)) unggahSatu(path, mode, f);
    };
    inp.click();
  }
  async function unggahSatu(path, mode, file) {
    let k;
    try { k = await T.kompresGambar(file, 1600, .82); } catch (e) { return T.toast(e.message, 'err'); }
    const tmp = 'tmp_' + Date.now().toString(36) + Math.random().toString(36).slice(2, 6);
    E.lokal[tmp] = k.dataUrl;
    if (mode === 'banyak') { const arr = getPath(root(), path) || []; arr.push(tmp); setPath(root(), path, arr); } else setPath(root(), path, tmp);
    st.upload++; rerenderSetelahFoto(); setStatus('simpan', 'Mengunggah foto…');
    const r = await T.api('klien.upload', { jenis: 'foto', b64: k.b64, mime: k.mime }, { tulis: true, timeout: 120000 });
    st.upload--;
    if (r.success) { E.lokal[r.data.id] = k.dataUrl; gantiId(root(), tmp, r.data.id); tandaiKotor(); }
    else { T.toast(r.message, 'err'); gantiId(root(), tmp, ''); const arr = getPath(root(), path); if (Array.isArray(arr)) setPath(root(), path, arr.filter(Boolean)); }
    rerenderSetelahFoto();
  }
  function pilihAudio() {
    const inp = document.createElement('input'); inp.type = 'file'; inp.accept = 'audio/*';
    inp.onchange = async () => { const f = inp.files[0]; if (!f) return; if (f.size > 2.2e6) return T.toast('File maks ±2 MB.', 'err'); const b = await T.fileB64(f); kirimAudio(b.b64, b.mime || 'audio/mpeg', b.dataUrl); };
    inp.click();
  }
  async function rekamSuara(btn) {
    if (!navigator.mediaDevices || !window.MediaRecorder) return T.toast('Browser ini belum mendukung rekam suara. Gunakan Unggah.', 'err');
    let stream;
    try { stream = await navigator.mediaDevices.getUserMedia({ audio: true }); } catch (e) { return T.toast('Izin mikrofon ditolak.', 'err'); }
    const mime = ['audio/webm', 'audio/mp4', 'audio/ogg'].find(m => MediaRecorder.isTypeSupported(m)) || '';
    const rec = new MediaRecorder(stream, mime ? { mimeType: mime, audioBitsPerSecond: 48000 } : {}), potong = [];
    rec.ondataavailable = ev => potong.push(ev.data);
    rec.onstop = async () => {
      stream.getTracks().forEach(x => x.stop());
      const blob = new Blob(potong, { type: rec.mimeType || 'audio/webm' });
      if (blob.size > 2.2e6) return T.toast('Rekaman terlalu besar. Persingkat.', 'err');
      const b = await T.fileB64(blob); kirimAudio(b.b64, (rec.mimeType || 'audio/webm').split(';')[0], b.dataUrl);
    };
    rec.start();
    let s = 60; btn.innerHTML = '⏺ Berhenti (' + s + ')'; btn.classList.add('bahaya');
    const tm = setInterval(() => { s--; btn.innerHTML = '⏺ Berhenti (' + s + ')'; if (s <= 0) stop(); }, 1000);
    function stop() { clearInterval(tm); if (rec.state !== 'inactive') rec.stop(); }
    btn.onclick = ev => { ev.stopPropagation(); stop(); };
  }
  async function kirimAudio(b64, mime, dataUrl) {
    st.upload++; setStatus('simpan', 'Mengunggah suara…');
    const r = await T.api('klien.upload', { jenis: 'audio', b64, mime }, { tulis: true, timeout: 120000 });
    st.upload--;
    if (!r.success) return T.toast(r.message, 'err');
    E.lokal[r.data.id] = dataUrl; st.data.voice = r.data.id; gambarForm(); tandaiKotor();
  }

  // ---------- Simpan ----------
  async function simpan(paksa) {
    if (!bisaEdit()) return paksa && T.toast(rev().terkunci ? 'Undangan terkunci. Tekan "Buka revisi" untuk mengubah isi.' : 'Masa edit sudah berakhir.', 'err');
    if (st.upload > 0) { setStatus('simpan', 'Menunggu unggahan…'); setTimeout(() => simpan(paksa), 1500); return; }
    if (!st.dirty && !paksa) return;
    if (st.menyimpan) { st.antre = true; return; }
    st.menyimpan = true; setStatus('simpan', 'Menyimpan…');
    const snap = JSON.stringify([st.data, st.kal]);
    const body = { data: st.data };
    if (lini() === 'KALENDER' && !isKb()) body.kalender = st.kal;
    const r = ADMIN ? await T.api('proyek.simpan', Object.assign({ id: ADMIN_ID }, body), { tulis: true }) : await T.api('klien.simpan', body, { tulis: true });
    st.menyimpan = false;
    if (r.success) {
      if (JSON.stringify([st.data, st.kal]) === snap) { st.dirty = false; setStatus('ok', 'Tersimpan ' + jam()); }
      const srv = r.data && r.data.data;
      if (lini() === 'KADO' && srv && srv.kunci && KE() && !st.dirty && KE().gabung(srv.kunci) && st.tab === 'isi' && !(document.activeElement && L.contains(document.activeElement) && /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName))) gambarForm();
      if (!ADMIN) T.ls.set('bootKlien', Object.assign({}, st.boot, { data: st.data, kalender: st.kal }));
      if (paksa) T.toast('Tersimpan.', 'ok');
    } else {
      setStatus('kotor', 'Gagal menyimpan'); T.toast(r.message, 'err');
      // Jendela revisi 24 jam habis saat mengedit: muat ulang status agar editor terkunci dengan benar
      if (!ADMIN && r.code === 'TERKUNCI') { const b = await T.api('klien.boot', {}); if (b.success) { st.boot.proyek = b.data.proyek; renderEditor(true); } }
    }
    if (st.antre) { st.antre = false; simpan(false); }
  }
  document.addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 's') { e.preventDefault(); simpan(true); } });
  window.addEventListener('beforeunload', e => { if (st.dirty || st.upload) { e.preventDefault(); e.returnValue = ''; } });
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'hidden' && st.dirty) simpan(false); });

  // ---------- Kalender: amplop ----------
  function sesuaikanKal() {
    if (!st.kal) st.kal = [];
    const n = Number(st.data.jumlah) || 7;
    for (let i = st.kal.length; i < n; i++) st.kal.push({ no: i + 1, judul: 'Hadiah ke-' + (i + 1), kategori: 'pesan', deskripsi: '', pesan: '', media: '', kode: 'V-' + (i + 1) });
    st.kal.forEach((x, i) => { x.no = i + 1; });
  }
  async function tabAmplop(box) {
    sesuaikanKal();
    const n = Number(st.data.jumlah) || 7;
    if (!ADMIN && !st.stat) T.api('klien.stat').then(r => { if (r.success) { st.stat = r.data; if (st.tab === 'amplop') tabAmplop($('#ed-isi')); } });
    const klaim = {}; ((st.stat && st.stat.klaim) || []).forEach(k => { klaim[k.no] = k; });
    box.innerHTML = '<div class="ed-badan" style="max-width:900px"><div class="adm-alat"><b style="flex:1">' + n + ' amplop</b>' + (bisaEdit() ? '<button class="btn kecil garis" id="isi-contoh">' + T.ikon('sparkle', 16) + ' Isi contoh</button>' : '') + '</div>' +
      st.kal.slice(0, n).map((x, i) => {
        const k = klaim[x.no] || {}, pp = 'k.' + i;
        return '<div class="kotak"><div style="display:flex;align-items:center;gap:10px;margin-bottom:10px"><span class="badge info">Amplop ' + String(x.no).padStart(2, '0') + '</span>' +
          (k.diklaim ? T.badge('Diklaim ' + T.tgl(k.diklaim, true), 'ok') : k.dibuka ? T.badge('Dibuka', 'info') : T.badge('Belum dibuka', 'mut')) + (k.ditepati ? T.badge('Sudah ditepati', 'ok') : '') +
          (k.diklaim && !ADMIN ? '<button class="btn kecil ' + (k.ditepati ? 'garis' : 'ok') + '" data-tepati="' + x.no + '" data-batal="' + (k.ditepati ? 1 : 0) + '" style="margin-left:auto">' + (k.ditepati ? 'Batalkan tanda' : 'Tandai ditepati') + '</button>' : '') + '</div>' +
          '<div class="form-grid">' + fld(pp + '.judul', 'Nama hadiah', { lebar: 'setengah', maks: 80 }) + fld(pp + '.kategori', 'Jenis', { tipe: 'select', opsi: KATEGORI_KAL, lebar: 'setengah' }) + fld(pp + '.deskripsi', 'Deskripsi singkat', { lebar: 'setengah', maks: 300 }) + fld(pp + '.kode', 'Kode klaim', { lebar: 'setengah', maks: 30 }) + fld(pp + '.pesan', 'Pesan / doa', { tipe: 'textarea', rows: 2, maks: 600 }) + fotoSatu(pp + '.media', 'Foto (opsional)') + '</div></div>';
      }).join('') + '</div>';
    const ic = $('#isi-contoh');
    if (ic) ic.onclick = async () => { if (!await T.konfirmasi('Isi semua amplop dengan contoh? Isi yang ada akan ditimpa.')) return; const c = E.contohKalender(n, st.boot.proyek.kategori); st.kal = c.map((x, i) => Object.assign({}, x, { media: (st.kal[i] || {}).media || '' })); tabAmplop(box); tandaiKotor(); };
    $$('[data-tepati]', box).forEach(b => { b.onclick = async () => { const r = await T.api('klien.kalender.tepati', { no: +b.dataset.tepati, batal: b.dataset.batal === '1' }, { tulis: true }); if (T.hasil(r)) { st.stat = null; tabAmplop(box); } }; });
  }

  // ---------- Tamu ----------
  function linkTamu(nama) { return st.boot.linkPublik + (st.boot.linkPublik.indexOf('?') > -1 ? '&' : '?') + 'to=' + encodeURIComponent(nama); }
  function pesanTamu(nama) { return (st.data.pesanWa || 'Kepada Yth. {nama}\n\nKami mengundang Anda. Info lengkap:\n{link}').replace(/\{nama\}/g, nama).replace(/\{link\}/g, linkTamu(nama)); }
  async function tabTamu(box) {
    if (!st.tamu) st.tamu = st.boot.tamu || [];
    const lim = fitur().tamu === 0 ? 3000 : (fitur().tamu || 300);
    const hadirN = st.tamu.filter(t => t.hadir), orang = hadirN.reduce((s, t) => s + Math.max(1, t.jumlahHadir || 1), 0);
    box.innerHTML = '<div class="ed-badan" style="max-width:960px">' +
      (fitur().checkin === false ? '<div class="kotak kotak-checkin"><h3>📲 Check-in tamu di lokasi</h3><p class="mut kecil">QR check-in tamu dan layar sapa tersedia di paket <b>Lifetime</b>. Hubungi admin untuk upgrade paket.</p></div>' :
      '<div class="kotak kotak-checkin"><h3>📲 Check-in tamu di lokasi</h3><p class="mut kecil" style="margin:-6px 0 10px">Setiap tamu punya kode QR di link undangannya. Bagikan <b>link petugas</b> ke penerima tamu (cukup HP, tanpa login) dan buka <b>layar sapa</b> di TV/proyektor: nama tamu muncul saat mereka tiba.</p>' +
      '<div class="metrik-grid kecil3"><div class="metrik biru"><small>Sudah hadir</small><b>' + hadirN.length + ' / ' + st.tamu.length + '</b></div><div class="metrik"><small>Jumlah orang</small><b>' + orang + '</b></div></div>' +
      '<div class="adm-alat" style="margin-top:10px"><button class="btn utama kecil" id="ptg-buat"' + disT() + '>' + T.ikon('link', 16) + ' Buat link petugas & layar sapa</button><button class="btn kecil garis" id="ptg-segar">' + T.ikon('refresh', 16) + ' Segarkan kehadiran</button></div><div id="ptg-hasil"></div></div>') +
      '<div class="kotak"><h3>Tambah tamu</h3><p class="mut kecil" style="margin:-6px 0 10px">Satu nama per baris. Tambahkan nomor WA setelah tanda strip bila ingin kirim langsung: <code>Budi Santoso - 0812xxxx</code></p>' +
      '<textarea class="inp" id="tamu-teks" rows="4" placeholder="Budi Santoso - 081234567890\nKeluarga Pak RT"></textarea><div class="adm-alat" style="margin-top:10px"><button class="btn utama" id="tamu-tambah">' + T.ikon('plus', 16) + ' Tambahkan</button><label class="btn garis">' + T.ikon('upload', 16) + ' Impor CSV<input type="file" accept=".csv,text/csv" id="tamu-csv" hidden></label><span class="mut kecil">Kolom CSV: nama, wa, grup · Batas paket: ' + lim.toLocaleString('id-ID') + ' tamu</span></div></div>' +
      '<div class="kotak"><div class="adm-alat"><label class="cari"><span class="ik">' + T.ikon('search', 18) + '</span><input id="tamu-cari" placeholder="Cari tamu…" value="' + esc(st.cari) + '"></label><b id="tamu-jml"></b><button class="btn kecil garis" id="tamu-salin">' + T.ikon('copy', 16) + ' Salin semua link</button><button class="btn kecil garis" id="tamu-csv-unduh">' + T.ikon('download', 16) + ' CSV</button><button class="btn kecil bahaya" id="tamu-hapus" hidden>' + T.ikon('trash', 16) + ' Hapus terpilih</button></div><div id="tamu-list"></div></div></div>';
    const gambar = () => {
      const q = st.cari.toLowerCase(), list = st.tamu.filter(t => !q || t.nama.toLowerCase().indexOf(q) > -1);
      $('#tamu-jml').textContent = st.tamu.length + ' tamu';
      $('#tamu-list').innerHTML = list.length ? list.map(t => '<div class="tamu-baris"><input type="checkbox" class="pilih" value="' + esc(t.id) + '" aria-label="Pilih ' + esc(t.nama) + '"><b>' + esc(t.nama) + '</b>' + (t.kode ? '<code class="kode-tamu" title="Kode check-in">' + esc(t.kode) + '</code>' : '') + (t.hadir ? T.badge('Hadir ' + String(t.hadir).slice(11, 16) + (t.jumlahHadir > 1 ? ' · ' + t.jumlahHadir + ' org' : ''), 'ok') : t.dibuka ? T.badge(t.dibuka + 'x dibuka', 'info') : T.badge('Belum dibuka', 'mut')) +
        '<button class="ikon-btn" data-salintamu="' + esc(t.nama) + '" aria-label="Salin link">' + T.ikon('link', 18) + '</button><a class="ikon-btn" style="color:#16A34A" href="' + (t.wa ? T.waLink(t.wa, pesanTamu(t.nama)) : T.waBagikan(pesanTamu(t.nama))) + '" target="_blank" rel="noopener" aria-label="Kirim WhatsApp">' + T.ikon('wa', 18) + '</a></div>').join('') : '<div class="kosong-box">' + T.ikon('users') + '<p>Belum ada tamu. Tambahkan di atas.</p></div>';
      $$('[data-salintamu]').forEach(b => { b.onclick = () => T.salin(linkTamu(b.dataset.salintamu), 'Link untuk ' + b.dataset.salintamu + ' disalin'); });
      $$('#tamu-list .pilih').forEach(c => { c.onchange = () => { $('#tamu-hapus').hidden = !T.pilihan($('#tamu-list')).length; }; });
    };
    gambar();
    $('#tamu-cari').oninput = T.debounce(e => { st.cari = e.target.value; gambar(); }, 200);
    if ($('#ptg-buat')) $('#ptg-buat').onclick = async () => {
      if (!await T.konfirmasi('Buat link petugas baru? Link petugas sebelumnya otomatis tidak berlaku.')) return;
      const r = await T.api('klien.petugas', {}, { tulis: true, sesudah: [['klien.boot', {}]] });
      if (!T.hasil(r)) return;
      if (r.sesudah && r.sesudah[0] && r.sesudah[0].success) { st.tamu = r.sesudah[0].data.tamu || st.tamu; st.boot.tamu = st.tamu; gambar(); }
      $('#ptg-hasil').innerHTML = '<div class="link-petugas"><label class="fld"><span>Link petugas penerima tamu (scan QR / cari nama)</span><input class="inp" readonly id="ptg-link" value="' + esc(r.data.checkin) + '"></label><div class="adm-alat"><button class="btn kecil" data-salinlink="' + esc(r.data.checkin) + '">' + T.ikon('copy', 16) + ' Salin</button><a class="btn kecil garis" target="_blank" rel="noopener" href="' + esc(r.data.checkin) + '">Buka</a><a class="btn kecil" style="color:#16A34A" target="_blank" rel="noopener" href="' + T.waBagikan('Link penerima tamu ' + (st.data.judul || '') + ':\n' + r.data.checkin) + '">' + T.ikon('wa', 16) + ' Kirim</a></div>' +
        '<label class="fld" style="margin-top:10px"><span>Layar sapa (buka di laptop/TV, layar penuh)</span><input class="inp" readonly id="ptg-sapa" value="' + esc(r.data.sapa) + '"></label><div class="adm-alat"><button class="btn kecil" data-salinlink="' + esc(r.data.sapa) + '">' + T.ikon('copy', 16) + ' Salin</button><a class="btn kecil garis" target="_blank" rel="noopener" href="' + esc(r.data.sapa) + '">Buka</a></div><p class="mut kecil">Simpan link ini. Siapa pun yang memegang link petugas bisa mencatat kehadiran.</p></div>';
      $$('[data-salinlink]').forEach(b => { b.onclick = () => T.salin(b.dataset.salinlink, 'Link disalin'); });
    };
    if ($('#ptg-segar')) $('#ptg-segar').onclick = async () => { const r = await T.api('klien.boot', {}, { segar: true }); if (r.success) { st.tamu = r.data.tamu || []; st.boot.tamu = st.tamu; tabTamu(box); } };
    const kirim = async rows => {
      if (!rows.length) return T.toast('Tidak ada nama untuk ditambahkan.', 'err');
      const r = await T.api('klien.tamu.simpan', { tamu: rows }, { tulis: true });
      if (T.hasil(r)) { st.tamu = r.data.tamu; st.boot.tamu = st.tamu; $('#tamu-teks').value = ''; gambar(); }
    };
    $('#tamu-tambah').onclick = () => kirim($('#tamu-teks').value.split('\n').map(x => x.trim()).filter(Boolean).map(x => { const m = x.split(/\s+-\s+/); return { nama: m[0], wa: m[1] && T.hpValid(m[1]) ? m[1] : '' }; }));
    $('#tamu-csv').onchange = async e => { const f = e.target.files[0]; if (!f) return; const rows = T.parseCsv(await f.text()); kirim(rows.map(o => ({ nama: o.nama || o.Nama || o.name || Object.values(o)[0], wa: o.wa || o.WA || o.whatsapp || o.hp || '', grup: o.grup || o.group || '' })).filter(x => x.nama)); };
    $('#tamu-salin').onclick = () => T.salin(st.tamu.map(t => t.nama + ': ' + linkTamu(t.nama)).join('\n'), 'Semua link tamu disalin');
    $('#tamu-csv-unduh').onclick = () => T.unduhTeks('tamu.csv', T.csv(st.tamu.map(t => Object.assign({ link: linkTamu(t.nama) }, t)), [{ k: 'nama', label: 'nama' }, { k: 'wa', label: 'wa' }, { k: 'grup', label: 'grup' }, { k: 'kode', label: 'kode_checkin' }, { k: 'hadir', label: 'hadir_pada' }, { k: 'dibuka', label: 'dibuka' }, { k: 'link', label: 'link' }]));
    $('#tamu-hapus').onclick = async () => {
      const ids = T.pilihan($('#tamu-list'));
      if (!ids.length || !await T.konfirmasi('Hapus ' + ids.length + ' tamu terpilih?', { bahaya: true, ya: 'Hapus' })) return;
      const r = await T.api('klien.tamu.hapus', { ids }, { tulis: true });
      if (T.hasil(r)) { st.tamu = r.data.tamu; st.boot.tamu = st.tamu; gambar(); $('#tamu-hapus').hidden = true; }
    };
  }

  // ---------- Ucapan / RSVP ----------
  async function tabUcapan(box) {
    box.innerHTML = '<div class="ed-badan" style="max-width:900px">' + T.skeleton(3, 'kartu') + '</div>';
    const r = await T.api('klien.rsvp.list');
    if (!r.success) { box.innerHTML = '<div class="ed-badan"><div class="info-box err">' + esc(r.message) + '</div></div>'; return; }
    const l = r.data, hadir = l.filter(x => x.hadir === 'YA');
    box.innerHTML = '<div class="ed-badan" style="max-width:900px"><div class="metrik-grid"><div class="metrik biru"><small>Akan hadir</small><b>' + hadir.reduce((s, x) => s + (x.jumlah || 1), 0) + ' orang</b></div><div class="metrik"><small>Konfirmasi hadir</small><b>' + hadir.length + '</b></div><div class="metrik"><small>Tidak hadir</small><b>' + l.filter(x => x.hadir === 'TIDAK').length + '</b></div><div class="metrik"><small>Ragu</small><b>' + l.filter(x => x.hadir === 'RAGU').length + '</b></div></div>' +
      (function () { const peta = {}; hadir.forEach(x => { if (x.menu) peta[x.menu] = (peta[x.menu] || 0) + (x.jumlah || 1); }); const k = Object.keys(peta); return k.length ? '<div class="kotak" style="margin-top:14px"><h3>🍽 Rekap menu hidangan</h3><div class="chips wrap">' + k.map(m => '<span class="chip">' + esc(m) + ' <b>' + peta[m] + '</b></span>').join('') + '</div></div>' : ''; })() +
      '<div class="kotak" style="margin-top:14px"><div class="adm-alat"><b style="flex:1">' + l.length + ' respons</b><button class="btn kecil garis" id="rsvp-csv">' + T.ikon('download', 16) + ' Unduh CSV</button></div>' +
      (l.length ? l.map(x => '<div class="tamu-baris" style="align-items:flex-start"><div style="flex:1;min-width:0"><b>' + esc(x.nama) + '</b> ' + T.badge({ YA: 'Hadir ' + (x.jumlah || 1), TIDAK: 'Tidak hadir', RAGU: 'Ragu' }[x.hadir] || x.hadir, x.hadir === 'YA' ? 'ok' : 'mut') + (x.menu ? ' ' + T.badge('🍽 ' + x.menu, 'info') : '') + '<p class="mut kecil">' + esc(x.ucapan || '—') + '</p><small class="mut">' + T.tgl(x.waktu, true) + '</small></div>' +
        (x.ucapan ? '<label class="switch-fld" style="padding:6px 10px"><input type="checkbox" data-tampil="' + esc(x.id) + '"' + (x.tampil ? ' checked' : '') + '><span class="switch"></span><span class="kecil">Tampil</span></label>' : '') + '</div>').join('') : '<div class="kosong-box">' + T.ikon('mail') + '<p>Belum ada RSVP. Bagikan undangan ke tamu!</p></div>') + '</div></div>';
    $$('[data-tampil]').forEach(c => { c.onchange = async () => { const x = await T.api('klien.rsvp.tampil', { id: c.dataset.tampil, tampil: c.checked }, { tulis: true }); if (!T.hasil(x)) c.checked = !c.checked; }; });
    $('#rsvp-csv').onclick = () => T.unduhTeks('rsvp.csv', T.csv(l, [{ k: 'nama', label: 'nama' }, { k: 'hadir', label: 'hadir' }, { k: 'jumlah', label: 'jumlah' }, { k: 'menu', label: 'menu' }, { k: 'ucapan', label: 'ucapan' }, { k: 'waktu', label: 'waktu' }]));
  }

  // ---------- Statistik ----------
  async function tabStat(box) {
    box.innerHTML = '<div class="ed-badan" style="max-width:900px">' + T.skeleton(4, 'kartu') + '</div>';
    const r = await T.api('klien.stat');
    if (!r.success) { box.innerHTML = '<div class="ed-badan"><div class="info-box err">' + esc(r.message) + '</div></div>'; return; }
    const s = r.data, p = st.boot.proyek; st.stat = s;
    let isi = '';
    if (s.lini === 'UNDANGAN') isi = '<div class="metrik-grid"><div class="metrik biru"><small>Total tamu</small><b>' + s.tamu + '</b></div><div class="metrik"><small>Sudah membuka</small><b>' + s.dibuka + '</b></div><div class="metrik"><small>Total kunjungan</small><b>' + s.kunjungan + '</b></div><div class="metrik"><small>Akan hadir</small><b>' + s.hadir + ' org</b></div><div class="metrik"><small>Ucapan</small><b>' + s.ucapan + '</b></div></div><p class="mut kecil" style="margin-top:10px">Kunjungan diperbarui setiap jam.</p>';
    else if (s.lini === 'KADO') isi = (s.log || []).length ? '<div class="kotak">' + s.log.map(l => '<div class="tamu-baris" style="align-items:flex-start"><div style="flex:1"><b>' + esc(l.penerima) + '</b> membuka kado ' + T.tgl(l.dibuka, true) + (l.balasan ? '<p class="mut">💌 "' + esc(l.balasan) + '"</p>' : '') + '</div></div>').join('') + '</div>' : '<div class="kosong-box">' + T.ikon('gift') + '<p>Kado belum dibuka. Bagikan linknya!</p></div>';
    else { const k = s.klaim || []; isi = '<div class="metrik-grid"><div class="metrik biru"><small>Amplop dibuka</small><b>' + k.filter(x => x.dibuka).length + '</b></div><div class="metrik"><small>Diklaim</small><b>' + k.filter(x => x.diklaim).length + '</b></div><div class="metrik"><small>Sudah ditepati</small><b>' + k.filter(x => x.ditepati).length + '</b></div></div>'; }
    box.innerHTML = '<div class="ed-badan" style="max-width:900px">' + isi + '<div class="kotak kotak-ulasan" style="margin-top:14px" id="ulasan-box"><h3>⭐ Beri ulasan</h3><div class="skeleton baris"></div></div><div class="kotak" style="margin-top:14px"><h3>Masa aktif</h3><p>Edit sampai <b>' + T.tgl(p.aktifSampai) + '</b> · Tayang sampai <b>' + T.tgl(p.tayangSampai) + '</b></p><p class="mut kecil">Paket: ' + esc(p.paket || '-') + ' · Pesanan ' + esc(p.kodePesanan || '-') + '</p></div></div>';
    muatUlasan();
  }
  async function muatUlasan() {
    const kotakU = $('#ulasan-box'); if (!kotakU) return;
    const r = await T.api('klien.ulasan');
    if (!$('#ulasan-box')) return;
    const u = (r.success && r.data) || {}; let pilih = u.bintang || 0;
    kotakU.innerHTML = '<h3>⭐ ' + (u.bintang ? 'Ulasan Anda' : 'Beri ulasan') + '</h3><p class="mut kecil">' + (u.status === 'TAMPIL' ? 'Ulasan Anda sudah tampil di katalog. Terima kasih!' : u.status === 'MENUNGGU' ? 'Ulasan Anda sedang ditinjau admin sebelum tampil.' : 'Bagaimana pengalaman Anda? Ulasan membantu pembeli lain memilih desain.') + '</p>' +
      '<div class="pilih-bintang" role="radiogroup" aria-label="Nilai">' + [1, 2, 3, 4, 5].map(i => '<button type="button" role="radio" data-b="' + i + '" aria-label="' + i + ' bintang">★</button>').join('') + '</div>' +
      '<label class="fld"><span>Ulasan singkat (opsional)</span><textarea class="inp" id="ul-teks" rows="3" maxlength="500" placeholder="Desainnya cantik, tamu banyak yang memuji…">' + esc(u.ulasan || '') + '</textarea></label>' +
      '<label class="fld"><span>Nama yang ditampilkan</span><input class="inp" id="ul-nama" maxlength="40" value="' + esc(u.nama || '') + '" placeholder="Otomatis disamarkan, mis. Rani L."></label>' +
      '<div class="adm-alat"><button class="btn utama" id="ul-kirim">' + (u.bintang ? 'Perbarui ulasan' : 'Kirim ulasan') + '</button></div>';
    const tandai = () => kotakU.querySelectorAll('[data-b]').forEach(b => { const on = +b.dataset.b <= pilih; b.classList.toggle('on', on); b.setAttribute('aria-checked', String(+b.dataset.b === pilih)); });
    kotakU.querySelectorAll('[data-b]').forEach(b => { b.onclick = () => { pilih = +b.dataset.b; tandai(); }; });
    tandai();
    $('#ul-kirim').onclick = async () => {
      if (!pilih) return T.toast('Pilih jumlah bintang dulu.', 'err');
      const x = await T.api('klien.ulasan.simpan', { bintang: pilih, ulasan: $('#ul-teks').value, nama: $('#ul-nama').value }, { tulis: true });
      if (T.hasil(x)) muatUlasan();
    };
  }

  // ---------- Pengaturan ----------
  function tabAtur(box) {
    const p = st.boot.proyek;
    box.innerHTML = '<div class="ed-badan" style="max-width:900px">' +
      '<div class="kotak"><h3>Template</h3><div style="display:flex;gap:14px;align-items:center;flex-wrap:wrap"><div style="width:110px;border-radius:14px;overflow:hidden;border:1px solid var(--line)">' + E.thumb(p.kode, E.pers(p.lini, st.data, p.kategori)) + '</div><div style="flex:1;min-width:200px"><b>' + esc(E.nama(p.kode)) + '</b><p class="mut kecil">' + esc(p.kode) + '</p>' + (bolehGantiTema() ? '<button class="btn kecil" id="ganti-tpl" style="margin-top:8px">' + T.ikon('grid', 16) + ' Coba di semua desain</button>' : '') + '<p class="mut kecil" style="margin-top:6px">' + (!ADMIN && fitur().ganti_tema ? 'Paket Lifetime: bebas ganti tema kapan pun. ' : '') + 'Isi Anda tetap aman saat ganti template.' + (!ADMIN && !bolehGantiTema() && rev().terkunci ? ' Buka revisi untuk mengganti tema.' : '') + '</p></div></div></div>' +
      (ADMIN ? '' : '<div class="kotak"><h3>Alamat halaman</h3><p class="mut kecil" style="margin:-6px 0 10px">' + esc(st.boot.linkPublik) + '</p><div class="adm-alat"><input class="inp" id="slug" value="' + esc(p.slug) + '" maxlength="40" style="flex:1"><button class="btn" id="simpan-slug"' + dis() + '>Simpan alamat</button></div><small class="mut">Huruf kecil, angka, dan tanda hubung. Link lama tidak berlaku setelah diganti.</small></div>' +
        (p.lini === 'UNDANGAN' ? '<div class="kotak"><h3>Kartu undangan cetak</h3><p class="mut kecil" style="margin-bottom:10px">PDF A5 berisi nama, acara, dan QR code menuju undangan online.</p><button class="btn" id="kartu-pdf">' + T.ikon('download', 16) + ' Unduh kartu PDF</button></div><div class="kotak"><h3>Kartu ucapan &amp; konten medsos</h3><p class="mut kecil" style="margin-bottom:10px">Gambar save the date, terima kasih, ucapan, dan hitung mundur dari desain ini. Ukuran kartu, feed, dan Story.</p><button class="btn" id="poster">' + T.ikon('image', 16) + ' Buat gambar</button></div>' : '') +
        '<div class="kotak"><h3>Keamanan</h3><div class="form-grid"><label class="fld setengah"><span>PIN lama</span><input id="pin-lama" inputmode="numeric" maxlength="6" type="password"></label><label class="fld setengah"><span>PIN baru</span><input id="pin-baru" inputmode="numeric" maxlength="6" type="password"></label></div><div class="adm-alat" style="margin-top:12px"><button class="btn" id="ganti-pin">Ganti PIN</button><button class="btn garis" id="keluar">' + T.ikon('logout', 16) + ' Keluar dari perangkat ini</button></div></div>') + '</div>';
    const g = $('#ganti-tpl'); if (g) g.onclick = pilihTemplate;
    if (ADMIN) return;
    $('#simpan-slug').onclick = async () => { const r = await T.api('klien.slug', { slug: $('#slug').value }, { tulis: true }); if (T.hasil(r)) { st.boot.proyek.slug = r.data.slug; st.boot.linkPublik = r.data.link; tabAtur(box); } };
    $('#ganti-pin').onclick = async () => { const r = await T.api('klien.gantiPin', { lama: $('#pin-lama').value, baru: $('#pin-baru').value }, { tulis: true }); if (T.hasil(r)) { $('#pin-lama').value = ''; $('#pin-baru').value = ''; } };
    $('#keluar').onclick = async () => { if (!await T.konfirmasi('Keluar dari editor di perangkat ini? Anda perlu link + PIN untuk masuk lagi.')) return; T.ls.del('sesiKlien'); T.ls.del('bootKlien'); location.reload(); };
    const ps = $('#poster'); if (ps) ps.onclick = () => window.TSDPoster.buka({ T, kode: p.kode, data: st.data, kategori: p.kategori, berkas: p.slug });
    const kp = $('#kartu-pdf'); if (kp) kp.onclick = () => kartuPdf(kp);
  }
  function muatKatalog(lini) {
    return fetch('catalog/' + lini.toLowerCase() + '.json?t=' + Math.floor(Date.now() / 3600000)).then(r => r.ok ? r.json() : Promise.reject()).then(j => j.items)
      .catch(() => T.api('katalog.list', { lini }).then(r => (r.success ? r.data.items : [])));
  }
  async function pilihTemplate() {
    const p = st.boot.proyek;
    E.muatSemuaFont();
    const items = (await muatKatalog(p.lini)).filter(x => !E.pensiun(x[0]) || x[0] === p.kode), adaKode = new Set(items.map(x => x[0]));
    // Seri buatan tangan selalu lengkap walau katalog belum diterbitkan ulang
    E.kodeKhusus(p.lini).filter(k => !adaKode.has(k)).reverse().forEach(k => items.unshift([k, E.nama(k)]));
    let q = '', warna = '', tema = '', n = 48, ctlCoba = null;
    // Semua thumbnail memakai nama & tanggal milik klien sendiri ("coba di semua desain")
    const prs = E.pers(p.lini, st.data, p.kategori);
    await T.modal({
      judul: 'Coba di semua desain', lebar: 'lebar',
      isi: '<div id="pt-daftar"><p class="mut kecil" style="margin:-4px 0 10px">' + (prs ? 'Semua desain di bawah sudah memakai datamu. Ketuk salah satu untuk melihat pratinjau lengkap sebelum mengganti. Isi undangan tidak berubah.' : 'Ketuk salah satu desain untuk melihat pratinjau lengkap sebelum mengganti. Isi undangan tidak berubah.') + '</p>' +
        '<div class="adm-alat"><label class="cari"><span class="ik">' + T.ikon('search', 18) + '</span><input id="pt-cari" placeholder="Cari…"></label></div>' + '<div class="chips" id="pt-tema"></div>' + '<div class="chips" id="pt-warna"></div><div class="grid-tpl" id="pt-grid"></div><div class="muat-lagi"><button class="btn kecil" id="pt-lagi">Muat lagi</button></div></div>' +
        '<div id="pt-coba" hidden><div class="pt-coba-kepala"><button type="button" class="btn kecil garis" id="pt-kembali">' + T.ikon('kiri', 16) + ' Semua desain</button><div><b id="pt-nama"></b><small class="mut" id="pt-kode"></small></div><button type="button" class="btn utama kecil" id="pt-pakai">Pakai desain ini</button></div>' +
        '<div class="bingkai-hp pt-hp"><div class="layar-hp"><div id="pt-host"></div></div></div></div>',
      onBuka: (m, tutup) => {
        const tags = [...new Set(E.D.palet.map(x => x.tag))];
        $('#pt-warna', m).innerHTML = '<button class="chip aktif" data-w="">Semua</button>' + tags.map(t => '<button class="chip" data-w="' + t + '">' + t + '</button>').join('');
        const tutupCoba = () => { if (ctlCoba) { ctlCoba.destroy(); ctlCoba = null; } $('#pt-coba', m).hidden = true; $('#pt-daftar', m).hidden = false; };
        const coba = kode => {
          $('#pt-daftar', m).hidden = true; $('#pt-coba', m).hidden = false;
          $('#pt-nama', m).textContent = E.nama(kode); $('#pt-kode', m).textContent = ' · ' + kode + (kode === p.kode ? ' · sedang dipakai' : '');
          $('#pt-pakai', m).disabled = kode === p.kode; $('#pt-pakai', m).dataset.kode = kode;
          if (ctlCoba) ctlCoba.destroy();
          ctlCoba = E.mount($('#pt-host', m), { kode, kategori: p.kategori, mode: 'preview', data: st.data, branding: st.boot.branding, kalender: st.kal, rsvp: [] });
          $('#pt-coba', m).scrollIntoView({ block: 'start' });
        };
        $('#pt-kembali', m).onclick = tutupCoba;
        $('#pt-pakai', m).onclick = async () => {
          const kode = $('#pt-pakai', m).dataset.kode;
          if (!kode || kode === p.kode) return;
          const r = ADMIN ? await T.api('proyek.simpan', { id: ADMIN_ID, data: st.data, kalender: st.kal, kode }, { tulis: true }) : await T.api('klien.gantiTemplate', { kode }, { tulis: true });
          if (T.hasil(r, 'Desain diganti.')) { if (ctlCoba) ctlCoba.destroy(); p.kode = kode; if (!ADMIN) T.ls.set('bootKlien', st.boot); tutup(true); if (p.lini === 'UNDANGAN') tampilTab(); else { st.data = null; T.ls.del('bootKlien'); ADMIN ? bootAdmin() : bootKlien(); } }
        };
        const gambar = () => {
          const hit = items.filter(it => { const f = E.parse(it[0]); return f && tplBoleh(f) && (!q || (it[0] + it[1]).toLowerCase().indexOf(q) > -1) && (!warna || f.pal.tag === warna) && (!tema || (tema === 'signature' ? f.sig : tema === 'spesial' ? f.sp && !f.ku && !f.kb : tema.indexOf('b:') === 0 ? !!f.sx && !f.ku && f.sx.bentuk === tema.slice(2) : tema === 'kartu' ? f.ku : tema === 'bulan' ? f.kb : tema === 'konsep' ? f.kon && !f.ilu && !f.luk && !f.pus && !f.s28 && !f.krt : tema === 'petualangan' ? f.pet : tema === 'popup' ? f.pop : tema === 'acara' ? f.aca : tema === 'ilustrasi' ? f.ilu : tema === 'lukisan' ? f.luk : tema === 'pusaka' ? f.pus : tema === 'kartun' ? f.ktn : tema === 'superhero' ? f.hro : tema === 'adatceria' ? f.cer : tema === 'anekagaya' ? f.gys : f.tema === tema && !f.kon)); });
          $('#pt-grid', m).innerHTML = hit.slice(0, n).map(it => '<button class="kartu-tpl" data-kode="' + it[0] + '" style="text-align:left">' + E.thumb(it[0], prs) + '<span class="meta"><b>' + esc(it[1]) + '</b><small>' + it[0] + (it[0] === p.kode ? ' · dipakai' : '') + '</small></span></button>').join('');
          $('#pt-lagi', m).hidden = hit.length <= n;
          $$('#pt-grid [data-kode]', m).forEach(b => { b.onclick = () => coba(b.dataset.kode); });
        };
        $('#pt-cari', m).oninput = T.debounce(e => { q = e.target.value.toLowerCase(); n = 48; gambar(); }, 200);
        $('#pt-warna', m).onclick = e => { const b = e.target.closest('[data-w]'); if (!b) return; warna = b.dataset.w; $$('#pt-warna .chip', m).forEach(x => x.classList.toggle('aktif', x === b)); n = 48; gambar(); };
        $('#pt-lagi', m).onclick = () => { n += 48; gambar(); };
        const ptt = $('#pt-tema', m);
        if (ptt) { ptt.innerHTML = '<button class="chip aktif" data-t="">Semua tema</button>' + (p.lini !== 'UNDANGAN' ? (p.lini === 'KADO' ? '<button class="chip" data-t="b:box">📦 Box &amp; hampers</button><button class="chip" data-t="b:frame">🖼 Frame</button><button class="chip" data-t="b:paket">🎁 Paket kejutan</button><button class="chip" data-t="b:karakter">🦸 Edisi karakter</button><button class="chip" data-t="b:main">🎮 Kado main</button><button class="chip" data-t="kartu">💌 Kartu ucapan</button>' : (tplBoleh({ lini: 'KALENDER', kb: true }) ? '<button class="chip" data-t="b:meja">🗓 Meja</button><button class="chip" data-t="b:dinding">🖼 Dinding</button><button class="chip" data-t="b:digital">📱 Digital</button>' : '') + (tplBoleh({ lini: 'KALENDER' }) ? '<button class="chip" data-t="spesial">🎡 Kejutan harian</button>' : '')) : (ADMIN || fitur().signature ? '<button class="chip" data-t="signature">✦ Signature</button>' : '') + (tplBoleh({ kon: true, tema: '' }) ? '<button class="chip" data-t="kartun">🎈 Kartun</button><button class="chip" data-t="superhero">⚡ Superhero</button><button class="chip" data-t="adatceria">🏮 Adat Ceria</button><button class="chip" data-t="anekagaya">🎨 Aneka Gaya</button><button class="chip" data-t="petualangan">🧭 Petualangan Anak</button><button class="chip" data-t="popup">📖 Buku Pop-up</button><button class="chip" data-t="acara">📣 Acara</button><button class="chip" data-t="konsep">◆ Konsep</button><button class="chip" data-t="ilustrasi">🎨 Ilustrasi</button><button class="chip" data-t="lukisan">🖌 Lukisan</button><button class="chip" data-t="pusaka">❖ Pusaka</button>' : '') + E.D.tema.filter(t => tplBoleh({ tema: t.id })).map(t => '<button class="chip" data-t="' + t.id + '">' + esc(t.nama) + '</button>').join('')); ptt.onclick = e => { const b = e.target.closest('[data-t]'); if (!b) return; tema = b.dataset.t; $$('#pt-tema .chip', m).forEach(x => x.classList.toggle('aktif', x === b)); n = 48; gambar(); }; }
        gambar();
      }
    });
    if (ctlCoba) { ctlCoba.destroy(); ctlCoba = null; }
  }

  // ---------- Bagikan & terbitkan ----------
  async function bagikan() {
    if (st.dirty) await simpan(true);
    const p = st.boot.proyek, link = st.boot.linkPublik;
    await T.modal({
      judul: 'Bagikan halaman', isi: (p.terbit ? '<div class="info-box ok">' + T.ikon('check') + ' Halaman sudah terbit dan bisa dibuka siapa saja yang punya link.</div>' : '<div class="info-box warn">' + T.ikon('lock') + ' Halaman belum terbit. Tamu/penerima belum bisa membukanya.</div>') +
        '<label class="fld" style="margin-top:14px"><span>Link halaman</span><input class="inp" readonly value="' + esc(link) + '"></label><div class="adm-alat" style="margin-top:10px"><button class="btn kecil" id="bg-salin">' + T.ikon('copy', 16) + ' Salin link</button><a class="btn kecil" target="_blank" rel="noopener" href="' + esc(link) + '">' + T.ikon('eye', 16) + ' Buka</a>' +
        '<a class="btn kecil" style="color:#16A34A" target="_blank" rel="noopener" href="' + T.waBagikan(p.lini === 'UNDANGAN' ? pesanTamu('Bapak/Ibu/Saudara/i').replace(/[?&]to=[^\s]*/, '') : ((st.data.judul || 'Ada kejutan untukmu!') + '\n' + link)) + '">' + T.ikon('wa', 16) + ' WhatsApp</a></div>' +
        (p.lini !== 'UNDANGAN' ? '<p class="mut kecil" style="margin-top:8px">Personal: tambahkan <code>&amp;to=Nama</code> di akhir link agar nama penerima muncul.</p>' : '<p class="mut kecil" style="margin-top:8px">Untuk link personal per tamu, gunakan tab <b>Tamu</b>.</p>') +
        '<div id="bg-qr" style="display:flex;justify-content:center;margin:14px 0"></div>',
      tombol: [{ teks: p.terbit ? 'Sembunyikan dari publik' : 'Terbitkan sekarang', kelas: p.terbit ? 'garis' : 'utama', aksi: async () => { const r = await T.api('klien.terbitkan', { terbit: !p.terbit }, { tulis: true }); if (T.hasil(r)) { p.terbit = r.data.terbit; if (r.data.revisi) p.revisi = r.data.revisi; T.ls.set('bootKlien', st.boot); renderEditor(true); } } }],
      onBuka: async m => {
        $('#bg-salin', m).onclick = () => T.salin(link, 'Link disalin');
        try { await T.muatScript(T.LIB.qrcode); new window.QRCode($('#bg-qr', m), { text: link, width: 160, height: 160 }); } catch (e) { /* QR opsional */ }
      }
    });
  }

  // ---------- Kartu undangan PDF (A5, QR ke undangan online) ----------
  async function kartuPdf(btn) {
    const t = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Menyiapkan…';
    try {
      await Promise.all([T.muatScript(T.LIB.jspdf), T.muatScript(T.LIB.qrcode)]);
      const d = st.data, f = E.parse(st.boot.proyek.kode), c = E.palet(f);
      const rgb = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
      const doc = new window.jspdf.jsPDF({ unit: 'mm', format: 'a5' });
      doc.setFillColor(...rgb(c.bg)); doc.rect(0, 0, 148, 210, 'F');
      doc.setDrawColor(...rgb(c.ac)); doc.setLineWidth(1.2); doc.rect(8, 8, 132, 194); doc.setLineWidth(.4); doc.rect(11, 11, 126, 188);
      doc.setTextColor(...rgb(c.mut)); doc.setFont('helvetica', 'normal'); doc.setFontSize(10); doc.text(String(d.judul || '').toUpperCase(), 74, 34, { align: 'center' });
      doc.setTextColor(...rgb(c.pr)); doc.setFont('times', 'bold'); doc.setFontSize(28);
      doc.text(judulProyek(), 74, 52, { align: 'center', maxWidth: 120 });
      let y = 70;
      doc.setTextColor(...rgb(c.ink)); doc.setFont('helvetica', 'normal'); doc.setFontSize(10);
      (d.tokoh || []).forEach(tk => { if (!tk.nama) return; doc.setFont('helvetica', 'bold'); doc.text(tk.nama, 74, y, { align: 'center' }); y += 5; if (tk.ortu) { doc.setFont('helvetica', 'normal'); doc.setFontSize(8.5); doc.text(tk.ortu, 74, y, { align: 'center', maxWidth: 110 }); doc.setFontSize(10); y += 6; } y += 2; });
      y += 4;
      (d.acara || []).forEach(a => {
        doc.setTextColor(...rgb(c.pr)); doc.setFont('helvetica', 'bold'); doc.setFontSize(11); doc.text(a.nama || '', 74, y, { align: 'center' }); y += 5;
        doc.setTextColor(...rgb(c.ink)); doc.setFont('helvetica', 'normal'); doc.setFontSize(9.5);
        doc.text(E.tglPanjang(a.tanggal) + ' · ' + (a.mulai || '') + (a.selesai ? ' – ' + a.selesai : '') + ' ' + (a.zona || ''), 74, y, { align: 'center' }); y += 5;
        if (a.tempat) { doc.text(a.tempat, 74, y, { align: 'center', maxWidth: 110 }); y += 5; }
        if (a.alamat) { doc.setFontSize(8.5); doc.text(a.alamat, 74, y, { align: 'center', maxWidth: 110 }); y += 8; } else y += 3;
      });
      const qb = document.createElement('div');
      new window.QRCode(qb, { text: st.boot.linkPublik, width: 240, height: 240 });
      await new Promise(r => setTimeout(r, 80));
      const cv = qb.querySelector('canvas');
      if (cv) doc.addImage(cv.toDataURL('image/png'), 'PNG', 56, 160, 36, 36);
      doc.setFontSize(7.5); doc.setTextColor(...rgb(c.mut)); doc.text('Pindai untuk undangan online, RSVP & lokasi', 74, 200, { align: 'center' });
      doc.save('Kartu-Undangan-' + (st.boot.proyek.slug || 'undangan') + '.pdf');
    } catch (e) { T.toast('Gagal membuat PDF: ' + e.message, 'err'); }
    btn.disabled = false; btn.innerHTML = t;
  }

  // ---------- Muat daftar musik lalu mulai ----------
  TSDMusik.muat().then(l => { st.musik = l || []; }).finally(mulai);
})();
