/* Membuka alat belajar dari link pembelian: belajar.html#t=<token>[&p=anak].
   Data latihan diambil dari server (aksi belajar.muat) lalu disimpan di perangkat agar bisa dipakai lagi saat sinyal lemah. */
(function () {
  'use strict';
  const el = document.getElementById('aab'), h = new URLSearchParams(location.hash.slice(1)), t = h.get('t') || '';
  const GAS = (window.APP_CONFIG || {}).GAS_URL || '', esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const IK = { anak: ['🎒', 'Untuk TK sampai kelas 6 SD'], pelajar: ['📐', 'Rumus, timer fokus, hitung kilat'], english: ['💬', 'Kosakata, kuis, dan frasa kerja'], lansia: ['🌻', 'Huruf besar, santai, tanpa batas waktu'] };
  let berjalan = '';
  function pesan(judul, isi, ulang) {
    el.innerHTML = '<div class="ap"><div class="is" style="justify-content:center;align-items:center;text-align:center"><div style="font-size:64px">📚</div><h1>' + esc(judul) + '</h1><p class="ld">' + esc(isi) + '</p><div class="rw">' + (ulang ? '<button class="b" id="ul">Coba lagi</button>' : '') + '<a class="b g" style="text-decoration:none" href="./#/pesanan">Cek pesanan</a></div></div></div>';
    if (ulang) document.getElementById('ul').onclick = () => muat(ulang === true ? '' : ulang);
  }
  const kunci = p => 'aab_data_' + t.slice(0, 16) + '_' + (p || 'menu');
  function cache(p, v) { try { if (v === undefined) return JSON.parse(localStorage.getItem(kunci(p)) || 'null'); if (v === null) localStorage.removeItem(kunci(p)); else localStorage.setItem(kunci(p), JSON.stringify(v)); } catch (e) { return null; } }
  function tampil(d, p) {
    const tanda = d.paket || 'menu'; if (berjalan === tanda + (p || '')) return; berjalan = tanda + (p || '');
    if (d.paket) return window.AABelajar.mulai({ el, data: d.data, paket: d.paket, judul: d.judul, balik: d.daftar.length > 1 ? () => muat('') : null });
    document.body.dataset.p = 'anak';
    el.innerHTML = '<div class="ap"><header class="at"><div class="jd"><b>' + esc(d.judul) + '</b><small>Pilih alat belajar</small></div></header><main class="is"><section class="hero"><h1>Siapa yang belajar hari ini?</h1><p class="ld">Setiap alat menyimpan bintangnya sendiri di perangkat ini.</p><span class="hi" aria-hidden="true">📚</span></section><div class="ub">' + d.daftar.map(x => '<button data-p="' + esc(x.kunci) + '"><span class="ik">' + (IK[x.kunci] || ['📘'])[0] + '</span><b>' + esc(x.judul) + '</b><small>' + esc((IK[x.kunci] || ['', ''])[1]) + '</small></button>').join('') + '</div></main><footer class="kk">bungsaini.digital</footer></div>';
    el.querySelectorAll('[data-p]').forEach(b => { b.onclick = () => muat(b.dataset.p); });
  }
  function muat(p) {
    if (t.length < 20) return pesan('Link belajar tidak lengkap', 'Buka link dari pesan WhatsApp atau email yang dikirim setelah pembayaran.');
    if (!GAS || /GANTI/.test(GAS)) return pesan('Konfigurasi belum lengkap', 'Alamat server belum diisi di js/config.js.');
    berjalan = ''; const lama = cache(p); if (lama) tampil(lama, p);
    const ac = window.AbortController ? new AbortController() : null, batas = setTimeout(() => ac && ac.abort(), 30000);
    fetch(GAS, { method: 'POST', headers: { 'Content-Type': 'text/plain;charset=utf-8' }, body: JSON.stringify({ action: 'belajar.muat', data: { token: t, pilih: p } }), redirect: 'follow', signal: ac ? ac.signal : undefined })
      .then(r => r.json())
      .then(r => { clearTimeout(batas); if (!r.success) { if (r.code === 'TOKEN' || r.code === 'BUKAN') { cache(p, null); berjalan = ''; } if (berjalan) return; return pesan('Alat belajar belum bisa dibuka', r.message); } cache(p, r.data); tampil(r.data, p); })
      .catch(() => { clearTimeout(batas); if (!lama) pesan('Tidak dapat terhubung', 'Periksa koneksi internet, lalu coba lagi.', p || true); });
  }
  muat(h.get('p') || '');
})();
