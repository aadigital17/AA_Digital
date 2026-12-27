/**
 * warna.js — panel "Ganti warna" (v3.1), dipakai halaman detail toko dan editor.
 * Palet bawaan tema hanya saran awal; pembeli bebas mengganti warna dominan, aksen, dan latar.
 * Penjaga kontras ada di Engine.warnai(), jadi panel ini hanya mengumpulkan pilihan dan menjelaskan hasilnya.
 */
window.TSDWarna = (function () {
  'use strict';
  const E = () => window.Engine, esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  const PRESET = [
    { nama: 'Sage & emas', w: { dom: '#5E7F5B', aks: '#D9A93F', latar: '#F4F7F0' } }, { nama: 'Biru laut & koral', w: { dom: '#1F5F8B', aks: '#FF8A6B', latar: '#EEF6FB' } },
    { nama: 'Merah marun & krem', w: { dom: '#8E2434', aks: '#D9A93F', latar: '#FBF3E7' } }, { nama: 'Dusty pink', w: { dom: '#C0607A', aks: '#E9B7A0', latar: '#FFF4F4' } },
    { nama: 'Lavender', w: { dom: '#7C62C4', aks: '#F2A7C3', latar: '#F6F2FF' } }, { nama: 'Terakota', w: { dom: '#BF5A36', aks: '#E9A94B', latar: '#FFF5EC' } },
    { nama: 'Toska cerah', w: { dom: '#0E8C88', aks: '#FF9F5A', latar: '#ECFAF8' } }, { nama: 'Kuning ceria', w: { dom: '#E08A00', aks: '#2F86D6', latar: '#FFF9E6' } },
    { nama: 'Emerald & emas', w: { dom: '#0F6B4F', aks: '#D9A93F', latar: '#F0F8F3' } }, { nama: 'Navy & emas (gelap)', w: { dom: '#E3BE62', aks: '#7FA6E8', latar: '#0F1B3D' } },
    { nama: 'Hitam & rose gold (gelap)', w: { dom: '#E7A58F', aks: '#D9C2A6', latar: '#17141A' } }, { nama: 'Ungu malam (gelap)', w: { dom: '#C9A5FF', aks: '#FFD36B', latar: '#1C1240' } }
  ];
  /** Aturan singkat untuk pelanggan; dipakai juga di halaman Jelajah Tema. */
  const ATURAN = [
    ['Pakai porsi 60 · 30 · 10', 'Latar sekitar 60%, warna dominan 30%, aksen 10%. Aksen cukup untuk hiasan kecil dan penanda.'],
    ['Bedakan terang dan gelapnya', 'Latar terang dipasangkan dengan dominan yang tua, latar gelap dengan dominan yang muda. Batas aman tulisan 4,5 : 1.'],
    ['Pilih rona bertetangga atau berseberangan', 'Bertetangga (hijau dan toska) terasa tenang. Berseberangan (biru dan jingga) terasa meriah.'],
    ['Jangan dua warna menyala sekaligus', 'Bila dominan sudah terang benderang, pilih aksen yang lebih lembut, atau sebaliknya.'],
    ['Biarkan emas, daun, dan garis tinta', 'Ketiganya sengaja dikunci supaya motif dan gaya tema tetap dikenali setelah warnanya diganti.']
  ];
  const LBL = { dom: ['Dominan', 'nama, tombol, bingkai, dan motif utama'], aks: ['Aksen', 'hiasan kecil, garis, dan penanda'], latar: ['Latar', 'halaman di belakang isi'] }, KUNCI = ['dom', 'aks', 'latar'];
  const bersih = w => E().warnaBersih(w) || {};
  const sama = (a, b) => KUNCI.every(k => (a[k] || '') === (b[k] || ''));
  const titik = w => '<span class="wr-tiga">' + KUNCI.map(k => '<i style="background:' + w[k] + '"></i>').join('') + '</span>';
  const koma = x => x.toFixed(1).replace('.', ',');

  /**
   * Pasang panel ke el. o = { kode, warna, ubah(w), kunci (tidak bisa diubah) }.
   * ubah() dipanggil dengan {} bila kembali ke warna bawaan.
   */
  function panel(el, o) {
    let w = bersih(o.warna), kode = o.kode;
    const f0 = () => E().parse(kode), asal = () => { const f = f0(), c = f.pal.c, n = window.TSDMewah && (f.sig || f.krt) ? window.TSDMewah.nada(f) : null; return { dom: (n ? n.f[0] : c.pr).toUpperCase(), aks: (n ? n.f[2] : c.ac).toUpperCase(), latar: c.bg.toUpperCase() }; };
    const mati = o.kunci ? ' disabled' : '';
    el.classList.add('wr-panel');
    el.innerHTML = '<div class="wr-baris">' + KUNCI.map(k => '<div class="wr-satu" data-k="' + k + '"><label class="wr-pilih"><input type="color" aria-label="Warna ' + LBL[k][0].toLowerCase() + '"' + mati + '><i></i></label><div><b>' + LBL[k][0] + '</b><small>' + LBL[k][1] + '</small><input class="wr-hex" maxlength="7" spellcheck="false" aria-label="Kode HEX ' + LBL[k][0].toLowerCase() + '"' + mati + '></div></div>').join('') + '</div>' +
      '<p class="wr-status" role="status"></p><div class="wr-preset" role="group" aria-label="Kombinasi siap pakai">' + PRESET.map((p, i) => '<button type="button" data-ps="' + i + '"' + mati + '>' + titik(p.w) + '<span>' + esc(p.nama) + '</span></button>').join('') + '</div>' +
      '<div class="wr-aksi"><button type="button" class="btn kecil garis" data-balik' + mati + '>Kembali ke warna bawaan</button></div><details class="wr-aturan"><summary>Cara memilih warna yang serasi</summary><ol>' + ATURAN.map(a => '<li><b>' + a[0] + '.</b> ' + a[1] + '</li>').join('') + '</ol></details>';
    const gambar = () => {
      const a = asal(), g = E().warnai(f0(), w), j = g.jaga;
      KUNCI.forEach(k => { const b = el.querySelector('[data-k="' + k + '"]'), v = w[k] || a[k]; b.querySelector('[type=color]').value = v.toLowerCase(); b.querySelector('.wr-pilih i').style.background = v; const h = b.querySelector('.wr-hex'); if (document.activeElement !== h) h.value = v; b.classList.toggle('ubah', !!w[k]); });
      const s = el.querySelector('.wr-status'); s.className = 'wr-status' + (j ? ' ok' : '');
      s.innerHTML = !j ? 'Memakai warna bawaan tema. Warna ini hanya saran dan bebas kamu ganti.' : '✓ Tulisan terbaca jelas (kontras ' + koma(j.kontras) + ' : 1).' + (j.latar ? ' Latar kami geser ke <code>' + j.latar + '</code> karena warna tengah membuat tulisan sulit dibaca.' : '') + (j.dom ? ' Khusus tulisan, dominan disesuaikan menjadi <code>' + j.dom + '</code>.' : '');
      el.querySelectorAll('[data-ps]').forEach(b => b.classList.toggle('aktif', sama(PRESET[+b.dataset.ps].w, w)));
      el.querySelector('[data-balik]').hidden = !j;
    };
    let tunda = 0; const kirim = lambat => { gambar(); clearTimeout(tunda); tunda = setTimeout(() => o.ubah(Object.assign({}, w)), lambat ? 160 : 0); };
    el.querySelectorAll('.wr-satu').forEach(b => {
      const k = b.dataset.k, h = b.querySelector('.wr-hex');
      b.querySelector('[type=color]').addEventListener('input', e => { w[k] = e.target.value.toUpperCase(); kirim(true); });
      h.addEventListener('input', () => { let v = h.value.trim().toUpperCase(); if (v && v[0] !== '#') v = '#' + v; const ok = /^#[0-9A-F]{6}$/.test(v); h.classList.toggle('salah', !ok && h.value.trim() !== ''); if (ok) { w[k] = v; kirim(true); } });
      h.addEventListener('blur', () => { h.classList.remove('salah'); gambar(); });
    });
    el.addEventListener('click', e => { const p = e.target.closest('[data-ps]'); if (p) { w = Object.assign({}, PRESET[+p.dataset.ps].w); return kirim(); } if (e.target.closest('[data-balik]')) { w = {}; kirim(); } });
    gambar();
    return { setKode: k => { kode = k; gambar(); }, nilai: () => Object.assign({}, w) };
  }
  return { panel, PRESET, ATURAN, titik };
})();
