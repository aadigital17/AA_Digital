/* ============================================================
 * bungsaini.digital — sapa.js (layar sapa di TV/proyektor lokasi acara)
 * Nama tamu muncul besar saat petugas melakukan check-in.
 * Polling ringan: server membalas {sama:true} bila tabel Tamu
 * belum berubah, jadi layar ini hampir tidak membebani kuota.
 * Warna & huruf mengikuti desain undangan pemilik acara.
 * ============================================================ */
(function () {
  'use strict';
  const T = window.TSD, E = window.Engine, $ = T.$, esc = T.esc;
  const token = new URLSearchParams(location.hash.slice(1)).get('p') || '';
  const box = $('#sapa');
  const st = { v: '', sejak: '', info: null, ringkas: { total: 0, hadir: 0, orang: 0 }, antre: [], tampil: false, terakhir: [], diam: 0, jeda: 4000 };

  function pesan(judul, teks) { box.innerHTML = '<div class="sp-pesan"><h1>' + esc(judul) + '</h1><p>' + esc(teks) + '</p></div>'; }
  if (!token) return pesan('Link layar sapa tidak lengkap', 'Buka link layar sapa dari editor undangan (tab Tamu).');

  function gaya(kode) {
    const f = kode && E.parse(kode);
    if (!f) return;
    const font = E.fontOf(f);
    E.muatFont([font.judul, font.isi]);
    box.setAttribute('style', E.vars(E.palet(f), font));
  }
  function kerangka() {
    const i = st.info;
    box.innerHTML = '<div class="sp-latar" aria-hidden="true">' + '<i></i>'.repeat(14) + '</div>' +
      '<header class="sp-atas"><span>' + esc(i.judul) + '</span><time id="sp-jam"></time></header>' +
      '<main class="sp-panggung" id="sp-panggung"></main>' +
      '<footer class="sp-bawah"><div class="sp-hitung"><b id="sp-hadir">0</b><small>tamu hadir</small></div><div class="sp-hitung"><b id="sp-orang">0</b><small>orang</small></div><div class="sp-jejak" id="sp-jejak"></div></footer>' +
      '<button class="sp-layar-penuh" id="sp-fs">' + T.ikon('layar', 18) + ' Layar penuh</button>';
    $('#sp-fs').onclick = () => { const d = document.documentElement; (d.requestFullscreen || d.webkitRequestFullscreen || function () {}).call(d); };
    document.addEventListener('fullscreenchange', () => { $('#sp-fs').hidden = !!document.fullscreenElement; });
    diam(); hitung(); jejak();
  }
  function diam() {
    const i = st.info;
    $('#sp-panggung').innerHTML = '<div class="sp-diam"><p class="sp-eyebrow">Selamat datang di</p><h1>' + esc(i.nama || i.judul) + '</h1><p class="sp-sub">' + esc(i.nama ? i.judul : '') + '</p></div>';
  }
  function hitung() {
    const a = $('#sp-hadir'), b = $('#sp-orang'); if (!a) return;
    a.textContent = st.ringkas.hadir; b.textContent = st.ringkas.orang;
  }
  function jejak() {
    const j = $('#sp-jejak'); if (!j) return;
    j.innerHTML = st.terakhir.slice(-4).reverse().map(t => '<span>' + esc(t.nama) + '<small>' + String(t.hadir).slice(11, 16) + '</small></span>').join('');
  }

  // Antrean sapaan: tiap tamu tampil 6 dtk (lebih singkat bila antre panjang)
  function putar() {
    if (st.tampil) return;
    const t = st.antre.shift();
    if (!t) { diam(); return; }
    st.tampil = true;
    const p = $('#sp-panggung');
    p.innerHTML = '<div class="sp-tamu"><p class="sp-eyebrow">Selamat datang</p><h1>' + esc(t.nama) + '</h1>' + (t.grup && t.grup !== 'Tamu langsung' ? '<p class="sp-sub">' + esc(t.grup) + '</p>' : '') + (t.jumlah > 1 ? '<p class="sp-sub kecil">bersama ' + (t.jumlah - 1) + ' orang</p>' : '') + '<div class="sp-kilau" aria-hidden="true">' + '<i></i>'.repeat(18) + '</div></div>';
    const lama = st.antre.length > 2 ? 3500 : 6000;
    setTimeout(() => { const el = p.firstChild; if (el) el.classList.add('keluar'); setTimeout(() => { st.tampil = false; putar(); }, 600); }, lama);
  }

  async function tarik(awal) {
    const r = await T.api('petugas.sapa', { token, v: st.v, sejak: st.sejak, awal: awal ? 1 : 0 }, { token: '' });
    if (!r.success) { if (awal) pesan('Layar sapa tidak bisa dibuka', r.message || 'Coba muat ulang.'); return false; }
    const d = r.data;
    if (d.sama) { st.diam += st.jeda; return true; }
    st.v = d.v; st.ringkas = d.ringkas || st.ringkas;
    const baru = d.baru || [];
    baru.forEach(t => { if (t.hadir > st.sejak) st.sejak = t.hadir; });
    if (awal) {
      st.info = d.info; gaya(d.info.kode); st.terakhir = baru.slice(-4);
      if (d.sekarang > st.sejak) st.sejak = d.sekarang;
      document.title = 'Layar Sapa · ' + (d.info.nama || d.info.judul);
      kerangka();
    } else if (baru.length) {
      st.antre.push.apply(st.antre, baru); st.terakhir = st.terakhir.concat(baru).slice(-8); st.diam = 0;
      putar(); jejak();
    }
    hitung();
    return true;
  }
  function jadwal() {
    st.jeda = st.diam > 90000 ? 8000 : 4000;                 // sepi > 1,5 menit → periksa tiap 8 dtk
    setTimeout(async () => { if (document.visibilityState === 'visible') await tarik(false).catch(() => {}); jadwal(); }, st.jeda);
  }
  setInterval(() => { const j = $('#sp-jam'); if (j) j.textContent = new Date().toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit' }); }, 1000);
  async function jagaLayar() { try { if (navigator.wakeLock) await navigator.wakeLock.request('screen'); } catch (e) { /* tidak didukung */ } }
  document.addEventListener('visibilitychange', () => { if (document.visibilityState === 'visible') jagaLayar(); });

  tarik(true).then(ok => { if (ok) { jagaLayar(); jadwal(); } });
})();
