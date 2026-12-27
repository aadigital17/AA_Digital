/* ============================================================
 * AA_Digital — toko.js (halaman publik: katalog, detail,
 * checkout, cek pesanan, kwitansi PDF, verifikasi QR, unduhan)
 * ============================================================ */
(function () {
  'use strict';
  const T = window.TSD, E = window.Engine, $ = T.$, $$ = T.$$, esc = T.esc;
  const LINI = { undangan: 'UNDANGAN', kado: 'KADO', kartu: 'KADO', kalender: 'KALENDER' };
  const JUDUL_AWAL = document.title;
  const LABEL = { UNDANGAN: 'Undangan Digital', KADO: 'Kado Spesial', KALENDER: 'Kalender', UNDUHAN: 'Produk Digital' };
  // v3.2: Kartu Ucapan berbagi lini KADO, kalender bulanan berbagi lini KALENDER; labelnya mengikuti desainnya
  const SLUG = { undangan: 'Undangan Digital', kado: 'Kado Spesial', kartu: 'Kartu Ucapan', kalender: 'Kalender' };
  const GAYA32 = { kartun: '🎈 Kartun', superhero: '⚡ Superhero', adat: '🏮 Adat Nusantara', retro: '📼 Retro 90-an', catair: '🖌 Cat air', minimalis: '◻ Minimalis', pondok: '🧺 Cottagecore', langit: '🪐 Langit & bintang', popart: '💥 Pop-art', musiman: '🎊 Pesta & hari raya', elegan: '👑 Elegan', bunga: '🌸 Bunga & daun', tipografi: '🔤 Huruf besar', jelajah: '🧭 Petualangan', fokus: '📋 Rapi & fokus', islami: '🕌 Islami' };
  const PENERIMA = { pasangan: '💞 Pasangan', sahabat: '🤝 Sahabat', anak: '🧒 Anak', ortu: '👵 Orang tua', kerja: '💼 Rekan kerja' };
  const TUJUAN = { keluarga: '🏠 Keluarga', target: '🎯 Target & kerja', anak: '🎂 Anak & ulang tahun', ibadah: '🙏 Ibadah & hari besar', tabungan: '💰 Keuangan & tabungan' };
  const labelDari = f => f.ku ? 'Kartu Ucapan' : f.kb ? 'Kalender Bulanan' : f.lini === 'KALENDER' ? 'Kalender Kejutan' : LABEL[f.lini];
  const slugDari = f => f.ku ? 'kartu' : f.lini.toLowerCase();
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
  // v2.8: simpanan browser diikat ke meta.versi. Begitu admin menekan "Terbitkan katalog", data lama tidak dipakai lagi.
  let janjiMeta = null;
  async function ambilMeta(baru) {
    if (S.meta && !baru) return S.meta;
    if (janjiMeta) return janjiMeta;
    janjiMeta = (async () => {
      try { const r = await fetch('catalog/meta.json?t=' + Math.floor(Date.now() / 60000), { cache: 'no-cache' }); if (r.ok) { S.meta = Object.assign({ statis: true }, await r.json()); S.metaT = Date.now(); return S.meta; } } catch (e) { /* lanjut ke API */ }
      const r = await T.api('katalog.meta');
      S.meta = r.success ? r.data : (S.meta || { jumlah: {} }); S.metaT = Date.now();
      return S.meta;
    })();
    try { return await janjiMeta; } finally { janjiMeta = null; }
  }
  async function ambilStatis(nama, fallbackAksi, data) {
    const m = await ambilMeta();
    if (m.statis) { try { const r = await fetch('catalog/' + nama + '.json?v=' + encodeURIComponent(m.versi || '')); if (r.ok) return (await r.json()).items; } catch (e) { /* fallback */ } }
    const r = await T.api(fallbackAksi, data);
    return r.success ? (r.data.items || r.data) : null;
  }
  /** Tampilkan simpanan seketika, lalu ambil ulang bila versi katalog berubah (atau lewat 10 menit tanpa versi). */
  function swrVersi(kunci, ambil, onData) {
    const c = T.ls.get('swr:' + kunci), ada = !!(c && c.v);
    if (ada) onData(c.v);
    return ambilMeta().then(m => {
      if (ada && (m.versi ? c.ver === m.versi : Date.now() - c.t < 10 * 60e3)) return;
      return ambil().then(v => { if (v) { T.ls.set('swr:' + kunci, { v, t: Date.now(), ver: m.versi || '' }); onData(v); } else if (!ada) onData(null); });
    });
  }
  /** Desain buatan tangan selalu ikut di katalog walau berkas katalog belum diterbitkan ulang; yang ditutup admin tidak. */
  function lengkapi(lini, items) {
    if (!items) return items;
    const ada = {}, tutup = {}; items.forEach(x => { ada[x[0]] = 1; }); ((S.meta && S.meta.tutup) || []).forEach(k => { tutup[k] = 1; });
    const baru = E.kodeKhusus(lini).filter(k => !ada[k] && !tutup[k]).map(k => [k, E.nama(k), 0]);
    return baru.length ? baru.concat(items) : items;
  }
  function katalog(lini, onData) {
    if (S.kat[lini]) { onData(S.kat[lini]); return; }
    swrVersi('kat:' + lini, () => ambilStatis(lini.toLowerCase(), 'katalog.list', { lini }), v => { S.kat[lini] = lengkapi(lini, v); onData(S.kat[lini]); }).then(() => { if (S.kat[lini] && S.meta && (S.meta.tutup || []).length) { S.kat[lini] = lengkapi(lini, (T.ls.get('swr:kat:' + lini) || {}).v || S.kat[lini]); onData(S.kat[lini]); } });
  }
  // Tab yang lama dibiarkan terbuka: periksa versi katalog saat dibuka kembali.
  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState !== 'visible' || !S.meta || Date.now() - (S.metaT || 0) < 120e3) return;
    const lama = S.meta.versi;
    ambilMeta(true).then(m => { if (m.versi === lama) return; S.kat = {}; S.paket = S.produk = null; if (!$('#hal-katalog').hidden) katalog(S.filter.lini, () => gambarKatalog()); else if (!$('#hal-beranda').hidden) beranda(); });
  });
  function paket(onData) {
    if (S.paket) return onData(S.paket);
    swrVersi('paket', () => ambilStatis('paket', 'paket.list'), v => { S.paket = v; onData(v); });
  }
  function produk(onData) {
    if (S.produk) return onData(S.produk);
    swrVersi('produk', () => ambilStatis('produk', 'produk.publik'), v => { S.produk = v; onData(v); });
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
    if (lini === 'KALENDER' && kode) { const g = E.parse(kode), h = p.fitur || {}; return !g || (g.kb ? !!h.bulanan : !(h.bulanan && !h.maks_amplop)); }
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
    const ke = p.lini === 'UNDANGAN' ? '#/katalog/undangan' + (p.fitur && p.fitur.signature && !p.selamanya ? '/signature' : '') : '#/katalog/' + (p.lini === 'KADO' ? 'kado' : 'kalender' + (p.fitur && p.fitur.bulanan && !p.fitur.maks_amplop ? '/bulanan' : ''));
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
      const KU = E.D.kadoSpesial.reduce((s, t) => s + (t.jenis === 'kartu' ? t.varian.length : 0), 0), j = m.jumlah || {}, total = (j.UNDANGAN || 0) + (j.KADO || 0) + (j.KALENDER || 0);
      $('#hero-stat').innerHTML = '<div><b>' + (total ? total.toLocaleString('id-ID') : '4.500') + '+</b><span>template siap pakai</span></div><div><b>5 menit</b><span>dari pilih sampai bagikan</span></div><div><b>100%</b><span>bisa diedit sendiri</span></div>';
      $('#lini-grid').innerHTML = [
        ['undangan', 'envelope', 'Undangan Digital', 'Pernikahan, khitanan, aqiqah, ulang tahun. RSVP, ucapan, link tamu personal.', j.UNDANGAN],
        ['kado', 'gift', 'Kado Spesial', 'Kado yang dibuka sambil bermain: gelitik monster, pukul gong, putar kaset, nyalakan kembang api.', j.KADO ? Math.max(0, j.KADO - KU) : 0],
        ['kartu', 'send', 'Kartu Ucapan', 'Kartu lipat 3D dalam 12 gaya, lengkap dengan kata-kata untuk pasangan, sahabat, anak, orang tua, dan rekan kerja.', j.KADO ? KU : 0],
        ['kalender', 'calendar', 'Kalender', 'Kalender setahun untuk keluarga, target, anak, ibadah, dan tabungan. Ada juga kalender kejutan harian.', j.KALENDER]
      ].map(x => '<a class="kartu-lini" href="#/katalog/' + x[0] + '"><span class="ik-besar">' + T.ikon(x[1], 28) + '</span><h3>' + x[2] + '</h3><p class="mut">' + x[3] + '</p><span class="jml">' + (x[4] ? x[4].toLocaleString('id-ID') + ' template →' : 'Lihat template →') + '</span></a>').join('') +
        '<a class="kartu-lini" href="#/produk"><span class="ik-besar">' + T.ikon('download', 28) + '</span><h3>Produk Digital</h3><p class="mut">Template PowerPoint, Excel, Word & planner yang bisa diedit, alat pelatih, alat belajar, e-book, dan game.</p><span class="jml">Lihat produk →</span></a>';
    });
    if (window.TSDTema) TSDTema.beranda($('#cari-cepat'));
    const tg = $('#tema-grid');
    if (!tg.dataset.siap) {
      tg.dataset.siap = '1';
      const ornTema = id => E.D.ornamen.filter(o => o.tema === id);
      tg.innerHTML = E.D.tema.map((t, i) => {
        const o = ornTema(t.id)[0], kode = E.kode({ lini: 'UNDANGAN', L: [3, 13, 37, 20, 32, 46, 9][i % 7], P: t.palet[0], O: o.id });
        return '<a class="kartu-tema" href="#/katalog/undangan/' + t.id + '">' + E.thumb(kode) + '<span><b>' + esc(t.nama) + '</b><small>' + ornTema(t.id).map(x => esc(x.nama)).join(' · ') + '</small></span></a>';
      }).join('');
    }
    // v2.7: template yang belum terbit (meta.tutup) tidak dipajang; grid digambar ulang bila daftarnya berubah
    const tutup = {}; ((S.meta && S.meta.tutup) || []).forEach(k => { tutup[k] = 1; });
    const pajang = (t, sig) => t.varian.map((_, i) => E.kode(sig ? { sig: true, S: t.id, V: i + 1 } : { kon: true, K: t.id, V: i + 1 })).find(k => !tutup[k]) || '';
    const kunciGrid = () => kunciPers() + '|' + Object.keys(tutup).length;
    if (!S.metaSiap) ambilMeta().then(m => { S.metaSiap = 1; if ((m.tutup || []).length && !$('#hal-beranda').hidden) beranda(); });
    const isiSeri = (el, list, sig, ket) => { if (!el || el.dataset.siap === kunciGrid()) return; el.dataset.siap = kunciGrid(); el.innerHTML = list.map(t => { const k = pajang(t, sig); return k ? '<a class="kartu-sig" href="#/t/' + k + '">' + thumbP(k) + '<span><b>' + esc(t.nama) + '</b><small>' + esc(ket(t)) + '</small></span></a>' : ''; }).join(''); const sk = el.closest('.seksi'); if (sk) sk.hidden = !el.innerHTML; };
    const warnaSeri = t => t.varian.map(v => v.nama).join(' · ');
    const UTAMA = [13, 18, 14, 21, 19, 16, 1, 24, 15, 17, 22, 6], pilihSig = UTAMA.map(i => E.D.signature[i - 1]).filter(Boolean);
    isiSeri($('#sig-grid'), pilihSig, true, t => E.D.namaPembuka[t.pembuka]);
    const ks = $('#sig-kel'); if (ks && !ks.innerHTML) ks.innerHTML = Object.keys(E.D.kelompokSig).map(k => '<a href="#/katalog/undangan/signature/' + k + '">' + esc(E.D.kelompokSig[k]) + '</a>').join('') + '<a class="semua" href="#/katalog/undangan/signature">Lihat semua ' + E.D.signature.length + ' tema →</a>';
    isiSeri($('#kon-grid'), E.D.konsep.filter(t => !t.seri), false, t => t.deskripsi.split(':')[0]);
    isiSeri($('#ilu-grid'), E.D.konsep.filter(t => t.seri === 'ilustrasi'), false, warnaSeri);
    isiSeri($('#luk-grid'), E.D.konsep.filter(t => t.seri === 'lukis'), false, warnaSeri);
    isiSeri($('#kartun-grid'), E.D.konsep.filter(t => t.seri === 'kartun'), false, warnaSeri); isiSeri($('#ceria-grid'), E.D.konsep.filter(t => t.seri === 'ceria'), false, t => t.b === 'Padu' ? 'Lintas daerah' : (window.TSDTema ? TSDTema.DAERAH[t.kunci] : t.b)); isiSeri($('#gaya-grid'), E.D.konsep.filter(t => t.seri === 'gaya'), false, warnaSeri);
    ['petualang', 'popup', 'acara'].forEach(k => isiSeri($('#' + k + '-grid'), E.D.konsep.filter(t => t.seri === k), false, warnaSeri));
    const isiSp = (el, L, lini) => { if (!el || el.dataset.siap === kunciGrid()) return; el.dataset.siap = kunciGrid(); el.innerHTML = L.map(t => { const k = t.varian.map((_, i) => E.kode({ sp: true, lini, X: t.id, V: i + 1 })).find(x => !tutup[x]); return k ? '<a class="kartu-sig" href="#/t/' + k + '">' + E.thumb(k) + '<span><b>' + esc(t.nama) + '</b><small>' + esc(t.jenis === 'kartu' ? t.untuk.slice(0, 3).map(x => PENERIMA[x].slice(3)).join(' · ') : t.jenis === 'bulan' ? t.cocok.slice(0, 2).map(x => TUJUAN[x].slice(3)).join(' · ') : t.hint) + '</small></span></a>' : ''; }).join(''); };
    const KS = E.D.kadoSpesial, LS = E.D.kalSpesial; isiSp($('#kds-grid'), KS.filter(t => t.jenis === 'main').concat(KS.filter(t => !t.jenis)), 'KADO'); isiSp($('#kartu-grid'), KS.filter(t => t.jenis === 'kartu'), 'KADO'); isiSp($('#bulan-grid'), LS.filter(t => t.jenis === 'bulan'), 'KALENDER'); isiSp($('#kls-grid'), LS.filter(t => !t.jenis), 'KALENDER');
    if (window.TSDMusik) TSDMusik.muat().then(l => {
      const pilihan = ['surat-untukmu', 'ketawang-asmara', 'rindu-madinah', 'tifa-yospan', 'bossa-malam', 'balon-udara'].map(TSDMusik.cari).filter(Boolean); if (!pilihan.length) return;
      $('#seksi-musik').hidden = false; $('#musik-beranda').innerHTML = pilihan.map(m => TSDMusik.baris(m, {})).join('');
      $('#musik-ket').textContent = l.length + ' lagu: piano dan biola romantis, islami, gamelan sampai tifa Papua, Mandarin, pesta anak, seminar, gala, wisuda, dan Natal. Tinggal pilih di editor.';
    });
    const PUS = E.D.konsep.filter(t => t.seri === 'pusaka');
    isiSeri($('#pus-grid'), [0, 8, 2, 9, 1, 11, 5, 12, 7, 15].map(x => PUS[x]).filter(Boolean), false, warnaSeri);
    const hb = $('#harga-beranda');
    if (hb && !hb.dataset.siap) paket(list => { hb.dataset.siap = '1'; isiHarga(hb, (list || []).filter(p => p.lini === 'UNDANGAN')); });
    const ph = $('#paket-hemat');
    if (ph && !ph.dataset.siap) produk(l => { const pk = (l || []).filter(p => p.isi); $('#seksi-paket').hidden = !pk.length; if (pk.length) { ph.dataset.siap = '1'; ph.innerHTML = pk.slice(0, 8).map(kartuProduk).join(''); ikatBeli(ph); } });
    testimoni();
    const unggul = $('#unggulan');
    if (unggul.dataset.siap !== kunciPers()) {
      unggul.dataset.siap = kunciPers();
      unggul.innerHTML = ['UNDANGAN', 'KADO', 'KALENDER'].map(l => '<div class="wadah" style="margin-bottom:26px"><div class="seksi-kepala"><h2>' + LABEL[l] + ' terpopuler</h2><a class="btn kecil" href="#/katalog/' + l.toLowerCase() + '">Lihat semua</a></div><div class="grid-tpl" id="ung-' + l + '">' + T.skeleton(6) + '</div></div>').join('');
      ['UNDANGAN', 'KADO', 'KALENDER'].forEach(l => katalog(l, items => {
        const el = $('#ung-' + l); if (!el) return;
        el.innerHTML = (items || []).slice(0, 6).map((it, i) => kartuTpl(it, i < 2 && it[2] ? 'Terlaris' : '')).join('') || '<p class="mut">Template segera hadir.</p>';
        if (l === 'UNDANGAN' && items && items.length) $('#hero-ilu').innerHTML = [items.find(x => x[0] === 'KON-57-V1') || items[0], items.find(x => x[0] === 'KON-50-V1') || items[Math.min(7, items.length - 1)]].map(it => '<div class="ilu-kartu">' + thumbP(it[0]) + '</div>').join('') + '<div class="gelembung" style="width:220px;height:220px;right:-30px;top:-20px"></div>';
        if (l === 'KADO' && items && items.length && $('#hero-ilu').children.length) $('#hero-ilu').insertAdjacentHTML('beforeend', '<div class="ilu-kartu">' + E.thumb((items.find(x => x[0] === 'KDS-23-V1') || items.find(x => x[0] === 'KDS-05-V1') || items[0])[0]) + '</div>');
      }));
    }
  }

  // Data ulasan yang diperbarui di latar (SWR) → gambar ulang bagian "Kata pembeli" tanpa memuat ulang halaman
  T.on('segar', x => { if (x && x.action === 'ulasan.publik' && !$('#hal-beranda').hidden) { const el = $('#testimoni'); if (el) delete el.dataset.siap; testimoni(); } });

  // ---------- Katalog + filter ----------
  /** Seri buatan tangan: [id filter, ciri di E.parse, label, kelas label, judul panjang] */
  const SERI = [['kartun', 'ktn', '🎈 Kartun', 'lbl-ktn', '🎈 Seri Kartun'], ['superhero', 'hro', '⚡ Superhero', 'lbl-hro', '⚡ Seri Superhero'], ['adatceria', 'cer', '🏮 Adat Ceria', 'lbl-cer', '🏮 Seri Adat Ceria'], ['anekagaya', 'gys', '🎨 Aneka Gaya', 'lbl-gys', '🎨 Seri Aneka Gaya'], ['petualangan', 'pet', '🧭 Petualangan Anak', 'lbl-pet', '🧭 Seri Petualangan Anak'], ['popup', 'pop', '📖 Buku Pop-up', 'lbl-pop', '📖 Seri Buku Pop-up 3D'], ['acara', 'aca', '📣 Acara & Workshop', 'lbl-aca', '📣 Seri Acara & Workshop'], ['pusaka', 'pus', '❖ Pusaka', 'lbl-pus', '❖ Seri Pusaka Nusantara'], ['lukisan', 'luk', '🖌 Lukisan', 'lbl-luk', '🖌 Seri Lukisan'], ['ilustrasi', 'ilu', '🎨 Ilustrasi', 'lbl-ilu', '🎨 Seri Ilustrasi']];
  const urutSeri = t => ['kartun', 'ceria', 'gaya', 'petualang', 'popup', 'acara', 'pusaka', 'lukis', 'ilustrasi'].indexOf(t.seri) + 1 || 12;
  const seriDari = p => p && SERI.find(x => p[x[1]]);
  const NAMA_LAIN = { ktn: 'Kartun & superhero lain', hro: 'Superhero & kartun lain', cer: 'Adat daerah lain', gys: 'Gaya lain', pet: 'Petualangan lain', pop: 'Buku pop-up lain', aca: 'Tema acara lain', pus: 'Pusaka lain', luk: 'Lukisan lain', ilu: 'Ilustrasi lain' };
  function halKatalog(params) {
    const slug = params[0] || 'undangan', lini = LINI[slug] || 'UNDANGAN', temaAwal = params[1] && (lini === 'UNDANGAN' ? ['signature', 'konsep'].indexOf(params[1]) > -1 || SERI.find(x => x[0] === params[1]) || E.D.tema.find(t => t.id === params[1]) : lini === 'KALENDER' ? ['spesial', 'bulanan'].indexOf(params[1]) > -1 : slug === 'kartu' ? GAYA32[params[1]] : params[1] === 'spesial') ? params[1] : '', f3Awal = params[2] && (PENERIMA[params[2]] || TUJUAN[params[2]]) ? params[2] : '';
    T.tampil('hal-katalog');
    E.muatSemuaFont();
    $$('#nav a').forEach(a => a.classList.toggle('aktif', a.dataset.nav === '/katalog-' + slug));
    $('#kat-judul').textContent = SLUG[slug];
    const N = E.N;
    $('#kat-sub').textContent = { UNDANGAN: E.D.tema.length + ' tema · ' + N.L + ' layout · ' + N.O + ' ornamen · ' + N.P + ' palet warna. Semuanya bisa diedit sendiri.', KADO: slug === 'kartu' ? E.D.kadoSpesial.filter(t => t.jenis === 'kartu').length + ' desain kartu lipat dalam 12 gaya. Kata-katanya sudah disiapkan per penerima, warnanya bebas diganti.' : E.D.kadoSpesial.filter(t => t.jenis !== 'kartu').length + ' kado yang bisa dimainkan · ' + N.WK + ' wadah kado × ' + N.AK + ' animasi × ' + N.P + ' palet warna.', KALENDER: E.D.kalSpesial.filter(t => t.jenis === 'bulan').length + ' kalender setahun · ' + E.D.kalSpesial.filter(t => !t.jenis).length + ' kalender kejutan bergambar · ' + N.WC + ' bentuk amplop × ' + N.P + ' palet warna.' }[lini];
    $('#kat-tab').innerHTML = Object.keys(LINI).map(k => '<a class="chip ' + (k === slug ? 'aktif' : '') + '" href="#/katalog/' + k + '">' + SLUG[k] + '</a>').join('');
    if (S.filter.lini !== lini || S.filter.slug !== slug || temaAwal) { S.filter = { lini, slug, q: '', f1: '', f2: temaAwal, f3: temaAwal === 'signature' && E.D.kelompokSig[params[2]] ? params[2] : f3Awal, f4: '', urut: 'populer' }; $('#kat-cari').value = ''; $('#kat-urut').value = 'populer'; }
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
    if (lini === 'UNDANGAN' && S.filter.f2 === 'signature') return { f1: ['Warna', warna], f2: ['Tema', [['signature', '✦ Signature']].concat(SERI.map(x => [x[0], x[2]]), [['konsep', '◆ Konsep']], D.tema.map(t => [t.id, t.nama]))], f3: ['Kelompok', Object.keys(D.kelompokSig).map(k => [k, D.kelompokSig[k]])] };
    if (lini === 'UNDANGAN') return { f1: ['Warna', warna], f2: ['Tema', [['signature', '✦ Signature']].concat(SERI.map(x => [x[0], x[2]]), [['konsep', '◆ Konsep']], D.tema.map(t => [t.id, t.nama]))], f3: ['Gaya', [...new Set(D.cover.map(c => c.gaya))].map(g => [g, g[0].toUpperCase() + g.slice(1)])] };
    const pilih = (o, L, k) => Object.keys(o).filter(x => L.some(t => [].concat(t[k]).indexOf(x) > -1)).map(x => [x, o[x]]), KU = D.kadoSpesial.filter(t => t.jenis === 'kartu'), KM = D.kadoSpesial.filter(t => t.jenis === 'main'), KB = D.kalSpesial.filter(t => t.jenis === 'bulan'), nk = D.kategori.KADO.map(k => [k.id, k.nama]);
    if (S.filter.slug === 'kartu') return { f1: ['Warna', warna], f2: ['Gaya', pilih(GAYA32, KU, 'gaya')], f3: ['Untuk', Object.keys(PENERIMA).map(k => [k, PENERIMA[k]])], f4: ['Momen', nk] };
    if (lini === 'KADO' && S.filter.f2 === 'spesial') return { f1: ['Warna', warna], f2: ['Bentuk', [['spesial', '🎮 Bisa dimainkan']].concat(D.wadahKado.map(w => [String(w.id), w.nama]))], f3: ['Untuk', Object.keys(PENERIMA).map(k => [k, PENERIMA[k]])], f4: ['Momen', nk] };
    if (lini === 'KALENDER' && S.filter.f2 === 'bulanan') return { f1: ['Warna', warna], f2: ['Bentuk', [['bulanan', '📅 Kalender setahun'], ['spesial', '🎡 Kejutan bergambar']].concat(D.wadahKal.map(w => [String(w.id), w.nama]))], f3: ['Tujuan', Object.keys(TUJUAN).map(k => [k, TUJUAN[k]])], f4: ['Gaya', pilih(GAYA32, KB, 'gaya')] };
    const wadah = lini === 'KADO' ? D.wadahKado : D.wadahKal, efek = lini === 'KADO' ? D.efekKado : D.efekKal;
    return { f1: ['Warna', warna], f2: ['Bentuk', (lini === 'KADO' ? [['spesial', '🎮 Bisa dimainkan']] : [['bulanan', '📅 Kalender setahun'], ['spesial', '🎡 Kejutan bergambar']]).concat(wadah.map(w => [String(w.id), w.nama]))], f3: ['Efek', efek.map(e => [e, D.namaEfek[e] || e])] };
  }
  function cocok(kode, f) {
    const p = E.parse(kode); if (!p) return false;
    const pal = p.pal;
    if (f.f1 && pal.tag !== f.f1) return false;
    if (p.lini === 'UNDANGAN') {
      if (f.f2 === 'signature') { if (!p.sig) return false; }
      else if (f.f2 === 'konsep') { if (!p.kon || seriDari(p)) return false; }
      else if (SERI.find(x => x[0] === f.f2)) { if (!p[SERI.find(x => x[0] === f.f2)[1]]) return false; }
      else if (f.f2 && ((p.tema !== f.f2 && !(f.f2 === 'nusantara' && p.luk && p.kn.adat)) || (p.kon && !seriDari(p)))) return false;
      if (f.f3 && (f.f2 === 'signature' ? p.sg.kel : E.D.cover[p.cover - 1].gaya) !== f.f3) return false;
    } else {
      if (p.lini === 'KADO' && !!p.ku !== (f.slug === 'kartu')) return false;
      const t = p.sx || {}, punya = (k, v) => [].concat(t[k] || []).indexOf(v) > -1;
      if (f.slug === 'kartu') return (!f.f2 || punya('gaya', f.f2)) && (!f.f3 || punya('untuk', f.f3)) && (!f.f4 || punya('cocok', f.f4));
      if (f.f2 === 'bulanan') return !!p.kb && (!f.f3 || punya('cocok', f.f3)) && (!f.f4 || punya('gaya', f.f4));
      if (f.f2 === 'spesial') { if (!p.sp || p.kb) return false; if (p.lini === 'KADO') return (!f.f3 || punya('untuk', f.f3) || (!t.untuk && f.f3 !== 'kerja')) && (!f.f4 || punya('cocok', f.f4)); }
      else if (f.f2 && String(p.W) !== f.f2) return false;
      if (f.f3 && p.efek !== f.f3) return false;
    }
    return true;
  }
  function gambarKatalog() {
    const f = S.filter, items = S.kat[f.lini] || [];
    const op = opsiFilter(f.lini);
    if (!$('#kat-f4')) $('#kat-f3').insertAdjacentHTML('afterend', '<div class="chips" id="kat-f4"></div>');
    ['f1', 'f2', 'f3', 'f4'].forEach(k => {
      if (!op[k]) { $('#kat-' + k).innerHTML = ''; return; }
      $('#kat-' + k).innerHTML = '<span class="chip" style="border:0;background:none;padding-left:0;font-weight:800;color:var(--ink)">' + op[k][0] + ':</span>' +
        '<button class="chip ' + (!f[k] ? 'aktif' : '') + '" data-f="' + k + '" data-v="">Semua</button>' +
        op[k][1].map(o => '<button class="chip ' + (f[k] === o[0] ? 'aktif' : '') + '" data-f="' + k + '" data-v="' + esc(o[0]) + '">' + (o[2] ? '<i class="titik" style="background:' + o[2] + '"></i>' : '') + esc(o[1]) + '</button>').join('');
    });
    const q = f.q.toLowerCase();
    let hasil = items.filter(it => cocok(it[0], f) && (!q || (it[0] + ' ' + it[1]).toLowerCase().indexOf(q) > -1));
    if (f.urut === 'baru') hasil = hasil.slice().reverse();
    else if (f.urut === 'nama') hasil = hasil.slice().sort((a, b) => a[1].localeCompare(b[1]));
    $('#kat-jumlah').textContent = hasil.length.toLocaleString('id-ID') + ' template' + (items.length !== hasil.length && f.slug !== 'kartu' ? ' dari ' + items.length.toLocaleString('id-ID') : '');
    const tampil = hasil.slice(0, S.halaman * PER);
    $('#kat-grid').innerHTML = tampil.length ? tampil.map(it => kartuTpl(it, it[2] >= 3 ? 'Terlaris' : '')).join('') : '<div class="kosong-box" style="grid-column:1/-1">' + T.ikon('search') + '<p>Tidak ada template yang cocok. Coba ubah filter.</p></div>';
    $('#kat-lagi').hidden = tampil.length >= hasil.length;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('#hal-katalog .chip[data-f]');
    if (!b) return;
    S.filter[b.dataset.f] = b.dataset.v; if (b.dataset.f === 'f2' && S.filter.slug !== 'kartu') { S.filter.f3 = ''; S.filter.f4 = ''; } S.halaman = 1; gambarKatalog();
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
    const info = E.info(kode), kats = (E.D.kategori[f.lini] || []).filter(k => f.lini !== 'KALENDER' || !!k.bulan === !!f.kb), UC = window.TSDUcapan;
    const P = f.lini === 'UNDANGAN' && S.personal && S.personal.isian ? S.personal : null;
    const katAwal = P ? P.kategori : f.sig ? f.sg.cocok[0] : f.kon ? f.kn.cocok[0] : f.sp ? f.sx.cocok[0] : kats[0].id;
    const kat = (S.co && S.co.kode === kode && S.co.kategori) || katAwal;
    const und = f.lini === 'UNDANGAN';
    const DT = { format: (S.co && S.co.kode === kode && S.co.format) || (f.sig && f.sg.story ? 'story' : f.kon ? f.kn.format : 'gulir'), warna: E.warnaBersih(S.wrn && S.wrn.kode === kode ? S.wrn.w : S.co && S.co.kode === kode && S.co.isian && S.co.isian.warna) };
    if (f.sp && !f.kb && UC) { const lm = S.co && S.co.kode === kode && S.co.isian; DT.untuk = (lm && lm.untuk) || (S.filter.slug && PENERIMA[S.filter.f3] && (!f.sx.untuk || f.sx.untuk.indexOf(S.filter.f3) > -1) ? S.filter.f3 : f.sx.untuk ? f.sx.untuk[0] : 'pasangan'); DT.kata = 0; }
    const contoh = k => { let d = P ? OTO.dataPratinjau('UNDANGAN', k, kode, P.isian) : E.contoh(f.lini, k, f.tema, E.agamaDari(k, f)); if (f.br) d = E.contohDesain(kode, k, d); if (f.sp && !f.kb && UC && DT.untuk) { const u = UC.contoh(f, k, DT.untuk), a = UC.ambil(DT.untuk, k)[DT.kata % UC.ambil(DT.untuk, k).length]; Object.assign(d, { untuk: DT.untuk, penerima: u.penerima, pengirim: u.pengirim, judul: a[0], pesan: a[1] }); } if (f.ku && DT.nama) d.penerima = DT.nama; if (und) d.format = DT.format; const lg = window.TSDMusik && TSDMusik.saran(f, k, 1)[0]; d.musik = lg ? lg.id : ''; if (DT.warna) d.warna = DT.warna; return d; };
    const pr = P && persUnd();
    if (ctrlDetail) ctrlDetail.destroy();
    ctrlDetail = E.mount($('#det-host'), { kode, kategori: kat, mode: 'preview', data: contoh(kat), branding: '' });
    const ganti = k => '#/t/' + k;
    let pilihWarna, pilihTema = '';
    if (f.kon) {
      pilihWarna = f.kn.varian.map((v, i) => '<a class="chip ' + (f.V === i + 1 ? 'aktif' : '') + '" href="' + ganti(E.ganti(kode, { V: i + 1 })) + '"><i class="titik" style="background:' + v.c.pr + ';box-shadow:inset 0 0 0 3px ' + v.c.bg + '"></i>' + esc(v.nama) + '</a>').join('');
      pilihTema = '<h3 style="margin-top:12px">' + (NAMA_LAIN[(seriDari(f) || [])[1]] || 'Konsep lain') + '</h3><div class="chips" style="flex-wrap:wrap">' + E.D.konsep.filter(t => (t.seri || '') === (f.kn.seri || '')).map(t => '<a class="chip ' + (f.K === t.id ? 'aktif' : '') + '" href="' + ganti(E.kode({ kon: true, K: t.id, V: 1 })) + '">' + esc(t.nama) + '</a>').join('') + '</div>';
    } else if (f.sp) {
      const L = (f.lini === 'KADO' ? E.D.kadoSpesial : E.D.kalSpesial).filter(t => f.ku ? t.jenis === 'kartu' : f.kb ? t.jenis === 'bulan' : f.lini === 'KADO' ? t.jenis !== 'kartu' : !t.jenis);
      pilihWarna = f.sx.varian.map((v, i) => '<a class="chip ' + (f.V === i + 1 ? 'aktif' : '') + '" href="' + ganti(E.ganti(kode, { V: i + 1 })) + '"><i class="titik" style="background:' + v.c.pr + ';box-shadow:inset 0 0 0 3px ' + v.c.bg + '"></i>' + esc(v.nama) + '</a>').join('');
      pilihTema = '<h3 style="margin-top:12px">' + (f.ku ? 'Kartu lain' : f.kb ? 'Kalender setahun lain' : f.lini === 'KADO' ? 'Kado lain yang bisa dimainkan' : 'Kalender bergambar lain') + '</h3><div class="chips" style="flex-wrap:wrap">' + L.map(t => '<a class="chip ' + (f.X === t.id ? 'aktif' : '') + '" href="' + ganti(E.kode({ sp: true, lini: f.lini, X: t.id, V: 1 })) + '">' + esc(t.nama) + '</a>').join('') + '</div>';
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
    const cocokKat = f.sig ? f.sg.cocok : f.kon ? f.kn.cocok : f.sp ? f.sx.cocok : null, urutKat = cocokKat ? kats.slice().sort((x, y) => (cocokKat.indexOf(y.id) > -1) - (cocokKat.indexOf(x.id) > -1)) : kats;
    const opsiKat = und ? [...new Set(urutKat.map(k => k.grup || ''))].map(g => '<optgroup label="' + esc(g || 'Lainnya') + '">' + urutKat.filter(k => (k.grup || '') === g).map(k => '<option value="' + k.id + '"' + (k.id === kat ? ' selected' : '') + '>' + esc(k.nama) + '</option>').join('') + '</optgroup>').join('')
      : kats.map(k => '<option value="' + k.id + '"' + (k.id === kat ? ' selected' : '') + '>' + esc(k.nama) + '</option>').join('');
    const urSig = f.sig && window.TSDMewah ? window.TSDMewah.uraian(f) : null;
    $('#det-info').innerHTML = '<a href="#/katalog/' + slugDari(f) + (f.sig ? '/signature' : seriDari(f) ? '/' + seriDari(f)[0] : f.kon ? '/konsep' : f.ku ? '' : f.kb ? '/bulanan' : f.sp ? '/spesial' : '') + '" class="btn kecil garis">' + T.ikon('kiri', 16) + ' Kembali ke katalog</a>' +
      (f.sig ? '<div style="margin-top:14px"><span class="lbl-sig">✦ Seri Signature</span></div>' : seriDari(f) ? '<div style="margin-top:14px"><span class="' + seriDari(f)[3] + '">' + seriDari(f)[4] + '</span></div>' : f.sp ? '<div style="margin-top:14px"><span class="lbl-sp">' + (f.ku ? '💌 Kartu Ucapan' : f.kb ? '📅 Kalender setahun' : '🎮 Bisa dimainkan') + (f.sx.gaya ? ' · ' + GAYA32[f.sx.gaya].replace(/^\S+ /, '') : '') + '</span></div>' : f.kon ? '<div style="margin-top:14px"><span class="lbl-kon">◆ Seri Konsep</span></div>' : '') +
      '<h1 style="margin-top:' + (f.sig || f.kon || f.sp ? 8 : 14) + 'px">' + esc(E.nama(kode)) + '</h1><p class="mut">' + esc(labelDari(f)) + ' · <code>' + esc(kode) + '</code></p>' +
      (f.sig ? '<p style="margin:8px 0 0">' + esc(f.sg.deskripsi) + '</p>' : f.kon ? '<p style="margin:8px 0 0">' + esc(f.kn.deskripsi) + '</p>' : f.sp ? '<p style="margin:8px 0 0">' + esc(f.sx.deskripsi) + '</p>' : '') +
      (pr ? '<div class="info-box ok" style="margin-top:12px">✨ Pratinjau memakai datamu: <b>' + esc(pr.nama) + '</b>' + (pr.tgl ? ' · ' + esc(pr.tgl) : '') + '. <a href="#/katalog/undangan">Ubah atau lihat di desain lain</a></div>' : '') +
      '<div class="spek">' + [info.pembuka && 'Pembuka: ' + info.pembuka, urSig && 'Bingkai: ' + urSig.bingkai, urSig && 'Bunga: ' + urSig.bunga, !urSig && info.tema && 'Tema ' + info.tema, !urSig && info.layout && 'Layout ' + info.layout, !urSig && info.ornamen && 'Ornamen ' + info.ornamen, info.wadah && 'Wadah ' + info.wadah, info.animasi && 'Animasi ' + info.animasi, 'Palet ' + info.palet].filter(Boolean).map(x => T.badge(x, 'info')).join('') + '</div>' +
      '<div class="kotak"><h3>' + (f.sig || f.kon || f.sp ? 'Pilih varian warna' : 'Coba warna lain') + '</h3><div class="chips" style="flex-wrap:wrap">' + pilihWarna + '</div>' + (window.TSDWarna ? '<details class="wr-lipat" id="det-warna"' + (DT.warna ? ' open' : '') + '><summary><b>🎨 Ganti warna sendiri</b><small>Palet di atas hanya saran. Dominan, aksen, dan latar bebas kamu ganti.</small></summary><div id="det-warna-isi"></div></details>' : '') + pilihTema + '</div>' +
      (und && window.TSDPoster ? '<div class="kotak jt-poster"><div><h3>Termasuk kartu ucapan &amp; konten medsos</h3><p class="mut kecil">Save the date, terima kasih, dan hitung mundur dari desain yang sama, dalam ukuran kartu, feed, dan Story.</p></div><button type="button" class="btn kecil garis" id="det-poster">Lihat contohnya</button></div>' : '') +
      (f.sp && !f.kb && UC ? '<div class="kotak dt-untuk"><h3>Untuk siapa?</h3><div class="chips" style="flex-wrap:wrap" id="det-untuk">' + Object.keys(PENERIMA).filter(k => !f.sx.untuk || f.sx.untuk.indexOf(k) > -1).map(k => '<button type="button" class="chip" data-u="' + k + '">' + PENERIMA[k] + '</button>').join('') + '</div><label class="fld" style="margin-top:12px"><span>Nama penerima (langsung terlihat di pratinjau)</span><input class="inp" id="det-nama" maxlength="40" placeholder="contoh: Rani"></label><p class="dt-kata" id="det-kata"></p><button type="button" class="btn kecil garis" id="det-lain">↻ Kata-kata lain</button></div>' : '') +
      (f.ku ? '<div class="kotak jt-poster"><div><h3>Termasuk gambar siap kirim</h3><p class="mut kecil">Selain halaman web yang bisa dibuka seperti kartu lipat, kamu dapat gambar PNG bagian depan dan isinya untuk WhatsApp, feed, dan Story. Unduh dari editor setelah memesan.</p></div></div>' : '') +
      (f.kb ? '<div class="kotak"><h3>Yang bisa kamu isi</h3><ul class="dt-fitur"><li><b>Tanggal penting</b> sampai 150, dengan ikon dan hitung mundur</li><li><b>Target dan kebiasaan</b> yang bisa dicentang di HP</li><li><b>Tabungan</b> dengan setoran per bulan</li><li>Hari libur nasional dan cuti bersama 2027 sudah terpasang</li><li>Tombol simpan semua tanggal ke kalender HP</li></ul></div>' : '') +
      '<div class="kotak"><label class="fld"><span>' + (f.kb ? 'Tujuan kalender' : 'Jenis acara / momen') + '</span><select id="det-kat">' + opsiKat + '</select><small>Isi contoh di pratinjau menyesuaikan pilihan ini' + (und ? ', termasuk salam pembuka sesuai agama/adat.' : '.') + '</small></label>' +
      '<h3 style="margin-top:16px">Pilih paket</h3><div class="paket-list" id="det-paket">' + T.skeleton(2, 'baris') + '</div>' +
      '<button class="btn utama blok" id="det-pakai">' + T.ikon('sparkle', 18) + ' Pakai template ini</button>' +
      '<p class="mut kecil" style="margin-top:10px;text-align:center">Tidak perlu akun. Link editor pribadi dikirim ke WhatsApp setelah pembayaran.</p>' +
      '<a class="btn garis blok" style="margin-top:10px" href="#/buat/' + slugDari(f) + '/' + kode + '">✨ Isi otomatis dengan data saya</a></div>';
    $('#det-info').insertAdjacentHTML('beforeend', '<div class="kotak" id="det-musik" hidden></div><div class="kotak" id="det-ulasan" hidden></div>');
    const musikDetail = k => {
      const el = $('#det-musik'), L = window.TSDMusik ? TSDMusik.saran(f, k, 3) : []; if (!el) return;
      el.hidden = !L.length;
      el.innerHTML = '<h3>Musik yang cocok</h3><ul class="ms-daftar">' + L.map(m => TSDMusik.baris(m, {})).join('') + '</ul><a class="btn kecil garis" href="#/musik">Dengarkan semua ' + TSDMusik.semua.length + ' lagu</a>';
    };
    if (window.TSDMusik) TSDMusik.muat().then(() => { if ($('#det-kat') && location.hash.toUpperCase().indexOf(kode) > -1) { musikDetail($('#det-kat').value); if (ctrlDetail) ctrlDetail.update(contoh($('#det-kat').value)); } });
    T.api('ulasan.publik', { kode }).then(r => {
      const el = $('#det-ulasan'); if (!el || !r.success || !r.data.jumlah) return;
      el.hidden = false;
      el.innerHTML = '<h3>Ulasan desain ini <span class="rata-ulasan">' + bintang(r.data.rata) + ' <b>' + String(r.data.rata).replace('.', ',') + '</b> (' + r.data.jumlah + ')</span></h3><div class="grid-ulasan satu">' + r.data.items.slice(0, 4).map(u => kartuUlasan(Object.assign({}, u, { kode: '' }))).join('') + '</div>';
    });
    const katSkrg = () => $('#det-kat').value;
    if ($('#det-poster')) $('#det-poster').onclick = () => TSDPoster.buka({ T, kode, data: contoh(katSkrg()), kategori: katSkrg(), contoh: true });
    if (window.TSDWarna) TSDWarna.panel($('#det-warna-isi'), { kode, warna: DT.warna, ubah: w => { DT.warna = E.warnaBersih(w); S.wrn = DT.warna ? { kode, w: DT.warna } : null; if (ctrlDetail) ctrlDetail.update(contoh(katSkrg())); } });
    if ($('#det-untuk')) {
      const segar = () => { const L = UC.ambil(DT.untuk, katSkrg()), a = L[DT.kata % L.length]; $$('#det-untuk [data-u]').forEach(b => b.classList.toggle('aktif', b.dataset.u === DT.untuk)); $('#det-kata').innerHTML = '<b>' + esc(a[0]) + '</b>' + esc(a[1]).replace(/\n/g, '<br>'); }, pasang = () => { segar(); if (ctrlDetail) ctrlDetail.update(contoh(katSkrg())); };
      $$('#det-untuk [data-u]').forEach(b => { b.onclick = () => { DT.untuk = b.dataset.u; DT.kata = 0; pasang(); }; }); $('#det-lain').onclick = () => { DT.kata++; pasang(); }; $('#det-nama').addEventListener('input', T.debounce(e => { DT.nama = e.target.value.trim(); if (ctrlDetail) ctrlDetail.update(contoh(katSkrg())); }, 300)); DT.segar = segar; segar();
    }
    $('#det-kat').onchange = e => { DT.kata = 0; if (DT.segar) DT.segar(); musikDetail(e.target.value); if (ctrlDetail) ctrlDetail.update(contoh(e.target.value), { kategori: e.target.value }); };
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
      if (DT.untuk) { const a = UC.ambil(DT.untuk, katSkrg()); S.co.isian = Object.assign(S.co.isian || {}, { untuk: DT.untuk, judul: a[DT.kata % a.length][0], pesan: a[DT.kata % a.length][1] }, DT.nama ? { penerima: DT.nama } : {}); }
      if (f.kb) S.co.isian = Object.assign(S.co.isian || {}, { tujuan: katSkrg() });
      if (DT.warna) S.co.isian = Object.assign(S.co.isian || {}, { warna: DT.warna });
      T.ls.set('co', S.co);
      T.go('#/checkout');
    };
  }
  function fiturTeks(p) {
    const f = p.fitur || {}, o = [];
    if (f.signature) o.push('tema Seri Signature + pembuka sinematik');
    if (f.foto) o.push(f.foto + ' foto');
    if (f.bulanan) o.push('kalender setahun: tanggal penting, target, kebiasaan, tabungan');
    if (f.maks_amplop) o.push('hingga ' + f.maks_amplop + ' amplop');
    if (f.tamu === 0) o.push('tamu sepuasnya'); else if (f.tamu) o.push(f.tamu.toLocaleString('id-ID') + ' tamu');
    if (f.musik) o.push(f.musik_sendiri ? 'musik latar + unggah lagu sendiri' : 'musik latar');
    if (f.lagu_kami) o.push('Lagu Kami (YouTube/Spotify)');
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
    KADO: 'Contoh: Kartu ucapan terima kasih untuk Ibu dari Dimas, bergaya cat air. Atau: kado ulang tahun untuk Rani, gelitik monster, warna pink.',
    KALENDER: 'Contoh: Kalender keluarga 2027 bergaya adat, warna hijau. Atau: kalender Ramadhan buat Mas Arif mulai 08/02/2027.'
  };
  const OTO = window.Otomatis;
  function halBuat(params) {
    T.tampil('hal-buat');
    E.muatSemuaFont();
    if (params[0] === 'kartu') { B.pref.jenis = 'kartu'; B.manual.jenis = 1; }
    const pl = LINI[params[0]], pk = params[1] && E.parse(params[1]);
    if (pl && pl !== B.lini) { B.lini = pl; B.liniManual = true; B.kategori = (E.D.kategori[pl][0] || {}).id; B.f = {}; B.pref = params[0] === 'kartu' ? { jenis: 'kartu' } : {}; B.manual = params[0] === 'kartu' ? { jenis: 1 } : {}; }
    if (pk && pk.sp && pk.lini === B.lini && !pk.sx.cocok.includes(B.kategori)) { B.kategori = pk.sx.cocok[0]; B.manual.kategori = 1; } if (pk && pk.ku) B.pref.jenis = 'kartu';
    if (pk && pk.lini === B.lini) { B.pilih = pk.kode; B.pilihManual = true; if (pk.tema) { B.pref.tema = pk.tema; B.manual.tema = 1; } if (pk.sig) { B.pref.signature = '1'; B.manual.signature = 1; } if (pk.kon) { B.pref.konsep = String(pk.K); B.manual.konsep = 1; delete B.pref.tema; } if (pk.sp) { B.pref.spesial = String(pk.X); B.manual.spesial = 1; delete B.pref.wadah; } }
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
    ['tema', 'warna', 'gaya', 'sub', 'wadah', 'spesial', 'signature', 'sigTema', 'konsep', 'format', 'jenis', 'untuk'].forEach(k => { if (!B.manual[k]) { if (h[k] !== undefined) B.pref[k] = h[k]; else if (!diam) delete B.pref[k]; } });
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
    $$('#b-kat [data-kat]').forEach(b => { b.onclick = () => { B.kategori = b.dataset.kat; B.manual.kategori = 1; if (B.lini === 'KALENDER') { delete B.pref.spesial; delete B.pref.wadah; delete B.pref.gaya; B.pilih = ''; B.pilihManual = false; gambarPrefBuat(); } gambarDataBuat(); hitungRek(); }; });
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
      if (B.lini === 'KADO') h += pilihUntuk() + fieldBuat('pesan', 'Pesan (kosongkan untuk pesan otomatis)', { tipe: 'textarea', ph: nk.pesan }) + fieldBuat('jadwal', 'Jadwal buka (opsional)', { tipe: 'datetime-local', bantu: 'Kado baru bisa dibuka pada waktu ini (jam server WIB).' });
      else if (!(E.D.kategori.KALENDER.find(k => k.id === B.kategori) || {}).bulan) h += fieldBuat('mulai', 'Amplop pertama dibuka tanggal', { tipe: 'date', bantu: 'Satu amplop terbuka setiap hari mulai tanggal ini.' });
    }
    $('#b-data').innerHTML = h;
    $$('#b-data [data-bu]').forEach(b => { b.onclick = () => { const a = window.TSDUcapan.ambil(b.dataset.bu, B.kategori)[0]; Object.assign(B.f, { untuk: b.dataset.bu, judul: a[0], pesan: a[1] }); B.pref.untuk = b.dataset.bu; B.manual.pesan = 1; gambarDataBuat(); hitungRek(); }; });
    $$('#b-data [data-bw]').forEach(b => { b.onclick = () => { const a = window.TSDUcapan.ambil(B.f.untuk, B.kategori)[+b.dataset.bw]; Object.assign(B.f, { judul: a[0], pesan: a[1] }); gambarDataBuat(); pratinjauBuat(); }; });
    $$('#b-data [data-bk]').forEach(el => el.addEventListener('input', T.debounce(() => { B.f[el.dataset.bk] = el.value; B.manual[el.dataset.bk] = 1; pratinjauBuat(); }, 250)));
  }
  /** Kata-kata siap pakai per penerima; mengetuk satu pilihan mengisi kolom pesan. */
  function pilihUntuk() { const U = window.TSDUcapan; if (!U) return ''; const u = B.f.untuk || ''; return '<div class="fld dt-untuk"><span>Untuk siapa?</span><div class="chips wrap">' + Object.keys(PENERIMA).map(k => '<button type="button" class="chip' + (k === u ? ' aktif' : '') + '" data-bu="' + k + '">' + PENERIMA[k] + '</button>').join('') + '</div>' + (u ? '<div class="dt-pilihan">' + U.ambil(u, B.kategori).map((a, i) => '<button type="button" data-bw="' + i + '"><b>' + esc(a[0]) + '</b><small>' + esc(a[1]) + '</small></button>').join('') + '</div>' : '') + '</div>'; }
  function chipsPref(k, label, opsi, kosong) {
    return '<div class="chips wrap"><span class="lbl-grup">' + label + '</span><button type="button" class="chip ' + (!B.pref[k] ? 'aktif' : '') + '" data-pk="' + k + '" data-pv="">' + (kosong || 'Bebas') + '</button>' +
      opsi.map(o => '<button type="button" class="chip ' + (String(B.pref[k]) === String(o[0]) ? 'aktif' : '') + '" data-pk="' + k + '" data-pv="' + esc(o[0]) + '">' + (o[2] ? '<i class="titik" style="background:' + o[2] + '"></i>' : '') + esc(o[1]) + '</button>').join('') + '</div>';
  }
  function gambarPrefBuat() {
    const D = E.D, warna = [];
    D.palet.forEach(p => { if (!warna.find(w => w[0] === p.tag)) warna.push([p.tag, p.tag[0].toUpperCase() + p.tag.slice(1), p.c.pr]); });
    let h = '';
    if (B.lini === 'UNDANGAN') h += chipsPref('signature', 'Seri', [['1', '✦ Signature (pembuka sinematik)']], 'Semua') + chipsPref('konsep', 'Seri bergambar', D.konsep.slice().sort((a, b) => urutSeri(a) - urutSeri(b)).map(t => [String(t.id), ({ kartun: t.kel === 'superhero' ? '⚡ ' : '🎈 ', ceria: '🏮 ', gaya: '🎨 ', ilustrasi: '🖼 ', lukis: '🖌 ', pusaka: '❖ ', acara: '📣 ', petualang: '🧭 ', popup: '📖 ' }[t.seri] || '◆ ') + t.nama]), 'Semua') + chipsPref('tema', 'Tema', D.tema.map(t => [t.id, t.nama])) + chipsPref('warna', 'Warna', warna) + chipsPref('gaya', 'Gaya', [...new Set(D.cover.map(c => c.gaya))].map(g => [g, g[0].toUpperCase() + g.slice(1)])) +
      chipsPref('format', 'Tampilan', [['story', '📱 Story (geser seperti Instagram)'], ['aplikasi', '▦ Aplikasi (menu di bawah)']], 'Gulir biasa');
    else if (B.lini === 'KADO') { const kt = B.pref.jenis === 'kartu'; h += chipsPref('jenis', 'Bentuk', [['main', '🎮 Kado yang dimainkan'], ['kartu', '💌 Kartu ucapan']], 'Semua') + chipsPref('gaya', 'Gaya', Object.keys(GAYA32).filter(g => D.kadoSpesial.some(t => t.gaya === g)).map(g => [g, GAYA32[g]])) + chipsPref('spesial', kt ? '💌 Desain kartu' : '🎮 Desain kado', D.kadoSpesial.filter(t => kt ? t.jenis === 'kartu' : t.jenis !== 'kartu').map(t => [String(t.id), t.nama]), 'Semua') + (kt ? '' : chipsPref('wadah', 'Wadah kado', D.wadahKado.map(w => [w.id, w.nama]))) + chipsPref('warna', 'Warna', warna); }
    else if ((D.kategori.KALENDER.find(k => k.id === B.kategori) || {}).bulan) h += chipsPref('gaya', 'Gaya', Object.keys(GAYA32).filter(g => D.kalSpesial.some(t => t.gaya === g)).map(g => [g, GAYA32[g]])) + chipsPref('spesial', '📅 Desain kalender', D.kalSpesial.filter(t => t.jenis === 'bulan').map(t => [String(t.id), t.nama]), 'Semua') + chipsPref('warna', 'Warna', warna);
    else h += chipsPref('spesial', B.lini === 'KADO' ? '🎮 Kado yang bisa dimainkan' : '🎡 Kalender bergambar', (B.lini === 'KADO' ? D.kadoSpesial : D.kalSpesial).filter(t => !t.jenis).map(t => [String(t.id), t.nama]), 'Semua') + chipsPref('wadah', B.lini === 'KADO' ? 'Wadah kado' : 'Bentuk amplop', (B.lini === 'KADO' ? D.wadahKado : D.wadahKal).map(w => [w.id, w.nama])) + chipsPref('warna', 'Warna', warna);
    $('#b-pref').innerHTML = h;
    $$('#b-pref [data-pk]').forEach(b => { b.onclick = () => { const k = b.dataset.pk; if (b.dataset.pv) B.pref[k] = b.dataset.pv; else delete B.pref[k]; if (k === 'tema') delete B.pref.sub; if (k === 'jenis') { delete B.pref.spesial; delete B.pref.wadah; delete B.pref.gaya; } B.manual[k] = 1; if (k === 'format') { gambarPrefBuat(); pratinjauBuat(); return; } B.pilih = ''; B.pilihManual = false; gambarPrefBuat(); hitungRek(); }; });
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
  const hemat = p => p.normal > p.harga ? Math.round((p.normal - p.harga) / p.normal * 100) : 0;
  const gambarProduk = (p, w) => p.gambar ? '<img src="' + esc(E.img(p.gambar, w)) + '" alt="" loading="lazy" referrerpolicy="no-referrer">' : T.ikon('file', 64);
  function kartuProduk(p) {
    const gratis = !p.harga, h = hemat(p);
    return '<div class="kartu-tpl kartu-produk">' + (h ? '<span class="pita hemat">Hemat ' + h + '%</span>' : '') + '<a class="th" href="#/produk/' + encodeURIComponent(p.id) + '" aria-label="Detail ' + esc(p.nama) + '">' + gambarProduk(p, 700) + '</a>' +
      '<span class="meta">' + (p.kategori ? '<small class="kat">' + esc(p.isi ? p.isi.length + ' produk · ' + p.kategori : p.kategori) + '</small>' : '') + '<a class="nm" href="#/produk/' + encodeURIComponent(p.id) + '"><b>' + esc(p.nama) + '</b></a><small>' + esc(String(p.deskripsi || '').split('\n')[0]).slice(0, 96) + '</small>' +
      '<span class="baris-beli"><b class="hg">' + (h ? '<s>' + T.rp(p.normal) + '</s> ' : '') + (gratis ? 'Gratis' : T.rp(p.harga)) + '</b><button class="btn kecil utama" data-beli="' + esc(p.id) + '">' + (gratis ? 'Ambil' : 'Beli') + '</button></span></span></div>';
  }
  function beliProduk(id) { S.co = { lini: 'UNDUHAN', id_produk: id }; T.ls.set('co', S.co); T.go('#/checkout'); }
  const ikatBeli = el => $$('[data-beli]', el).forEach(b => { b.onclick = () => beliProduk(b.dataset.beli); });
  const PETUNJUK = {
    ppt: ['Cara memakai file PowerPoint', ['Buka di PowerPoint 2016 ke atas, Google Slides (unggah ke Drive), atau WPS.', 'Klik teks untuk mengganti. Klik kanan foto → Ubah Gambar.', 'Ganti semua warna sekaligus: tab Desain → Varian → Warna.', 'Menu dan tombol bekerja saat mode presentasi (F5). Simpan jadi PDF lewat Ekspor.']],
    word: ['Cara memakai dokumen Word', ['Buka di Word, Google Docs, atau WPS.', 'Isi bagian yang ditandai kuning.', 'Simpan salinan baru setiap kali memakai, lalu kirim sebagai PDF.']],
    excel: ['Cara memakai file Excel', ['Buka di Excel, Google Sheets (unggah ke Drive), atau WPS.', 'Isi hanya sel berwarna kuning. Sel lain berisi rumus.', 'Data di dalamnya hanya contoh. Hapus sebelum dipakai.']],
    pdf: ['Cara memakai file PDF', ['Baca di HP, tablet, atau laptop.', 'Untuk mencetak: kertas sesuai ukuran di deskripsi, skala 100%.', 'Cetak ulang kapan saja untuk pemakaian pribadi.']],
    gambar: ['Cara memakai gambar', ['Ekstrak file zip, lalu simpan gambarnya ke galeri HP.', 'Kirim lewat WhatsApp atau unggah ke media sosial.']],
    game: ['Cara bermain', ['Buka link game pribadi dari WhatsApp/email di HP.', 'Pilih game, lalu ikuti petunjuk di layar.', 'File HTML bisa dimainkan tanpa internet. Kartu PDF tinggal dicetak.']],
    belajar: ['Cara memakai alat belajar', ['Buka link belajar pribadi dari WhatsApp/email di HP, tablet, atau laptop.', 'Bintang dan kartu tersimpan di perangkat yang dipakai.', 'File HTML bisa dibuka tanpa internet. File PDF/Excel bisa dicetak atau diedit.']],
    paket: ['Cara menerima paket', ['Setelah pembayaran dikonfirmasi, satu link pribadi dikirim ke WhatsApp dan email.', 'Buka link itu, lalu unduh isi paket satu per satu.', 'Petunjuk pakai tiap produk ada di dalam filenya.']]
  };
  const kunciPetunjuk = p => p.isi ? 'paket' : PETUNJUK[p.petunjuk] ? p.petunjuk : /game/i.test(p.kategori) ? 'game' : /excel/i.test(p.kategori) ? 'excel' : 'pdf';
  const htmlPetunjuk = (k, buka) => PETUNJUK[k] ? '<details class="petunjuk"' + (buka ? ' open' : '') + '><summary>' + T.ikon('info', 18) + ' ' + PETUNJUK[k][0] + '</summary><ol>' + PETUNJUK[k][1].map(x => '<li>' + esc(x) + '</li>').join('') + '</ol></details>' : '';
  /** Deskripsi: baris berawalan • menjadi daftar centang. */
  function htmlDesk(t) {
    const b = String(t || '').split('\n').filter(x => x.trim()); let h = '', ul = false;
    b.forEach(x => { const m = x.match(/^\s*[•-]\s*(.*)/); if (m) { if (!ul) { h += '<ul class="cek-list">'; ul = true; } h += '<li>' + T.ikon('check', 18) + '<span>' + esc(m[1]) + '</span></li>'; } else { if (ul) { h += '</ul>'; ul = false; } h += '<p>' + esc(x) + '</p>'; } });
    return h + (ul ? '</ul>' : '');
  }
  function halProdukDetail(id) {
    T.tampil('hal-produk-detail'); const el = $('#pd-detail');
    if (el.dataset.id !== id) { el.dataset.id = id; el.innerHTML = T.skeleton(2, 'kartu'); scrollTo(0, 0); }
    produk(list => {
      if (el.dataset.id !== id) return; list = list || [];
      const p = list.find(x => x.id === id), cari = i => list.find(x => x.id === i);
      if (!p) { el.innerHTML = '<div class="info-box err">Produk tidak ditemukan. <a href="#/produk">Lihat semua produk</a></div>'; return; }
      const h = hemat(p), paketnya = list.filter(x => x.isi && x.isi.indexOf(id) > -1).sort((a, b) => a.harga - b.harga), link = location.origin + location.pathname + '#/produk/' + encodeURIComponent(id);
      const serupa = list.filter(x => x.id !== id && x.kategori === p.kategori).slice(0, 4);
      el.innerHTML = '<a href="#/produk" class="btn kecil garis">' + T.ikon('kiri', 16) + ' Semua produk</a><div class="pd-atas"><div class="pd-gambar">' + gambarProduk(p, 1080) + '</div><div class="pd-info"><small class="kat">' + esc(p.kategori || 'Produk digital') + '</small><h1>' + esc(p.nama) + '</h1>' +
        '<p class="pd-harga">' + (h ? '<s>' + T.rp(p.normal) + '</s>' : '') + '<b>' + (p.harga ? T.rp(p.harga) : 'Gratis') + '</b>' + (h ? '<span class="badge ok">Hemat ' + T.rp(p.normal - p.harga) + '</span>' : '') + '</p>' + (h ? '<p class="mut kecil" style="margin:-6px 0 12px">Harga coret = jumlah harga satuan isi paket.</p>' : '') +
        '<div class="hero-aksi"><button class="btn utama" data-beli="' + esc(p.id) + '">' + (p.harga ? 'Beli sekarang' : 'Ambil gratis') + '</button><button class="btn" id="pd-bagi">' + T.ikon('send', 18) + ' Bagikan</button></div>' +
        '<ul class="pd-janji"><li>' + T.ikon('check', 16) + ' Sekali bayar lewat Lynk.id</li><li>' + T.ikon('check', 16) + ' Link pribadi dikirim ke WhatsApp & email</li>' + (p.alat ? '<li>' + T.ikon('check', 16) + ' Bisa dibuka langsung di browser HP</li>' : '') + '</ul>' + htmlDesk(p.deskripsi) + '</div></div>' +
        (p.isi ? '<h2 class="pd-jd">Isi paket (' + p.isi.length + ' produk)</h2><div class="pd-isi">' + p.isi.map(i => { const x = cari(i); return x ? '<a href="#/produk/' + encodeURIComponent(i) + '"><span class="gb">' + gambarProduk(x, 240) + '</span><span><b>' + esc(x.nama) + '</b><small>' + esc(String(x.deskripsi || '').split('\n')[0]).slice(0, 110) + '</small></span><em>' + (x.harga ? T.rp(x.harga) : 'Gratis') + '</em></a>' : ''; }).join('') +
          '<div class="tot"><span>Harga satuan</span><s>' + T.rp(p.normal) + '</s></div><div class="tot b"><span>Harga paket</span><b>' + T.rp(p.harga) + '</b></div></div>' : '') +
        (!p.isi && paketnya.length ? '<h2 class="pd-jd">Lebih hemat dengan paket</h2><div class="pd-saran">' + paketnya.slice(0, 3).map(x => '<a href="#/produk/' + encodeURIComponent(x.id) + '"><span class="gb">' + gambarProduk(x, 240) + '</span><span><b>' + esc(x.nama) + '</b><small>' + x.isi.length + ' produk, termasuk ' + esc(p.nama) + '</small><span class="hg"><s>' + T.rp(x.normal) + '</s> ' + T.rp(x.harga) + '</span></span></a>').join('') + '</div>' : '') +
        htmlPetunjuk(kunciPetunjuk(p), true) +
        '<details class="petunjuk"><summary>' + T.ikon('info', 18) + ' Pertanyaan yang sering muncul</summary><dl><dt>Kapan file dikirim?</dt><dd>Setelah pembayaran dikonfirmasi, link dikirim otomatis ke WhatsApp dan email yang Anda isi.</dd><dt>Berapa kali bisa diunduh?</dt><dd>Beberapa kali dalam masa berlaku link. Sisa jatah tertulis di halaman unduh. Bila habis, minta link baru di Cek Pesanan.</dd><dt>Boleh dijual lagi?</dt><dd>Tidak. File untuk dipakai sendiri, keluarga, kelas, klub, atau usaha Anda. Hasil akhirnya boleh dibagikan.</dd></dl></details>' +
        (serupa.length ? '<h2 class="pd-jd">Produk serupa</h2><div class="grid-tpl grid-produk">' + serupa.map(kartuProduk).join('') + '</div>' : '') +
        '<p class="mut" style="margin:22px 0 0;text-align:center">Belum menemukan yang dicari? <a href="#/masukan/desain">Usulkan produk baru</a></p>';
      ikatBeli(el); const jd = $('.pd-info h1', el); if (jd) document.title = p.nama + ' — ' + (S.cfg.NAMA_TOKO || 'AA_Digital');
      $('#pd-bagi').onclick = () => { if (navigator.share) navigator.share({ title: p.nama, url: link }).catch(() => { }); else T.salin(link, 'Link produk disalin'); };
    });
  }
  function halProduk(params) {
    if (params && params[0] && params[0] !== 'kategori') return halProdukDetail(decodeURIComponent(params[0]));
    if (params && params[0] === 'kategori' && params[1]) S.filter.produk = decodeURIComponent(params[1]);
    T.tampil('hal-produk');
    $('#produk-grid').innerHTML = T.skeleton(4);
    const cr = $('#produk-cari'), ur = $('#produk-urut'); $('#ik-cari-pd').innerHTML = T.ikon('search', 18);
    produk(list => {
      list = list || [];
      const kat = ['Semua'].concat(list.map(p => p.kategori).filter((k, i, a) => k && a.indexOf(k) === i));
      function gambar() {
        const pilih = S.filter.produk && kat.indexOf(S.filter.produk) > -1 ? S.filter.produk : 'Semua', q = cr.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
        $('#produk-kat').innerHTML = kat.length > 2 ? kat.map(k => '<button class="chip' + (k === pilih ? ' aktif' : '') + '" data-kat="' + esc(k) + '">' + esc(k) + ' <small>' + (k === 'Semua' ? list.length : list.filter(p => p.kategori === k).length) + '</small></button>').join('') : '';
        let t = list.filter(p => pilih === 'Semua' || p.kategori === pilih).filter(p => { const s = (p.nama + ' ' + p.kategori + ' ' + p.deskripsi).toLowerCase(); return q.every(w => s.indexOf(w) > -1); });
        if (ur.value === 'murah') t = t.slice().sort((a, b) => a.harga - b.harga); else if (ur.value === 'nama') t = t.slice().sort((a, b) => a.nama.localeCompare(b.nama, 'id'));
        $('#produk-grid').innerHTML = t.length ? t.map(kartuProduk).join('') : '<div class="kosong-box" style="grid-column:1/-1">' + T.ikon('package') + (list.length ? '<p>Tidak ada produk yang cocok dengan "' + esc(cr.value.trim()) + '".</p><p><a class="btn kecil" href="#/masukan/desain">Usulkan produk ini</a></p>' : '<p>Produk digital segera hadir.</p>') + '</div>';
        $('#produk-jumlah').textContent = t.length ? t.length + ' produk' : '';
        $$('#produk-kat [data-kat]').forEach(b => { b.onclick = () => { S.filter.produk = b.dataset.kat; gambar(); }; });
        ikatBeli($('#produk-grid'));
      }
      gambar(); let tm; cr.oninput = () => { clearTimeout(tm); tm = setTimeout(gambar, 160); }; ur.onchange = gambar;
    });
  }

  // ---------- Saran & masukan ----------
  const JENIS_MS = [['SARAN', '💡', 'Saran fitur'], ['DESAIN', '🎨', 'Minta desain / produk'], ['KENDALA', '🛠️', 'Ada kendala'], ['PUJIAN', '💙', 'Pujian'], ['LAINNYA', '💬', 'Lainnya']];
  const PUAS = [['😞', 'Kecewa'], ['😕', 'Kurang'], ['🙂', 'Cukup'], ['😊', 'Puas'], ['🤩', 'Sangat puas']];
  function halMasukan(params) {
    T.tampil('hal-masukan'); scrollTo(0, 0);
    const awal = { desain: 'DESAIN', kendala: 'KENDALA' }[(params || [])[0]] || 'SARAN', el = $('#ms-form'), asal = S.halSebelum || '';
    el.innerHTML = '<form class="kotak" id="f-masukan" novalidate><fieldset class="ms-jenis"><legend>Tentang apa?</legend>' + JENIS_MS.map(j => '<label><input type="radio" name="jenis" value="' + j[0] + '"' + (j[0] === awal ? ' checked' : '') + '><span><i>' + j[1] + '</i>' + j[2] + '</span></label>').join('') + '</fieldset>' +
      '<label class="fld"><span>Masukan Anda</span><textarea name="isi" rows="5" maxlength="1500" required placeholder="Contoh: Saya ingin undangan khitanan bertema bola dengan foto anak di sampul."></textarea><small id="ms-sisa">0 / 1500</small></label>' +
      '<fieldset class="ms-puas"><legend>Seberapa puas dengan website ini? (opsional)</legend>' + PUAS.map((x, i) => '<label title="' + x[1] + '"><input type="radio" name="puas" value="' + (i + 1) + '"><span aria-hidden="true">' + x[0] + '</span><small>' + x[1] + '</small></label>').join('') + '</fieldset>' +
      '<div class="form-grid"><label class="fld setengah"><span>Nama (opsional)</span><input name="nama" maxlength="60" autocomplete="name"></label><label class="fld setengah"><span>WhatsApp (opsional)</span><input name="wa" inputmode="tel" autocomplete="tel" placeholder="0812…"></label><label class="fld"><span>Email (opsional)</span><input name="email" type="email" autocomplete="email" placeholder="nama@email.com"></label></div>' +
      '<p class="mut kecil" style="margin:8px 0 0">Isi WhatsApp atau email bila ingin kami balas. Kontak hanya dipakai untuk membalas masukan ini.</p><label class="ms-jebak" aria-hidden="true">Situs<input name="situs" tabindex="-1" autocomplete="off"></label><button class="btn utama blok" style="margin-top:14px">Kirim masukan</button></form>';
    const f = $('#f-masukan'), t = f.elements.isi; t.oninput = () => { $('#ms-sisa').textContent = t.value.length + ' / 1500'; };
    f.onsubmit = async e => {
      e.preventDefault(); const d = { halaman: asal, perangkat: navigator.userAgent.slice(0, 60) }; new FormData(f).forEach((v, k) => { d[k] = String(v).trim(); });
      if (d.isi.length < 10) { T.toast('Tulis masukan minimal 10 karakter.', 'err'); t.focus(); return; }
      const b = $('button.utama', f); b.disabled = true; b.innerHTML = '<span class="spinner"></span> Mengirim…';
      const r = await T.api('masukan.kirim', d, { tulis: true }); b.disabled = false; b.textContent = 'Kirim masukan';
      if (!r.success) return T.toast(r.message, 'err');
      el.innerHTML = '<div class="kotak ms-ok"><span aria-hidden="true">🙏</span><h2>Terima kasih!</h2><p class="mut">Masukan Anda sudah kami terima dan dibaca langsung oleh tim.' + (d.wa || d.email ? ' Balasan dikirim ke kontak yang Anda isi.' : '') + '</p><div class="hero-aksi" style="justify-content:center"><button class="btn" id="ms-lagi">Kirim masukan lain</button><a class="btn utama" href="#/">Kembali ke beranda</a></div></div>';
      $('#ms-lagi').onclick = () => halMasukan([]);
    };
    T.api('masukan.publik', {}).then(r => {
      const x = $('#ms-publik'); if (!r.success || !r.data || !r.data.length) { x.hidden = true; return; }
      x.hidden = false; x.innerHTML = '<h2>Dari masukan Anda</h2><p class="mut">Usulan yang sedang dan sudah kami kerjakan.</p><ul class="ms-list">' + r.data.map(m => '<li><span class="badge ' + (m.status === 'SELESAI' ? 'ok' : 'info') + '">' + esc(m.label) + '</span><span>' + esc(m.teks) + '</span></li>').join('') + '</ul>';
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
      $('#co-isi').innerHTML = (co.isian && co.isian.warna && window.TSDWarna ? '<div class="info-box ok" style="margin-bottom:12px">' + TSDWarna.titik(Object.assign({ dom: 'transparent', aks: 'transparent', latar: 'transparent' }, co.isian.warna)) + ' <span><b>Warna pilihanmu ikut tersimpan.</b> Masih bisa diganti kapan saja di editor.</span></div>' : '') + (co.isian && Object.keys(co.isian).some(k => k !== 'warna' && k !== 'format') ? '<div class="info-box ok" style="margin-bottom:12px">✨ <span><b>Dibuat otomatis.</b> Data yang kamu tulis langsung terisi ke ' + esc(LABEL[co.lini].toLowerCase()) + ' setelah pembayaran terverifikasi.</span></div>' : '') +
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
        (d.akses && d.akses.edit ? '<a class="btn utama blok" style="margin-top:16px" href="' + esc(d.akses.edit) + '">Buka editor sekarang</a>' : '') + (d.akses && d.akses.main ? '<a class="btn utama blok" style="margin-top:16px" href="' + esc(d.akses.main) + '">Main game sekarang</a>' : '') + (d.akses && d.akses.belajar ? '<a class="btn utama blok" style="margin-top:16px" href="' + esc(d.akses.belajar) + '">Buka alat belajar</a>' : '') + (d.akses && d.akses.unduh ? '<a class="btn ' + (d.akses.main || d.akses.belajar ? 'garis' : 'utama') + ' blok" style="margin-top:' + (d.akses.main || d.akses.belajar ? '10' : '16') + 'px" href="' + esc(d.akses.unduh) + '">' + (d.akses.main ? 'Unduh file game & kartu cetak' : d.akses.belajar ? 'Unduh file' : 'Unduh sekarang') + '</a>' : '') +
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
    const tk = encodeURIComponent(token), belajar = (info.alat || []).filter(x => x.jenis === 'belajar'), web = info.game || belajar.length;
    box.innerHTML = '<div class="kotak" style="text-align:center">' + (info.gambar ? '<img src="' + esc(E.img(info.gambar, 600)) + '" alt="" style="border-radius:16px;margin:0 auto 12px;max-height:220px" referrerpolicy="no-referrer">' : '<div style="color:var(--pr);margin-bottom:8px">' + T.ikon('file', 56) + '</div>') +
      '<h2>' + esc(info.nama) + '</h2><p class="mut">' + esc(String(info.deskripsi || '').split('\n')[0]) + '</p><div class="spek" style="justify-content:center">' + T.badge(info.isi ? info.isi.length + ' produk' : (info.ukuran || 0) + ' MB', 'info') + '<span id="sisa-unduh">' + T.badge('Sisa ' + info.sisa + 'x unduh', info.sisa ? 'ok' : 'err') + '</span>' + T.badge('Berlaku s.d. ' + T.tgl(info.berlaku), 'mut') + '</div>' +
      (info.game ? '<a class="btn utama blok" style="margin-bottom:10px" href="game.html#t=' + tk + '">' + T.ikon('play', 18) + ' Main game di HP</a><p class="mut kecil" style="margin:0 0 12px">Main lewat browser tidak mengurangi jatah unduh. Simpan halaman game sebagai bookmark.</p>' : '') +
      (belajar.length ? '<a class="btn utama blok" style="margin-bottom:10px" href="belajar.html#t=' + tk + '">' + T.ikon('play', 18) + ' Buka alat belajar</a><p class="mut kecil" style="margin:0 0 12px">Membuka lewat browser tidak mengurangi jatah unduh. Simpan halamannya sebagai bookmark.</p>' : '') +
      (!r.success ? '<div class="info-box err">' + esc(r.message) + '</div>' : info.isi ? '<div class="unduh-list">' + info.isi.map(x => '<div><span class="gb">' + (x.gambar ? '<img src="' + esc(E.img(x.gambar, 160)) + '" alt="" referrerpolicy="no-referrer">' : T.ikon('file', 28)) + '</span><span><b>' + esc(x.nama) + '</b><small>' + (x.ada ? (x.ukuran || '<0,1') + ' MB' : 'Belum tersedia, hubungi admin') + '</small></span><button class="btn kecil utama" data-unduh="' + esc(x.id) + '"' + (x.ada ? '' : ' disabled') + ' aria-label="Unduh ' + esc(x.nama) + '">' + T.ikon('download', 16) + ' Unduh</button></div>').join('') + '</div>'
        : '<button class="btn ' + (web ? 'garis' : 'utama') + ' blok" data-unduh="">' + T.ikon('download', 18) + (info.game ? ' Unduh file game & kartu cetak' : belajar.length ? ' Unduh semua file' : ' Unduh sekarang') + '</button>') + '</div>' +
      htmlPetunjuk(kunciPetunjuk(info), true) + '<p class="mut kecil" style="text-align:center;margin-top:14px">Ada kendala atau ide? <a href="#/masukan">Kirim masukan</a></p>';
    $$('[data-unduh]', box).forEach(b => {
      const asli = b.innerHTML;
      b.onclick = async () => {
        b.disabled = true; b.innerHTML = '<span class="spinner"></span> Mengunduh…';
        const x = await T.api('unduh.ambil', Object.assign({ token }, b.dataset.unduh ? { id: b.dataset.unduh } : {}), { tulis: true, timeout: 120000 });
        b.disabled = false; b.innerHTML = x.success ? T.ikon('check', 16) + ' Unduh lagi' : asli;
        if (!x.success) return T.toast(x.message, 'err');
        $('#sisa-unduh').innerHTML = T.badge('Sisa ' + x.data.sisa + 'x unduh', x.data.sisa ? 'ok' : 'err');
        if (x.data.mode === 'b64') {
          const bin = atob(x.data.b64), arr = new Uint8Array(bin.length);
          for (let i = 0; i < bin.length; i++) arr[i] = bin.charCodeAt(i);
          const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([arr], { type: x.data.mime })); a.download = x.data.namaFile || 'unduhan'; a.click();
          T.toast('Unduhan dimulai. Sisa ' + x.data.sisa + 'x.', 'ok');
        } else { T.toast(x.message, 'ok'); window.open(x.data.url, '_blank', 'noopener'); }
      };
    });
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

  // ---------- Daftar musik ----------
  function halMusik() {
    T.tampil('hal-musik'); scrollTo(0, 0);
    if (halMusik.siap || !window.TSDMusik) return;
    halMusik.siap = true;
    const acara = [].concat(E.D.kategori.UNDANGAN, E.D.kategori.KADO, E.D.kategori.KALENDER).filter((k, i, a) => a.findIndex(x => x.id === k.id) === i && k.id !== 'umum');
    TSDMusik.pasang($('#musik-daftar'), { acara });
  }

  if (window.TSDTema) TSDTema.pasang({ T, thumb: thumbP, paket, paketCocok, tutup: () => { const t = {}; ((S.meta && S.meta.tutup) || []).forEach(k => { t[k] = 1; }); return t; } });
  T.router({
    '/': beranda, '/musik': halMusik, '/tema': (p, q) => TSDTema.halaman(p, q), '/katalog': halKatalog, '/t': halDetail, '/produk': halProduk, '/checkout': halCheckout,
    '/harga': halHarga, '/pesanan': halPesanan, '/kwitansi': halKwitansi, '/unduh': halUnduh, '/buat': halBuat, '/promo': halPromo, '/masukan': halMasukan,
    '/syarat': () => { T.tampil('hal-syarat'); scrollTo(0, 0); }, '/refund': () => { T.tampil('hal-refund'); scrollTo(0, 0); }, '/privasi': () => { T.tampil('hal-privasi'); scrollTo(0, 0); }, '*': beranda
  }, { setelah: k => { if (k !== '/t' && ctrlDetail) { ctrlDetail.destroy(); ctrlDetail = null; } if (k !== '/masukan') S.halSebelum = location.hash.slice(0, 120); if (k !== '/produk') document.title = JUDUL_AWAL; if (k !== '/katalog' && k !== '/pesanan') $$('#nav a').forEach(a => a.classList.toggle('aktif', a.dataset.nav === k)); } });
})();
