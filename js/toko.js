/* ============================================================
 * AA_Digital — toko.js (halaman publik: katalog, detail,
 * checkout, cek pesanan, kwitansi PDF, verifikasi QR, unduhan)
 * ============================================================ */
(function () {
  'use strict';
  const T = window.TSD, E = window.Engine, $ = T.$, $$ = T.$$, esc = T.esc;
  const LINI = { undangan: 'UNDANGAN', kado: 'KADO', kalender: 'KALENDER' };
  const LABEL = { UNDANGAN: 'Undangan Digital', KADO: 'Kado Digital', KALENDER: 'Kalender Kejutan', UNDUHAN: 'Produk Digital' };
  const S = { kat: {}, meta: null, paket: null, produk: null, co: null, filter: {}, halaman: 1, cfg: {} };
  const PER = 48;

  // ---------- Inisialisasi ----------
  $('#menu-hp').innerHTML = T.ikon('menu');
  $('#ik-cari').innerHTML = T.ikon('search', 18);
  $('#menu-hp').onclick = () => $('#nav').classList.toggle('buka');
  $$('#nav a').forEach(a => a.addEventListener('click', () => $('#nav').classList.remove('buka')));
  T.config().then(c => {
    S.cfg = c || {};
    if (c && c.NAMA_TOKO) { $('#nama-toko').innerHTML = T.merek(c.NAMA_TOKO); $('#kaki-nama').textContent = c.NAMA_TOKO; document.title = c.NAMA_TOKO + ' — Undangan, Kado & Kejutan Digital'; }
    $$('[data-cfg]').forEach(el => { const v = c && c[el.dataset.cfg]; if (v) el.textContent = el.dataset.cfg === 'WA_ADMIN_PUBLIK' ? '+' + v : v; });
    if (c && c.WA_ADMIN_PUBLIK) { const w = $('#wa-admin'); w.href = 'https://wa.me/' + c.WA_ADMIN_PUBLIK + '?text=' + encodeURIComponent('Halo admin, saya mau tanya…'); w.innerHTML = T.ikon('wa', 28); w.hidden = false; }
  });
  if (!T.siapKonfig()) T.toast('Konfigurasi belum lengkap: isi GAS_URL di js/config.js', 'err', 8000);

  // ---------- Data katalog: statis (GitHub) → fallback API, dengan SWR ----------
  async function ambilMeta() {
    if (S.meta) return S.meta;
    try { const r = await fetch('catalog/meta.json?t=' + Math.floor(Date.now() / 60000)); if (r.ok) { S.meta = Object.assign({ statis: true }, await r.json()); return S.meta; } } catch (e) { /* lanjut ke API */ }
    const r = await T.api('katalog.meta');
    S.meta = r.success ? r.data : { jumlah: {} };
    return S.meta;
  }
  async function ambilStatis(nama, fallbackAksi, data) {
    const m = await ambilMeta();
    if (m.statis) { try { const r = await fetch('catalog/' + nama + '.json?v=' + encodeURIComponent(m.versi || '')); if (r.ok) return (await r.json()).items; } catch (e) { /* fallback */ } }
    const r = await T.api(fallbackAksi, data);
    return r.success ? (r.data.items || r.data) : null;
  }
  function katalog(lini, onData) {
    if (S.kat[lini]) { onData(S.kat[lini]); return; }
    T.swr('kat:' + lini, 10 * 60e3, () => ambilStatis(lini.toLowerCase(), 'katalog.list', { lini }), v => { S.kat[lini] = v; onData(v); });
  }
  function paket(onData) {
    if (S.paket) return onData(S.paket);
    T.swr('paket', 10 * 60e3, () => ambilStatis('paket', 'paket.list'), v => { S.paket = v; onData(v); });
  }
  function produk(onData) {
    if (S.produk) return onData(S.produk);
    T.swr('produk', 10 * 60e3, () => ambilStatis('produk', 'produk.publik'), v => { S.produk = v; onData(v); });
  }

  // ---------- Kartu template ----------
  // ---------- Mode personal: "Coba di semua desain" (nama & tanggal pembeli dipakai di semua thumbnail) ----------
  S.personal = T.ls.get('personal') || null; // { kategori, isian }
  const persUnd = () => { const P = S.personal; return P && P.isian ? E.pers('UNDANGAN', { tokoh: P.isian.tokoh, acara: P.isian.acara }, P.kategori) : null; };
  const thumbP = kode => E.thumb(kode, /^(UND|SIG|KON)-/.test(kode) ? persUnd() : null);
  const kunciPers = () => JSON.stringify(S.personal || '');
  function setPersonal(kategori, isian) {
    const ok = isian && (isian.tokoh || []).some(t => t && t.nama);
    S.personal = ok ? { kategori, isian } : null;
    if (ok) T.ls.set('personal', S.personal); else T.ls.del('personal');
  }
  /** Template Signature hanya bisa dipakai dengan paket Signature (dan sebaliknya). */
  // Paket Signature khusus tema Signature; paket Lifetime (selamanya) berlaku untuk semua desain undangan.
  // v2.3: paket Basic dibatasi ke tema dasar (fitur.tema); Seri Konsep & Ilustrasi mulai paket Premium. Sama dengan cekTemplatePaket_ di server.
  const paketCocok = (p, lini, kode) => {
    if (p.lini !== lini) return false;
    if (lini !== 'UNDANGAN') return true;
    const fi = p.fitur || {}, f = E.parse(kode || ''), sigSaja = fi.signature && !p.selamanya;
    if (!f) return !sigSaja;
    if (f.sig ? !fi.signature : sigSaja) return false;
    const tema = Array.isArray(fi.tema) ? fi.tema : [];
    return !(tema.length && (f.sig || f.kon || tema.indexOf(f.tema) === -1));
  };
  /** Kartu pilihan paket (detail template & buat otomatis). Paket yang disorot terpilih lebih dulu. */
  const indeksAwal = pk => Math.max(0, pk.findIndex(p => p.sorot));
  function hargaHtml(p, kecil) {
    return (p.hargaCoret ? '<s class="coret">' + T.rp(p.hargaCoret) + '</s>' : '') + '<span class="harga-angka">' + T.rp(p.harga) + '</span>' +
      (p.hargaCoret && p.promoSampai && !kecil ? '<small class="promo-sd">Harga peluncuran s.d. ' + esc(T.tgl(p.promoSampai)) + '</small>' : '');
  }
  function kartuPilihPaket(p, nama, cek) {
    const poin = p.keunggulan && p.keunggulan.length ? p.keunggulan : fiturTeks(p);
    return '<label class="paket' + (p.sorot ? ' sorot' : '') + '"><input type="radio" name="' + nama + '" value="' + esc(p.id) + '"' + (cek ? ' checked' : '') + '><div><b>' + esc(p.nama) + '</b>' +
      (p.label ? ' <span class="badge-label">' + esc(p.label) + '</span>' : '') + (p.selamanya ? ' <span class="badge-lt">♾ Lifetime</span>' : '') + (p.promo && PROMO && PROMO.aktif ? ' <span class="badge-fol">🎟️ bisa diskon follower</span>' : '') +
      '<p class="mut kecil">' + esc(p.slogan || p.deskripsi || '') + '</p><ul>' + poin.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div><span class="harga">' + hargaHtml(p, true) + '</span></label>';
  }
  function kartuHarga(p) {
    const poin = p.keunggulan && p.keunggulan.length ? p.keunggulan : fiturTeks(p);
    const ke = p.lini === 'UNDANGAN' ? '#/katalog/undangan' + (p.fitur && p.fitur.signature && !p.selamanya ? '/signature' : '') : '#/katalog/' + (p.lini === 'KADO' ? 'kado' : 'kalender');
    return '<article class="kartu-harga' + (p.sorot ? ' sorot' : '') + (p.selamanya ? ' lifetime' : '') + '">' + (p.label ? '<span class="pita-harga">' + esc(p.label) + '</span>' : '') +
      '<h3>' + esc(p.nama.replace(/^(Undangan|Kado|Kalender)\s+/, '')) + '</h3><div class="harga-besar">' + hargaHtml(p) + '</div>' + (p.slogan ? '<p class="slogan">' + esc(p.slogan) + '</p>' : '') +
      '<ul class="poin-harga">' + poin.map(x => { const i = x.indexOf(':'); return '<li>' + (i > 0 && i < 48 ? '<b>' + esc(x.slice(0, i)) + '</b>' + esc(x.slice(i)) : esc(x)) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn ' + (p.sorot || p.selamanya ? 'utama' : 'garis') + ' blok" href="' + ke + '">Pilih tema</a></article>';
  }
  function isiHarga(el, list) { if (el) el.innerHTML = list.length ? list.map(kartuHarga).join('') : '<p class="mut">Paket belum tersedia.</p>'; }
  function halHarga() {
    T.tampil('hal-harga');
    $$('#nav a').forEach(a => a.classList.toggle('aktif', a.dataset.nav === '/harga'));
    paket(list => { list = list || []; isiHarga($('#harga-und'), list.filter(p => p.lini === 'UNDANGAN')); isiHarga($('#harga-kad'), list.filter(p => p.lini === 'KADO')); isiHarga($('#harga-kal'), list.filter(p => p.lini === 'KALENDER')); });
  }
  function kartuTpl(it, pita) {
    return '<a class="kartu-tpl" href="#/t/' + it[0] + '">' + (pita ? '<span class="pita">' + esc(pita) + '</span>' : '') + thumbP(it[0]) +
      '<span class="meta"><b>' + esc(it[1]) + '</b><small>' + (it[3] ? '<i class="bintang-kecil">★ ' + String(it[3]).replace('.', ',') + '</i> (' + it[4] + ')' : esc(it[0])) + (it[2] ? ' · dipakai ' + it[2] + '×' : '') + '</small></span></a>';
  }
  const bintang = n => '<span class="bintang" aria-label="' + n + ' dari 5">' + '★'.repeat(Math.round(n)) + '<i>' + '★'.repeat(5 - Math.round(n)) + '</i></span>';
  const kartuUlasan = u => '<figure class="kartu-ulasan">' + bintang(u.bintang) + '<blockquote>' + esc(u.ulasan || 'Sangat puas!') + '</blockquote><figcaption><b>' + esc(u.nama) + '</b>' + (u.kode ? ' · <a href="#/t/' + esc(u.kode) + '">' + esc(E.nama(u.kode) || u.kode) + '</a>' : '') + '</figcaption></figure>';
  /** "Kata pembeli" di beranda: hanya tampil bila sudah ada ulasan yang disetujui admin. */
  function testimoni() {
    const el = $('#testimoni'); if (!el || el.dataset.siap) return;
    T.api('ulasan.publik', {}).then(r => {
      if (!r.success || !r.data.jumlah) return;
      el.dataset.siap = '1'; el.hidden = false;
      el.innerHTML = '<div class="wadah"><div class="seksi-kepala"><h2>Kata pembeli</h2><span class="rata-ulasan">' + bintang(r.data.rata) + ' <b>' + String(r.data.rata).replace('.', ',') + '</b> dari ' + r.data.jumlah + ' ulasan</span></div><div class="grid-ulasan">' + r.data.items.slice(0, 6).map(kartuUlasan).join('') + '</div></div>';
    });
  }

  // ---------- Beranda ----------
  function beranda() {
    T.tampil('hal-beranda');
    E.muatSemuaFont();
    infoPromo().then(p => { const b = $('#seksi-promo'); if (!b) return; b.hidden = !p.aktif || p.kuotaHabis; if (p.aktif) $('#bp-judul').textContent = 'Follow & dapatkan ' + p.label; });
    ambilMeta().then(m => {
      const j = m.jumlah || {}, total = (j.UNDANGAN || 0) + (j.KADO || 0) + (j.KALENDER || 0);
      $('#hero-stat').innerHTML = '<div><b>' + (total ? total.toLocaleString('id-ID') : '4.500') + '+</b><span>template siap pakai</span></div><div><b>5 menit</b><span>dari pilih sampai bagikan</span></div><div><b>100%</b><span>bisa diedit sendiri</span></div>';
      $('#lini-grid').innerHTML = [
        ['undangan', 'envelope', 'Undangan Digital', 'Pernikahan, khitanan, aqiqah, ulang tahun. RSVP, ucapan, link tamu personal.', j.UNDANGAN],
        ['kado', 'gift', 'Kado Digital', 'Amplop, angpao, kotak kado, kartu gosok, kotak misteri, balon, lentera, medali. Dibuka dengan animasi seru.', j.KADO],
        ['kalender', 'calendar', 'Kalender Kejutan', '7–30 amplop harian berisi hadiah rahasia. Satu hari satu kejutan.', j.KALENDER]
      ].map(x => '<a class="kartu-lini" href="#/katalog/' + x[0] + '"><span class="ik-besar">' + T.ikon(x[1], 28) + '</span><h3>' + x[2] + '</h3><p class="mut">' + x[3] + '</p><span class="jml">' + (x[4] ? x[4].toLocaleString('id-ID') + ' template →' : 'Lihat template →') + '</span></a>').join('') +
        '<a class="kartu-lini" href="#/produk"><span class="ik-besar">' + T.ikon('download', 28) + '</span><h3>Produk Digital</h3><p class="mut">Ebook, template, dan file siap unduh dengan link pribadi.</p><span class="jml">Lihat produk →</span></a>';
    });
    const tg = $('#tema-grid');
    if (!tg.dataset.siap) {
      tg.dataset.siap = '1';
      const ornTema = id => E.D.ornamen.filter(o => o.tema === id);
      tg.innerHTML = E.D.tema.map((t, i) => {
        const o = ornTema(t.id)[0], kode = E.kode({ lini: 'UNDANGAN', L: [3, 13, 37, 20, 32, 46, 9][i % 7], P: t.palet[0], O: o.id });
        return '<a class="kartu-tema" href="#/katalog/undangan/' + t.id + '">' + E.thumb(kode) + '<span><b>' + esc(t.nama) + '</b><small>' + ornTema(t.id).map(x => esc(x.nama)).join(' · ') + '</small></span></a>';
      }).join('');
    }
    const sg = $('#sig-grid');
    if (sg && sg.dataset.siap !== kunciPers()) {
      sg.dataset.siap = kunciPers();
      sg.innerHTML = E.D.signature.map(t => '<a class="kartu-sig" href="#/t/' + E.kode({ sig: true, S: t.id, V: 1 }) + '">' + thumbP(E.kode({ sig: true, S: t.id, V: 1 })) + '<span><b>' + esc(t.nama) + '</b><small>' + esc(E.D.namaPembuka[t.pembuka]) + '</small></span></a>').join('');
    }
    const kg = $('#kon-grid');
    if (kg && kg.dataset.siap !== kunciPers()) {
      kg.dataset.siap = kunciPers();
      kg.innerHTML = E.D.konsep.filter(t => !t.seri).map(t => '<a class="kartu-sig" href="#/t/' + E.kode({ kon: true, K: t.id, V: 1 }) + '">' + thumbP(E.kode({ kon: true, K: t.id, V: 1 })) + '<span><b>' + esc(t.nama) + '</b><small>' + esc(t.deskripsi.split(':')[0]) + '</small></span></a>').join('');
    }
    const ig = $('#ilu-grid');
    if (ig && ig.dataset.siap !== kunciPers()) {
      ig.dataset.siap = kunciPers();
      ig.innerHTML = E.D.konsep.filter(t => t.seri === 'ilustrasi').map(t => '<a class="kartu-sig" href="#/t/' + E.kode({ kon: true, K: t.id, V: 1 }) + '">' + thumbP(E.kode({ kon: true, K: t.id, V: 1 })) + '<span><b>' + esc(t.nama) + '</b><small>' + esc(t.varian.map(v => v.nama).join(' · ')) + '</small></span></a>').join('');
    }
    const hb = $('#harga-beranda');
    if (hb && !hb.dataset.siap) paket(list => { hb.dataset.siap = '1'; isiHarga(hb, (list || []).filter(p => p.lini === 'UNDANGAN')); });
    testimoni();
    const unggul = $('#unggulan');
    if (unggul.dataset.siap !== kunciPers()) {
      unggul.dataset.siap = kunciPers();
      unggul.innerHTML = ['UNDANGAN', 'KADO', 'KALENDER'].map(l => '<div class="wadah" style="margin-bottom:26px"><div class="seksi-kepala"><h2>' + LABEL[l] + ' terpopuler</h2><a class="btn kecil" href="#/katalog/' + l.toLowerCase() + '">Lihat semua</a></div><div class="grid-tpl" id="ung-' + l + '">' + T.skeleton(6) + '</div></div>').join('');
      ['UNDANGAN', 'KADO', 'KALENDER'].forEach(l => katalog(l, items => {
        const el = $('#ung-' + l); if (!el) return;
        el.innerHTML = (items || []).slice(0, 6).map((it, i) => kartuTpl(it, i < 2 && it[2] ? 'Terlaris' : '')).join('') || '<p class="mut">Template segera hadir.</p>';
        if (l === 'UNDANGAN' && items && items.length) $('#hero-ilu').innerHTML = [items[0], items[Math.min(7, items.length - 1)]].map(it => '<div class="ilu-kartu">' + thumbP(it[0]) + '</div>').join('') + '<div class="gelembung" style="width:220px;height:220px;right:-30px;top:-20px"></div>';
        if (l === 'KADO' && items && items.length && $('#hero-ilu').children.length) $('#hero-ilu').insertAdjacentHTML('beforeend', '<div class="ilu-kartu">' + E.thumb(items[0][0]) + '</div>');
      }));
    }
  }

  // Data ulasan yang diperbarui di latar (SWR) → gambar ulang bagian "Kata pembeli" tanpa memuat ulang halaman
  T.on('segar', x => { if (x && x.action === 'ulasan.publik' && !$('#hal-beranda').hidden) { const el = $('#testimoni'); if (el) delete el.dataset.siap; testimoni(); } });

  // ---------- Katalog + filter ----------
  function halKatalog(params) {
    const slug = params[0] || 'undangan', lini = LINI[slug] || 'UNDANGAN', temaAwal = params[1] && (params[1] === 'signature' || params[1] === 'konsep' || params[1] === 'ilustrasi' || E.D.tema.find(t => t.id === params[1])) ? params[1] : '';
    T.tampil('hal-katalog');
    E.muatSemuaFont();
    $$('#nav a').forEach(a => a.classList.toggle('aktif', a.dataset.nav === '/katalog-' + slug));
    $('#kat-judul').textContent = LABEL[lini];
    const N = E.N;
    $('#kat-sub').textContent = { UNDANGAN: E.D.tema.length + ' tema · ' + N.L + ' layout · ' + N.O + ' ornamen · ' + N.P + ' palet warna. Semuanya bisa diedit sendiri.', KADO: N.WK + ' wadah kado × ' + N.AK + ' animasi × ' + N.P + ' palet warna.', KALENDER: N.WC + ' bentuk amplop × ' + N.AC + ' gaya × ' + N.P + ' palet warna.' }[lini];
    $('#kat-tab').innerHTML = Object.keys(LINI).map(k => '<a class="chip ' + (k === slug ? 'aktif' : '') + '" href="#/katalog/' + k + '">' + LABEL[LINI[k]] + '</a>').join('');
    if (S.filter.lini !== lini || temaAwal) { S.filter = { lini, q: '', f1: '', f2: temaAwal, f3: '', urut: 'populer' }; $('#kat-cari').value = ''; $('#kat-urut').value = 'populer'; }
    S.halaman = 1;
    gambarPersonal(lini, false);
    $('#kat-grid').innerHTML = T.skeleton(12);
    katalog(lini, () => { if (S.filter.lini === lini && !$('#hal-katalog').hidden) gambarKatalog(); });
  }
  /** Bilah "Lihat namamu di semua desain" di katalog undangan. */
  function gambarPersonal(lini, buka) {
    const el = $('#kat-personal');
    if (lini !== 'UNDANGAN') { el.innerHTML = ''; return; }
    const P = S.personal, pr = persUnd(), kats = E.D.kategori.UNDANGAN;
    if (!buka) {
      el.innerHTML = pr ? '<div class="personal-bar aktif"><span class="pb-ik">✨</span><span>Semua desain di bawah memakai datamu: <b>' + esc(pr.nama) + '</b>' + (pr.tgl ? ' · ' + esc(pr.tgl) : '') + ' · ' + esc((kats.find(k => k.id === P.kategori) || {}).nama || '') + '</span><span class="pb-aksi"><button type="button" class="btn kecil garis" id="ps-ubah">Ubah</button><button type="button" class="btn kecil garis" id="ps-hapus" aria-label="Hapus data">×</button></span></div>'
        : '<div class="personal-bar"><span class="pb-ik">✨</span><span><b>Lihat namamu di semua desain</b><br><small>Isi nama &amp; tanggal sekali, semua template langsung tampil dengan datamu.</small></span><button type="button" class="btn kecil utama" id="ps-ubah">Coba sekarang</button></div>';
      $('#ps-ubah').onclick = () => gambarPersonal(lini, true);
      if ($('#ps-hapus')) $('#ps-hapus').onclick = () => { setPersonal('', null); gambarPersonal(lini, false); gambarKatalog(); };
      return;
    }
    const kat = (P && P.kategori) || 'pernikahan', isi = (P && P.isian) || {}, tk = isi.tokoh || [], a0 = (isi.acara || [])[0] || {};
    const opsi = [...new Set(kats.map(k => k.grup))].map(g => '<optgroup label="' + esc(g) + '">' + kats.filter(k => k.grup === g).map(k => '<option value="' + k.id + '"' + (k.id === kat ? ' selected' : '') + '>' + esc(k.nama) + '</option>').join('') + '</optgroup>').join('');
    const fNama = k => { const kk = kats.find(x => x.id === k) || kats[0]; return kk.tokoh.map((peran, i) => '<label class="fld setengah"><span>' + esc(peran) + '</span><input class="inp" data-ps="' + i + '" maxlength="80" value="' + esc((tk[i] || {}).nama || '') + '" placeholder="Nama lengkap"></label>').join(''); };
    el.innerHTML = '<form class="personal-bar form" id="ps-form"><div class="form-grid"><label class="fld"><span>Jenis acara</span><select class="inp" id="ps-kat">' + opsi + '</select></label><div class="form-grid" id="ps-nama" style="grid-column:1/-1">' + fNama(kat) + '</div>' +
      '<label class="fld setengah"><span>Tanggal acara</span><input class="inp" type="date" id="ps-tgl" value="' + esc(a0.tanggal || '') + '"></label></div>' +
      '<div class="pb-aksi"><button type="submit" class="btn utama kecil">Tampilkan di semua desain</button><button type="button" class="btn kecil garis" id="ps-batal">Batal</button></div></form>';
    $('#ps-kat').onchange = e => { const lama = $$('#ps-nama [data-ps]').map(x => x.value); $('#ps-nama').innerHTML = fNama(e.target.value); $$('#ps-nama [data-ps]').forEach((x, i) => { x.value = lama[i] || ''; }); };
    $('#ps-batal').onclick = () => gambarPersonal(lini, false);
    $('#ps-form').onsubmit = e => {
      e.preventDefault();
      const tokoh = $$('#ps-nama [data-ps]').map(x => { const n = x.value.trim(); return n ? { nama: n, panggilan: n.split(' ')[0] } : {}; });
      if (!tokoh.some(t => t.nama)) return T.toast('Isi minimal satu nama.', 'err');
      const isian = Object.assign({}, S.personal && S.personal.isian, { tokoh });
      const tgl = $('#ps-tgl').value;
      if (tgl) isian.acara = [Object.assign({}, (isian.acara || [])[0], { tanggal: tgl })]; else delete isian.acara;
      setPersonal($('#ps-kat').value, isian);
      gambarPersonal(lini, false); S.halaman = 1; gambarKatalog();
      T.toast('Semua desain kini memakai namamu.');
    };
    const pertama = $('#ps-nama [data-ps]'); if (pertama) pertama.focus();
  }
  function opsiFilter(lini) {
    const D = E.D, warna = [];
    D.palet.forEach(p => { if (!warna.find(w => w[0] === p.tag)) warna.push([p.tag, p.tag[0].toUpperCase() + p.tag.slice(1), p.c.pr]); });
    if (lini === 'UNDANGAN') return { f1: ['Warna', warna], f2: ['Tema', [['signature', '✦ Signature'], ['konsep', '◆ Konsep'], ['ilustrasi', '🎨 Ilustrasi']].concat(D.tema.map(t => [t.id, t.nama]))], f3: ['Gaya', [...new Set(D.cover.map(c => c.gaya))].map(g => [g, g[0].toUpperCase() + g.slice(1)])] };
    const wadah = lini === 'KADO' ? D.wadahKado : D.wadahKal, efek = lini === 'KADO' ? D.efekKado : D.efekKal;
    return { f1: ['Warna', warna], f2: ['Wadah', wadah.map(w => [String(w.id), w.nama])], f3: ['Efek', efek.map(e => [e, D.namaEfek[e] || e])] };
  }
  function cocok(kode, f) {
    const p = E.parse(kode); if (!p) return false;
    const pal = p.pal;
    if (f.f1 && pal.tag !== f.f1) return false;
    if (p.lini === 'UNDANGAN') {
      if (f.f2 === 'signature') { if (!p.sig) return false; }
      else if (f.f2 === 'konsep') { if (!p.kon || p.ilu) return false; }
      else if (f.f2 === 'ilustrasi') { if (!p.ilu) return false; }
      else if (f.f2 && (p.tema !== f.f2 || (p.kon && !p.ilu))) return false;
      if (f.f3 && E.D.cover[p.cover - 1].gaya !== f.f3) return false;
    } else {
      if (f.f2 && String(p.W) !== f.f2) return false;
      if (f.f3 && p.efek !== f.f3) return false;
    }
    return true;
  }
  function gambarKatalog() {
    const f = S.filter, items = S.kat[f.lini] || [];
    const op = opsiFilter(f.lini);
    ['f1', 'f2', 'f3'].forEach(k => {
      $('#kat-' + k).innerHTML = '<span class="chip" style="border:0;background:none;padding-left:0;font-weight:800;color:var(--ink)">' + op[k][0] + ':</span>' +
        '<button class="chip ' + (!f[k] ? 'aktif' : '') + '" data-f="' + k + '" data-v="">Semua</button>' +
        op[k][1].map(o => '<button class="chip ' + (f[k] === o[0] ? 'aktif' : '') + '" data-f="' + k + '" data-v="' + esc(o[0]) + '">' + (o[2] ? '<i class="titik" style="background:' + o[2] + '"></i>' : '') + esc(o[1]) + '</button>').join('');
    });
    const q = f.q.toLowerCase();
    let hasil = items.filter(it => cocok(it[0], f) && (!q || (it[0] + ' ' + it[1]).toLowerCase().indexOf(q) > -1));
    if (f.urut === 'baru') hasil = hasil.slice().reverse();
    else if (f.urut === 'nama') hasil = hasil.slice().sort((a, b) => a[1].localeCompare(b[1]));
    $('#kat-jumlah').textContent = hasil.length.toLocaleString('id-ID') + ' template' + (items.length !== hasil.length ? ' dari ' + items.length.toLocaleString('id-ID') : '');
    const tampil = hasil.slice(0, S.halaman * PER);
    $('#kat-grid').innerHTML = tampil.length ? tampil.map(it => kartuTpl(it, it[2] >= 3 ? 'Terlaris' : '')).join('') : '<div class="kosong-box" style="grid-column:1/-1">' + T.ikon('search') + '<p>Tidak ada template yang cocok. Coba ubah filter.</p></div>';
    $('#kat-lagi').hidden = tampil.length >= hasil.length;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('#hal-katalog .chip[data-f]');
    if (!b) return;
    S.filter[b.dataset.f] = b.dataset.v; S.halaman = 1; gambarKatalog();
  });
  $('#kat-cari').addEventListener('input', T.debounce(e => { S.filter.q = e.target.value.trim(); S.halaman = 1; gambarKatalog(); }, 250));
  $('#kat-urut').onchange = e => { S.filter.urut = e.target.value; S.halaman = 1; gambarKatalog(); };
  $('#kat-lagi').onclick = () => { S.halaman++; gambarKatalog(); };
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (es[0].isIntersecting && !$('#kat-lagi').hidden && !$('#hal-katalog').hidden) { S.halaman++; gambarKatalog(); } }, { rootMargin: '400px' }).observe($('#kat-lagi'));

  // ---------- Detail template ----------
  let ctrlDetail = null;
  function halDetail(params) {
    const kode = String(params[0] || '').toUpperCase(), f = E.parse(kode);
    T.tampil('hal-detail');
    $('#det-aksi').hidden = true;
    if (!f) { $('#det-info').innerHTML = '<div class="info-box err">Kode template tidak valid.</div>'; return; }
    const info = E.info(kode), kats = (E.D.kategori[f.lini] || []);
    const P = f.lini === 'UNDANGAN' && S.personal && S.personal.isian ? S.personal : null;
    const katAwal = P ? P.kategori : f.sig ? f.sg.cocok[0] : f.kon ? f.kn.cocok[0] : kats[0].id;
    const kat = (S.co && S.co.kode === kode && S.co.kategori) || katAwal;
    const und = f.lini === 'UNDANGAN';
    const DT = { format: (S.co && S.co.kode === kode && S.co.format) || (f.sig && f.sg.story ? 'story' : f.kon ? f.kn.format : 'gulir') };
    const contoh = k => { const d = P ? OTO.dataPratinjau('UNDANGAN', k, kode, P.isian) : E.contoh(f.lini, k, f.tema, E.agamaDari(k, f)); if (und) d.format = DT.format; return d; };
    const pr = P && persUnd();
    if (ctrlDetail) ctrlDetail.destroy();
    ctrlDetail = E.mount($('#det-host'), { kode, kategori: kat, mode: 'preview', data: contoh(kat), branding: '' });
    const ganti = k => '#/t/' + k;
    let pilihWarna, pilihTema = '';
    if (f.kon) {
      pilihWarna = f.kn.varian.map((v, i) => '<a class="chip ' + (f.V === i + 1 ? 'aktif' : '') + '" href="' + ganti(E.ganti(kode, { V: i + 1 })) + '"><i class="titik" style="background:' + v.c.pr + ';box-shadow:inset 0 0 0 3px ' + v.c.bg + '"></i>' + esc(v.nama) + '</a>').join('');
      pilihTema = '<h3 style="margin-top:12px">' + (f.ilu ? 'Ilustrasi lain' : 'Konsep lain') + '</h3><div class="chips" style="flex-wrap:wrap">' + E.D.konsep.filter(t => !t.seri === !f.ilu).map(t => '<a class="chip ' + (f.K === t.id ? 'aktif' : '') + '" href="' + ganti(E.kode({ kon: true, K: t.id, V: 1 })) + '">' + esc(t.nama) + '</a>').join('') + '</div>';
    } else if (f.sig) {
      pilihWarna = f.sg.varian.map((v, i) => '<a class="chip ' + (f.V === i + 1 ? 'aktif' : '') + '" href="' + ganti(E.ganti(kode, { V: i + 1 })) + '"><i class="titik" style="background:' + v.c.pr + ';box-shadow:inset 0 0 0 3px ' + v.c.bg + '"></i>' + esc(v.nama) + '</a>').join('');
      pilihTema = '<h3 style="margin-top:12px">Tema Signature lain</h3><div class="chips" style="flex-wrap:wrap">' + E.D.signature.map(t => '<a class="chip ' + (f.S === t.id ? 'aktif' : '') + '" href="' + ganti(E.kode({ sig: true, S: t.id, V: 1 })) + '">' + esc(t.nama) + '</a>').join('') + '</div>';
    } else {
      // Hanya tampilkan kombinasi kurasi: palet mengikuti tema ornamen
      const palId = und ? E.tema(f.tema).palet : E.D.palet.map((_, i) => i + 1);
      const kodeO = o => { const pl = E.tema(o.tema).palet; return E.ganti(kode, { O: o.id, P: pl.indexOf(f.P) > -1 ? f.P : pl[0] }); };
      pilihWarna = palId.map(i => { const p = E.D.palet[i - 1]; return '<a class="chip ' + (f.P === i ? 'aktif' : '') + '" href="' + ganti(E.ganti(kode, { P: i })) + '"><i class="titik" style="background:' + p.c.pr + '"></i>' + esc(p.nama) + '</a>'; }).join('');
      if (und) pilihTema = '<h3 style="margin-top:12px">Tema &amp; ornamen</h3>' + E.D.tema.map(t => '<div class="chips grup-orn"><span class="lbl-grup">' + esc(t.nama) + '</span>' + E.D.ornamen.filter(o => o.tema === t.id).map(o => '<a class="chip ' + (f.O === o.id ? 'aktif' : '') + '" href="' + ganti(kodeO(o)) + '">' + esc(o.nama) + '</a>').join('') + '</div>').join('');
    }
    // Urutan jenis acara: yang cocok dengan tema Signature di atas
    const cocokKat = f.sig ? f.sg.cocok : f.kon ? f.kn.cocok : null, urutKat = cocokKat ? kats.slice().sort((x, y) => (cocokKat.indexOf(y.id) > -1) - (cocokKat.indexOf(x.id) > -1)) : kats;
    const opsiKat = und ? [...new Set(urutKat.map(k => k.grup || ''))].map(g => '<optgroup label="' + esc(g || 'Lainnya') + '">' + urutKat.filter(k => (k.grup || '') === g).map(k => '<option value="' + k.id + '"' + (k.id === kat ? ' selected' : '') + '>' + esc(k.nama) + '</option>').join('') + '</optgroup>').join('')
      : kats.map(k => '<option value="' + k.id + '"' + (k.id === kat ? ' selected' : '') + '>' + esc(k.nama) + '</option>').join('');
    $('#det-info').innerHTML = '<a href="#/katalog/' + f.lini.toLowerCase() + (f.sig ? '/signature' : f.ilu ? '/ilustrasi' : f.kon ? '/konsep' : '') + '" class="btn kecil garis">' + T.ikon('kiri', 16) + ' Kembali ke katalog</a>' +
      (f.sig ? '<div style="margin-top:14px"><span class="lbl-sig">✦ Seri Signature</span></div>' : f.ilu ? '<div style="margin-top:14px"><span class="lbl-ilu">🎨 Seri Ilustrasi</span></div>' : f.kon ? '<div style="margin-top:14px"><span class="lbl-kon">◆ Seri Konsep</span></div>' : '') +
      '<h1 style="margin-top:' + (f.sig || f.kon ? 8 : 14) + 'px">' + esc(E.nama(kode)) + '</h1><p class="mut">' + esc(LABEL[f.lini]) + ' · <code>' + esc(kode) + '</code></p>' +
      (f.sig ? '<p style="margin:8px 0 0">' + esc(f.sg.deskripsi) + '</p>' : f.kon ? '<p style="margin:8px 0 0">' + esc(f.kn.deskripsi) + '</p>' : '') +
      (pr ? '<div class="info-box ok" style="margin-top:12px">✨ Pratinjau memakai datamu: <b>' + esc(pr.nama) + '</b>' + (pr.tgl ? ' · ' + esc(pr.tgl) : '') + '. <a href="#/katalog/undangan">Ubah atau lihat di desain lain</a></div>' : '') +
      '<div class="spek">' + [info.pembuka && 'Pembuka ' + info.pembuka, info.tema && 'Tema ' + info.tema, info.layout && 'Layout ' + info.layout, info.ornamen && 'Ornamen ' + info.ornamen, info.wadah && 'Wadah ' + info.wadah, info.animasi && 'Animasi ' + info.animasi, 'Palet ' + info.palet].filter(Boolean).map(x => T.badge(x, 'info')).join('') + '</div>' +
      '<div class="kotak"><h3>' + (f.sig || f.kon ? 'Pilih varian warna' : 'Coba warna lain') + '</h3><div class="chips" style="flex-wrap:wrap">' + pilihWarna + '</div>' + pilihTema + '</div>' +
      '<div class="kotak"><label class="fld"><span>Jenis acara / momen</span><select id="det-kat">' + opsiKat + '</select><small>Isi contoh di pratinjau menyesuaikan pilihan ini' + (und ? ', termasuk salam pembuka sesuai agama/adat.' : '.') + '</small></label>' +
      '<h3 style="margin-top:16px">Pilih paket</h3><div class="paket-list" id="det-paket">' + T.skeleton(2, 'baris') + '</div>' +
      '<button class="btn utama blok" id="det-pakai">' + T.ikon('sparkle', 18) + ' Pakai template ini</button>' +
      '<p class="mut kecil" style="margin-top:10px;text-align:center">Tidak perlu akun. Link editor pribadi dikirim ke WhatsApp setelah pembayaran.</p>' +
      '<a class="btn garis blok" style="margin-top:10px" href="#/buat/' + f.lini.toLowerCase() + '/' + kode + '">✨ Isi otomatis dengan data saya</a></div>';
    $('#det-info').insertAdjacentHTML('beforeend', '<div class="kotak" id="det-ulasan" hidden></div>');
    T.api('ulasan.publik', { kode }).then(r => {
      const el = $('#det-ulasan'); if (!el || !r.success || !r.data.jumlah) return;
      el.hidden = false;
      el.innerHTML = '<h3>Ulasan desain ini <span class="rata-ulasan">' + bintang(r.data.rata) + ' <b>' + String(r.data.rata).replace('.', ',') + '</b> (' + r.data.jumlah + ')</span></h3><div class="grid-ulasan satu">' + r.data.items.slice(0, 4).map(u => kartuUlasan(Object.assign({}, u, { kode: '' }))).join('') + '</div>';
    });
    const katSkrg = () => $('#det-kat').value;
    $('#det-kat').onchange = e => ctrlDetail && ctrlDetail.update(contoh(e.target.value), { kategori: e.target.value });
    if (und) {
      // Tombol format tampilan (Gulir / Story) + putar pembuka
      const aksi = $('#det-aksi');
      aksi.hidden = false;
      aksi.innerHTML = '<div class="fmt-tgl" role="group" aria-label="Format tampilan"><button type="button" data-fmt="gulir">Gulir</button><button type="button" data-fmt="story">📱 Story</button><button type="button" data-fmt="aplikasi">▦ Aplikasi</button></div><button type="button" class="btn kecil garis" id="det-putar">▶ Putar pembuka</button>';
      const tandaiFmt = () => $$('#det-aksi [data-fmt]').forEach(b => b.classList.toggle('aktif', b.dataset.fmt === DT.format));
      tandaiFmt();
      $$('#det-aksi [data-fmt]').forEach(b => { b.onclick = () => { DT.format = b.dataset.fmt; tandaiFmt(); ctrlDetail.update(contoh(katSkrg()), { putar: false }); }; });
      $('#det-putar').onclick = () => ctrlDetail.update(contoh(katSkrg()), { putar: true });
    }
    paket(list => {
      const pk = (list || []).filter(p => paketCocok(p, f.lini, kode));
      const ia = indeksAwal(pk);
      $('#det-paket').innerHTML = pk.length ? pk.map((p, i) => kartuPilihPaket(p, 'paket', i === ia)).join('') : '<p class="mut">Paket ' + (f.sig ? 'Signature ' : '') + 'belum tersedia.</p>';
    });
    $('#det-pakai').onclick = () => {
      const pk = $('#det-paket input:checked');
      if (!pk) return T.toast('Pilih paket dulu.', 'err');
      S.co = { lini: f.lini, kode, id_paket: pk.value, kategori: katSkrg() };
      if (P) S.co.isian = Object.assign({}, P.isian);
      if (und && DT.format !== 'gulir') { S.co.isian = Object.assign(S.co.isian || {}, { format: DT.format }); S.co.format = DT.format; }
      T.ls.set('co', S.co);
      T.go('#/checkout');
    };
  }
  function fiturTeks(p) {
    const f = p.fitur || {}, o = [];
    if (f.signature) o.push('tema Seri Signature + pembuka sinematik');
    if (f.foto) o.push(f.foto + ' foto');
    if (f.maks_amplop) o.push('hingga ' + f.maks_amplop + ' amplop');
    if (f.tamu === 0) o.push('tamu sepuasnya'); else if (f.tamu) o.push(f.tamu.toLocaleString('id-ID') + ' tamu');
    if (f.musik) o.push(f.musik_sendiri ? 'musik latar + unggah lagu sendiri' : 'musik latar');
    if (f.voice) o.push('voice note');
    if (typeof f.video === 'number' && f.video > 0) o.push(f.video + ' video'); else if (f.video === true) o.push('video');
    if (f.revisi > 0) o.push(f.revisi + 'x revisi'); else if (f.revisi === 0) o.push('revisi tanpa batas');
    if (f.checkin) o.push('QR check-in tamu');
    if (f.cerita) o.push('cerita cinta');
    if (f.branding === false) o.push('tanpa branding');
    if (p.aktif) o.push('edit ' + p.aktif + ' hari');
    if (p.selamanya) o.push('♾ tayang selamanya');
    else if (p.tayang) o.push('tayang ' + p.tayang + ' hari');
    return o;
  }

  // ---------- Buat otomatis (sesuai keinginan pembeli) ----------
  const B = { lini: 'UNDANGAN', kategori: 'pernikahan', cerita: '', f: {}, pref: {}, manual: {}, liniManual: false, seed: 7, pilih: '', pilihManual: false, rek: [], ctrl: null, ctrlLini: '', items: {}, siap: false };
  const CONTOH_CERITA = {
    UNDANGAN: 'Contoh: Undangan nikah Rani Lestari & Dimas Pratama, 14 Februari 2027 jam 09.00 di Gedung Melati Jakarta. Nuansa islami, warna hijau sage.',
    KADO: 'Contoh: Kado ulang tahun untuk Rani dari Dimas, pakai balon, warna pink.',
    KALENDER: 'Contoh: Kalender Ramadhan buat Mas Arif mulai 18/02/2027, warna biru.'
  };
  const OTO = window.Otomatis;
  function halBuat(params) {
    T.tampil('hal-buat');
    E.muatSemuaFont();
    const pl = LINI[params[0]], pk = params[1] && E.parse(params[1]);
    if (pl && pl !== B.lini) { B.lini = pl; B.liniManual = true; B.kategori = (E.D.kategori[pl][0] || {}).id; B.f = {}; B.pref = {}; B.manual = {}; }
    if (pk && pk.lini === B.lini) { B.pilih = pk.kode; B.pilihManual = true; if (pk.tema) { B.pref.tema = pk.tema; B.manual.tema = 1; } if (pk.sig) { B.pref.signature = '1'; B.manual.signature = 1; } if (pk.kon) { B.pref.konsep = String(pk.K); B.manual.konsep = 1; delete B.pref.tema; } }
    if (!B.siap) { B.siap = true; gambarFormBuat(); } else { gambarDataBuat(); gambarPrefBuat(); }
    hitungRek();
  }
  function gambarFormBuat() {
    $('#buat-form').innerHTML =
      '<div class="kotak"><h3><span class="no-l">1</span>Mau bikin apa?</h3><div class="seg" id="b-lini">' + ['UNDANGAN', 'KADO', 'KALENDER'].map(l => '<button type="button" data-l="' + l + '">' + T.ikon({ UNDANGAN: 'envelope', KADO: 'gift', KALENDER: 'calendar' }[l], 18) + LABEL[l] + '</button>').join('') + '</div><div class="chips wrap" id="b-kat"></div></div>' +
      '<div class="kotak"><h3><span class="no-l">2</span>Ceritakan keinginanmu</h3><p class="mut kecil">Tulis bebas. Nama, tanggal, tempat, tema, dan warna akan terbaca otomatis.</p><textarea class="inp" id="b-cerita" rows="4" maxlength="600"></textarea><div class="terdeteksi" id="b-deteksi"></div></div>' +
      '<div class="kotak"><h3><span class="no-l">3</span>Periksa datanya</h3><div class="form-grid" id="b-data"></div></div>' +
      '<div class="kotak"><h3><span class="no-l">4</span>Selera desain</h3><div id="b-pref"></div><button type="button" class="btn utama blok" id="b-lihat" style="margin-top:8px">Tampilkan desain untukku</button></div>';
    $('#buat-hasil').innerHTML = '<div class="kotak hasil-lengket"><div class="seksi-kepala" style="margin-bottom:10px"><div><h3>Desain untukmu</h3><p class="mut kecil" id="b-info">Memuat…</p></div><span class="pb-aksi"><button type="button" class="btn kecil garis" id="b-semua">🖼 Lihat di semua desain</button><button type="button" class="btn kecil garis" id="b-acak">🔀 Acak lagi</button></span></div>' +
      '<div class="rek-grid" id="b-rek">' + T.skeleton(8) + '</div><div class="b-pratinjau"><div class="bingkai-hp"><div class="layar-hp"><div id="b-host"></div></div></div></div>' +
      '<h3 style="margin-top:14px">Pilih paket</h3><div class="paket-list" id="b-paket"></div><button type="button" class="btn utama blok" id="b-lanjut">' + T.ikon('sparkle', 18) + ' Pakai desain ini &amp; lanjut bayar</button>' +
      '<p class="mut kecil" style="text-align:center;margin-top:8px">Setelah pembayaran terverifikasi, desain ini otomatis terisi datamu dan siap dibagikan.</p></div>';
    $$('#b-lini button').forEach(b => { b.onclick = () => { if (B.lini === b.dataset.l) return; B.lini = b.dataset.l; B.liniManual = true; B.kategori = E.D.kategori[B.lini][0].id; B.f = {}; B.pref = {}; B.manual = {}; B.pilih = ''; B.pilihManual = false; terapkanCerita(true); gambarDataBuat(); gambarPrefBuat(); hitungRek(); }; });
    const ta = $('#b-cerita');
    ta.value = B.cerita;
    ta.addEventListener('input', T.debounce(() => { B.cerita = ta.value; terapkanCerita(); gambarDataBuat(); gambarPrefBuat(); hitungRek(); }, 350));
    $('#b-semua').onclick = () => {
      const isian = isianBuat();
      if (!(isian.tokoh || []).some(t => t && t.nama)) return T.toast('Isi minimal satu nama di langkah 3 dulu.', 'err');
      setPersonal(B.kategori, isian);
      T.go('#/katalog/undangan');
    };
    $('#b-acak').onclick = () => { B.seed++; B.pilih = ''; B.pilihManual = false; hitungRek(); };
    $('#b-lihat').onclick = () => { hitungRek(); $('#buat-hasil').scrollIntoView({ behavior: 'smooth' }); };
    $('#b-lanjut').onclick = lanjutBuat;
    gambarDataBuat(); gambarPrefBuat();
  }
  function terapkanCerita(diam) {
    const h = OTO.urai(B.cerita, B.liniManual ? B.lini : null);
    if (h.lini && h.lini !== B.lini && !B.liniManual) { B.lini = h.lini; B.kategori = E.D.kategori[B.lini][0].id; B.pilih = ''; }
    if (h.kategori && !B.manual.kategori) B.kategori = h.kategori;
    const set = (k, v) => { if (v !== undefined && !B.manual[k]) B.f[k] = v; };
    (h.tokoh || []).forEach((t, i) => { set('tokoh.' + i + '.nama', t.nama); set('tokoh.' + i + '.panggilan', t.nama.split(' ')[0]); });
    if (h.usia && B.kategori === 'ultah') set('tokoh.0.ortu', 'Ulang tahun ke-' + h.usia);
    set('tanggal', h.tanggal); set('jam', h.jam); set('tempat', h.tempat); set('penerima', h.penerima); set('pengirim', h.pengirim); set('mulai', h.mulai);
    ['tema', 'warna', 'gaya', 'sub', 'wadah', 'signature', 'konsep', 'format'].forEach(k => { if (!B.manual[k]) { if (h[k] !== undefined) B.pref[k] = h[k]; else if (!diam) delete B.pref[k]; } });
    $('#b-deteksi').innerHTML = B.cerita.trim() ? (OTO.ringkas(h).length ? '<span class="mut kecil">Terbaca:</span> ' + OTO.ringkas(h).map(x => '<span class="badge info">' + esc(x) + '</span>').join(' ') : '<span class="mut kecil">Belum ada yang terbaca. Coba sebutkan nama, tanggal, atau tema.</span>') : '';
  }
  function fieldBuat(k, label, o) {
    o = o || {};
    const v = B.f[k] !== undefined ? B.f[k] : '';
    const inp = o.tipe === 'textarea' ? '<textarea class="inp" data-bk="' + k + '" rows="3" placeholder="' + esc(o.ph || '') + '">' + esc(v) + '</textarea>' : '<input class="inp" data-bk="' + k + '" type="' + (o.tipe || 'text') + '" value="' + esc(v) + '" placeholder="' + esc(o.ph || '') + '"' + (o.maks ? ' maxlength="' + o.maks + '"' : '') + '>';
    return '<label class="fld ' + (o.lebar || '') + '"><span>' + esc(label) + '</span>' + inp + (o.bantu ? '<small>' + esc(o.bantu) + '</small>' : '') + '</label>';
  }
  function gambarDataBuat() {
    $('#b-semua').hidden = B.lini !== 'UNDANGAN';
    $$('#b-lini button').forEach(b => b.classList.toggle('aktif', b.dataset.l === B.lini));
    $('#b-cerita').placeholder = CONTOH_CERITA[B.lini];
    const kk = E.D.kategori[B.lini], chipKat = k => '<button type="button" class="chip ' + (k.id === B.kategori ? 'aktif' : '') + '" data-kat="' + k.id + '">' + esc(k.nama) + '</button>';
    $('#b-kat').innerHTML = B.lini === 'UNDANGAN' ? [...new Set(kk.map(k => k.grup))].map(g => '<div class="chips wrap grup-kat"><span class="lbl-grup">' + esc(g) + '</span>' + kk.filter(k => k.grup === g).map(chipKat).join('') + '</div>').join('') : kk.map(chipKat).join('');
    $$('#b-kat [data-kat]').forEach(b => { b.onclick = () => { B.kategori = b.dataset.kat; B.manual.kategori = 1; gambarDataBuat(); hitungRek(); }; });
    let h = '';
    if (B.lini === 'UNDANGAN') {
      const kat = E.D.kategori.UNDANGAN.find(k => k.id === B.kategori) || E.D.kategori.UNDANGAN[0];
      const anak = ['Putra/putri dari (opsional)', 'Putri dari Bpk. … & Ibu …'], pasangan = ['Putri/putra dari (opsional)', 'Putri dari Bpk. … & Ibu …'];
      const ket = { pernikahan: pasangan, pemberkatan: pasangan, pertunangan: pasangan, khitanan: ['Putra dari (opsional)', 'Putra dari Bpk. … & Ibu …'], aqiqah: anak, tigabulanan: anak, tedaksiten: anak, baptisan: anak, komuni: anak, mepandes: anak, ultah: ['Keterangan (opsional)', 'Ulang tahun ke-7'], wisuda: ['Kampus/sekolah (opsional)', 'Universitas …'], tahlilan: ['Keterangan (opsional)', 'Wafat 2 Januari 2027 / Haul ke-1'], tujuhbulanan: ['Keterangan (opsional)', 'Menanti buah hati pertama'] }[kat.id];
      kat.tokoh.forEach((peran, i) => {
        h += fieldBuat('tokoh.' + i + '.nama', 'Nama lengkap ' + peran.toLowerCase(), { lebar: 'setengah', maks: 80 }) + fieldBuat('tokoh.' + i + '.panggilan', 'Nama panggilan', { lebar: 'setengah', maks: 40, ph: 'otomatis dari nama depan' });
        if (ket) h += fieldBuat('tokoh.' + i + '.ortu', ket[0], { ph: ket[1], maks: 200 });
      });
      h += fieldBuat('tanggal', 'Tanggal acara', { tipe: 'date', lebar: 'setengah' }) + fieldBuat('jam', 'Jam mulai', { tipe: 'time', lebar: 'setengah' }) + fieldBuat('tempat', 'Tempat', { ph: 'Gedung / masjid / rumah', maks: 120 }) + fieldBuat('alamat', 'Alamat lengkap (opsional)', { maks: 300 });
    } else {
      const nk = B.lini === 'KADO' ? E.naskahKado(B.kategori) : E.naskahKal(B.kategori);
      h += fieldBuat('pengirim', 'Dari (nama kamu)', { lebar: 'setengah', maks: 60, ph: 'Dimas' }) + fieldBuat('penerima', 'Untuk (nama penerima)', { lebar: 'setengah', maks: 60, ph: 'Rani' });
      if (B.lini === 'KADO') h += fieldBuat('pesan', 'Pesan (kosongkan untuk pesan otomatis)', { tipe: 'textarea', ph: nk.pesan }) + fieldBuat('jadwal', 'Jadwal buka (opsional)', { tipe: 'datetime-local', bantu: 'Kado baru bisa dibuka pada waktu ini (jam server WIB).' });
      else h += fieldBuat('mulai', 'Amplop pertama dibuka tanggal', { tipe: 'date', bantu: 'Satu amplop terbuka setiap hari mulai tanggal ini.' });
    }
    $('#b-data').innerHTML = h;
    $$('#b-data [data-bk]').forEach(el => el.addEventListener('input', T.debounce(() => { B.f[el.dataset.bk] = el.value; B.manual[el.dataset.bk] = 1; pratinjauBuat(); }, 250)));
  }
  function chipsPref(k, label, opsi, kosong) {
    return '<div class="chips wrap"><span class="lbl-grup">' + label + '</span><button type="button" class="chip ' + (!B.pref[k] ? 'aktif' : '') + '" data-pk="' + k + '" data-pv="">' + (kosong || 'Bebas') + '</button>' +
      opsi.map(o => '<button type="button" class="chip ' + (String(B.pref[k]) === String(o[0]) ? 'aktif' : '') + '" data-pk="' + k + '" data-pv="' + esc(o[0]) + '">' + (o[2] ? '<i class="titik" style="background:' + o[2] + '"></i>' : '') + esc(o[1]) + '</button>').join('') + '</div>';
  }
  function gambarPrefBuat() {
    const D = E.D, warna = [];
    D.palet.forEach(p => { if (!warna.find(w => w[0] === p.tag)) warna.push([p.tag, p.tag[0].toUpperCase() + p.tag.slice(1), p.c.pr]); });
    let h = '';
    if (B.lini === 'UNDANGAN') h += chipsPref('signature', 'Seri', [['1', '✦ Signature (pembuka sinematik)']], 'Semua') + chipsPref('konsep', 'Konsep & Ilustrasi', D.konsep.map(t => [String(t.id), (t.seri ? '🎨 ' : '') + t.nama]), 'Semua') + chipsPref('tema', 'Tema', D.tema.map(t => [t.id, t.nama])) + chipsPref('warna', 'Warna', warna) + chipsPref('gaya', 'Gaya', [...new Set(D.cover.map(c => c.gaya))].map(g => [g, g[0].toUpperCase() + g.slice(1)])) +
      chipsPref('format', 'Tampilan', [['story', '📱 Story (geser seperti Instagram)'], ['aplikasi', '▦ Aplikasi (menu di bawah)']], 'Gulir biasa');
    else h += chipsPref('wadah', B.lini === 'KADO' ? 'Wadah kado' : 'Bentuk amplop', (B.lini === 'KADO' ? D.wadahKado : D.wadahKal).map(w => [w.id, w.nama])) + chipsPref('warna', 'Warna', warna);
    $('#b-pref').innerHTML = h;
    $$('#b-pref [data-pk]').forEach(b => { b.onclick = () => { const k = b.dataset.pk; if (b.dataset.pv) B.pref[k] = b.dataset.pv; else delete B.pref[k]; if (k === 'tema') delete B.pref.sub; B.manual[k] = 1; if (k === 'format') { gambarPrefBuat(); pratinjauBuat(); return; } B.pilih = ''; B.pilihManual = false; gambarPrefBuat(); hitungRek(); }; });
  }
  function hitungRek() {
    const lini = B.lini;
    const jalan = items => {
      if (lini !== B.lini) return;
      B.rek = OTO.rekomendasi(lini, Object.assign({ kategori: B.kategori }, B.pref), items, 12, B.seed);
      // Pilihan otomatis mengikuti rekomendasi teratas; pilihan pembeli sendiri dipertahankan.
      if (!B.pilih || !B.pilihManual || E.parse(B.pilih).lini !== lini) { B.pilih = B.rek[0]; B.pilihManual = false; }
      else if (B.rek.indexOf(B.pilih) === -1) { B.rek.unshift(B.pilih); B.rek.length = Math.min(B.rek.length, 12); }
      $('#b-info').textContent = 'Dipilih dari ' + ((items && items.length) || OTO.daftarKurasi(lini).length).toLocaleString('id-ID') + ' template sesuai keinginanmu';
      const isi = isianBuat(), prs = lini === 'UNDANGAN' ? E.pers(lini, { tokoh: isi.tokoh, acara: isi.acara }, B.kategori) : (isi.penerima ? { untuk: isi.penerima } : null);
      $('#b-rek').innerHTML = B.rek.map(k => { const i = E.info(k); return '<button type="button" class="rek-item' + (k === B.pilih ? ' aktif' : '') + '" data-k="' + k + '" title="' + esc(E.nama(k)) + '">' + E.thumb(k, prs) + '<small>' + esc(i.signature ? '✦ ' + i.signature : (i.tema || i.wadah)) + ' · ' + esc(i.palet) + '</small></button>'; }).join('');
      $$('#b-rek .rek-item').forEach(b => { b.onclick = () => { B.pilih = b.dataset.k; B.pilihManual = true; $$('#b-rek .rek-item').forEach(x => x.classList.toggle('aktif', x === b)); pratinjauBuat(); gambarPaketBuat(); }; });
      pratinjauBuat();
      gambarPaketBuat();
    };
    if (B.items[lini]) jalan(B.items[lini]);
    else katalog(lini, items => { B.items[lini] = items || []; jalan(B.items[lini]); });
  }
  function gambarPaketBuat() {
    const lini = B.lini, kode = B.pilih;
    paket(list => {
      if (lini !== B.lini || kode !== B.pilih) return;
      const lama = ($('#b-paket input:checked') || {}).value;
      const pk = (list || []).filter(p => paketCocok(p, lini, kode));
      const ada = pk.some(p => p.id === lama);
      const ia = indeksAwal(pk);
      $('#b-paket').innerHTML = pk.length ? pk.map((p, i) => '<label class="paket' + (p.sorot ? ' sorot' : '') + '"><input type="radio" name="b-paket" value="' + esc(p.id) + '"' + ((ada ? p.id === lama : i === ia) ? ' checked' : '') + '><div><b>' + esc(p.nama) + '</b>' + (p.label ? ' <span class="badge-label">' + esc(p.label) + '</span>' : '') + '<p class="mut kecil">' + esc(p.slogan || p.deskripsi || '') + '</p></div><span class="harga">' + hargaHtml(p, true) + '</span></label>').join('') : '<p class="mut">Paket ' + (/^SIG-/.test(kode || '') ? 'Signature ' : '') + 'belum tersedia.</p>';
    });
  }
  function isianBuat() {
    const f = { tokoh: [] };
    Object.keys(B.f).forEach(k => { const m = k.match(/^tokoh\.(\d)\.(\w+)$/); if (m) { (f.tokoh[+m[1]] = f.tokoh[+m[1]] || {})[m[2]] = B.f[k]; } else f[k] = B.f[k]; });
    for (let i = 0; i < f.tokoh.length; i++) f.tokoh[i] = f.tokoh[i] || {};
    if (B.pref.format) f.format = B.pref.format;
    return OTO.isian(B.lini, f);
  }
  function pratinjauBuat() {
    if (!B.pilih) return;
    const host = $('#b-host'), data = OTO.dataPratinjau(B.lini, B.kategori, B.pilih, isianBuat());
    if (B.ctrl && B.ctrlLini === B.lini) { if (B.ctrl._kode !== B.pilih) { B.ctrl.setKode(B.pilih); B.ctrl._kode = B.pilih; } B.ctrl.update(data, { kategori: B.kategori }); return; }
    if (B.ctrl) B.ctrl.destroy();
    B.ctrl = E.mount(host, { kode: B.pilih, kategori: B.kategori, mode: 'preview', data, branding: '' }); B.ctrl._kode = B.pilih; B.ctrlLini = B.lini;
  }
  function lanjutBuat() {
    const pk = $('#b-paket input:checked');
    if (!B.pilih) return T.toast('Pilih salah satu desain dulu.', 'err');
    if (!pk) return T.toast('Pilih paket dulu.', 'err');
    const isian = isianBuat();
    if (B.lini === 'UNDANGAN' && !(isian.tokoh && isian.tokoh.some(t => t.nama))) return T.toast('Isi minimal satu nama di langkah 3.', 'err');
    S.co = { lini: B.lini, kode: B.pilih, id_paket: pk.value, kategori: B.kategori, isian };
    T.ls.set('co', S.co);
    T.go('#/checkout');
  }

  // ---------- Produk digital ----------
  function halProduk() {
    T.tampil('hal-produk');
    $('#produk-grid').innerHTML = T.skeleton(4);
    produk(list => {
      $('#produk-grid').innerHTML = (list && list.length) ? list.map(p => '<div class="kartu-tpl"><div class="th" style="background:var(--pr-50);color:var(--pr)">' + (p.gambar ? '<img src="' + esc(E.img(p.gambar, 600)) + '" alt="" style="width:100%;height:100%;object-fit:cover" referrerpolicy="no-referrer">' : T.ikon('file', 64)) + '</div>' +
        '<span class="meta"><b>' + esc(p.nama) + '</b><small>' + esc(p.deskripsi || '').slice(0, 90) + '</small><span style="display:flex;align-items:center;justify-content:space-between;margin-top:8px"><b style="color:var(--pr)">' + T.rp(p.harga) + '</b><button class="btn kecil utama" data-beli="' + esc(p.id) + '">Beli</button></span></span></div>').join('') : '<div class="kosong-box" style="grid-column:1/-1">' + T.ikon('package') + '<p>Produk digital segera hadir.</p></div>';
      $$('[data-beli]').forEach(b => { b.onclick = () => { S.co = { lini: 'UNDUHAN', id_produk: b.dataset.beli }; T.ls.set('co', S.co); T.go('#/checkout'); }; });
    });
  }

  // ---------- Checkout ----------
  function langkah(n) { $$('#co-step span').forEach((s, i) => { s.className = i + 1 < n ? 'selesai' : i + 1 === n ? 'aktif' : ''; }); }
  function halCheckout() {
    T.tampil('hal-checkout');
    S.co = S.co || T.ls.get('co');
    if (!S.co) { $('#co-isi').innerHTML = '<div class="info-box">Belum ada produk dipilih. <a href="#/katalog/undangan">Pilih template</a> dulu.</div>'; return; }
    langkah(1);
    const co = S.co, pre = T.ls.get('pembeli') || {};
    const muat = (cb) => co.lini === 'UNDUHAN' ? produk(l => cb((l || []).find(p => p.id === co.id_produk))) : paket(l => cb((l || []).find(p => p.id === co.id_paket)));
    muat(item => {
      if (!item) { $('#co-isi').innerHTML = '<div class="info-box err">Produk tidak tersedia lagi. <a href="#/">Kembali</a></div>'; return; }
      const kats = E.D.kategori[co.lini] || [];
      $('#co-isi').innerHTML = (co.isian && Object.keys(co.isian).length ? '<div class="info-box ok" style="margin-bottom:12px">✨ <span><b>Dibuat otomatis.</b> Data yang kamu tulis langsung terisi ke ' + esc(LABEL[co.lini].toLowerCase()) + ' setelah pembayaran terverifikasi.</span></div>' : '') +
        '<div class="kotak" style="display:flex;gap:14px;align-items:center">' + (co.kode ? '<div style="width:72px;border-radius:12px;overflow:hidden;flex-shrink:0">' + E.thumb(co.kode) + '</div>' : '<span class="ik-besar">' + T.ikon('file', 30) + '</span>') +
        '<div style="flex:1"><b>' + esc(item.nama) + '</b><p class="mut kecil">' + (co.kode ? esc(E.nama(co.kode)) + ' · ' + esc(co.kode) : 'Produk unduhan') + '</p></div><b style="color:var(--pr);font-family:var(--fj);font-size:1.2rem">' + T.rp(item.harga) + '</b></div>' +
        '<form class="kotak" id="co-form">' + T.form([
          { k: 'nama', label: 'Nama lengkap', wajib: true, maks: 60, auto: 'name', ph: 'Nama Anda' },
          { k: 'email', label: 'Email', tipe: 'email', wajib: true, lebar: 'setengah', auto: 'email', ph: 'nama@email.com', bantu: 'Kwitansi & link akses dikirim ke sini' },
          { k: 'wa', label: 'Nomor WhatsApp', tipe: 'tel', wajib: true, lebar: 'setengah', auto: 'tel', ph: '08xxxxxxxxxx', bantu: 'Link editor pribadi dikirim ke WA ini' }
        ].concat(kats.length ? [{ k: 'kategori', label: 'Jenis acara / momen', tipe: 'select', opsi: kats.map(k => [k.id, k.nama]), def: co.kategori }] : [])
          .concat([{ k: 'promo', label: 'Kode promo (opsional)', lebar: 'setengah', ph: 'KODEPROMO / FOL-XXXXXX', def: kodeFolTersimpan(), bantu: 'Kode follower (FOL-…) hanya berlaku untuk email yang mengklaimnya.' }, { tipe: 'html', html: '<p class="mut kecil promo-ajak">🎟️ Belum punya kode? <a href="#/promo">Follow akun kami &amp; dapatkan diskon</a></p>' }, { tipe: 'html', html: '<div id="co-ringkas" class="ringkas"></div>' }, { k: 'setuju', label: 'Saya setuju dengan Syarat & Ketentuan, Kebijakan Revisi & Refund, dan Kebijakan Privasi', tipe: 'switch', wajib: true }, { tipe: 'html', html: '<p class="mut kecil">Baca: <a href="#/syarat" target="_blank">Syarat &amp; Ketentuan</a> · <a href="#/refund" target="_blank">Revisi &amp; Refund</a> · <a href="#/privasi" target="_blank">Privasi</a></p>' }]), pre) +
        '<button class="btn utama blok" style="margin-top:16px" type="submit">Buat pesanan</button></form>';
      const harga = item.harga;
      let potongan = 0;
      const ringkas = () => { $('#co-ringkas').innerHTML = '<div><span>Harga</span><span>' + T.rp(harga) + '</span></div>' + (potongan ? '<div><span>Potongan promo</span><span>−' + T.rp(potongan) + '</span></div>' : '') + '<div class="total"><span>Total bayar</span><span>' + T.rp(Math.max(harga - potongan, 0)) + '</span></div>'; };
      ringkas();
      const fp = $('#co-form [name=promo]'), fe = $('#co-form [name=email]');
      const cekPromo = async (diam) => {
        potongan = 0; ringkas();
        if (!fp.value.trim()) return;
        const r = await T.api('promo.cek', { kode: fp.value.trim(), id_paket: co.id_paket, id_produk: co.id_produk, email: fe.value.trim() });
        if (r.success) { potongan = r.data.potongan; ringkas(); T.toast(r.message, 'ok'); } else if (!diam) T.toast(r.message, 'err');
      };
      fp.addEventListener('change', () => cekPromo(false));
      fe.addEventListener('change', () => { if (/^FOL-/i.test(fp.value.trim())) cekPromo(true); });
      if (fp.value && fe.value) cekPromo(true);
      $('#co-form').onsubmit = async e => {
        e.preventDefault();
        const f = e.target;
        if (!T.validasi(f)) return;
        const d = T.bacaForm(f);
        if (!T.emailValid(d.email)) return T.toast('Format email tidak valid.', 'err');
        if (!T.hpValid(d.wa)) return T.toast('Nomor WhatsApp harus diawali 08, 10–15 digit.', 'err');
        T.ls.set('pembeli', { nama: d.nama, email: d.email, wa: d.wa });
        const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Membuat pesanan…';
        const r = await T.api('pesanan.buat', Object.assign({}, d, { id_paket: co.id_paket, id_produk: co.id_produk, kode_template: co.kode, kategori: d.kategori || co.kategori, isian: co.isian || null }), { tulis: true });
        btn.disabled = false; btn.textContent = 'Buat pesanan';
        if (!r.success) return T.toast(r.message, 'err');
        simpanPesananSaya({ kode: r.data.kode, email: d.email, item: item.nama, t: Date.now() });
        T.ls.del('co'); S.co = null;
        tampilBayar(r.data, d.email);
      };
    });
  }
  function simpanPesananSaya(o) {
    const l = (T.ls.get('pesananSaya') || []).filter(x => x.kode !== o.kode);
    l.unshift(o); T.ls.set('pesananSaya', l.slice(0, 10));
  }
  function tampilBayar(d, email) {
    if (d.gratis || d.status === 'LUNAS') {
      langkah(4);
      $('#co-isi').innerHTML = '<div class="kotak" style="text-align:center"><div class="info-box ok" style="justify-content:center">' + T.ikon('check') + ' Pesanan gratis berhasil!</div><p style="margin:14px 0">Kode pesanan</p><div class="kode-besar">' + esc(d.kode) + '</div>' +
        (d.akses && d.akses.edit ? '<a class="btn utama blok" style="margin-top:16px" href="' + esc(d.akses.edit) + '">Buka editor sekarang</a>' : '') + (d.akses && d.akses.unduh ? '<a class="btn utama blok" style="margin-top:16px" href="' + esc(d.akses.unduh) + '">Unduh sekarang</a>' : '') +
        '<p class="mut kecil" style="margin-top:12px">Link akses juga dikirim ke WhatsApp & email Anda. Simpan baik-baik, link bersifat pribadi.</p></div>';
      return;
    }
    langkah(2);
    $('#co-isi').innerHTML = '<div class="kotak" style="text-align:center"><p class="mut">Kode pesanan Anda</p><div class="kode-besar" style="margin:8px 0 6px">' + esc(d.kode) + '</div><button class="btn kecil garis" id="salin-kode">' + T.ikon('copy', 16) + ' Salin kode</button>' +
      '<div class="ringkas" style="margin:18px 0;text-align:left"><div><span>Produk</span><span>' + esc(d.item) + '</span></div>' + (d.potongan ? '<div><span>Potongan</span><span>−' + T.rp(d.potongan) + '</span></div>' : '') + '<div class="total"><span>Total bayar</span><span>' + T.rp(d.nominal) + '</span></div><div><span class="mut kecil">Bayar sebelum</span><span class="mut kecil">' + T.tgl(d.batas, true) + ' WIB</span></div></div>' +
      '<div class="info-box" style="text-align:left">' + T.ikon('info') + '<span>' + esc(d.instruksi || 'Selesaikan pembayaran lalu konfirmasi.') + '</span></div>' +
      (d.linkBayar ? '<a class="btn utama blok" style="margin-top:14px" href="' + esc(d.linkBayar) + '" target="_blank" rel="noopener">' + T.ikon('card', 18) + ' Bayar ' + T.rp(d.nominal) + ' di Lynk.id</a>' : '<div class="info-box warn" style="margin-top:14px">Link pembayaran belum diatur. Hubungi admin via WhatsApp.</div>') +
      '<button class="btn blok" style="margin-top:10px" id="sudah-bayar">' + T.ikon('check', 18) + ' Saya sudah bayar</button></div><div id="konf-box"></div>';
    $('#salin-kode').onclick = () => T.salin(d.kode, 'Kode pesanan disalin');
    $('#sudah-bayar').onclick = () => { langkah(3); formKonfirmasi($('#konf-box'), [d.kode], email); $('#konf-box').scrollIntoView({ behavior: 'smooth' }); };
  }
  function formKonfirmasi(box, kodes, email) {
    box.innerHTML = '<form class="kotak" id="form-konf"><h3>Konfirmasi pembayaran</h3><p class="mut kecil" style="margin-bottom:12px">Isi nomor transaksi/invoice dari Lynk.id <b>atau</b> unggah tangkapan layar bukti bayar.</p>' +
      T.form([{ k: 'ref', label: 'Nomor transaksi / invoice Lynk.id', ph: 'contoh: INV-123456' }, { k: 'catatan', label: 'Catatan (opsional)', tipe: 'textarea', rows: 2, maks: 200 }]) +
      '<label class="fld" style="margin-top:12px"><span>Bukti bayar (gambar, opsional)</span><input type="file" accept="image/*" id="bukti-file"></label><img id="bukti-prev" class="bukti-img" hidden alt="Pratinjau bukti">' +
      '<button class="btn utama blok" style="margin-top:14px">Kirim konfirmasi</button></form>';
    let bukti = null;
    $('#bukti-file').onchange = async e => {
      const f = e.target.files[0]; if (!f) return;
      try { bukti = await T.kompresGambar(f, 1400, .8); const p = $('#bukti-prev'); p.src = bukti.dataUrl; p.hidden = false; } catch (er) { T.toast(er.message, 'err'); }
    };
    $('#form-konf').onsubmit = async e => {
      e.preventDefault();
      const d = T.bacaForm(e.target);
      if (!d.ref && !bukti) return T.toast('Isi nomor transaksi atau unggah bukti bayar.', 'err');
      const btn = e.target.querySelector('button'); btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Mengirim…';
      const r = await T.api('pesanan.konfirmasi', { kodes, email, ref: d.ref, catatan: d.catatan, bukti: bukti ? { b64: bukti.b64, mime: bukti.mime } : null }, { tulis: true });
      btn.disabled = false; btn.textContent = 'Kirim konfirmasi';
      if (!r.success) return T.toast(r.message, 'err');
      box.innerHTML = '<div class="kotak" style="text-align:center"><div class="info-box ok" style="justify-content:center">' + T.ikon('check') + ' ' + esc(r.message) + '</div><p class="mut" style="margin-top:12px">Setelah diverifikasi, link akses dikirim otomatis ke WhatsApp & email Anda.</p><a class="btn blok" style="margin-top:12px" href="#/pesanan/' + esc(kodes[0]) + '">Pantau status pesanan</a></div>';
    };
  }

  // ---------- Cek pesanan ----------
  function halPesanan(params) {
    T.tampil('hal-pesanan');
    $$('#nav a').forEach(a => a.classList.toggle('aktif', a.dataset.nav === '/pesanan'));
    const saya = T.ls.get('pesananSaya') || [];
    $('#pesanan-saya').innerHTML = saya.length ? '<div class="kotak"><h3>Pesanan di perangkat ini</h3>' + saya.map(p => '<div class="tamu-baris"><b>' + esc(p.kode) + ' · ' + esc(p.item) + '</b><button class="btn kecil" data-cek="' + esc(p.kode) + '" data-email="' + esc(p.email) + '">Cek</button></div>').join('') + '</div>' : '';
    $$('[data-cek]').forEach(b => { b.onclick = () => cekStatus(b.dataset.cek, b.dataset.email); });
    const f = $('#form-cek');
    if (params[0]) {
      f.kode.value = params[0].toUpperCase();
      const s = saya.find(x => x.kode === f.kode.value);
      if (s) { f.email.value = s.email; cekStatus(s.kode, s.email); }
    }
    f.onsubmit = e => { e.preventDefault(); cekStatus(f.kode.value.trim().toUpperCase(), f.email.value.trim()); };
  }
  async function cekStatus(kode, email) {
    const box = $('#status-hasil');
    box.innerHTML = T.skeleton(1, 'kartu');
    const r = await T.api('pesanan.status', { kode, email });
    if (!r.success) { box.innerHTML = '<div class="info-box err">' + esc(r.message) + '</div>'; return; }
    const d = r.data;
    simpanPesananSaya({ kode: d.kode, email, item: d.item, t: Date.now() });
    box.innerHTML = '<div class="kotak"><div style="display:flex;justify-content:space-between;gap:10px;align-items:center;flex-wrap:wrap"><h3 style="margin:0">' + esc(d.kode) + '</h3>' + T.badgeStatus(d.status) + '</div>' +
      '<div class="ringkas" style="margin-top:14px"><div><span>Produk</span><span>' + esc(d.item) + '</span></div><div><span>Tanggal</span><span>' + T.tgl(d.tanggal, true) + '</span></div>' + (d.potongan ? '<div><span>Potongan</span><span>−' + T.rp(d.potongan) + '</span></div>' : '') + '<div class="total"><span>Total</span><span>' + T.rp(d.nominal) + '</span></div></div>' +
      (d.catatan && d.status === 'MENUNGGU' ? '<div class="info-box warn" style="margin-top:12px">' + esc(d.catatan) + '</div>' : '') +
      '<div style="display:grid;gap:10px;margin-top:16px" id="aksi-status"></div></div><div id="konf-status"></div>';
    const a = $('#aksi-status');
    if (d.status === 'MENUNGGU') {
      a.innerHTML = (d.linkBayar ? '<a class="btn utama" href="' + esc(d.linkBayar) + '" target="_blank" rel="noopener">' + T.ikon('card', 18) + ' Bayar di Lynk.id</a>' : '') + '<button class="btn" id="btn-konf">Saya sudah bayar</button><p class="mut kecil">Batas bayar: ' + T.tgl(d.batas, true) + ' WIB</p>';
      $('#btn-konf').onclick = () => formKonfirmasi($('#konf-status'), [d.kode], email);
    } else if (d.status === 'MENUNGGU_VERIFIKASI') a.innerHTML = '<div class="info-box">' + T.ikon('info') + ' Konfirmasi Anda sedang diverifikasi admin. Link akses dikirim otomatis setelah lunas.</div>';
    else if (d.status === 'LUNAS') {
      a.innerHTML = '<div class="info-box ok">' + T.ikon('check') + ' Lunas pada ' + T.tgl(d.tglLunas, true) + '. Link akses sudah dikirim ke WhatsApp & email.</div>' +
        (d.linkPublik ? '<a class="btn" href="' + esc(d.linkPublik) + '" target="_blank" rel="noopener">' + T.ikon('eye', 18) + ' Lihat halaman publik</a>' : '') +
        '<button class="btn utama" id="btn-kw">' + T.ikon('download', 18) + ' Unduh kwitansi (PDF)</button><button class="btn garis" id="btn-ulang">' + T.ikon('refresh', 18) + ' Kirim ulang link akses</button>';
      $('#btn-kw').onclick = () => unduhKwitansi(d.kode, email, $('#btn-kw'));
      $('#btn-ulang').onclick = async () => {
        if (!await T.konfirmasi('Link akses baru akan dikirim ke WhatsApp & email terdaftar. Link lama tidak berlaku lagi. Lanjutkan?')) return;
        T.hasil(await T.api('pesanan.kirimUlang', { kode: d.kode, email }, { tulis: true }));
      };
    } else a.innerHTML = '<a class="btn utama" href="#/">Pesan lagi</a>';
  }

  // ---------- Kwitansi PDF (jsPDF + QR HMAC) ----------
  async function unduhKwitansi(kode, email, btn) {
    const t = btn.innerHTML; btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Menyiapkan…';
    try {
      const [r] = await Promise.all([T.api('kwitansi.data', { kode, email }), T.muatScript(T.LIB.jspdf), T.muatScript(T.LIB.qrcode)]);
      if (!r.success) throw new Error(r.message);
      const d = r.data, { jsPDF } = window.jspdf, doc = new jsPDF({ unit: 'mm', format: 'a5' });
      const qrBox = document.createElement('div');
      new window.QRCode(qrBox, { text: d.urlVerifikasi || d.token, width: 256, height: 256, correctLevel: window.QRCode.CorrectLevel.M });
      await new Promise(res => setTimeout(res, 80));
      const qrImg = (qrBox.querySelector('canvas') || {}).toDataURL ? qrBox.querySelector('canvas').toDataURL('image/png') : (qrBox.querySelector('img') || {}).src;
      const logo = await T.gambarDataUrl('assets/brand/logo-128.png');
      doc.setFillColor(1, 18, 48); doc.rect(0, 0, 148, 30, 'F');
      doc.setFillColor(1, 101, 255); doc.rect(0, 30, 148, 1.2, 'F');
      const xT = logo ? 32 : 12;
      if (logo) doc.addImage(logo, 'PNG', 10, 5, 20, 20);
      doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text(d.toko || 'AA_Digital', xT, 14);
      doc.setFontSize(10); doc.setFont('helvetica', 'normal'); doc.text('KWITANSI PEMBAYARAN', xT, 22);
      doc.setTextColor(15, 23, 42); doc.setFontSize(10);
      const baris = [['No. Kwitansi', d.no], ['Tanggal', T.tgl(d.tanggal, true)], ['Kode pesanan', d.kode], ['Nama', d.nama], ['Email', d.email], ['Produk', d.item]];
      let y = 42;
      baris.forEach(b => { doc.setFont('helvetica', 'normal'); doc.text(b[0], 12, y); doc.setFont('helvetica', 'bold'); doc.text(String(b[1] || '-'), 50, y, { maxWidth: 88 }); y += 8; });
      y += 2; doc.setDrawColor(185, 210, 255); doc.line(12, y, 136, y); y += 8;
      doc.setFont('helvetica', 'normal'); doc.text('Harga', 12, y); doc.text(T.rp(d.hargaAsal), 136, y, { align: 'right' }); y += 7;
      if (d.potongan) { doc.text('Potongan' + (d.promo ? ' (' + d.promo + ')' : ''), 12, y); doc.text('-' + T.rp(d.potongan), 136, y, { align: 'right' }); y += 7; }
      doc.setFont('helvetica', 'bold'); doc.setFontSize(12); doc.text('TOTAL', 12, y + 2); doc.text(T.rp(d.nominal), 136, y + 2, { align: 'right' });
      doc.setTextColor(4, 120, 87); doc.setFontSize(26); doc.text('LUNAS', 74, y + 26, { align: 'center', angle: 8 });
      if (qrImg) doc.addImage(qrImg, 'PNG', 104, 150, 32, 32);
      doc.setTextColor(71, 85, 105); doc.setFontSize(7.5); doc.setFont('helvetica', 'normal');
      doc.text('Pindai QR untuk memverifikasi keaslian kwitansi ini.', 12, 168, { maxWidth: 86 });
      doc.text('Kode verifikasi: ' + d.token, 12, 176, { maxWidth: 86 });
      doc.text('Dokumen dibuat otomatis dan sah tanpa tanda tangan.', 12, 196);
      doc.save('Kwitansi-' + d.no + '.pdf');
      T.toast('Kwitansi diunduh.', 'ok');
    } catch (e) { T.toast(e.message || 'Gagal membuat kwitansi.', 'err'); }
    btn.disabled = false; btn.innerHTML = t;
  }

  // ---------- Verifikasi kwitansi publik ----------
  async function halKwitansi(params) {
    T.tampil('hal-kwitansi');
    const box = $('#kw-isi');
    box.innerHTML = T.skeleton(1, 'kartu');
    const r = await T.api('kwitansi.verify', { token: params.join('/') });
    if (r.success && r.data.valid) {
      const d = r.data;
      box.innerHTML = '<div class="kotak" style="text-align:center"><div class="ik-besar" style="margin:0 auto 10px;width:64px;height:64px;border-radius:50%;background:var(--ok-bg);color:var(--ok);display:flex;align-items:center;justify-content:center">' + T.ikon('shield', 34) + '</div><h2>Kwitansi asli ✓</h2><p class="mut">Diterbitkan oleh ' + esc(d.toko) + '</p>' +
        '<div class="ringkas" style="margin-top:16px;text-align:left"><div><span>No. kwitansi</span><b>' + esc(d.no) + '</b></div><div><span>Tanggal</span><span>' + T.tgl(d.tanggal, true) + '</span></div><div><span>Nama</span><span>' + esc(d.nama) + '</span></div><div><span>Produk</span><span>' + esc(d.item) + '</span></div><div class="total"><span>Total</span><span>' + T.rp(d.nominal) + '</span></div></div></div>';
    } else box.innerHTML = '<div class="kotak" style="text-align:center"><div style="margin:0 auto 10px;width:64px;height:64px;border-radius:50%;background:var(--err-bg);color:var(--err);display:flex;align-items:center;justify-content:center">' + T.ikon('x', 34) + '</div><h2>Kwitansi tidak valid</h2><p class="mut">Kode verifikasi tidak dikenali. Kwitansi ini mungkin palsu atau sudah diubah.</p></div>';
  }

  // ---------- Unduhan produk ----------
  async function halUnduh(params) {
    T.tampil('hal-unduh');
    const token = params.join('/'), box = $('#unduh-isi');
    box.innerHTML = T.skeleton(1, 'kartu');
    const r = await T.api('unduh.ambil', { token, info: true }, { tulis: true });
    if (!r.success && !r.info) { box.innerHTML = '<div class="info-box err">' + esc(r.message) + '</div>'; return; }
    const info = r.success ? r.data : r.info;
    box.innerHTML = '<div class="kotak" style="text-align:center">' + (info.gambar ? '<img src="' + esc(E.img(info.gambar, 600)) + '" alt="" style="border-radius:16px;margin:0 auto 12px;max-height:220px" referrerpolicy="no-referrer">' : '<div style="color:var(--pr);margin-bottom:8px">' + T.ikon('file', 56) + '</div>') +
      '<h2>' + esc(info.nama) + '</h2><p class="mut">' + esc(info.deskripsi || '') + '</p><div class="spek" style="justify-content:center">' + T.badge((info.ukuran || 0) + ' MB', 'info') + T.badge('Sisa ' + info.sisa + 'x unduh', info.sisa ? 'ok' : 'err') + T.badge('Berlaku s.d. ' + T.tgl(info.berlaku), 'mut') + '</div>' +
      (r.success ? '<button class="btn utama blok" id="btn-unduh">' + T.ikon('download', 18) + ' Unduh sekarang</button>' : '<div class="info-box err">' + esc(r.message) + '</div>') + '</div>';
    const b = $('#btn-unduh');
    if (b) b.onclick = async () => {
      b.disabled = true; b.innerHTML = '<span class="spinner"></span> Mengunduh…';
      const x = await T.api('unduh.ambil', { token }, { tulis: true, timeout: 120000 });
      b.disabled = false; b.innerHTML = T.ikon('download', 18) + ' Unduh lagi';
      if (!x.success) return T.toast(x.message, 'err');
      if (x.data.mode === 'b64') {
        const bin = atob(x.data.b64), arr = new Uint8Array(bin.length);
        for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
        const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([arr], { type: x.data.mime })); a.download = x.data.namaFile || 'unduhan'; a.click();
        T.toast('Unduhan dimulai. Sisa ' + x.data.sisa + 'x.', 'ok');
      } else { T.toast(x.message, 'ok'); window.open(x.data.url, '_blank', 'noopener'); }
    };
  }

  // ---------- Router ----------
  // ---------- Promo follower ----------
  const IKON_PLAT = { INSTAGRAM: 'kamera', TIKTOK: 'music', YOUTUBE: 'play', FACEBOOK: 'users', THREADS: 'link', X: 'send', LAINNYA: 'link' };
  let PROMO = null;
  async function infoPromo(segar) {
    if (PROMO && !segar) return PROMO;
    const r = await T.api('promo.info', {});
    PROMO = r.success ? r.data : { aktif: false, akun: [], isian: [], paket: [] };
    return PROMO;
  }
  infoPromo();
  function kodeFolTersimpan() {
    const k = T.ls.get('kodePromo'), pb = T.ls.get('pembeli') || {};
    return k && k.kode && (!pb.email || pb.email === k.email) ? k.kode : '';
  }
  function halPromo() {
    T.tampil('hal-promo'); scrollTo(0, 0);
    const box = $('#promo-isi');
    box.innerHTML = '<div class="kotak">' + T.skeleton(4, 'baris') + '</div>';
    infoPromo(true).then(p => {
      if (!p.aktif) { box.innerHTML = '<div class="kotak" style="text-align:center"><h2>Promo follower sedang tidak berjalan</h2><p class="mut" style="margin-top:8px">Pantau akun media sosial kami untuk promo berikutnya.</p><a class="btn utama" style="margin-top:14px" href="#/">Kembali ke beranda</a></div>'; return; }
      const dibuka = new Set(T.ls.get('promoDibuka') || []), pre = T.ls.get('pembeli') || {}, klaim = T.ls.get('klaimPromo');
      const wajib = p.akun.filter(a => a.wajib);
      const kata = a => a.platform === 'YOUTUBE' ? 'Subscribe' : 'Follow';
      box.innerHTML =
        '<div class="promo-hero"><span class="badge-fol besar">🎟️ Promo follower</span><h1>' + esc(p.judul) + '</h1>' +
        '<p>Follow &amp; subscribe semua akun di bawah, kirim bukti, lalu terima <b>kode ' + esc(p.label) + '</b> pribadi lewat WhatsApp dan email.</p>' +
        '<ol class="promo-langkah"><li><b>Ikuti semua akun</b><span>Ketuk tiap kartu, lalu ' + (wajib.some(a => a.platform === 'YOUTUBE') ? 'follow / subscribe' : 'follow') + '.</span></li><li><b>Kirim bukti</b><span>Username Anda + tangkapan layar.</span></li><li><b>Terima kode</b><span>Dicek admin maks. 1×24 jam. Kode berlaku ' + p.hari + ' hari.</span></li></ol></div>' +
        (p.kuotaHabis ? '<div class="info-box warn" style="margin:14px 0">Kuota promo sudah habis. Klaim baru tidak bisa diproses.</div>' : '') +
        '<div id="promo-status"></div>' +
        '<div class="kotak promo-blok"><div class="promo-kepala"><h2>1. Ikuti akun berikut</h2><span class="badge" id="promo-prog"></span></div>' +
        '<div class="akun-grid">' + p.akun.map(a => '<a class="kartu-akun pl-' + esc(a.platform) + (dibuka.has(a.id) ? ' dibuka' : '') + '" href="' + esc(a.url) + '" target="_blank" rel="noopener" data-akun="' + esc(a.id) + '">' +
          '<span class="ka-ik">' + T.ikon(IKON_PLAT[a.platform] || 'link', 20) + '</span><span class="ka-teks"><small>' + esc(a.nama) + (a.wajib ? '' : ' · opsional') + '</small><b>@' + esc(a.handle) + '</b></span>' +
          '<span class="ka-aksi">' + kata(a) + ' ↗</span><span class="ka-cek">' + T.ikon('check', 16) + '</span></a>').join('') + '</div>' +
        '<p class="mut kecil" style="margin-top:10px">Tombol membuka aplikasi/website di tab baru. Setelah follow, kembali ke halaman ini.</p></div>' +
        (p.paket.length ? '<div class="kotak promo-blok"><h2>Harga khusus follower</h2><div class="promo-harga">' + p.paket.map(x => '<div><span>' + esc(x.nama) + '</span><s>' + T.rp(x.harga) + '</s><b>' + T.rp(x.hargaPromo) + '</b></div>').join('') + '</div></div>' : '') +
        '<form class="kotak promo-blok" id="form-klaim"><h2>2. Kirim bukti</h2><p class="mut kecil" style="margin-bottom:12px">Kami mencocokkan username Anda di daftar pengikut setiap akun. Satu email, satu nomor WhatsApp, dan satu akun hanya bisa klaim sekali.</p>' +
        T.form([
          { k: 'nama', label: 'Nama lengkap', wajib: true, maks: 60, def: pre.nama || '' },
          { k: 'email', label: 'Email', tipe: 'email', wajib: true, lebar: 'setengah', def: pre.email || '', bantu: 'Kode hanya berlaku untuk email ini' },
          { k: 'wa', label: 'Nomor WhatsApp', tipe: 'tel', wajib: true, lebar: 'setengah', def: pre.wa || '', bantu: 'Kode dikirim ke sini' }
        ].concat(p.isian.map(x => ({ k: 'u_' + x.platform, label: x.label + ' Anda', wajib: true, lebar: 'setengah', ph: '@username', maks: 60 })))) +
        '<div class="fld" style="margin-top:12px"><span>Tangkapan layar bukti follow / subscribe ' + (p.buktiMin ? '(minimal ' + p.buktiMin + ', maks. ' + p.maksBukti + ')' : '(opsional, maks. ' + p.maksBukti + ')') + '</span>' +
        '<small class="mut">Contoh: halaman profil akun kami yang menunjukkan tombol <b>Mengikuti</b> / <b>Subscribed</b>. Boleh digabung dalam kolase.</small>' +
        '<div class="bukti-grid" id="klaim-bukti"></div><label class="btn garis kecil" style="margin-top:8px;width:max-content">' + T.ikon('image', 16) + ' Pilih gambar<input type="file" accept="image/*" multiple id="klaim-file" hidden></label></div>' +
        '<label class="setuju-klaim"><input type="checkbox" name="setuju"> <span>Saya benar-benar sudah mengikuti semua akun di atas dan tidak akan berhenti mengikuti. Saya paham kode bisa dibatalkan bila data atau bukti tidak benar.</span></label>' +
        '<button class="btn utama blok" style="margin-top:14px" type="submit"' + (p.kuotaHabis ? ' disabled' : '') + '>Kirim klaim promo</button></form>' +
        '<form class="kotak promo-blok" id="form-cek-klaim"><h2>Sudah pernah klaim?</h2><div class="form-grid"><label class="fld setengah"><span>ID klaim</span><input name="id" placeholder="KLM…" required autocomplete="off" style="text-transform:uppercase" value="' + esc((klaim && klaim.id) || '') + '"></label><label class="fld setengah"><span>Email</span><input name="email" type="email" required value="' + esc((klaim && klaim.email) || pre.email || '') + '"></label></div><button class="btn blok" style="margin-top:12px">Cek status &amp; kode</button></form>';
      const prog = () => { const n = wajib.filter(a => dibuka.has(a.id)).length; const b = $('#promo-prog'); b.textContent = n + '/' + wajib.length + ' dibuka'; b.className = 'badge ' + (n === wajib.length ? 'ok' : 'info'); };
      prog();
      $$('[data-akun]', box).forEach(a => a.addEventListener('click', () => { dibuka.add(a.dataset.akun); T.ls.set('promoDibuka', [...dibuka]); a.classList.add('dibuka'); prog(); }));
      const bukti = [];
      const gambarBukti = () => {
        $('#klaim-bukti').innerHTML = bukti.map((b, i) => '<span class="bukti-it"><img src="' + b.dataUrl + '" alt="Bukti ' + (i + 1) + '"><button type="button" data-hapus-bukti="' + i + '" aria-label="Hapus">' + T.ikon('x', 14) + '</button></span>').join('');
        $$('[data-hapus-bukti]').forEach(x => { x.onclick = () => { bukti.splice(+x.dataset.hapusBukti, 1); gambarBukti(); }; });
      };
      $('#klaim-file').onchange = async e => {
        for (const f of [...e.target.files]) {
          if (bukti.length >= p.maksBukti) { T.toast('Maksimal ' + p.maksBukti + ' gambar.', 'err'); break; }
          try { bukti.push(await T.kompresGambar(f, 1280, .78)); } catch (er) { T.toast(er.message, 'err'); }
        }
        e.target.value = ''; gambarBukti();
      };
      $('#form-klaim').onsubmit = async e => {
        e.preventDefault();
        const f = e.target;
        if (!T.validasi(f)) return;
        const d = T.bacaForm(f);
        if (!T.emailValid(d.email)) return T.toast('Format email tidak valid.', 'err');
        if (!T.hpValid(d.wa)) return T.toast('Nomor WhatsApp harus diawali 08, 10–15 digit.', 'err');
        if (bukti.length < p.buktiMin) return T.toast('Unggah minimal ' + p.buktiMin + ' tangkapan layar.', 'err');
        if (!f.setuju.checked) return T.toast('Centang pernyataan di atas tombol kirim.', 'err');
        const belum = wajib.filter(a => !dibuka.has(a.id));
        if (belum.length && !await T.konfirmasi('Anda belum membuka ' + belum.length + ' akun dari halaman ini (' + belum.map(a => '@' + esc(a.handle)).join(', ') + '). Yakin sudah mengikuti semuanya? Klaim akan ditolak bila ada yang belum.', { ya: 'Sudah, kirim' })) return;
        const akun = {};
        p.isian.forEach(x => { akun[x.platform] = d['u_' + x.platform]; });
        const btn = f.querySelector('button[type=submit]'); btn.disabled = true; btn.innerHTML = '<span class="spinner"></span> Mengirim…';
        const r = await T.api('promo.klaim', { nama: d.nama, email: d.email, wa: d.wa, akun, bukti: bukti.map(b => ({ b64: b.b64, mime: b.mime })), setuju: true }, { tulis: true });
        btn.disabled = false; btn.textContent = 'Kirim klaim promo';
        if (!r.success) return T.toast(r.message, 'err');
        T.ls.set('pembeli', Object.assign({}, pre, { nama: d.nama, email: d.email, wa: d.wa }));
        T.ls.set('klaimPromo', { id: r.data.id_klaim, email: d.email });
        const ck = $('#form-cek-klaim');
        $('[name=id]', ck).value = r.data.id_klaim; $('[name=email]', ck).value = d.email;
        f.outerHTML = '<div class="kotak promo-blok" style="text-align:center" id="klaim-terkirim"><div class="info-box ok" style="justify-content:center">' + T.ikon('check') + ' Klaim terkirim</div><p style="margin:12px 0 4px">ID klaim Anda</p><div class="kode-besar">' + esc(r.data.id_klaim) + '</div>' +
          '<p class="mut kecil" style="margin-top:10px">' + esc(r.message) + ' Simpan ID ini untuk mengecek status.</p><button class="btn kecil garis" type="button" id="salin-klaim" style="margin-top:8px">' + T.ikon('copy', 16) + ' Salin ID</button></div>';
        $('#salin-klaim').onclick = () => T.salin(r.data.id_klaim, 'ID klaim disalin');
        $('#klaim-terkirim').scrollIntoView({ behavior: 'smooth', block: 'center' });
      };
      $('#form-cek-klaim').onsubmit = e => { e.preventDefault(); const d = T.bacaForm(e.target); statusKlaim(d.id.trim().toUpperCase(), d.email.trim(), true); };
      if (klaim && klaim.id) statusKlaim(klaim.id, klaim.email, false);
    });
  }
  async function statusKlaim(id, email, gulir) {
    const box = $('#promo-status');
    const r = await T.api('promo.status', { id_klaim: id, email });
    if (!r.success) { if (gulir) T.toast(r.message, 'err'); return; }
    const k = r.data;
    T.ls.set('klaimPromo', { id: k.id_klaim, email });
    let isi = '';
    if (k.status === 'MENUNGGU') isi = '<div class="info-box">' + T.ikon('info') + '<span>Klaim <b>' + esc(k.id_klaim) + '</b> sedang dicek admin. Kode dikirim ke WhatsApp &amp; email Anda setelah disetujui.</span></div>';
    else if (k.status === 'DISETUJUI') {
      T.ls.set('kodePromo', { kode: k.kode, email });
      isi = '<div class="kode-promo"><small>Kode promo pribadi Anda · ' + esc(k.potongan) + '</small><b>' + esc(k.kode) + '</b><span>Berlaku sampai ' + T.tgl(k.sampai) + ' · hanya untuk ' + esc(email) + ' · sekali pakai</span>' +
        '<div class="hero-aksi" style="justify-content:center"><button class="btn putih kecil" type="button" id="salin-fol">' + T.ikon('copy', 16) + ' Salin kode</button><a class="btn utama kecil" href="#/katalog/undangan">Pakai sekarang</a></div></div>';
    } else if (k.status === 'DIPAKAI') { T.ls.del('kodePromo'); isi = '<div class="info-box ok">' + T.ikon('check') + '<span>Kode <b>' + esc(k.kode) + '</b> sudah dipakai untuk pesanan ' + esc(k.kodePesanan || '') + '. Terima kasih!</span></div>'; }
    else { T.ls.del('kodePromo'); isi = '<div class="info-box warn">' + T.ikon('info') + '<span>Klaim <b>' + esc(k.id_klaim) + '</b> ' + esc(k.label) + '. ' + (k.alasan ? 'Alasan: ' + esc(k.alasan) + '. ' : '') + (k.status === 'DITOLAK' ? 'Perbaiki lalu kirim klaim baru di bawah.' : '') + '</span></div>'; }
    box.innerHTML = isi;
    const sb = $('#salin-fol'); if (sb) sb.onclick = () => T.salin(k.kode, 'Kode promo disalin');
    if (gulir) box.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }

  T.router({
    '/': beranda, '/katalog': halKatalog, '/t': halDetail, '/produk': halProduk, '/checkout': halCheckout,
    '/harga': halHarga, '/pesanan': halPesanan, '/kwitansi': halKwitansi, '/unduh': halUnduh, '/buat': halBuat, '/promo': halPromo,
    '/syarat': () => { T.tampil('hal-syarat'); scrollTo(0, 0); }, '/refund': () => { T.tampil('hal-refund'); scrollTo(0, 0); }, '/privasi': () => { T.tampil('hal-privasi'); scrollTo(0, 0); }, '*': beranda
  }, { setelah: k => { if (k !== '/katalog' && k !== '/pesanan') $$('#nav a').forEach(a => a.classList.toggle('aktif', a.dataset.nav === k)); } });
})();
