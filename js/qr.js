/* ============================================================
 * bungsaini.digital — qr.js
 * Pembuat QR Code mandiri (tanpa CDN): mode byte, koreksi galat M,
 * versi 1–10 otomatis, pemilihan mask dengan skor penalti standar.
 * Pakai: QR.svg('teks', { ukuran: 200, warna: '#000', latar: '#fff' })
 * ============================================================ */
(function () {
  'use strict';
  // [versi] → [total codeword, ec per blok, [[jumlahBlok, dataPerBlok], ...]]   (level M)
  const BLOK = [null,
    [26, 10, [[1, 16]]], [44, 16, [[1, 28]]], [70, 26, [[1, 44]]], [100, 18, [[2, 32]]], [134, 24, [[2, 43]]],
    [172, 16, [[4, 27]]], [196, 18, [[4, 31]]], [242, 22, [[2, 38], [2, 39]]], [292, 22, [[3, 36], [2, 37]]], [346, 26, [[4, 43], [1, 44]]]];
  const ALIGN = [null, [], [6, 18], [6, 22], [6, 26], [6, 30], [6, 34], [6, 22, 38], [6, 24, 42], [6, 26, 46], [6, 28, 50]];

  // ---------- GF(256) & Reed–Solomon ----------
  const EXP = new Array(512), LOG = new Array(256);
  (function () { let x = 1; for (let i = 0; i < 255; i++) { EXP[i] = x; LOG[x] = i; x <<= 1; if (x & 0x100) x ^= 0x11D; } for (let i = 255; i < 512; i++) EXP[i] = EXP[i - 255]; })();
  const kali = (a, b) => (a && b ? EXP[LOG[a] + LOG[b]] : 0);
  function generator(n) { let g = [1]; for (let i = 0; i < n; i++) { const ng = new Array(g.length + 1).fill(0); for (let j = 0; j < g.length; j++) { ng[j] ^= g[j]; ng[j + 1] ^= kali(g[j], EXP[i]); } g = ng; } return g; }
  function rs(data, n) {
    const g = generator(n), sisa = data.concat(new Array(n).fill(0));
    for (let i = 0; i < data.length; i++) { const c = sisa[i]; if (c) for (let j = 0; j < g.length; j++) sisa[i + j] ^= kali(g[j], c); }
    return sisa.slice(data.length);
  }

  // ---------- Encode data ----------
  function utf8(s) { return Array.from(unescape(encodeURIComponent(s))).map(c => c.charCodeAt(0)); }
  function codewords(bytes) {
    let v = 1;
    for (; v <= 10; v++) { const kapasitas = BLOK[v][2].reduce((s, b) => s + b[0] * b[1], 0); if (bytes.length + (v < 10 ? 2 : 3) <= kapasitas) break; }
    if (v > 10) throw new Error('Teks terlalu panjang untuk QR');
    const [, ec, grup] = BLOK[v], nData = grup.reduce((s, b) => s + b[0] * b[1], 0);
    const bit = [];
    const tulis = (val, n) => { for (let i = n - 1; i >= 0; i--) bit.push((val >>> i) & 1); };
    tulis(4, 4); tulis(bytes.length, v < 10 ? 8 : 16); bytes.forEach(b => tulis(b, 8));
    tulis(0, Math.min(4, nData * 8 - bit.length));
    while (bit.length % 8) bit.push(0);
    const data = [];
    for (let i = 0; i < bit.length; i += 8) data.push(parseInt(bit.slice(i, i + 8).join(''), 2));
    for (let p = 0; data.length < nData; p++) data.push(p % 2 ? 0x11 : 0xEC);
    const blokD = [], blokE = [];
    let pos = 0;
    grup.forEach(([n, k]) => { for (let i = 0; i < n; i++) { const d = data.slice(pos, pos + k); pos += k; blokD.push(d); blokE.push(rs(d, ec)); } });
    const hasil = [], maks = Math.max(...blokD.map(b => b.length));
    for (let i = 0; i < maks; i++) blokD.forEach(b => { if (i < b.length) hasil.push(b[i]); });
    for (let i = 0; i < ec; i++) blokE.forEach(b => hasil.push(b[i]));
    return { v, cw: hasil };
  }

  // ---------- Matriks ----------
  function bch(val, poly, polyBits) { let v = val << (polyBits - 1); const hb = n => 31 - Math.clz32(n); while (v && hb(v) >= polyBits - 1) v ^= poly << (hb(v) - (polyBits - 1)); return v; }
  function matriks(v, cw, mask) {
    const n = 17 + 4 * v, m = [], res = [];
    for (let i = 0; i < n; i++) { m.push(new Array(n).fill(0)); res.push(new Array(n).fill(false)); }
    const set = (r, c, val) => { m[r][c] = val ? 1 : 0; res[r][c] = true; };
    const finder = (r, c) => { for (let i = -1; i <= 7; i++) for (let j = -1; j <= 7; j++) { const rr = r + i, cc = c + j; if (rr < 0 || cc < 0 || rr >= n || cc >= n) continue; const di = Math.max(Math.abs(i - 3), Math.abs(j - 3)); set(rr, cc, di !== 2 && di !== 4); } };
    finder(0, 0); finder(0, n - 7); finder(n - 7, 0);
    for (let i = 8; i < n - 8; i++) { set(6, i, i % 2 === 0); set(i, 6, i % 2 === 0); }
    const al = ALIGN[v];
    const L = al.length - 1;
    al.forEach((r, ai) => al.forEach((c, aj) => { if ((ai === 0 && aj === 0) || (ai === 0 && aj === L) || (ai === L && aj === 0)) return; for (let i = -2; i <= 2; i++) for (let j = -2; j <= 2; j++) set(r + i, c + j, Math.max(Math.abs(i), Math.abs(j)) !== 1); }));
    set(n - 8, 8, true);                                                     // modul gelap
    for (let i = 0; i < 9; i++) { if (!res[8][i]) res[8][i] = true; if (!res[i][8]) res[i][8] = true; }   // cadangan format
    for (let i = 0; i < 8; i++) { res[8][n - 1 - i] = true; res[n - 1 - i][8] = true; }
    if (v >= 7) { const vi = (v << 12) | bch(v, 0x1F25, 13); for (let i = 0; i < 18; i++) { const b = (vi >> i) & 1, a = Math.floor(i / 3), c = n - 11 + (i % 3); set(a, c, b); set(c, a, b); } }
    // data (zigzag dari kanan bawah)
    const bits = []; cw.forEach(b => { for (let i = 7; i >= 0; i--) bits.push((b >> i) & 1); });
    const fm = [(r, c) => (r + c) % 2 === 0, r => r % 2 === 0, (r, c) => c % 3 === 0, (r, c) => (r + c) % 3 === 0, (r, c) => (Math.floor(r / 2) + Math.floor(c / 3)) % 2 === 0,
      (r, c) => ((r * c) % 2) + ((r * c) % 3) === 0, (r, c) => (((r * c) % 2) + ((r * c) % 3)) % 2 === 0, (r, c) => (((r + c) % 2) + ((r * c) % 3)) % 2 === 0][mask];
    let k = 0, naik = true;
    for (let c = n - 1; c > 0; c -= 2) {
      if (c === 6) c--;
      for (let t = 0; t < n; t++) {
        const r = naik ? n - 1 - t : t;
        for (let d = 0; d < 2; d++) { const cc = c - d; if (res[r][cc]) continue; let b = k < bits.length ? bits[k] : 0; k++; if (fm(r, cc)) b ^= 1; m[r][cc] = b; }
      }
      naik = !naik;
    }
    // format (level M = 00)
    const f = (((0 << 3) | mask) << 10 | bch((0 << 3) | mask, 0x537, 11)) ^ 0x5412;
    for (let i = 0; i < 15; i++) {
      const b = (f >> i) & 1;
      if (i <= 5) m[i][8] = b; else if (i === 6) m[7][8] = b; else if (i === 7) m[8][8] = b; else if (i === 8) m[8][7] = b; else m[8][14 - i] = b;
      if (i < 8) m[8][n - 1 - i] = b; else m[n - 15 + i][8] = b;
    }
    return m;
  }
  function penalti(m) {
    const n = m.length; let p = 0;
    for (let a = 0; a < 2; a++) for (let i = 0; i < n; i++) { let run = 1; for (let j = 1; j < n; j++) { const x = a ? m[j][i] : m[i][j], y = a ? m[j - 1][i] : m[i][j - 1]; if (x === y) { run++; if (run === 5) p += 3; else if (run > 5) p++; } else run = 1; } }
    for (let i = 0; i < n - 1; i++) for (let j = 0; j < n - 1; j++) { const s = m[i][j] + m[i + 1][j] + m[i][j + 1] + m[i + 1][j + 1]; if (s === 0 || s === 4) p += 3; }
    const pola = [1, 0, 1, 1, 1, 0, 1, 0, 0, 0, 0], pola2 = [0, 0, 0, 0, 1, 0, 1, 1, 1, 0, 1];
    for (let i = 0; i < n; i++) for (let j = 0; j <= n - 11; j++) for (const pt of [pola, pola2]) { let h = true, v = true; for (let k = 0; k < 11; k++) { if (m[i][j + k] !== pt[k]) h = false; if (m[j + k][i] !== pt[k]) v = false; } if (h) p += 40; if (v) p += 40; }
    let gelap = 0; m.forEach(r => r.forEach(x => { gelap += x; }));
    p += Math.floor(Math.abs(gelap * 100 / (n * n) - 50) / 5) * 10;
    return p;
  }
  function buat(teks) {
    const { v, cw } = codewords(utf8(String(teks)));
    let terbaik = null, skor = Infinity;
    for (let mk = 0; mk < 8; mk++) { const m = matriks(v, cw, mk), s = penalti(m); if (s < skor) { skor = s; terbaik = m; } }
    return terbaik;
  }
  /** SVG QR (string). opsi: ukuran (px), warna, latar, tepi (modul zona tenang, bawaan 4). */
  function svg(teks, o) {
    o = o || {};
    const m = buat(teks), n = m.length, tepi = o.tepi === undefined ? 4 : o.tepi, uk = n + tepi * 2;
    let d = '';
    for (let r = 0; r < n; r++) for (let c = 0; c < n; c++) if (m[r][c]) d += 'M' + (c + tepi) + ' ' + (r + tepi) + 'h1v1h-1z';
    return '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ' + uk + ' ' + uk + '" width="' + (o.ukuran || 200) + '" height="' + (o.ukuran || 200) + '" shape-rendering="crispEdges" role="img" aria-label="Kode QR">' +
      '<rect width="' + uk + '" height="' + uk + '" fill="' + (o.latar || '#fff') + '"/><path d="' + d + '" fill="' + (o.warna || '#000') + '"/></svg>';
  }
  window.QR = { svg, matriks: buat };
})();
