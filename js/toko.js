/* ============================================================
 * bungsaini.digital — toko.js (halaman publik: katalog, detail,
 * checkout, cek pesanan, kwitansi PDF, verifikasi QR, unduhan)
 * ============================================================ */
(function () {
  'use strict';
  const T = window.TSD, E = window.Engine, $ = T.$, $$ = T.$$, esc = T.esc;
  const LINI = { undangan: 'UNDANGAN', kado: 'KADO', kartu: 'KADO', kalender: 'KALENDER' };
  const JUDUL_AWAL = document.title;
  const LABEL = { UNDANGAN: 'Undangan Digital', KADO: 'Kado Spesial', KALENDER: 'Kalender', UNDUHAN: 'Produk Digital' };
  // v3.2: Kartu Ucapan berbagi lini KADO, kalender bulanan berbagi lini KALENDER; labelnya mengikuti desainnya
  const SLUG = { undangan: 'Undangan Digital', kado: 'Kado Spesial', kartu: 'Kartu Ucapan', kalender: 'Kalender Tujuan' };
  // v3.3: nama penerima, bentuk, dan gaya diambil dari pandu.js supaya sama di katalog, detail, dan Buat Otomatis
  const PD = window.TSDPandu, GAYA32 = Object.keys(PD.GAYA).reduce((o, k) => { o[k] = PD.namaGaya(k); return o; }, {});
  const PENERIMA = Object.keys(PD.PENERIMA).reduce((o, k) => { o[k] = PD.PENERIMA[k].nama; return o; }, {});
  const TUJUAN = PD.TUJUAN, namaP = k => PD.PENERIMA[k].nama;
  const labelDari = f => f.ku ? 'Kartu Ucapan' : f.kb ? 'Kalender Bulanan' : f.lini === 'KALENDER' ? 'Kalender Kejutan' : LABEL[f.lini];
  const slugDari = f => f.ku ? 'kartu' : f.lini.toLowerCase();
  const S = { kat: {}, meta: null, paket: null, produk: null, co: null, filter: {}, halaman: 1, cfg: {} };
  const PER = 48;

  // ---------- Inisialisasi ----------
  $('#menu-hp').innerHTML = T.ikon('menu');
  $('#ik-cari').innerHTML = T.ikon('search', 18);
  const bukaMenu = v => { const b = $('#nav').classList.toggle('buka', v), m = $('#menu-hp'); m.innerHTML = T.ikon(b ? 'x' : 'menu'); m.setAttribute('aria-expanded', b); m.setAttribute('aria-label', b ? 'Tutup menu' : 'Buka menu'); };
  $('#menu-hp').onclick = () => bukaMenu();
  $$('#nav a').forEach(a => a.addEventListener('click', () => bukaMenu(false)));
  document.addEventListener('keydown', e => { if (e.key === 'Escape' && $('#nav').classList.contains('buka')) { bukaMenu(false); $('#menu-hp').focus(); } });
  T.config().then(c => {
    S.cfg = c || {};
    if (c && c.NAMA_TOKO) { $('#nama-toko').innerHTML = T.merek(c.NAMA_TOKO); $('#kaki-nama').textContent = c.NAMA_TOKO; document.title = c.NAMA_TOKO + ' — Undangan, Kado, Kartu & Kalender Digital'; }
    $$('[data-cfg]').forEach(el => { const v = c && c[el.dataset.cfg]; if (v) el.textContent = el.dataset.cfg === 'WA_ADMIN_PUBLIK' ? '+' + v : v; });
    if (c && c.WA_ADMIN_PUBLIK) { const w = $('#wa-admin'); w.href = 'https://wa.me/' + c.WA_ADMIN_PUBLIK + '?text=' + encodeURIComponent('Halo admin, saya mau tanya…'); w.innerHTML = T.ikon('wa', 28); w.hidden = false; }
    TSDJasaHal.segarkan();
    $$('.tenang').forEach(el => tenang(el.parentNode, el.dataset.jenis));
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
    if (lini !== 'UNDANGAN') items = items.filter(x => !E.pensiun(x[0]));   // v3.3: desain polosan tidak dipajang lagi
    const ada = {}, tutup = {}; items.forEach(x => { ada[x[0]] = 1; }); ((S.meta && S.meta.tutup) || []).forEach(k => { tutup[k] = 1; });
    const baru = E.kodeKhusus(lini).filter(k => !ada[k] && !tutup[k]).map(k => [k, E.nama(k), 0]);
    const semua = baru.length ? baru.concat(items) : items; return lini === 'UNDANGAN' ? semua : PD.urut(semua, lini);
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
  const labelPaket = p => /^best value$/i.test(p.label || '') ? 'Nilai Terbaik' : p.label || '';
  const rapiPoin = x => { const t = String(x).replace(/^[^A-Za-z0-9“"]+/, ''); return t.charAt(0).toUpperCase() + t.slice(1); };
  function kartuPilihPaket(p, nama, cek) {
    const poin = p.keunggulan && p.keunggulan.length ? p.keunggulan : fiturTeks(p);
    return '<label class="paket' + (p.sorot ? ' sorot' : '') + '"><input type="radio" name="' + nama + '" value="' + esc(p.id) + '"' + (cek ? ' checked' : '') + '><div><b>' + esc(p.nama) + '</b>' +
      (p.label ? ' <span class="badge-label">' + esc(labelPaket(p)) + '</span>' : '') + (p.selamanya ? ' <span class="badge-lt">Aktif selamanya</span>' : '') + (p.promo && PROMO && PROMO.aktif ? ' <span class="badge-fol">Bisa diskon follower</span>' : '') +
      '<p class="mut kecil">' + esc(p.slogan || p.deskripsi || '') + '</p><ul>' + poin.map(rapiPoin).map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></div><span class="harga">' + hargaHtml(p, true) + '</span></label>';
  }
  function kartuHarga(p) {
    const poin = p.keunggulan && p.keunggulan.length ? p.keunggulan : fiturTeks(p);
    const ke = p.lini === 'UNDANGAN' ? '#/katalog/undangan' + (p.fitur && p.fitur.signature && !p.selamanya ? '/signature' : '') : '#/katalog/' + (p.lini === 'KADO' ? 'kado' : 'kalender' + (p.fitur && p.fitur.bulanan && !p.fitur.maks_amplop ? '/bulanan' : ''));
    return '<article class="kartu-harga' + (p.sorot ? ' sorot' : '') + (p.selamanya ? ' lifetime' : '') + '">' + (p.label ? '<span class="pita-harga">' + esc(labelPaket(p)) + '</span>' : '') +
      '<h3>' + esc(p.nama.replace(/^(Undangan|Kado|Kalender)\s+/, '')) + '</h3><div class="harga-besar">' + hargaHtml(p) + '</div>' + (p.slogan ? '<p class="slogan">' + esc(p.slogan) + '</p>' : '') +
      '<ul class="poin-harga">' + poin.map(rapiPoin).map(x => { const i = x.indexOf(':'); return '<li>' + (i > 0 && i < 48 ? '<b>' + esc(x.slice(0, i)) + '</b>' + esc(x.slice(i)) : esc(x)) + '</li>'; }).join('') + '</ul>' +
      '<a class="btn ' + (p.sorot || p.selamanya ? 'utama' : 'garis') + ' blok" href="' + ke + '">Pilih Tema</a></article>';
  }
  function isiHarga(el, list) { if (el) el.innerHTML = list.length ? list.map(kartuHarga).join('') : '<p class="mut">Paket belum tersedia.</p>'; }
  function halHarga() {
    T.tampil('hal-harga');
    $$('#nav a').forEach(a => a.classList.toggle('aktif', a.dataset.nav === '/harga'));
    paket(list => { list = list || []; isiHarga($('#harga-und'), list.filter(p => p.lini === 'UNDANGAN')); isiHarga($('#harga-kad'), list.filter(p => p.lini === 'KADO')); isiHarga($('#harga-kal'), list.filter(p => p.lini === 'KALENDER')); });
    tenang($('#tenang-harga'), 'desain');
  }
  // ---------- v3.4: kartu produk seragam (nama, alasan singkat, warna, harga mulai, tombol) ----------
  const NAMA_ACARA = {}; E.D.kategori.UNDANGAN.forEach(k => { NAMA_ACARA[k.id] = k.nama.split(' / ')[0]; });
  const COCOK_TEMA = (window.TSDTema && TSDTema.COCOK_DASAR) || {};
  const cocokAcara = f => f.sig ? f.sg.cocok : f.kon ? f.kn.cocok : (COCOK_TEMA[f.tema] || '').split(' ').filter(Boolean);
  const daftarKata = L => L.length > 1 ? L.slice(0, -1).join(', ') + ' & ' + L[L.length - 1] : L[0] || '';
  /** Satu kalimat alasan memilih desain ini. */
  function alasan(f) {
    if (f.lini === 'UNDANGAN') { const a = cocokAcara(f).slice(0, 2).map(k => NAMA_ACARA[k]).filter(Boolean); return a.length ? 'Untuk ' + daftarKata(a).toLowerCase() : 'Cocok untuk momen spesial'; }
    if (f.lini === 'KADO') { const u = f.sx.untuk || []; return u.length > 4 ? 'Cocok untuk siapa saja' : 'Untuk ' + daftarKata(u.slice(0, 2).map(namaP)).toLowerCase(); }
    if (f.kb) return 'Untuk ' + f.sx.cocok.slice(0, 2).map(x => TUJUAN[x].replace(/^\S+ /, '')).join(', ').toLowerCase();
    return 'Satu kejutan setiap hari';
  }
  /** Harga termurah yang bisa memakai desain ini. Dihitung sekali per kelompok paket. */
  const HM = {};
  const kelompokHarga = f => f.lini + (f.sig ? ':sig' : f.kon ? ':kon' : f.kb ? ':bulan' : f.lini === 'UNDANGAN' ? ':' + f.tema : '');
  function hargaMulai(kode, f) {
    if (!S.paket || !f) return 0; const k = kelompokHarga(f);
    if (HM[k] === undefined) HM[k] = S.paket.filter(p => paketCocok(p, f.lini, kode)).reduce((m, p) => m && m < p.harga ? m : p.harga, 0);
    return HM[k];
  }
  const mulaiLini = l => { const L = (l === 'UNDUHAN' ? S.produk : (S.paket || []).filter(p => p.lini === l)) || []; return L.reduce((m, p) => p.harga && (!m || p.harga < m) ? p.harga : m, 0); };
  /** Isi harga yang belum tampil karena daftar paket baru selesai dimuat. */
  function isiHargaMulai() {
    $$('[data-hm]:empty').forEach(el => { const h = hargaMulai(el.dataset.hm, E.parse(el.dataset.hm)); if (h) el.innerHTML = 'Mulai <b>' + T.rp(h) + '</b>'; });
    $$('[data-mulai]').forEach(el => { const h = mulaiLini(el.dataset.mulai); if (h) { el.textContent = 'Mulai ' + T.rp(h); el.hidden = false; } });
  }
  function kartuTpl(it, pita) {
    const kode = it[0], f = E.parse(kode); if (!f) return '';
    const v = f.sp ? f.sx.varian : f.sig ? f.sg.varian : f.kon ? f.kn.varian : null, nm = f.sp ? f.sx.nama : f.sig ? f.sg.nama : f.kon ? f.kn.nama : it[1], h = hargaMulai(kode, f);
    return '<a class="kartu-tpl kt' + (f.sp ? ' kt-sp' : '') + '" href="#/t/' + kode + '"><span class="kt-gbr">' + (f.sp ? E.thumb(kode) : thumbP(kode)) + (pita ? '<span class="pita">' + esc(pita) + '</span>' : '') + '</span>' +
      '<span class="meta"><b>' + esc(nm) + '</b><small>' + esc(alasan(f)) + (it[3] ? ' · ★ ' + String(it[3]).replace('.', ',') : '') + (it[2] ? ' · dipakai ' + it[2] + '×' : '') + '</small>' +
      '<span class="kt-warna">' + (v ? v.slice(0, 4).map((x, i) => '<i style="--a:' + x.c.pr + ';--b:' + (x.n && x.n[1] || x.c.ac) + '"' + (i + 1 === f.V ? ' class="kini"' : '') + '></i>').join('') : '') + '<i class="bebas"></i><em>Bisa custom warna</em></span>' +
      '<span class="kt-kaki"><span class="kt-harga" data-hm="' + kode + '">' + (h ? 'Mulai <b>' + T.rp(h) + '</b>' : '') + '</span><span class="kt-aksi">Pilih Tema Ini</span></span></span></a>';
  }
  // ---------- v3.4: penutup yang menenangkan keraguan pembeli ----------
  const TENANG = {
    desain: ['Masih ragu? Tenang.', [['list', 'Prosesnya jelas', 'Pilih, bayar, lalu link editor dikirim ke WhatsApp dan emailmu.'], ['wa', 'Boleh tanya dulu', 'Admin bantu jawab sebelum kamu memesan.'], ['check', 'Hasilnya rapi', 'Isi, foto, dan warna bisa kamu cek dulu sebelum dibagikan.']]],
    produk: ['Masih ragu? Tenang.', [['list', 'Prosesnya jelas', 'Bayar, lalu link unduh dikirim ke WhatsApp dan emailmu.'], ['wa', 'Boleh tanya dulu', 'Belum yakin filenya cocok? Tanya admin dulu.'], ['check', 'Filenya rapi', 'Tinggal diisi, petunjuk pakainya sudah disertakan.']]],
    jasa: ['Masih ragu? Tenang.', [['list', 'Prosesnya jelas', 'Isi, harga, dan tanggal selesai tertulis di penawaran.'], ['wa', 'Boleh tanya dulu', 'Konsultasi gratis, belum wajib jadi memesan.'], ['check', 'Hasilnya rapi', 'Kamu mencoba dan memberi revisi sebelum online.']]],
    checkout: ['Pesananmu aman', [['lock', 'Bayar lewat Lynk.id', 'Kami tidak menyimpan data kartu atau rekeningmu.'], ['mail', 'Bukti jelas', 'Kode pesanan, kwitansi, dan link dikirim ke WhatsApp dan email.'], ['wa', 'Ada yang bantu', 'Bingung di tengah jalan? Tanya admin kapan saja.']]]
  };
  function tenang(el, jenis, teks) {
    if (!el) return; const d = TENANG[jenis] || TENANG.desain, wa = S.cfg && S.cfg.WA_ADMIN_PUBLIK;
    el.innerHTML = '<aside class="tenang" data-jenis="' + jenis + '"><h2>' + d[0] + '</h2><ul>' + d[1].map(x => '<li>' + T.ikon(x[0], 22) + '<span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></li>').join('') + '</ul><p>' +
      (wa ? '<a class="btn utama" target="_blank" rel="noopener" href="https://wa.me/' + esc(wa) + '?text=' + encodeURIComponent(teks || 'Halo admin, saya mau tanya dulu sebelum pesan.') + '">' + T.ikon('wa', 18) + ' Tanya dulu lewat WhatsApp</a>' : '<a class="btn utama" href="#/masukan">Tanya admin</a>') + (jenis === 'checkout' || jenis === 'jasa' ? '' : '<a class="btn garis" href="#/refund">Aturan revisi &amp; refund</a>') + '</p></aside>';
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
  const cariKon = nm => E.D.konsep.find(t => t.nama === nm), cariSig = nm => E.D.signature.find(t => t.nama === nm), seriKon = (...k) => E.D.konsep.filter(t => k.indexOf(t.seri || '') > -1);
  /** Tab "Undangan sesuai gayamu": [id, nama tab, kalimat, alamat lihat semua, daftar tema]. */
  const PAMER = [
    ['pilihan', 'Pilihan kami', 'Belum tahu mau yang mana? Mulai dari sini.', '#/katalog/undangan', () => ['Sakura Haru', 'Taman Mawar', 'Andalusia'].map(cariSig).concat(['Kapten Pelangi', 'Jawa Gemilang', 'Dapur Monster Manis', 'Paspor Cinta', 'Kaset 90-an', 'Safari Nusantara', 'Pesta Minang'].map(cariKon))],
    ['mewah', 'Mewah & berbunga', 'Bunga bermekaran, bingkai emas, dan pembuka seperti film pendek.', '#/katalog/undangan/signature', () => [13, 18, 14, 21, 19, 16, 1, 24, 15, 17].map(i => E.D.signature[i - 1])],
    ['kartun', 'Kartun & superhero', 'Tokoh lucu buatan kami sendiri, pas untuk pesta si kecil.', '#/tema?kat=kartun,superhero', () => seriKon('kartun')],
    ['adat', 'Adat Nusantara', 'Busana, rumah, dan kain dari Jawa sampai Papua.', '#/tema?kat=adat', () => seriKon('ceria').slice(0, 7).concat(seriKon('pusaka').slice(0, 3))],
    ['gaya', 'Retro, cat air & anime', 'Dari majalah yang tenang sampai kaset 90-an.', '#/katalog/undangan/anekagaya', () => seriKon('gaya')],
    ['anak', 'Petualangan anak', 'Roket meluncur, kereta membawa nama si kecil.', '#/katalog/undangan/petualangan', () => seriKon('petualang')],
    ['popup', 'Buku pop-up 3D', 'Buku terbuka, pemandangannya berdiri.', '#/katalog/undangan/popup', () => seriKon('popup')],
    ['acara', 'Seminar & usaha', 'Lengkap dengan jadwal, sisa kuota, dan tombol daftar.', '#/katalog/undangan/acara', () => seriKon('acara')],
    ['lukis', 'Lukisan & ilustrasi', 'Bunga cat air dengan karakter yang bisa kamu ganti.', '#/katalog/undangan/lukisan', () => seriKon('lukis').slice(0, 6).concat(seriKon('ilustrasi').slice(0, 4))],
    ['konsep', 'Paspor, tiket & playlist', 'Undangan yang bercerita, tampil seperti aplikasi.', '#/katalog/undangan/konsep', () => seriKon('')]
  ];
  S.pamer = 'pilihan';
  function beranda() {
    if (window.TSDKonsepHal) TSDKonsepHal.beranda($('#beranda-konsep'));
    T.tampil('hal-beranda');
    E.muatSemuaFont();
    $$('#nav a').forEach(a => a.classList.remove('aktif'));
    const tutup = {}; ((S.meta && S.meta.tutup) || []).forEach(k => { tutup[k] = 1; });
    const kunciGrid = () => kunciPers() + '|' + Object.keys(tutup).length + '|' + (S.paket ? 1 : 0);
    if (!S.metaSiap) ambilMeta().then(() => { S.metaSiap = 1; if (!$('#hal-beranda').hidden) beranda(); });
    // Harga dan jumlah desain diisi setelah data termuat; tombol kategori utamanya statis di HTML supaya tampil lebih dulu.
    paket(() => { isiHargaMulai(); if (!S.hargaSiap) { S.hargaSiap = 1; if (!$('#hal-beranda').hidden) beranda(); } });
    const j = (S.meta && S.meta.jumlah) || {}, total = j.UNDANGAN ? j.UNDANGAN + E.kodeKhusus('KADO').concat(E.kodeKhusus('KALENDER')).filter(k => !tutup[k]).length : 0;
    $('#nilai').innerHTML = [['image', 'Bisa custom warna', 'Ganti sesukamu, tetap terbaca'], ['grid', 'Tema lengkap siap pilih', total ? total.toLocaleString('id-ID') + ' desain, tinggal isi' : 'Ribuan desain, tinggal isi'], ['card', 'Sekali bayar', 'Tanpa langganan bulanan'], ['phone', 'Edit sendiri dari HP', 'Cek dulu, baru bagikan']].map(x => '<li>' + T.ikon(x[0], 22) + '<span><b>' + x[1] + '</b><small>' + x[2] + '</small></span></li>').join('');
    if (window.TSDTema) TSDTema.beranda($('#cari-cepat'));
    // v2.7: template yang belum terbit (meta.tutup) tidak dipajang; deret digambar ulang bila daftarnya berubah
    const kodeBuka = (t, b) => t.varian.map((_, i) => E.kode(Object.assign({}, b, { V: i + 1 }))).find(k => !tutup[k]);
    const deret = (el, kodes, tanda) => { const k = kunciGrid() + '|' + (tanda || ''); if (!el || el.dataset.siap === k) return; el.dataset.siap = k; el.innerHTML = kodes.filter(Boolean).map(x => kartuTpl([x, E.nama(x), 0])).join(''); const sk = el.closest('.seksi'); if (sk) sk.hidden = !el.innerHTML; };
    const tb = $('#pamer-tab'), gambarPamer = () => {
      const p = PAMER.find(x => x[0] === S.pamer) || PAMER[0];
      tb.innerHTML = PAMER.map(x => '<button type="button" class="chip' + (x === p ? ' aktif' : '') + '" data-pm="' + x[0] + '" aria-pressed="' + (x === p) + '">' + esc(x[1]) + '</button>').join('');
      $('#pamer-ket').textContent = p[2]; const lh = $('#pamer .lihat'); lh.href = p[3]; { const x = p[0] === 'pilihan' ? 'Lihat semua undangan' : 'Lihat semua gaya ini'; lh.setAttribute('aria-label', x); $('.pj', lh).textContent = x; }
      deret($('#pamer-grid'), p[4]().filter(Boolean).slice(0, 10).map(t => kodeBuka(t, E.D.signature.indexOf(t) > -1 ? { sig: true, S: t.id } : { kon: true, K: t.id })), p[0]);
    };
    const gx = tb.scrollLeft; gambarPamer(); tb.scrollLeft = gx; tb.onclick = e => { const b = e.target.closest('[data-pm]'); if (!b) return; S.pamer = b.dataset.pm; const x = tb.scrollLeft; gambarPamer(); tb.scrollLeft = x; $('#pamer-grid').scrollLeft = 0; };
    const KS = E.D.kadoSpesial, LS = E.D.kalSpesial, pil = (L, lini, n) => PD.DEPAN[lini].map(id => L.find(t => t.id === id)).filter(Boolean).slice(0, n).map(t => kodeBuka(t, { sp: true, lini, X: t.id }));
    $('#jasa-grid').innerHTML = ['toko', 'landing', 'sekolah', 'kasir', 'lomba'].map(k => TSDJasaHal.kartu(TSDJasa.getJenis(k))).join('');
    deret($('#kds-grid'), pil(KS.filter(t => t.jenis !== 'kartu'), 'KADO', 10)); deret($('#kartu-grid'), KS.filter(t => t.jenis === 'kartu').slice(0, 10).map(t => kodeBuka(t, { sp: true, lini: 'KADO', X: t.id }))); deret($('#bulan-grid'), pil(LS.filter(t => t.jenis === 'bulan'), 'KALENDER', 10));
    const or = $('#beranda-untuk'); if (or && !or.innerHTML) or.innerHTML = Object.keys(PD.PENERIMA).map(k => '<a href="#/katalog/kado/' + k + '">' + PD.avatar(k) + '<b>' + PD.PENERIMA[k].nama + '</b></a>').join('');
    const bk = $('#beranda-bentuk'); if (bk && !bk.innerHTML) bk.innerHTML = Object.keys(PD.BENTUK.KALENDER).map(k => { const b = PD.BENTUK.KALENDER[k]; return '<a href="#/katalog/kalender/' + k + '">' + PD.gbr(b[1]) + '<span><b>' + b[0] + '</b><small>' + b[2] + '</small></span></a>'; }).join('');
    infoPromo().then(p => { const b = $('#seksi-promo'); if (!b) return; b.hidden = !p.aktif || p.kuotaHabis; if (p.aktif) $('#bp-judul').textContent = 'Follow & dapatkan ' + p.label; });
    if (window.TSDMusik) TSDMusik.muat().then(l => { if (!l.length) return; $('#seksi-musik').hidden = false; $('#musik-ket').textContent = l.length + ' lagu siap pakai: romantis, islami, gamelan, pesta anak, sampai wisuda.'; });
    const hb = $('#harga-beranda');
    if (hb && !hb.dataset.siap) paket(list => { hb.dataset.siap = '1'; isiHarga(hb, (list || []).filter(p => p.lini === 'UNDANGAN')); });
    const ph = $('#paket-hemat');
    if (ph && !ph.dataset.siap) produk(l => { const pk = (l || []).filter(p => p.isi).concat((l || []).filter(p => !p.isi)); isiHargaMulai(); $('#seksi-paket').hidden = !pk.length; if (pk.length) { ph.dataset.siap = '1'; ph.innerHTML = pk.slice(0, 10).map(kartuProduk).join(''); ikatBeli(ph); } });
    testimoni(); tenang($('#tenang-beranda'), 'desain');
  }

  // Data ulasan yang diperbarui di latar (SWR) → gambar ulang bagian "Kata pembeli" tanpa memuat ulang halaman
  T.on('segar', x => { if (x && x.action === 'ulasan.publik' && !$('#hal-beranda').hidden) { const el = $('#testimoni'); if (el) delete el.dataset.siap; testimoni(); } });

  // ---------- Katalog + filter ----------
  /** Seri buatan tangan: [id filter, ciri di E.parse, label, kelas label, judul panjang] */
  const SERI = [['kartun', 'ktn', '🎈 Kartun', 'lbl-ktn', '🎈 Seri Kartun'], ['superhero', 'hro', '⚡ Superhero', 'lbl-hro', '⚡ Seri Superhero'], ['adatceria', 'cer', '🏮 Adat Ceria', 'lbl-cer', '🏮 Seri Adat Ceria'], ['anekagaya', 'gys', '🎨 Aneka Gaya', 'lbl-gys', '🎨 Seri Aneka Gaya'], ['petualangan', 'pet', '🧭 Petualangan Anak', 'lbl-pet', '🧭 Seri Petualangan Anak'], ['popup', 'pop', '📖 Buku Pop-up', 'lbl-pop', '📖 Seri Buku Pop-up 3D'], ['acara', 'aca', '📣 Acara & Workshop', 'lbl-aca', '📣 Seri Acara & Workshop'], ['pusaka', 'pus', '❖ Pusaka', 'lbl-pus', '❖ Seri Pusaka Nusantara'], ['lukisan', 'luk', '🖌 Lukisan', 'lbl-luk', '🖌 Seri Lukisan'], ['ilustrasi', 'ilu', '🎨 Ilustrasi', 'lbl-ilu', '🎨 Seri Ilustrasi']].map(x => x.map(t => t.replace(/^[^A-Za-z0-9]+/, '')));
  const urutSeri = t => ['kartun', 'ceria', 'gaya', 'petualang', 'popup', 'acara', 'pusaka', 'lukis', 'ilustrasi'].indexOf(t.seri) + 1 || 12;
  const seriDari = p => p && SERI.find(x => p[x[1]]);
  const NAMA_LAIN = { ktn: 'Kartun & superhero lain', hro: 'Superhero & kartun lain', cer: 'Adat daerah lain', gys: 'Gaya lain', pet: 'Petualangan lain', pop: 'Buku pop-up lain', aca: 'Tema acara lain', pus: 'Pusaka lain', luk: 'Lukisan lain', ilu: 'Ilustrasi lain' };
  function halKatalog(params) {
    const slug = LINI[params[0]] ? params[0] : 'undangan', lini = LINI[slug], sp = lini !== 'UNDANGAN';
    const acaraAwal = !sp && params[1] === 'acara' && NAMA_ACARA[params[2]] ? params[2] : ''; // #/katalog/undangan/acara/khitanan
    const temaAwal = params[1] && !sp && !acaraAwal && (['signature', 'konsep'].indexOf(params[1]) > -1 || SERI.find(x => x[0] === params[1]) || E.D.tema.find(t => t.id === params[1])) ? params[1] : '';
    T.tampil('hal-katalog');
    E.muatSemuaFont();
    $$('#nav a').forEach(a => a.classList.toggle('aktif', a.dataset.nav === '/katalog-' + slug));
    $('#kat-judul').textContent = SLUG[slug];
    paket(isiHargaMulai);
    $('#kat-sub').textContent = { undangan: 'Pilih tema, ganti warna, isi dari HP. Link tamu dan RSVP sudah termasuk.', kado: 'Kado yang dibuka sambil bermain, lalu muncul pesan dan foto darimu.', kartu: 'Kartu yang terbuka seperti aslinya. Kata-katanya sudah siap, tinggal ganti nama.', kalender: 'Pasang target dan tanggal penting, lihat jalannya setiap hari.' }[slug]; tenang($('#tenang-katalog'), 'desain');
    $('#kat-tab').innerHTML = Object.keys(LINI).map(k => '<a class="chip ' + (k === slug ? 'aktif' : '') + '" href="#/katalog/' + k + '">' + SLUG[k] + '</a>').join(''); { const ak = $('#kat-tab .aktif'); if (ak) $('#kat-tab').scrollLeft = Math.max(0, ak.offsetLeft - $('#kat-tab').offsetLeft - 60); }
    const awal = {}; if (sp) params.slice(1).forEach(x => { // #/katalog/kado/ortu/anniversary, #/katalog/kalender/meja, #/katalog/kartu/kartun/anak
      const m = x && (slug !== 'kalender' && PD.PENERIMA[x] && !awal.untuk ? 'untuk' : PD.BENTUK[lini][x] ? 'bentuk' : slug !== 'kalender' && PD.MOMEN[x] ? 'momen' : slug === 'kalender' && PD.TUJUAN[x] ? 'tujuan' : PD.GAYA[x] ? 'gaya' : ''); if (m) awal[m] = x; else if (slug === 'kalender' && x === 'spesial') awal.bentuk = 'kejutan'; else if (slug === 'kalender' && x === 'bulanan') awal.bentuk = 'bulanan'; });
    if (S.filter.lini !== lini || S.filter.slug !== slug || temaAwal || Object.keys(awal).length) { S.filter = { lini, slug, q: '', f0: temaAwal || sp || S.filter.slug !== 'undangan' ? '' : S.filter.f0 || '', f1: '', f2: temaAwal, f3: temaAwal === 'signature' && E.D.kelompokSig[params[2]] ? params[2] : '', f4: '', s: awal, urut: 'populer' }; $('#kat-cari').value = ''; $('#kat-urut').value = 'populer'; }
    if (acaraAwal) Object.assign(S.filter, { f0: acaraAwal, f2: '', f3: '' });
    S.halaman = 1; $('#kat-urut').querySelector('[value=populer]').textContent = sp ? 'Paling cocok' : 'Terpopuler';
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
      el.innerHTML = pr ? '<div class="personal-bar aktif"><span class="pb-ik">' + T.ikon('check', 20) + '</span><span>Semua tema di bawah memakai namamu: <b>' + esc(pr.nama) + '</b>' + (pr.tgl ? ' · ' + esc(pr.tgl) : '') + ' · ' + esc((kats.find(k => k.id === P.kategori) || {}).nama || '') + '</span><span class="pb-aksi"><button type="button" class="btn kecil garis" id="ps-ubah">Ubah</button><button type="button" class="btn kecil garis" id="ps-hapus" aria-label="Hapus data">×</button></span></div>'
        : '<div class="personal-bar"><span class="pb-ik">' + T.ikon('edit', 20) + '</span><span><b>Lihat namamu di semua tema</b><br><small>Isi nama sekali, semua contoh di bawah langsung memakai namamu.</small></span><button type="button" class="btn kecil garis" id="ps-ubah">Coba</button></div>';
      $('#ps-ubah').onclick = () => gambarPersonal(lini, true);
      if ($('#ps-hapus')) $('#ps-hapus').onclick = () => { setPersonal('', null); gambarPersonal(lini, false); gambarKatalog(); };
      return;
    }
    const kat = (P && P.kategori) || 'pernikahan', isi = (P && P.isian) || {}, tk = isi.tokoh || [], a0 = (isi.acara || [])[0] || {};
    const opsi = [...new Set(kats.map(k => k.grup))].map(g => '<optgroup label="' + esc(g) + '">' + kats.filter(k => k.grup === g).map(k => '<option value="' + k.id + '"' + (k.id === kat ? ' selected' : '') + '>' + esc(k.nama) + '</option>').join('') + '</optgroup>').join('');
    const fNama = k => { const kk = kats.find(x => x.id === k) || kats[0]; return kk.tokoh.map((peran, i) => '<label class="fld setengah"><span>' + esc(peran) + '</span><input class="inp" data-ps="' + i + '" maxlength="80" value="' + esc((tk[i] || {}).nama || '') + '" placeholder="Nama lengkap"></label>').join(''); };
    el.innerHTML = '<form class="personal-bar form" id="ps-form"><div class="form-grid"><label class="fld"><span>Jenis acara</span><select class="inp" id="ps-kat">' + opsi + '</select></label><div class="form-grid" id="ps-nama" style="grid-column:1/-1">' + fNama(kat) + '</div>' +
      '<label class="fld setengah"><span>Tanggal acara</span><input class="inp" type="date" id="ps-tgl" value="' + esc(a0.tanggal || '') + '"></label></div>' +
      '<div class="pb-aksi"><button type="submit" class="btn utama kecil">Tampilkan di semua tema</button><button type="button" class="btn kecil garis" id="ps-batal">Batal</button></div></form>';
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
      T.toast('Semua tema kini memakai namamu.');
    };
    const pertama = $('#ps-nama [data-ps]'); if (pertama) pertama.focus();
  }
  const AC_UTAMA = ['pernikahan', 'ultah', 'aqiqah', 'khitanan', 'pertunangan', 'wisuda', 'syukuran', 'natal', 'seminar'];
  const MUSIM_NATAL = (d => d.getMonth() === 11 && d.getDate() < 26 || d.getMonth() === 10 && d.getDate() > 14)(new Date());
  const khususNatal = k => cocokAcara(E.parse(k) || {})[0] === 'natal';
  const polos = s => String(s).replace(/^[^A-Za-z0-9]+/, ''); // tanpa emoji di depan
  // Tema yang paling sering dicari tampil lebih dulu; sisanya di balik "+ N lagi".
  const TM_UTAMA = ['signature', 'kartun', 'superhero', 'islami', 'adatceria', 'bunga', 'petualangan', 'popup', 'anekagaya', 'klasik'];
  const urutTema = L => L.map((x, i) => [TM_UTAMA.indexOf(x[0]) < 0 ? 99 + i : TM_UTAMA.indexOf(x[0]), x]).sort((a, b) => a[0] - b[0]).map(x => x[1]);
  function opsiFilter(lini) {
    const D = E.D, warna = [];
    D.palet.forEach(p => { if (!warna.find(w => w[0] === p.tag)) warna.push([p.tag, p.tag[0].toUpperCase() + p.tag.slice(1), p.c.pr]); });
    const acara = AC_UTAMA.concat(Object.keys(NAMA_ACARA).filter(k => AC_UTAMA.indexOf(k) < 0 && k !== 'umum')).map(k => [k, NAMA_ACARA[k]]);
    if (lini === 'UNDANGAN' && S.filter.f2 === 'signature') return { f0: ['Acara', acara], f1: ['Warna', warna], f2: ['Tema', urutTema([['signature', '✦ Signature']].concat(SERI.map(x => [x[0], x[2]]), [['konsep', '◆ Konsep']], D.tema.map(t => [t.id, t.nama])))], f3: ['Kelompok', Object.keys(D.kelompokSig).map(k => [k, D.kelompokSig[k]])] };
    if (lini === 'UNDANGAN') return { f0: ['Acara', acara], f1: ['Warna', warna], f2: ['Tema', urutTema([['signature', '✦ Signature']].concat(SERI.map(x => [x[0], x[2]]), [['konsep', '◆ Konsep']], D.tema.map(t => [t.id, t.nama])))], f3: ['Suasana', [...new Set(D.cover.map(c => c.gaya))].map(g => [g, g[0].toUpperCase() + g.slice(1)])] };
    return {};
  }
  /** Saringan Kado, Kartu Ucapan, dan Kalender: { untuk, momen, bentuk, tujuan, gaya, warna }. */
  function cocokSp(p, slug, s) {
    const t = p.sx; if (!t || (p.lini === 'KADO' && !!p.ku !== (slug === 'kartu'))) return false; const ada = (k, v) => [].concat(t[k] || []).indexOf(v) > -1;
    return (!s.warna || p.pal.tag === s.warna) && (!s.untuk || ada('untuk', s.untuk)) && (!s.momen || ada('cocok', s.momen)) && (!s.bentuk || (s.bentuk === 'bulanan' ? p.kb : t.bentuk === s.bentuk)) && (!s.tujuan || ada('cocok', s.tujuan)) && (!s.gaya || t.gaya === s.gaya);
  }
  function cocok(kode, f) {
    const p = E.parse(kode); if (!p) return false;
    const pal = p.pal;
    if (f.f1 && pal.tag !== f.f1) return false;
    if (p.lini === 'UNDANGAN') {
      if (f.f0 && cocokAcara(p).indexOf(f.f0) < 0) return false;
      if (f.f2 === 'signature') { if (!p.sig) return false; }
      else if (f.f2 === 'konsep') { if (!p.kon || seriDari(p)) return false; }
      else if (SERI.find(x => x[0] === f.f2)) { if (!p[SERI.find(x => x[0] === f.f2)[1]]) return false; }
      else if (f.f2 && ((p.tema !== f.f2 && !(f.f2 === 'nusantara' && p.luk && p.kn.adat)) || (p.kon && !seriDari(p)))) return false;
      if (f.f3 && (f.f2 === 'signature' ? p.sg.kel : E.D.cover[p.cover - 1].gaya) !== f.f3) return false;
    } else {
      return cocokSp(p, f.slug, f.s || {});
    }
    return true;
  }
  function gambarKatalog() {
    const f = S.filter, items = S.kat[f.lini] || [];
    if (f.lini !== 'UNDANGAN') return gambarKatalogSp(f, items);
    const op = opsiFilter(f.lini); $('#kat-pandu').innerHTML = ''; $('#kat-konsep').hidden = true; $('#kat-saring').hidden = false; if (f.f1 || f.f3) $('#kat-lain').open = true;
    const gs = {}; ['f0', 'f1', 'f2', 'f3'].forEach(k => { const c = $('#kat-' + k + ' .chips'); gs[k] = c ? c.scrollLeft : 0; });
    ['f0', 'f1', 'f2', 'f3'].forEach(k => {
      if (!op[k]) { $('#kat-' + k).innerHTML = ''; return; }
      $('#kat-' + k).innerHTML = '<h3>' + op[k][0] + '</h3><div class="chips"><button class="chip ' + (!f[k] ? 'aktif' : '') + '" data-f="' + k + '" data-v="">Semua</button>' +
        TSDPandu.lipat(op[k][1].map(o => '<button class="chip' + (f[k] === o[0] ? ' aktif' : '') + '" data-f="' + k + '" data-v="' + esc(o[0]) + '">' + (o[2] ? '<i class="titik" style="background:' + o[2] + '"></i>' : '') + esc(polos(o[1])) + '</button>'), 7, 'kat-' + k) + '</div>'; $('#kat-' + k + ' .chips').scrollLeft = gs[k];
    });
    const q = f.q.toLowerCase();
    let hasil = items.filter(it => cocok(it[0], f) && (!q || (it[0] + ' ' + it[1]).toLowerCase().indexOf(q) > -1));
    if (f.urut === 'baru') hasil = hasil.slice().reverse();
    else if (f.urut !== 'nama' && !f.f0 && !f.f2 && !q && !MUSIM_NATAL) hasil = hasil.filter(it => !khususNatal(it[0])).concat(hasil.filter(it => khususNatal(it[0]))); // di luar musimnya, tema Natal tidak menjadi kartu pertama
    else if (f.urut === 'nama') hasil = hasil.slice().sort((a, b) => a[1].localeCompare(b[1]));
    const pilihan = ['f0', 'f1', 'f2', 'f3'].filter(k => f[k]);
    $('#kat-jumlah').innerHTML = '<span><b>' + hasil.length.toLocaleString('id-ID') + ' desain</b>' + (f.f0 ? ' untuk ' + esc(NAMA_ACARA[f.f0].toLowerCase()) : ' siap pilih') + '</span>' + (pilihan.length ? '<button type="button" class="kat-hapus" id="kat-hapus">Hapus pilihan</button>' : '');
    if ($('#kat-hapus')) $('#kat-hapus').onclick = () => { pilihan.forEach(k => { f[k] = ''; }); S.halaman = 1; gambarKatalog(); };
    const tampil = hasil.slice(0, S.halaman * PER);
    $('#kat-grid').innerHTML = tampil.length ? tampil.map(it => kartuTpl(it, it[2] >= 3 ? 'Terlaris' : '')).join('') : '<div class="kosong-box" style="grid-column:1/-1">' + T.ikon('search') + '<p>Belum ada yang pas. Kurangi satu pilihan, atau <a href="#/masukan/desain">minta tema baru</a>.</p></div>';
    $('#kat-lagi').hidden = tampil.length >= hasil.length;
  }
  const TAG = { merah: '#D43B45', pink: '#F0679B', oranye: '#F2843A', kuning: '#F5C518', emas: '#D9A62E', hijau: '#3E9A5B', tosca: '#17A398', biru: '#2F6FD6', ungu: '#8A5FD0', coklat: '#8F5A36', hitam: '#22222A', abu: '#9AA3B2', putih: '#FFFFFF' };
  function gambarKatalogSp(f, items) {
    $('#kat-konsep').hidden = f.slug !== 'kado'; if (f.slug === 'kado' && window.TSDKonsepHal) TSDKonsepHal.pita($('#kat-konsep'));
    const s = f.s = f.s || {}, q = f.q.toLowerCase().split(/\s+/).filter(Boolean), P = items.map(it => [it, E.parse(it[0])]).filter(x => x[1] && x[1].sp), warna = [];
    ['f0', 'f1', 'f2', 'f3'].forEach(k => { $('#kat-' + k).innerHTML = ''; }); $('#kat-saring').hidden = true; P.forEach(x => { const t = x[1].pal.tag; if (!warna.find(w => w[0] === t)) { const d = E.D.palet.find(z => z.tag === t); warna.push([t, t[0].toUpperCase() + t.slice(1), TAG[t] || (d ? d.c.pr : x[1].pal.c.pr)]); } }); warna.sort((a, b) => Object.keys(TAG).indexOf(a[0]) - Object.keys(TAG).indexOf(b[0]));
    const teks = p => { const t = p.sx; return (E.nama(p.kode) + ' ' + p.kode + ' ' + t.deskripsi + ' ' + PD.label(p).join(' ') + ' ' + (t.untuk || []).map(namaP).join(' ') + ' ' + p.pal.tag).toLowerCase(); }, cari = p => !q.length || (h => q.every(w => h.indexOf(w) > -1))(teks(p));
    TSDPandu.panel($('#kat-pandu'), { slug: f.slug, s, warna, hitung: z => { const ds = {}; P.forEach(x => { if (cocokSp(x[1], f.slug, z)) ds[x[1].X] = 1; }); return Object.keys(ds).length; },
      ubah: (k, v) => { if (v) s[k] = v; else delete s[k]; if (k === 'untuk') { ['momen', 'bentuk', 'gaya'].forEach(z => { if (s[z] && !P.some(x => cocokSp(x[1], f.slug, s))) delete s[z]; }); } S.halaman = 1; gambarKatalog(); }, hapus: () => { f.s = {}; S.halaman = 1; gambarKatalog(); }, bebas: () => T.toast('Buka salah satu desain, lalu ketuk “Ganti warna sendiri”. Warna utama, aksen, latar, dan logamnya bebas.', 'info', 6000) });
    let hasil = P.filter(x => cocokSp(x[1], f.slug, s) && cari(x[1])).map(x => x[0]); const ds = {}; hasil.forEach(it => { ds[E.parse(it[0]).X] = 1; });
    if (f.urut === 'baru') hasil = hasil.slice().sort((a, b) => { const x = E.parse(a[0]), y = E.parse(b[0]); return x.V - y.V || y.X - x.X; }); else if (f.urut === 'nama') hasil = hasil.slice().sort((a, b) => a[1].localeCompare(b[1])); else hasil = PD.urut(hasil, f.lini, s);
    $('#kat-jumlah').innerHTML = '<span><b>' + Object.keys(ds).length + ' desain</b> dalam ' + hasil.length.toLocaleString('id-ID') + ' warna siap pilih' + (s.untuk ? ' untuk ' + esc(namaP(s.untuk).toLowerCase()) : '') + '</span>' + (Object.keys(s).length ? '<button type="button" class="kat-hapus" id="kat-hapus">Hapus pilihan</button>' : ''); if ($('#kat-hapus')) $('#kat-hapus').onclick = () => { f.s = {}; S.halaman = 1; gambarKatalog(); };
    const tampil = hasil.slice(0, S.halaman * PER), batas = s.untuk ? 6 : 0;
    $('#kat-grid').innerHTML = tampil.length ? tampil.map((it, i) => kartuTpl(it, f.urut === 'populer' && i < batas ? 'Paling cocok' : it[2] >= 3 ? 'Terlaris' : '')).join('') : '<div class="kosong-box" style="grid-column:1/-1">' + T.ikon('search') + '<p>Belum ada desain yang pas. Kurangi satu pilihan, ya.</p></div>';
    $('#kat-lagi').hidden = tampil.length >= hasil.length;
  }
  document.addEventListener('click', e => {
    const b = e.target.closest('#hal-katalog .chip[data-f]');
    if (!b) return;
    S.filter[b.dataset.f] = b.dataset.v; if (b.dataset.f === 'f2') { S.filter.f3 = ''; S.filter.f4 = ''; } S.halaman = 1; gambarKatalog();
  });
  $('#kat-cari').addEventListener('input', T.debounce(e => { S.filter.q = e.target.value.trim(); S.halaman = 1; gambarKatalog(); }, 250));
  $('#kat-urut').onchange = e => { S.filter.urut = e.target.value; S.halaman = 1; gambarKatalog(); };
  $('#kat-lagi').onclick = () => { S.halaman++; gambarKatalog(); };
  if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (es[0].isIntersecting && !$('#kat-lagi').hidden && !$('#hal-katalog').hidden) { S.halaman++; gambarKatalog(); } }, { rootMargin: '400px' }).observe($('#kat-lagi'));

  // ---------- Detail template ----------
  let ctrlDetail = null;
  function halDetail(params) {
    const kode = String(params[0] || '').toUpperCase(), f = E.parse(kode); $('#det-bar').hidden = true; $('#det-atas').innerHTML = '';
    if (f && E.pensiun(kode)) { T.toast('Desain ' + kode + ' sudah diganti dengan versi baru yang lebih bagus.', 'info', 5000); location.replace('#/t/' + E.pengganti(kode)); return; }
    T.tampil('hal-detail');
    $('#det-aksi').hidden = true;
    if (!f) { $('#det-info').innerHTML = '<div class="info-box err">Desain ini tidak ditemukan. <a href="#/katalog/undangan">Lihat semua desain</a></div>'; return; }
    const info = E.info(kode), kats = (E.D.kategori[f.lini] || []).filter(k => f.lini !== 'KALENDER' || !!k.bulan === !!f.kb), UC = window.TSDUcapan;
    const P = f.lini === 'UNDANGAN' && S.personal && S.personal.isian ? S.personal : null;
    const katAwal = P ? P.kategori : f.sig ? f.sg.cocok[0] : f.kon ? f.kn.cocok[0] : f.sp ? f.sx.cocok[0] : kats[0].id;
    const katS = f.lini === 'UNDANGAN' ? !P && S.filter.f0 : f.sp && S.filter.s && S.filter.lini === f.lini && (S.filter.s.momen || S.filter.s.tujuan), kat = (S.co && S.co.kode === kode && S.co.kategori) || (katS && kats.some(k => k.id === katS) ? katS : katAwal);
    const und = f.lini === 'UNDANGAN';
    const KH = f.lini === 'KADO' && f.sp && window.TSDKonsepHal, kons = KH ? TSDKonsep.cari(params[1]) : null;
    const DT = { format: (S.co && S.co.kode === kode && S.co.format) || (f.sig && f.sg.story ? 'story' : f.kon ? f.kn.format : 'gulir'), warna: E.warnaBersih(S.wrn && S.wrn.kode === kode ? S.wrn.w : S.co && S.co.kode === kode && S.co.isian && S.co.isian.warna) };
    if (f.sp && !f.kb && UC) { const lm = S.co && S.co.kode === kode && S.co.isian; DT.untuk = (lm && lm.untuk) || (S.filter.s && PENERIMA[S.filter.s.untuk] && (!f.sx.untuk || f.sx.untuk.indexOf(S.filter.s.untuk) > -1) ? S.filter.s.untuk : f.sx.untuk ? f.sx.untuk[0] : 'pasangan'); DT.kata = 0; if (kons && kons.u.indexOf(DT.untuk) < 0 && (!f.sx.untuk || kons.u.some(u => f.sx.untuk.indexOf(u) > -1))) DT.untuk = kons.u.find(u => !f.sx.untuk || f.sx.untuk.indexOf(u) > -1); }
    const contoh = k => { let d = P ? OTO.dataPratinjau('UNDANGAN', k, kode, P.isian) : E.contoh(f.lini, k, f.tema, E.agamaDari(k, f)); if (f.br) d = E.contohDesain(kode, k, d); if (f.sp && !f.kb && UC && DT.untuk) { const u = UC.contoh(f, k, DT.untuk), a = UC.ambil(DT.untuk, k)[DT.kata % UC.ambil(DT.untuk, k).length]; Object.assign(d, { untuk: DT.untuk, penerima: u.penerima, pengirim: u.pengirim, judul: a[0], pesan: a[1] }); } if (f.ku && DT.nama) d.penerima = DT.nama; if (und) d.format = DT.format; const lg = window.TSDMusik && TSDMusik.saran(f, k, 1)[0]; d.musik = lg ? lg.id : ''; if (DT.warna) d.warna = DT.warna; if (KH) { if (kons) { const z = TSDKonsep.siapkan(kons.id); d.konsep = z.konsep; d.main = z.main; d.kunci = DT.kunci ? KH.DEMO[DT.kunci] : z.kunci; d.musik = z.musik; } else if (DT.kunci) d.kunci = KH.DEMO[DT.kunci]; } return d; };
    const pr = P && persUnd();
    if (ctrlDetail) ctrlDetail.destroy();
    ctrlDetail = E.mount($('#det-host'), { kode, kategori: kat, mode: 'preview', data: contoh(kat), branding: '' });
    const ganti = k => '#/t/' + k + (kons ? '/' + kons.id : '');
    let pilihWarna, pilihTema = '', serupa = '';
    if (f.kon) {
      pilihWarna = f.kn.varian.map((v, i) => '<a class="chip ' + (f.V === i + 1 ? 'aktif' : '') + '" href="' + ganti(E.ganti(kode, { V: i + 1 })) + '"><i class="titik" style="background:' + v.c.pr + ';box-shadow:inset 0 0 0 3px ' + v.c.bg + '"></i>' + esc(v.nama) + '</a>').join('');
      pilihTema = '<h3 style="margin-top:12px">' + (NAMA_LAIN[(seriDari(f) || [])[1]] || 'Konsep lain') + '</h3><div class="chips" style="flex-wrap:wrap">' + E.D.konsep.filter(t => (t.seri || '') === (f.kn.seri || '')).map(t => '<a class="chip ' + (f.K === t.id ? 'aktif' : '') + '" href="' + ganti(E.kode({ kon: true, K: t.id, V: 1 })) + '">' + esc(t.nama) + '</a>').join('') + '</div>';
    } else if (f.sp) {
      pilihWarna = f.sx.varian.map((v, i) => '<a class="chip ' + (f.V === i + 1 ? 'aktif' : '') + '" href="' + ganti(E.ganti(kode, { V: i + 1 })) + '"><i class="titik" style="background:' + v.c.pr + ';box-shadow:inset 0 0 0 3px ' + v.c.bg + '"></i>' + esc(v.nama) + '</a>').join('');
      serupa = '<div class="kotak" id="det-serupa"><h3>' + (f.ku ? 'Kartu lain yang mirip' : f.lini === 'KADO' ? 'Kado lain yang mirip' : 'Kalender lain yang mirip') + '</h3><div class="grid-serupa">' + PD.serupa(f, 6, { untuk: DT.untuk }).map(t => { const k = E.kode({ sp: true, lini: f.lini, X: t.id, V: Math.max(1, t.varian.findIndex(v => v.tag === f.pal.tag) + 1) }); return '<a href="' + ganti(k) + '">' + E.thumb(k) + '<b>' + esc(t.nama) + '</b></a>'; }).join('') + '</div></div>';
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
    const jalurS = () => { const z = S.filter.lini === f.lini && S.filter.slug === slugDari(f) && S.filter.s; return z && Object.keys(z).length ? '/' + ['untuk', 'momen', 'bentuk', 'tujuan', 'gaya'].map(k => z[k]).filter(Boolean).join('/') : ''; };
    const urSig = f.sig && window.TSDMewah ? window.TSDMewah.uraian(f) : null;
    const label = f.sig ? '<span class="lbl-sig">Seri Signature</span>' : seriDari(f) ? '<span class="' + seriDari(f)[3] + '">' + seriDari(f)[4] + '</span>' : f.sp ? '<span class="lbl-sp">' + esc(PD.label(f).join(' · ')) + '</span>' : f.kon ? '<span class="lbl-kon">Seri Konsep</span>' : '<span class="lbl-sp">Tema ' + esc(info.tema || '') + '</span>';
    const ketDet = f.sig ? f.sg.deskripsi : f.kon ? f.kn.deskripsi : f.sp ? f.sx.deskripsi : 'Tema ' + (info.tema || '') + ' dengan ornamen ' + String(info.ornamen || '').toLowerCase() + '. Warna dan isinya bisa kamu ganti sendiri.';

    $('#det-atas').innerHTML = '<a href="#/katalog/' + slugDari(f) + (f.sig ? '/signature' : seriDari(f) ? '/' + seriDari(f)[0] : f.kon ? '/konsep' : f.sp ? jalurS() : '') + '" class="det-kembali">' + T.ikon('kiri', 18) + ' Kembali ke katalog</a>';
    const lagi = [und && window.TSDPoster && ['Termasuk kartu ucapan &amp; konten medsos', 'Save the date, terima kasih, dan hitung mundur dari desain yang sama.', '<button type="button" class="btn kecil garis" id="det-poster">Lihat contohnya</button>'], f.ku && ['Termasuk gambar siap kirim', 'Selain link kartu, kamu dapat gambar PNG untuk WhatsApp, feed, dan Story.', ''], f.sp && !f.kb && !f.ku && ['Bisa dimainkan penerimanya', 'Setelah terbuka, penerima memainkan sampai 10 permainan pilihanmu, lalu muncul ucapan, foto, dan lagu darimu.', ''], f.sig && urSig && ['Pembuka seperti film pendek', urSig.pembuka ? esc(urSig.pembuka) + '. ' : 'Pembuka: ' + esc(info.pembuka || '') + '. Bingkai ' + esc(urSig.bingkai) + ', bunga ' + esc(urSig.bunga) + '.', '']].filter(Boolean);
    $('#det-info').innerHTML = '<div class="det-kepala">' + label + '<h1>' + esc(E.nama(kode)) + '</h1><p>' + esc(ketDet) + '</p>' +
      '<ul class="nilai-mini"><li>Bisa custom warna</li><li>' + esc(alasan(f)) + '</li>' + (f.kb && ['meja', 'dinding'].indexOf(f.sx.bentuk) > -1 ? '<li>Bisa dicetak A4</li>' : '') + '</ul>' +
      '<div class="det-beli"><span><small>Mulai</small><b data-hd></b><small class="det-sekali">sekali bayar</small></span><button type="button" class="btn utama" id="det-atur">Atur Warna &amp; Pesan</button></div>' +
      (pr ? '<div class="info-box ok">' + T.ikon('check') + '<span>Contoh ini memakai namamu: <b>' + esc(pr.nama) + '</b>' + (pr.tgl ? ' · ' + esc(pr.tgl) : '') + '. <a href="#/katalog/undangan">Ubah</a></span></div>' : '') + '</div>' +
      '<div class="kotak langkah-det" id="det-l1"><h3>Atur warnanya</h3><p class="mut kecil">Ketuk salah satu, contohnya langsung berubah.</p><div class="chips lentur">' + pilihWarna + '</div>' + (window.TSDWarna ? '<details class="wr-lipat" id="det-warna"' + (DT.warna ? ' open' : '') + '><summary><b>Custom Warna</b><small>Pilih sendiri warna utama, aksen, latar' + (f.sp ? ', dan logamnya' : '') + '.</small></summary><div id="det-warna-isi"></div></details>' : '') + '</div>' +
      '<div class="kotak langkah-det"><h3>' + (und ? 'Untuk acara apa?' : f.kb ? 'Untuk tujuan apa?' : f.lini === 'KALENDER' ? 'Menuju hari apa?' : 'Untuk siapa?') + '</h3>' +
      (f.sp && !f.kb && UC ? '<div class="dt-untuk"><div class="chips lentur" id="det-untuk">' + Object.keys(PENERIMA).filter(k => !f.sx.untuk || f.sx.untuk.indexOf(k) > -1).map(k => '<button type="button" class="chip" data-u="' + k + '">' + PENERIMA[k] + '</button>').join('') + '</div><label class="fld"><span>Nama penerima</span><input class="inp" id="det-nama" maxlength="40" placeholder="contoh: Rani"><small>Langsung terlihat di contoh.</small></label></div>' : '') +
      '<label class="fld"><span>' + (und ? 'Jenis acara' : f.kb ? 'Tujuan kalender' : 'Momen') + '</span><select id="det-kat">' + opsiKat + '</select>' + (und ? '<small>Isi contoh dan salam pembukanya ikut menyesuaikan.</small>' : '') + '</label>' +
      (f.sp && !f.kb && UC ? '<p class="dt-kata" id="det-kata"></p><button type="button" class="btn kecil garis" id="det-lain">Ganti kata-kata</button>' : '') + '</div>' +
      (KH ? KH.kotakDetail(kons, DT.untuk, kons ? kons.kunci.mode : 'langsung') : '') +
      '<div class="kotak langkah-det" id="det-l3"><h3>Pilih paketnya</h3><div class="paket-list" id="det-paket">' + T.skeleton(2, 'baris') + '</div>' +
      '<button class="btn utama blok besar" id="det-pakai">Pesan Sekarang<span data-hp></span></button>' +
      '<p class="det-janji">Tanpa daftar akun. Bayar lewat Lynk.id, lalu link editor dikirim ke WhatsApp setelah pembayaran dicek.</p>' +
      '<a class="btn garis blok" href="#/buat/' + slugDari(f) + '/' + kode + '">Isikan otomatis untukku</a></div>' +
      (lagi.length ? '<div class="kotak det-lagi">' + lagi.map(x => '<div class="jt-poster"><div><h3>' + x[0] + '</h3><p class="mut kecil">' + x[1] + '</p></div>' + x[2] + '</div>').join('') + '</div>' : '') +
      (f.kb ? '<div class="kotak"><h3>Yang bisa kamu isi</h3><ul class="dt-fitur"><li><b>Tanggal penting</b> sampai 150, dengan ikon dan hitung mundur</li><li><b>Target dan kebiasaan</b> yang bisa dicentang di HP</li><li><b>Tabungan</b> dengan setoran per bulan</li><li>Libur nasional dan cuti bersama 2027 sudah terpasang</li><li>Simpan semua tanggal ke kalender HP</li><li>Cetak 12 halaman A4 atau simpan sebagai PDF</li></ul></div>' : '') +
      (pilihTema ? '<details class="kotak det-tema"><summary><h3>Lihat tema lain dari seri ini</h3></summary>' + pilihTema + '</details>' : '') + '<p class="det-kode mut kecil">Kode desain: <code>' + esc(kode) + '</code></p>';
    $('#det-info').insertAdjacentHTML('beforeend', serupa + '<div class="kotak" id="det-musik" hidden></div><div class="kotak" id="det-ulasan" hidden></div>');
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
    const kotakKons = $('#det-konsep'); if (kotakKons) kotakKons.onclick = e => { const dm = e.target.closest('[data-dm]'), ks = e.target.closest('[data-ks]'), lp = e.target.closest('[data-lepas]'); if (ks) { S.gulirKons = 1; location.hash = '#/t/' + kode + '/' + ks.dataset.ks; } else if (lp) { S.gulirKons = 1; location.hash = '#/t/' + kode; } else if (dm) { DT.kunci = dm.dataset.dm; $$('#det-konsep [data-dm]').forEach(b => { const on = b === dm; b.classList.toggle('aktif', on); b.setAttribute('aria-pressed', on); }); if (ctrlDetail) ctrlDetail.update(contoh(katSkrg()), { putar: true }); if (innerWidth < 900) $('#det-host').scrollIntoView({ behavior: 'smooth', block: 'center' }); } };
    if (S.gulirKons && kotakKons) { S.gulirKons = 0; if (innerWidth >= 900) kotakKons.scrollIntoView({ block: 'center' }); }
    $('#det-kat').onchange = e => { DT.kata = 0; if (DT.segar) DT.segar(); musikDetail(e.target.value); if (ctrlDetail) ctrlDetail.update(contoh(e.target.value), { kategori: e.target.value }); };
    if (und) {
      // Tombol format tampilan (Gulir / Story) + putar pembuka
      const aksi = $('#det-aksi');
      aksi.hidden = false;
      aksi.innerHTML = '<div class="fmt-tgl" role="group" aria-label="Format tampilan"><button type="button" data-fmt="gulir">Gulir</button><button type="button" data-fmt="story">Story</button><button type="button" data-fmt="aplikasi">Aplikasi</button></div><button type="button" class="btn kecil garis" id="det-putar">▶ Putar pembuka</button>';
      const tandaiFmt = () => $$('#det-aksi [data-fmt]').forEach(b => b.classList.toggle('aktif', b.dataset.fmt === DT.format));
      tandaiFmt();
      $$('#det-aksi [data-fmt]').forEach(b => { b.onclick = () => { DT.format = b.dataset.fmt; tandaiFmt(); ctrlDetail.update(contoh(katSkrg()), { putar: false }); }; });
      $('#det-putar').onclick = () => ctrlDetail.update(contoh(katSkrg()), { putar: true });
    }
    paket(list => {
      const pk = (list || []).filter(p => paketCocok(p, f.lini, kode));
      const ia = indeksAwal(pk);
      const hm = hargaMulai(kode, f), segarHp = () => { const x = $('#det-paket input:checked'), p = x && pk.find(q => q.id === x.value); $('[data-hp]', $('#det-info')).textContent = p ? ' · ' + T.rp(p.harga) : ''; };
      if (hm) { $('[data-hd]', $('#det-info')).textContent = T.rp(hm); $('#det-bar-harga').textContent = T.rp(hm); } else $('.det-beli>span', $('#det-info')).hidden = true;
      $('#det-paket').onchange = segarHp; setTimeout(segarHp, 0);
      $('#det-paket').innerHTML = pk.length ? pk.map((p, i) => kartuPilihPaket(p, 'paket', i === ia)).join('') : '<p class="mut">Paket ' + (f.sig ? 'Signature ' : '') + 'belum tersedia.</p>';
    });
    // Bilah beli di HP: mengantar ke langkah berikutnya, lalu menjadi tombol pesan saat paket sudah terlihat
    const keAtur = () => $('#det-l1').scrollIntoView({ behavior: 'smooth', block: 'start' }); $('#det-atur').onclick = keAtur; pasangBar(keAtur);
    tenang($('#tenang-detail'), 'desain', 'Halo admin, saya mau tanya dulu tentang desain ' + E.nama(kode) + ' (' + kode + ').');
    $('#det-pakai').onclick = () => {
      const pk = $('#det-paket input:checked');
      if (!pk) return T.toast('Pilih paket dulu.', 'err');
      S.co = { lini: f.lini, kode, id_paket: pk.value, kategori: katSkrg() };
      if (P) S.co.isian = Object.assign({}, P.isian);
      if (und && DT.format !== 'gulir') { S.co.isian = Object.assign(S.co.isian || {}, { format: DT.format }); S.co.format = DT.format; }
      if (DT.untuk) { const a = UC.ambil(DT.untuk, katSkrg()); S.co.isian = Object.assign(S.co.isian || {}, { untuk: DT.untuk, judul: a[DT.kata % a.length][0], pesan: a[DT.kata % a.length][1] }, DT.nama ? { penerima: DT.nama } : {}); }
      if (kons) S.co.isian = Object.assign(S.co.isian || {}, { konsep: kons.id });
      if (f.kb) S.co.isian = Object.assign(S.co.isian || {}, { tujuan: katSkrg() });
      if (DT.warna) S.co.isian = Object.assign(S.co.isian || {}, { warna: DT.warna });
      T.ls.set('co', S.co);
      T.go('#/checkout');
    };
  }
  let amatBar = null;
  function pasangBar(keAtur) {
    const bar = $('#det-bar'), btn = $('#det-bar-btn'); bar.hidden = false; btn.textContent = 'Atur Warna & Pesan'; btn.onclick = keAtur; if (amatBar) amatBar.disconnect(); if (!('IntersectionObserver' in window)) return;
    amatBar = new IntersectionObserver(es => es.forEach(e => { if (e.target.id === 'det-pakai' || e.target.id === 'tenang-detail') { e.target._t = e.isIntersecting; bar.classList.toggle('turun', !!($('#det-pakai') || {})._t || !!$('#tenang-detail')._t); } else { const lewat = e.isIntersecting || e.boundingClientRect.top < 0; btn.textContent = lewat ? 'Pesan Sekarang' : 'Atur Warna & Pesan'; btn.onclick = lewat ? () => { const p = $('#det-paket input:checked'); if (p) $('#det-pakai').click(); else $('#det-l3').scrollIntoView({ behavior: 'smooth' }); } : keAtur; } }), { rootMargin: '0px 0px -80px 0px' });
    [$('#det-l3'), $('#det-pakai'), $('#tenang-detail')].forEach(x => amatBar.observe(x));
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
    KADO: 'Contoh: Hampers terima kasih untuk Ibu dari Dimas, bergaya adat. Atau: kado ulang tahun untuk Bima, telur naga, warna hijau.',
    KALENDER: 'Contoh: Kalender meja 2027 bergaya batik, warna coklat. Atau: kalender Ramadhan buat Mas Arif mulai 08/02/2027.'
  };
  const OTO = window.Otomatis;
  function halBuat(params) {
    T.tampil('hal-buat');
    E.muatSemuaFont();
    if (params[0] === 'kartu') { B.pref.jenis = 'kartu'; B.manual.jenis = 1; }
    const pl = LINI[params[0]], pk = params[1] && E.parse(params[1]);
    if (pl && pl !== B.lini) { B.lini = pl; B.liniManual = true; B.kategori = (E.D.kategori[pl][0] || {}).id; B.f = {}; B.pref = params[0] === 'kartu' ? { jenis: 'kartu' } : {}; B.manual = params[0] === 'kartu' ? { jenis: 1 } : {}; }
    if (pk && pk.sp && pk.lini === B.lini && !pk.sx.cocok.includes(B.kategori)) { B.kategori = pk.sx.cocok[0]; B.manual.kategori = 1; } if (pk && pk.ku) B.pref.jenis = 'kartu';
    if (pk && pk.lini === B.lini) { B.pilih = pk.kode; B.pilihManual = true; if (pk.tema) { B.pref.tema = pk.tema; B.manual.tema = 1; } if (pk.sig) { B.pref.signature = '1'; B.manual.signature = 1; } if (pk.kon) { B.pref.konsep = String(pk.K); B.manual.konsep = 1; delete B.pref.tema; } if (pk.sp) { B.pref.spesial = String(pk.X); B.manual.spesial = 1; delete B.pref.bentuk; } }
    if (!B.siap) { B.siap = true; gambarFormBuat(); } else { gambarDataBuat(); gambarPrefBuat(); }
    hitungRek();
  }
  function gambarFormBuat() {
    $('#buat-form').innerHTML =
      '<div class="kotak"><h3><span class="no-l">1</span>Mau bikin apa?</h3><div class="seg" id="b-lini">' + ['UNDANGAN', 'KADO', 'KALENDER'].map(l => '<button type="button" data-l="' + l + '">' + T.ikon({ UNDANGAN: 'envelope', KADO: 'gift', KALENDER: 'calendar' }[l], 18) + LABEL[l] + '</button>').join('') + '</div><div class="chips wrap" id="b-kat"></div></div>' +
      '<div class="kotak"><h3><span class="no-l">2</span>Ceritakan keinginanmu</h3><p class="mut kecil">Tulis bebas. Nama, tanggal, tempat, tema, dan warna akan terbaca otomatis.</p><textarea class="inp" id="b-cerita" rows="4" maxlength="600"></textarea><div class="terdeteksi" id="b-deteksi"></div></div>' +
      '<div class="kotak"><h3><span class="no-l">3</span>Periksa datanya</h3><div class="form-grid" id="b-data"></div></div>' +
      '<div class="kotak"><h3><span class="no-l">4</span>Selera desain</h3><div id="b-pref"></div><button type="button" class="btn utama blok" id="b-lihat" style="margin-top:8px">Tampilkan desain untukku</button></div>';
    $('#buat-hasil').innerHTML = '<div class="kotak hasil-lengket"><div class="seksi-kepala" style="margin-bottom:10px"><div><h3>Desain pilihan untukmu</h3><p class="mut kecil" id="b-info">Memuat…</p></div><span class="pb-aksi"><button type="button" class="btn kecil garis" id="b-semua">Lihat di semua tema</button><button type="button" class="btn kecil garis" id="b-acak">Pilihan lain</button></span></div>' +
      '<div class="rek-grid" id="b-rek">' + T.skeleton(8) + '</div><div class="b-pratinjau"><div class="bingkai-hp"><div class="layar-hp"><div id="b-host"></div></div></div></div>' +
      '<h3 style="margin-top:14px">Pilih paket</h3><div class="paket-list" id="b-paket"></div><button type="button" class="btn utama blok" id="b-lanjut">' + T.ikon('sparkle', 18) + ' Pakai desain ini &amp; pesan</button>' +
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
    ['tema', 'warna', 'gaya', 'sub', 'bentuk', 'spesial', 'signature', 'sigTema', 'konsep', 'format', 'jenis', 'untuk'].forEach(k => { if (!B.manual[k]) { if (h[k] !== undefined) B.pref[k] = h[k]; else if (!diam) delete B.pref[k]; } });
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
    $('#b-kat').innerHTML = B.lini === 'UNDANGAN' ? [...new Set(kk.map(k => k.grup))].map(g => '<div class="chips wrap grup-kat"><span class="lbl-grup">' + esc(g) + '</span><div>' + kk.filter(k => k.grup === g).map(chipKat).join('') + '</div></div>').join('') : kk.map(chipKat).join('');
    $$('#b-kat [data-kat]').forEach(b => { b.onclick = () => { B.kategori = b.dataset.kat; B.manual.kategori = 1; if (B.lini === 'KALENDER') { delete B.pref.spesial; delete B.pref.bentuk; delete B.pref.gaya; B.pilih = ''; B.pilihManual = false; gambarPrefBuat(); } gambarDataBuat(); hitungRek(); }; });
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
      else if (!(E.D.kategori.KALENDER.find(k => k.id === B.kategori) || {}).bulan) h += fieldBuat('mulai', 'Kejutan pertama dibuka tanggal', { tipe: 'date', bantu: 'Satu kejutan terbuka setiap hari mulai tanggal ini.' });
    }
    $('#b-data').innerHTML = h;
    $$('#b-data [data-bu]').forEach(b => { b.onclick = () => { const a = window.TSDUcapan.ambil(b.dataset.bu, B.kategori)[0]; Object.assign(B.f, { untuk: b.dataset.bu, judul: a[0], pesan: a[1] }); B.pref.untuk = b.dataset.bu; B.manual.pesan = 1; B.pilih = ''; B.pilihManual = false; gambarDataBuat(); gambarPrefBuat(); hitungRek(); }; });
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
    else {
      // Urutan gaya dan bentuk mengikuti penerima yang dipilih
      const kado = B.lini === 'KADO', kt = B.pref.jenis === 'kartu', bl = !kado && !!(D.kategori.KALENDER.find(k => k.id === B.kategori) || {}).bulan, P1 = PD.PENERIMA[B.pref.untuk], uk = (o, L) => Object.keys(o).sort((x, y) => L ? ((L.indexOf(x) + 99) % 99) - ((L.indexOf(y) + 99) % 99) : 0);
      const L1 = (kado ? D.kadoSpesial : D.kalSpesial).filter(t => kado ? (kt ? t.jenis === 'kartu' : B.pref.jenis === 'main' ? t.jenis !== 'kartu' : true) : bl === (t.jenis === 'bulan')), BT = PD.BENTUK[B.lini];
      if (kado) h += chipsPref('jenis', 'Jenis', [['main', '🎁 Kado interaktif'], ['kartu', '💌 Kartu ucapan']], 'Semua');
      if (!kt && (kado || bl)) h += chipsPref('bentuk', 'Bentuk', uk(BT, P1 && P1.bentuk).filter(b => L1.some(t => t.bentuk === b)).map(b => [b, BT[b][0]]), 'Semua');
      h += chipsPref('gaya', 'Tema', uk(PD.GAYA, P1 && P1.gaya).filter(z => L1.some(t => t.gaya === z)).map(z => [z, GAYA32[z]])) + chipsPref('spesial', 'Desain', L1.filter(t => (!B.pref.gaya || t.gaya === B.pref.gaya) && (!B.pref.bentuk || kt || t.bentuk === B.pref.bentuk) && (!B.pref.untuk || !t.untuk || t.untuk.indexOf(B.pref.untuk) > -1)).map(t => [String(t.id), t.nama]), 'Semua') + chipsPref('warna', 'Warna', warna);
    }
    $('#b-pref').innerHTML = h;
    $$('#b-pref [data-pk]').forEach(b => { b.onclick = () => { const k = b.dataset.pk; if (b.dataset.pv) B.pref[k] = b.dataset.pv; else delete B.pref[k]; if (k === 'tema') delete B.pref.sub; if (k === 'jenis') { delete B.pref.spesial; delete B.pref.bentuk; delete B.pref.gaya; } if (k === 'gaya' || k === 'bentuk') delete B.pref.spesial; B.manual[k] = 1; if (k === 'format') { gambarPrefBuat(); pratinjauBuat(); return; } B.pilih = ''; B.pilihManual = false; gambarPrefBuat(); hitungRek(); }; });
  }
  function hitungRek() {
    const lini = B.lini;
    const jalan = items => {
      if (lini !== B.lini) return;
      B.rek = OTO.rekomendasi(lini, Object.assign({ kategori: B.kategori }, B.pref), items, 12, B.seed);
      // Pilihan otomatis mengikuti rekomendasi teratas; pilihan pembeli sendiri dipertahankan.
      if (!B.pilih || !B.pilihManual || E.parse(B.pilih).lini !== lini) { B.pilih = B.rek[0]; B.pilihManual = false; }
      else if (B.rek.indexOf(B.pilih) === -1) { B.rek.unshift(B.pilih); B.rek.length = Math.min(B.rek.length, 12); }
      $('#b-info').textContent = 'Dipilih dari ' + ((items && items.length) || OTO.daftarKurasi(lini).length).toLocaleString('id-ID') + ' desain sesuai ceritamu';
      const isi = isianBuat(), prs = lini === 'UNDANGAN' ? E.pers(lini, { tokoh: isi.tokoh, acara: isi.acara }, B.kategori) : (isi.penerima ? { untuk: isi.penerima } : null);
      $('#b-rek').innerHTML = B.rek.map(k => { const i = E.info(k); return '<button type="button" class="rek-item' + (k === B.pilih ? ' aktif' : '') + '" data-k="' + k + '" title="' + esc(E.nama(k)) + '">' + E.thumb(k, prs) + '<small>' + esc(i.signature ? '✦ ' + i.signature : i.spesial || i.tema || i.wadah) + ' · ' + esc(i.palet) + '</small></button>'; }).join('');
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
      $('#b-paket').innerHTML = pk.length ? pk.map((p, i) => '<label class="paket' + (p.sorot ? ' sorot' : '') + '"><input type="radio" name="b-paket" value="' + esc(p.id) + '"' + ((ada ? p.id === lama : i === ia) ? ' checked' : '') + '><div><b>' + esc(p.nama) + '</b>' + (p.label ? ' <span class="badge-label">' + esc(labelPaket(p)) + '</span>' : '') + '<p class="mut kecil">' + esc(p.slogan || p.deskripsi || '') + '</p></div><span class="harga">' + hargaHtml(p, true) + '</span></label>').join('') : '<p class="mut">Paket ' + (/^SIG-/.test(kode || '') ? 'Signature ' : '') + 'belum tersedia.</p>';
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
    const gratis = !p.harga, h = hemat(p), ke = '#/produk/' + encodeURIComponent(p.id);
    return '<div class="kartu-tpl kartu-produk kt"><a class="th kt-gbr" href="' + ke + '" aria-label="Lihat isi ' + esc(p.nama) + '">' + gambarProduk(p, 700) + (h ? '<span class="pita hemat">Hemat ' + h + '%</span>' : '') + '</a>' +
      '<span class="meta"><a class="nm" href="' + ke + '"><b>' + esc(p.nama) + '</b></a><small>' + (p.isi ? '<strong>' + p.isi.length + ' produk sekaligus.</strong> ' : '') + esc(String(p.deskripsi || '').split('\n')[0]) + '</small>' +
      '<span class="kt-kaki baris-beli"><span class="kt-harga hg">' + (h ? '<s>' + T.rp(p.normal) + '</s> ' : '') + '<b>' + (gratis ? 'Gratis' : T.rp(p.harga)) + '</b></span><button class="kt-aksi" data-beli="' + esc(p.id) + '" aria-label="Ambil sekarang: ' + esc(p.nama) + '">Ambil Sekarang</button></span></span></div>';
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
        '<div class="hero-aksi"><button class="btn utama" data-beli="' + esc(p.id) + '">' + 'Ambil Sekarang' + '</button><button class="btn" id="pd-bagi">' + T.ikon('send', 18) + ' Bagikan</button></div>' +
        '<ul class="pd-janji"><li>' + T.ikon('check', 16) + ' Sekali bayar lewat Lynk.id</li><li>' + T.ikon('check', 16) + ' Link pribadi dikirim ke WhatsApp & email</li>' + (p.alat ? '<li>' + T.ikon('check', 16) + ' Bisa dibuka langsung di browser HP</li>' : '') + '</ul>' + htmlDesk(p.deskripsi) + '</div></div>' +
        (p.isi ? '<h2 class="pd-jd">Isi paket (' + p.isi.length + ' produk)</h2><div class="pd-isi">' + p.isi.map(i => { const x = cari(i); return x ? '<a href="#/produk/' + encodeURIComponent(i) + '"><span class="gb">' + gambarProduk(x, 240) + '</span><span><b>' + esc(x.nama) + '</b><small>' + esc(String(x.deskripsi || '').split('\n')[0]).slice(0, 110) + '</small></span><em>' + (x.harga ? T.rp(x.harga) : 'Gratis') + '</em></a>' : ''; }).join('') +
          '<div class="tot"><span>Harga satuan</span><s>' + T.rp(p.normal) + '</s></div><div class="tot b"><span>Harga paket</span><b>' + T.rp(p.harga) + '</b></div></div>' : '') +
        (!p.isi && paketnya.length ? '<h2 class="pd-jd">Lebih hemat dengan paket</h2><div class="pd-saran">' + paketnya.slice(0, 3).map(x => '<a href="#/produk/' + encodeURIComponent(x.id) + '"><span class="gb">' + gambarProduk(x, 240) + '</span><span><b>' + esc(x.nama) + '</b><small>' + x.isi.length + ' produk, termasuk ' + esc(p.nama) + '</small><span class="hg"><s>' + T.rp(x.normal) + '</s> ' + T.rp(x.harga) + '</span></span></a>').join('') + '</div>' : '') +
        htmlPetunjuk(kunciPetunjuk(p), true) +
        '<details class="petunjuk"><summary>' + T.ikon('info', 18) + ' Pertanyaan yang sering muncul</summary><dl><dt>Kapan file dikirim?</dt><dd>Setelah pembayaran dikonfirmasi, link dikirim otomatis ke WhatsApp dan email yang Anda isi.</dd><dt>Berapa kali bisa diunduh?</dt><dd>Beberapa kali dalam masa berlaku link. Sisa jatah tertulis di halaman unduh. Bila habis, minta link baru di Cek Pesanan.</dd><dt>Boleh dijual lagi?</dt><dd>Tidak. File untuk dipakai sendiri, keluarga, kelas, klub, atau usaha Anda. Hasil akhirnya boleh dibagikan.</dd></dl></details>' +
        (serupa.length ? '<h2 class="pd-jd">Produk serupa</h2><div class="grid-tpl grid-produk">' + serupa.map(kartuProduk).join('') + '</div>' : '') +
        '<p class="mut" style="margin:22px 0 0;text-align:center">Belum menemukan yang dicari? <a href="#/masukan/desain">Usulkan produk baru</a></p>';
      ikatBeli(el); const jd = $('.pd-info h1', el); if (jd) document.title = p.nama + ' — ' + (S.cfg.NAMA_TOKO || 'bungsaini.digital');
      $('#pd-bagi').onclick = () => { if (navigator.share) navigator.share({ title: p.nama, url: link }).catch(() => { }); else T.salin(link, 'Link produk disalin'); };
    });
  }
  function halProduk(params) {
    if (params && params[0] && params[0] !== 'kategori') return halProdukDetail(decodeURIComponent(params[0]));
    if (params && params[0] === 'kategori' && params[1]) S.filter.produk = decodeURIComponent(params[1]);
    T.tampil('hal-produk'); tenang($('#tenang-produk'), 'produk');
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
        $('#produk-jumlah').textContent = t.length ? t.length + ' produk siap unduh' : '';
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
    if (!S.co) { $('#co-isi').innerHTML = '<div class="info-box">Belum ada yang dipilih. <a href="#/katalog/undangan">Pilih tema dulu</a>, ya.</div>'; $('#tenang-checkout').innerHTML = ''; return; }
    tenang($('#tenang-checkout'), 'checkout', S.co.kode ? 'Halo admin, saya mau tanya sebelum memesan ' + S.co.kode + '.' : '');
    langkah(1);
    const co = S.co, pre = T.ls.get('pembeli') || {};
    const muat = (cb) => co.lini === 'UNDUHAN' ? produk(l => cb((l || []).find(p => p.id === co.id_produk))) : paket(l => cb((l || []).find(p => p.id === co.id_paket)));
    muat(item => {
      if (!item) { $('#co-isi').innerHTML = '<div class="info-box err">Produk tidak tersedia lagi. <a href="#/">Kembali</a></div>'; return; }
      const kats = E.D.kategori[co.lini] || [];
      $('#co-isi').innerHTML = (co.isian && co.isian.warna && window.TSDWarna ? '<div class="info-box ok" style="margin-bottom:12px">' + TSDWarna.titik(Object.assign({ dom: 'transparent', aks: 'transparent', latar: 'transparent' }, co.isian.warna)) + ' <span><b>Warna pilihanmu ikut tersimpan.</b> Masih bisa diganti kapan saja di editor.</span></div>' : '') + (co.isian && Object.keys(co.isian).some(k => k !== 'warna' && k !== 'format') ? '<div class="info-box ok" style="margin-bottom:12px">' + T.ikon('check') + ' <span><b>Isianmu ikut tersimpan.</b> Data yang kamu tulis langsung terisi ke ' + esc(LABEL[co.lini].toLowerCase()) + ' setelah pembayaran terverifikasi.</span></div>' : '') +
        '<div class="kotak" style="display:flex;gap:14px;align-items:center">' + (co.kode ? '<div style="width:72px;border-radius:12px;overflow:hidden;flex-shrink:0">' + E.thumb(co.kode) + '</div>' : '<span class="ik-besar">' + T.ikon('file', 30) + '</span>') +
        '<div style="flex:1"><b>' + esc(item.nama) + '</b><p class="mut kecil">' + (co.kode ? esc(E.nama(co.kode)) + ' · ' + esc(co.kode) : 'Produk unduhan') + '</p></div><b style="color:var(--pr);font-family:var(--fj);font-size:1.2rem">' + T.rp(item.harga) + '</b></div>' +
        '<form class="kotak" id="co-form">' + T.form([
          { k: 'nama', label: 'Nama lengkap', wajib: true, maks: 60, auto: 'name', ph: 'Nama Anda' },
          { k: 'email', label: 'Email', tipe: 'email', wajib: true, lebar: 'setengah', auto: 'email', ph: 'nama@email.com', bantu: 'Kwitansi & link akses dikirim ke sini' },
          { k: 'wa', label: 'Nomor WhatsApp', tipe: 'tel', wajib: true, lebar: 'setengah', auto: 'tel', ph: '08xxxxxxxxxx', bantu: 'Link editor pribadi dikirim ke WA ini' }
        ].concat(kats.length ? [{ k: 'kategori', label: 'Jenis acara / momen', tipe: 'select', opsi: kats.map(k => [k.id, k.nama]), def: co.kategori }] : [])
          .concat([{ k: 'promo', label: 'Kode promo (opsional)', lebar: 'setengah', ph: 'KODEPROMO / FOL-XXXXXX', def: kodeFolTersimpan(), bantu: 'Kode follower (FOL-…) hanya berlaku untuk email yang mengklaimnya.' }, { tipe: 'html', html: '<p class="mut kecil promo-ajak">Belum punya kode? <a href="#/promo">Follow akun kami &amp; dapatkan diskon</a></p>' }, { tipe: 'html', html: '<div id="co-ringkas" class="ringkas"></div>' }, { k: 'setuju', label: 'Saya setuju dengan Syarat & Ketentuan, Kebijakan Revisi & Refund, dan Kebijakan Privasi', tipe: 'switch', wajib: true }, { tipe: 'html', html: '<p class="mut kecil">Baca: <a href="#/syarat" target="_blank">Syarat &amp; Ketentuan</a> · <a href="#/refund" target="_blank">Revisi &amp; Refund</a> · <a href="#/privasi" target="_blank">Privasi</a></p>' }]), pre) +
        '<button class="btn utama blok" style="margin-top:16px" type="submit">' + (item.harga ? 'Lanjut ke Pembayaran' : 'Ambil Sekarang') + '</button><p class="det-janji">Belum ada yang ditagih di langkah ini. Kamu dapat kode pesanan dulu.</p></form>';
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
        btn.disabled = false; btn.textContent = item.harga ? 'Lanjut ke Pembayaran' : 'Ambil Sekarang';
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
  /** Potongan berupa voucher harus diketik juga di halaman Lynk.id: kodenya ditampilkan tepat sebelum tombol bayar. */
  function kotakVoucher(d) {
    return d.voucher && d.linkBayar ? '<div class="vc-lynk"><small>Kode potongan untuk halaman Lynk.id</small><div><b>' + esc(d.voucher.kode) + '</b><button type="button" class="btn kecil garis" data-vc="' + esc(d.voucher.kode) + '">' + T.ikon('copy', 16) + ' Salin</button></div><p>Di Lynk.id tekan <b>Add Voucher</b>, tempel kode ini, lalu pastikan totalnya menjadi <b>' + T.rp(d.voucher.total) + '</b>. Kalau belum berubah, jangan bayar dulu dan hubungi kami.</p></div>' : '';
  }
  function pasangVoucher() { $$('[data-vc]').forEach(b => { b.onclick = () => T.salin(b.dataset.vc, 'Kode voucher disalin'); }); }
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
      kotakVoucher(d) +
      (d.linkBayar ? '<a class="btn utama blok" style="margin-top:14px" href="' + esc(d.linkBayar) + '" target="_blank" rel="noopener">' + T.ikon('card', 18) + ' Bayar ' + T.rp(d.nominal) + ' di Lynk.id</a>' : '<div class="info-box warn" style="margin-top:14px">Link pembayaran belum diatur. Hubungi admin via WhatsApp.</div>') +
      '<button class="btn blok" style="margin-top:10px" id="sudah-bayar">' + T.ikon('check', 18) + ' Saya sudah bayar</button></div><div id="konf-box"></div>';
    $('#salin-kode').onclick = () => T.salin(d.kode, 'Kode pesanan disalin'); pasangVoucher();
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
      a.innerHTML = kotakVoucher(d) + (d.linkBayar ? '<a class="btn utama" href="' + esc(d.linkBayar) + '" target="_blank" rel="noopener">' + T.ikon('card', 18) + ' Bayar di Lynk.id</a>' : '') + '<button class="btn" id="btn-konf">Saya sudah bayar</button><p class="mut kecil">Batas bayar: ' + T.tgl(d.batas, true) + ' WIB</p>';
      $('#btn-konf').onclick = () => formKonfirmasi($('#konf-status'), [d.kode], email); pasangVoucher();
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
      doc.setTextColor(255, 255, 255); doc.setFont('helvetica', 'bold'); doc.setFontSize(16); doc.text(d.toko || 'bungsaini.digital', xT, 14);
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
        '<div class="promo-hero"><span class="badge-fol besar">Promo follower</span><h1>' + esc(p.judul) + '</h1>' +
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
  if (window.TSDKonsepHal) TSDKonsepHal.pasang({ T, thumb: k => E.thumb(k) });
  T.router({
    '/': beranda, '/musik': halMusik, '/tema': (p, q) => TSDTema.halaman(p, q), '/konsep': (p, q) => TSDKonsepHal.halaman(p, q), '/katalog': halKatalog, '/t': halDetail, '/produk': halProduk, '/checkout': halCheckout,
    '/jasa': p => TSDJasaHal.halaman(p, { wa: () => (S.cfg && S.cfg.WA_ADMIN_PUBLIK) || '', tenang: el => tenang(el, 'jasa', 'Halo admin, saya mau tanya soal jasa pembuatan website.') }), '/harga': halHarga, '/pesanan': halPesanan, '/kwitansi': halKwitansi, '/unduh': halUnduh, '/buat': halBuat, '/promo': halPromo, '/masukan': halMasukan,
    '/syarat': () => { T.tampil('hal-syarat'); scrollTo(0, 0); }, '/refund': () => { T.tampil('hal-refund'); scrollTo(0, 0); }, '/privasi': () => { T.tampil('hal-privasi'); scrollTo(0, 0); }, '*': beranda
  }, { setelah: k => { if (k !== '/t' && ctrlDetail) { ctrlDetail.destroy(); ctrlDetail = null; } if (k !== '/masukan') S.halSebelum = location.hash.slice(0, 120); if (k !== '/produk') document.title = JUDUL_AWAL; if (k !== '/katalog' && k !== '/pesanan') $$('#nav a').forEach(a => a.classList.toggle('aktif', a.dataset.nav === k)); } });
})();
