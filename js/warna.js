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
  const PL = () => window.TSDPalet || { KEL: {}, DAFTAR: [] };
  /** Semua kombinasi siap pakai: 12 pilihan awal + 36 palet kontras (palet.js), dikelompokkan. */
  const semuaPreset = () => PRESET.map(p => ({ nama: p.nama, kel: 'favorit', w: p.w })).concat(PL().DAFTAR.map(p => ({ nama: p[0], kel: p[1], w: { dom: p[2], aks: p[3], latar: p[4] } })));
  // Nama warna sehari-hari untuk kolom "Tulis warnanya": kata → HEX
  const NAMA = { 'hijau botol': '#0B5D3B', 'hijau tua': '#14532D', 'hijau army': '#4B5320', 'hijau sage': '#7C9A72', 'hijau mint': '#3EB489', 'hijau lumut': '#6B7A2E', 'hijau toska': '#0D9488', 'hijau neon': '#39B54A', hijau: '#1E8E4E', sage: '#7C9A72', emerald: '#0F7A55', zamrud: '#0F7A55', olive: '#6E7F3A', zaitun: '#6E7F3A', mint: '#3EB489', tosca: '#0D9488', toska: '#0D9488', 'biru dongker': '#12264F', 'biru navy': '#12264F', 'biru tua': '#1B3A8A', 'biru muda': '#5AA9E6', 'biru langit': '#38A3E8', 'biru laut': '#0E6BA8', 'biru elektrik': '#1F4FE0', navy: '#12264F', dongker: '#12264F', biru: '#1F5FD6', 'merah marun': '#7A1630', maroon: '#7A1630', marun: '#7A1630', burgundy: '#7A1630', 'merah bata': '#A8382A', 'merah cabai': '#D7261E', 'merah muda': '#EC6F9E', merah: '#CC1F2D', 'dusty pink': '#C97B8E', 'pink fanta': '#F0357F', fanta: '#E0246F', fuchsia: '#E0246F', magenta: '#D61F69', pink: '#EC6F9E', salem: '#F6957F', peach: '#FF9F7A', persik: '#FF9F7A', koral: '#F9735B', coral: '#F9735B', oranye: '#F2701D', orange: '#F2701D', jingga: '#F2701D', terakota: '#BF4C28', terracotta: '#BF4C28', 'kuning kunyit': '#E3A008', mustard: '#D49A1A', lemon: '#F4D03F', kuning: '#F5B800', 'rose gold': '#D99A86', gold: '#D4A233', emas: '#D4A233', champagne: '#E6D3B1', krem: '#F6ECD9', cream: '#F6ECD9', beige: '#EADBC0', nude: '#E3C4A8', 'cokelat tua': '#5B3621', 'coklat tua': '#5B3621', cokelat: '#7A4B2E', coklat: '#7A4B2E', kopi: '#6F4427', mocca: '#8B6246', lilac: '#B79CE0', lavender: '#9B7FE0', 'ungu tua': '#4B2A85', ungu: '#7A35E0', anggur: '#6B2145', 'abu tua': '#3F4754', silver: '#B4BAC4', perak: '#B4BAC4', abu: '#8A93A3', hitam: '#15131A', putih: '#FFFFFF' };
  const URUT_NAMA = Object.keys(NAMA).sort((a, b) => b.length - a.length);
  /** "hijau botol dan emas, latar krem" → {dom, aks, latar}. HEX juga dibaca. */
  function uraiWarna(t) {
    t = ' ' + String(t || '').toLowerCase().replace(/abu-abu/g, 'abu') + ' '; const h = []; let sisa = t, m;
    const re = /#[0-9a-f]{6}/g; while ((m = re.exec(t))) { h.push([m.index, m[0].toUpperCase()]); sisa = sisa.replace(m[0], ' '.repeat(7)); }
    URUT_NAMA.forEach(k => { let i; while ((i = sisa.search(new RegExp('\\b' + k + '\\b'))) > -1) { h.push([i, NAMA[k]]); sisa = sisa.slice(0, i) + ' '.repeat(k.length) + sisa.slice(i + k.length); } });
    if (!h.length) return null; h.sort((a, b) => a[0] - b[0]); const w = {}, il = t.search(/\b(latar|background|belakang(nya)?|dasar)\b/), ia = t.search(/\b(aksen|hiasan|sentuhan)\b/); let sis = h.slice();
    const petik = i => { const j = sis.findIndex(x => x[0] > i); return j > -1 ? sis.splice(j, 1)[0][1] : ''; };
    if (il > -1) w.latar = petik(il); if (ia > -1) w.aks = petik(ia); if (sis.length) w.dom = sis.shift()[1]; if (sis.length && !w.aks) w.aks = sis.shift()[1]; if (sis.length && !w.latar) w.latar = sis.shift()[1];
    Object.keys(w).forEach(k => { if (!w[k]) delete w[k]; }); return w;
  }
  const hslHex = (h, s, l) => { h = ((h % 360) + 360) % 360; const a = s * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return ('#' + f(0) + f(8) + f(4)).toUpperCase(); };
  /** Kombinasi acak yang serasi: rona aksen bertetangga, segitiga, atau berseberangan; terang-gelapnya dijaga. */
  function acakSerasi() {
    const h = Math.random() * 360, s = [180, 165, 200, 120, 240, 35, 325][Math.floor(Math.random() * 7)], g = Math.random() < .3, kuning = x => { x = ((x % 360) + 360) % 360; return x > 40 && x < 95; };
    return g ? { dom: hslHex(h, .78, .74), aks: hslHex(h + s, .85, .66), latar: hslHex(h + (Math.random() < .5 ? 0 : s), .5, .11) } : { dom: hslHex(h, .72, kuning(h) ? .3 : .38), aks: hslHex(h + s, .86, kuning(h + s) ? .5 : .57), latar: hslHex(h + (Math.random() < .5 ? 0 : s), .62, .965) };
  }
  /** Ambil tiga warna dari foto (diproses di perangkat, foto tidak dikirim ke mana pun). */
  function dariFoto(berkas) {
    return new Promise((ok, gagal) => {
      const u = URL.createObjectURL(berkas), im = new Image(); im.onerror = () => { URL.revokeObjectURL(u); gagal(); };
      im.onload = () => {
        URL.revokeObjectURL(u); const c = document.createElement('canvas'), W = 72, H = Math.max(8, Math.round(72 * im.height / im.width)); c.width = W; c.height = Math.min(H, 160); const x = c.getContext('2d', { willReadFrequently: true }); x.drawImage(im, 0, 0, c.width, c.height);
        const d = x.getImageData(0, 0, c.width, c.height).data, K = {}; for (let i = 0; i < d.length; i += 4) { const hx = '#' + [d[i], d[i + 1], d[i + 2]].map(v => v.toString(16).padStart(2, '0')).join(''), q = E().hsl(hx), k = q[1] < .12 ? 'n' + Math.round(q[2] * 4) : Math.round(q[0] / 24) + '|' + Math.round(q[2] * 3); const o = K[k] || (K[k] = { n: 0, h: 0, s: 0, l: 0, sx: 0, cx: 0 }); o.n++; o.sx += Math.sin(q[0] * Math.PI / 180); o.cx += Math.cos(q[0] * Math.PI / 180); o.s += q[1]; o.l += q[2]; }
        const L = Object.keys(K).map(k => { const o = K[k]; return { h: (Math.atan2(o.sx, o.cx) * 180 / Math.PI + 360) % 360, s: o.s / o.n, l: o.l / o.n, n: o.n / (d.length / 4) }; }), jr = (a, b) => { const z = Math.abs(a - b) % 360; return z > 180 ? 360 - z : z; };
        const warnai = L.filter(o => o.s > .16 && o.l > .1 && o.l < .93).sort((a, b) => b.n * (.35 + b.s) - a.n * (.35 + a.s)), a = warnai[0] || { h: 215, s: .3, l: .4 }, b = warnai.filter(o => jr(o.h, a.h) > 30).sort((p, q) => q.s * (.1 + q.n) - p.s * (.1 + p.n))[0] || { h: a.h + 40, s: .6, l: .6 }, gelap = L.reduce((t, o) => t + o.l * o.n, 0) < .3;
        ok(gelap ? { dom: hslHex(a.h, Math.max(.45, a.s), .74), aks: hslHex(b.h, Math.max(.55, b.s), .66), latar: hslHex(a.h, Math.min(.5, a.s), .1) } : { dom: hslHex(a.h, Math.max(.42, Math.min(.85, a.s)), Math.min(.4, Math.max(.26, a.l))), aks: hslHex(b.h, Math.max(.5, b.s), Math.min(.62, Math.max(.48, b.l))), latar: hslHex(a.h, Math.min(.6, a.s + .1), .965) });
      }; im.src = u;
    });
  }
  /** Aturan singkat untuk pelanggan; dipakai juga di halaman Jelajah Tema. */
  const ATURAN = [
    ['Pakai porsi 60 · 30 · 10', 'Latar sekitar 60%, warna dominan 30%, aksen 10%. Aksen cukup untuk hiasan kecil dan penanda.'],
    ['Bedakan terang dan gelapnya', 'Latar terang dipasangkan dengan dominan yang tua, latar gelap dengan dominan yang muda. Batas aman tulisan 4,5 : 1.'],
    ['Pilih rona bertetangga atau berseberangan', 'Bertetangga (hijau dan toska) terasa tenang. Berseberangan (biru dan jingga) terasa meriah.'],
    ['Jangan dua warna menyala sekaligus', 'Bila dominan sudah terang benderang, pilih aksen yang lebih lembut, atau sebaliknya.'],
    ['Satu logam cukup', 'Emas untuk warna hangat dan gelap, perak untuk biru dan abu, rose gold untuk pink dan krem, tembaga untuk cokelat dan hijau.'],
    ['Daun dan garis tinta dibiarkan', 'Keduanya dikunci supaya motif dan gaya tema tetap dikenali setelah warnanya diganti.']
  ];
  const LBL = { dom: ['Dominan', 'nama, tombol, bingkai, dan motif utama'], aks: ['Aksen', 'hiasan kecil, garis, dan penanda'], latar: ['Latar', 'halaman di belakang isi'] }, KUNCI = ['dom', 'aks', 'latar'];
  const MTL = [['', 'Bawaan', ''], ['emas', 'Emas', '#C98A1B,#FFE9A8,#D9A23A'], ['rosegold', 'Rose gold', '#B86F60,#FFDCD0,#DE9C8D'], ['perak', 'Perak', '#7F8896,#F4F7FB,#B7C0CD'], ['tembaga', 'Tembaga', '#8E4A22,#F3BE97,#C97B45']];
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
    const logam = () => { const f = f0(); return !!(f && f.sp); }; // kunci, pita, bingkai, spiral, dan ornamen pada kado, kartu, kalender
    const mati = o.kunci ? ' disabled' : '', SP = semuaPreset(), KEL = [['favorit', 'Pilihan kami']].concat(Object.keys(PL().KEL).map(k => [k, PL().KEL[k]]), [['semua', 'Semua ' + SP.length]]); let kel = 'favorit';
    const isiPreset = () => { el.querySelector('.wr-preset').innerHTML = SP.map((p, i) => kel === 'semua' || p.kel === kel ? '<button type="button" data-ps="' + i + '"' + mati + (sama(p.w, w) ? ' class="aktif"' : '') + '>' + titik(p.w) + '<span>' + esc(p.nama) + '</span></button>' : '').join(''); el.querySelectorAll('[data-kel]').forEach(b => b.classList.toggle('aktif', b.dataset.kel === kel)); };
    el.classList.add('wr-panel');
    el.innerHTML = '<div class="wr-baris">' + KUNCI.map(k => '<div class="wr-satu" data-k="' + k + '"><label class="wr-pilih"><input type="color" aria-label="Warna ' + LBL[k][0].toLowerCase() + '"' + mati + '><i></i></label><div><b>' + LBL[k][0] + '</b><small>' + LBL[k][1] + '</small><input class="wr-hex" maxlength="7" spellcheck="false" aria-label="Kode HEX ' + LBL[k][0].toLowerCase() + '"' + mati + '></div></div>').join('') + '</div>' +
      (logam() ? '<div class="wr-logam" role="group" aria-label="Aksen logam"><b>Aksen logam</b>' + MTL.map(m => '<button type="button" data-mtl="' + m[0] + '"' + mati + '>' + (m[2] ? '<i style="background:linear-gradient(135deg,' + m[2] + ')"></i>' : '') + m[1] + '</button>').join('') + '</div>' : '') +
      '<p class="wr-status" role="status"></p>' +
      '<label class="wr-tulis"><span>Tulis warnanya</span><input class="inp" maxlength="90" placeholder="hijau botol dan emas, latar krem"' + mati + '></label>' +
      '<div class="wr-alat"><button type="button" class="btn kecil garis" data-acak' + mati + '>🎲 Acak serasi</button><label class="btn kecil garis wr-foto">📷 Ambil dari foto<input type="file" accept="image/*"' + mati + '></label><button type="button" class="btn kecil garis" data-balik' + mati + '>↺ Warna bawaan</button></div>' +
      '<div class="wr-kel" role="group" aria-label="Kelompok kombinasi">' + KEL.map(k => '<button type="button" data-kel="' + k[0] + '">' + esc(k[1]) + '</button>').join('') + '</div><div class="wr-preset" role="group" aria-label="Kombinasi siap pakai"></div><details class="wr-aturan"><summary>Cara memilih warna yang serasi</summary><ol>' + ATURAN.map(a => '<li><b>' + a[0] + '.</b> ' + a[1] + '</li>').join('') + '</ol></details>';
    const gambar = () => {
      const a = asal(), g = E().warnai(f0(), w), j = g.jaga;
      KUNCI.forEach(k => { const b = el.querySelector('[data-k="' + k + '"]'), v = w[k] || a[k]; b.querySelector('[type=color]').value = v.toLowerCase(); b.querySelector('.wr-pilih i').style.background = v; const h = b.querySelector('.wr-hex'); if (document.activeElement !== h) h.value = v; b.classList.toggle('ubah', !!w[k]); });
      const s = el.querySelector('.wr-status'); s.className = 'wr-status' + (j ? ' ok' : '');
      s.innerHTML = !j ? 'Memakai warna bawaan tema. Warna ini hanya saran dan bebas kamu ganti.' : '✓ Tulisan terbaca jelas (kontras ' + koma(j.kontras) + ' : 1).' + (j.latar ? ' Latar kami geser ke <code>' + j.latar + '</code> karena warna tengah membuat tulisan sulit dibaca.' : '') + (j.dom ? ' Khusus tulisan, dominan disesuaikan menjadi <code>' + j.dom + '</code>.' : '');
      el.querySelectorAll('[data-ps]').forEach(b => b.classList.toggle('aktif', sama(SP[+b.dataset.ps].w, w)));
      el.querySelectorAll('[data-mtl]').forEach(b => { const a2 = b.dataset.mtl === (w.mtl || ''); b.classList.toggle('aktif', a2); b.setAttribute('aria-pressed', a2); });
      el.querySelector('[data-balik]').hidden = !j && !w.mtl;
    };
    let tunda = 0; const kirim = lambat => { gambar(); clearTimeout(tunda); tunda = setTimeout(() => o.ubah(Object.assign({}, w)), lambat ? 160 : 0); };
    el.querySelectorAll('.wr-satu').forEach(b => {
      const k = b.dataset.k, h = b.querySelector('.wr-hex');
      b.querySelector('[type=color]').addEventListener('input', e => { w[k] = e.target.value.toUpperCase(); kirim(true); });
      h.addEventListener('input', () => { let v = h.value.trim().toUpperCase(); if (v && v[0] !== '#') v = '#' + v; const ok = /^#[0-9A-F]{6}$/.test(v); h.classList.toggle('salah', !ok && h.value.trim() !== ''); if (ok) { w[k] = v; kirim(true); } });
      h.addEventListener('blur', () => { h.classList.remove('salah'); gambar(); });
    });
    el.addEventListener('click', e => { const p = e.target.closest('[data-ps]'); if (p) { w = Object.assign(w.mtl ? { mtl: w.mtl } : {}, SP[+p.dataset.ps].w); return kirim(); } const ml = e.target.closest('[data-mtl]'); if (ml) { if (ml.dataset.mtl) w.mtl = ml.dataset.mtl; else delete w.mtl; return kirim(); } const kl = e.target.closest('[data-kel]'); if (kl) { kel = kl.dataset.kel; return isiPreset(); } if (e.target.closest('[data-acak]')) { w = Object.assign(w.mtl ? { mtl: w.mtl } : {}, acakSerasi()); return kirim(); } if (e.target.closest('[data-balik]')) { w = {}; kirim(); } });
    const tl = el.querySelector('.wr-tulis input'); tl.addEventListener('input', () => { const h = uraiWarna(tl.value); if (!h) return; w = Object.assign(w.mtl ? { mtl: w.mtl } : {}, h); kirim(true); });
    el.querySelector('.wr-foto input').addEventListener('change', e => { const b = e.target.files[0]; e.target.value = ''; if (b) dariFoto(b).then(h => { w = Object.assign(w.mtl ? { mtl: w.mtl } : {}, h); kirim(); }).catch(() => { const s = el.querySelector('.wr-status'); s.className = 'wr-status'; s.textContent = 'Foto tidak bisa dibaca. Coba foto lain.'; }); });
    isiPreset(); gambar();
    return { setKode: k => { kode = k; gambar(); }, nilai: () => Object.assign({}, w) };
  }
  return { panel, PRESET, ATURAN, titik, semuaPreset, uraiWarna, acakSerasi, dariFoto };
})();
