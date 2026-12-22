/* Membuka game pasangan dari link pembelian: game.html#t=<token>[&g=kuis&k=<kode>].
   Data kartu diambil dari server (aksi game.muat) lalu disimpan di HP agar bisa dimainkan lagi saat sinyal lemah. */
(function () {
  'use strict';
  const el = document.getElementById('aag');
  const h = new URLSearchParams(location.hash.slice(1));
  const t = h.get('t') || '', g = h.get('g'), k = h.get('k');
  const GAS = (window.APP_CONFIG || {}).GAS_URL || '';
  const KUNCI = 'aag_data_' + t.slice(0, 16);
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  function pesan(judul, isi, ulang) {
    el.innerHTML = '<div class="app"><div class="isi" style="justify-content:center;text-align:center"><div class="menang">🙈</div><h1 class="besar">' + esc(judul) + '</h1><p class="lead">' + esc(isi) + '</p>' +
      (ulang ? '<button class="btn" id="ul">Coba lagi</button>' : '') + '<a class="btn ghost" href="./#/pesanan">Cek pesanan</a></div></div>';
    if (ulang) document.getElementById('ul').onclick = muat;
  }
  let jalan_ = false;
  function jalan(d) {
    if (jalan_) return; jalan_ = true;
    window.AAGame.mulai({
      el: el, data: d.data, games: d.games, mode: 'web', judul: d.judul,
      linkKuis: kode => location.origin + location.pathname + '#t=' + encodeURIComponent(t) + '&g=kuis&k=' + kode,
      kode: g === 'kuis' && k ? { g: g, k: k } : null
    });
  }
  function cache(v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(KUNCI) || 'null'); if (v === null) localStorage.removeItem(KUNCI); else localStorage.setItem(KUNCI, JSON.stringify(v)); } catch (e) { return null; } }
  function muat() {
    if (t.length < 20) return pesan('Link game tidak lengkap', 'Buka link game dari pesan WhatsApp atau email yang dikirim setelah pembayaran.');
    if (!GAS || /GANTI/.test(GAS)) return pesan('Konfigurasi belum lengkap', 'Alamat server belum diisi di js/config.js.');
    const lama = cache();
    const ac = window.AbortController ? new AbortController() : null, batas = setTimeout(() => ac && ac.abort(), 30000);
    fetch(GAS, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'game.muat', data: { token: t } }), redirect: 'follow', signal: ac ? ac.signal : undefined })
      .then(r => r.json())
      .then(r => {
        clearTimeout(batas);
        if (!r.success) { if (r.code === 'TOKEN' || r.code === 'BUKAN') { cache(null); jalan_ = false; } if (jalan_) return; return pesan('Game belum bisa dibuka', r.message); }
        cache(r.data); jalan(r.data);
      })
      .catch(() => { clearTimeout(batas); if (lama) jalan(lama); else pesan('Tidak dapat terhubung', 'Periksa koneksi internet, lalu coba lagi.', true); });
    if (lama) setTimeout(() => { if (!jalan_) jalan(lama); }, 6000);
  }
  muat();
})();
