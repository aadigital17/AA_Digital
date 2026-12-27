/**
 * flora.js — pustaka gambar orisinal Seri Signature (v3.0), seluruhnya dibuat dari kode.
 * Bunga berlapis (mawar, peony, sakura, tulip, hortensia, kembang sepatu, kamboja, teratai, dahlia, matahari,
 * anggrek, kastuba, melati, anemon), dedaunan, pita, mutiara, kupu-kupu, dan karakter (kelinci, kucing, beruang, gajah).
 * Semua fungsi mengembalikan teks SVG; warna dikirim oleh resep tema di mewah.js.
 */
window.TSDFlora = (function () {
  'use strict';
  const F = v => Math.round(v * 10) / 10;
  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  const cmp = (a, b, t) => { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.max(0, Math.min(255, Math.round(v + (y[i] - v) * t))).toString(16).padStart(2, '0')).join(''); };
  const lum = h => { const q = hex(h).map(v => { v /= 255; return v <= .03928 ? v / 12.92 : Math.pow((v + .055) / 1.055, 2.4); }); return .2126 * q[0] + .7152 * q[1] + .0722 * q[2]; };
  const terang = (a, t) => cmp(a, '#FFFFFF', t), redup = (a, t) => cmp(a, '#1C1020', t);
  /** Gelapkan sambil tetap jenuh (bayangan kelopak tidak menjadi abu-abu). */
  const pekat = (a, t) => { const x = hex(a), m = Math.max(...x) || 1; return '#' + x.map(v => Math.max(0, Math.round(v * (1 - t) * (1 - t * .35 * (1 - v / m)))).toString(16).padStart(2, '0')).join(''); };
  const P = (d, f, x) => '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>';
  const G = (d, w, c, x) => '<path d="' + d + '" fill="none" stroke="' + c + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>';
  const C = (x, y, r, f, e) => '<circle cx="' + F(x) + '" cy="' + F(y) + '" r="' + F(r) + '" fill="' + f + '"' + (e || '') + '/>';
  const O = (x, y, a, b, f, e) => '<ellipse cx="' + F(x) + '" cy="' + F(y) + '" rx="' + F(a) + '" ry="' + F(b) + '" fill="' + f + '"' + (e || '') + '/>';
  const R = (x, y, w, h, r, f, e) => '<rect x="' + F(x) + '" y="' + F(y) + '" width="' + F(w) + '" height="' + F(h) + '" rx="' + r + '" fill="' + f + '"' + (e || '') + '/>';
  const di = (x, y, isi, s, a, cls) => '<g transform="translate(' + F(x) + ' ' + F(y) + ')' + (a ? ' rotate(' + F(a) + ')' : '') + (s && s !== 1 ? ' scale(' + (typeof s === 'number' ? Math.round(s * 1000) / 1000 : s.join(' ')) + ')' : '') + '">' + (cls ? '<g class="' + cls + '">' + isi + '</g>' : isi) + '</g>';
  const acak = b => { let s = (b * 7919 + 13) % 2147483647; return () => (s = (s * 16807) % 2147483647) / 2147483647; };

  // ---------------------------------------------------------------- Kanvas: defs & simbol dikumpulkan per gambar
  let uid = 0, K = null;
  const mulai = () => { const lama = K; K = { d: '', m: {}, id: 'f' + (++uid).toString(36) + '_', n: 0, lama: lama }; return K; };
  const selesai = () => { const d = K.d; K = K.lama; return d; };
  const grad = (isi, kunci) => { if (K.m[kunci]) return K.m[kunci]; const id = K.id + (K.n++).toString(36); K.d += isi.replace('@', id); return (K.m[kunci] = 'url(#' + id + ')'); };
  const stops = a => a.map((s, i) => '<stop offset="' + (s[1] == null ? F(i / (a.length - 1) * 100) / 100 : s[1]) + '" stop-color="' + s[0] + '"' + (s[2] == null ? '' : ' stop-opacity="' + s[2] + '"') + '/>').join('');
  /** Gradasi garis. a = [[warna, letak, opasitas]…]; arah: x1,y1,x2,y2 dalam satuan pengguna bila u benar. */
  const lg = (a, x1, y1, x2, y2, u) => grad('<linearGradient id="@"' + (u ? ' gradientUnits="userSpaceOnUse"' : '') + ' x1="' + x1 + '" y1="' + y1 + '" x2="' + x2 + '" y2="' + y2 + '">' + stops(a) + '</linearGradient>', 'l' + JSON.stringify([a, x1, y1, x2, y2, u]));
  const rg = (a, cx, cy, r, u) => grad('<radialGradient id="@"' + (u ? ' gradientUnits="userSpaceOnUse"' : '') + ' cx="' + cx + '" cy="' + cy + '" r="' + r + '">' + stops(a) + '</radialGradient>', 'r' + JSON.stringify([a, cx, cy, r, u]));
  /** Simbol dipakai ulang supaya berkas kecil dan cepat digambar. */
  const pakai = (kunci, buat, x, y, s, a, balik) => {
    if (!K.m['s' + kunci]) { const isi = buat(), id = K.id + (K.n++).toString(36); K.d += '<g id="' + id + '">' + isi + '</g>'; K.m['s' + kunci] = id; }
    return '<use href="#' + K.m['s' + kunci] + '" transform="translate(' + F(x) + ' ' + F(y) + ')' + (a ? ' rotate(' + F(a) + ')' : '') + ' scale(' + (balik ? '-' : '') + Math.round((s || 1) * 1000) / 1000 + ' ' + Math.round((s || 1) * 1000) / 1000 + ')"/>';
  };
  /** Bungkus menjadi dokumen SVG. */
  /** Aksen logam pilihan pembeli: rona emas pada gambar diganti rose gold, perak, atau tembaga; warna palet tema tidak ikut berubah. */
  const RONA = { emas: [43, .72, .59], rosegold: [11, .52, .71], perak: [216, .16, .8], tembaga: [24, .55, .53] }; let LGM = null;
  const keHsl = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255), a = Math.max(r, g, b), m = Math.min(r, g, b), l = (a + m) / 2, d = a - m; return d ? [(a === r ? ((g - b) / d + 6) % 6 : a === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60, d / (1 - Math.abs(2 * l - 1)), l] : [0, 0, l]; };
  const dariHsl = (h, t, l) => { const a = t * Math.min(l, 1 - l), f = q => { const k = (q + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return '#' + f(0) + f(8) + f(4); };
  const logam = n => { if (!n || !n.mtl || !RONA[n.mtl]) { LGM = null; return; } const tetap = {}, dekat = n.f.concat(n.s, n.d).some(c => { const q = keHsl(c); return q[1] > .5 && Math.abs(q[0] - 43) < 9; }); n.f.concat(n.s, n.d).forEach(c => { tetap[c.toLowerCase()] = 1; }); LGM = { r: RONA[n.mtl], tetap, dekat }; Promise.resolve().then(() => { LGM = null; }); };
  const tukar = s => { if (!LGM) return s; const Q = LGM, m = {}; return s.replace(/#[0-9a-fA-F]{6}\b/g, c => { const k = c.toLowerCase(); if (m[k]) return m[k]; if (Q.tetap[k]) return (m[k] = c); const h = keHsl(k); return (m[k] = Math.abs(h[0] - 43) < (Q.dekat ? 1.6 : 6.5) && h[1] > .42 && h[2] > .2 && h[2] < .93 ? dariHsl(Q.r[0], Q.r[1] * Math.min(1, h[1] + .1), Math.max(.12, Math.min(.96, h[2] + (Q.r[2] - .59) * .8))) : c); }); };
  const svg = (w, h, fn, o) => { o = o || {}; mulai(); const isi = fn(), d = selesai(); return '<svg xmlns="http://www.w3.org/2000/svg"' + (o.sisip ? '' : ' width="' + w * 2 + '" height="' + h * 2 + '"') + ' viewBox="' + (o.vb || '0 0 ' + w + ' ' + h) + '"' + (o.par ? ' preserveAspectRatio="' + o.par + '"' : '') + (o.cls ? ' class="' + o.cls + '"' : '') + (o.sisip ? ' aria-hidden="true"' : '') + '>' + tukar((d ? '<defs>' + d + '</defs>' : '') + isi) + '</svg>'; };

  // ---------------------------------------------------------------- Bunga (jari-jari ±50, tengah di 0,0)
  const lingkar = (n, a0, fn) => { let s = ''; for (let i = 0; i < n; i++) s += fn(a0 + 360 / n * i, i); return s; };
  const bayang = (r, c, o) => C(0, 0, r, rg([[c, 0, o], [c, .62, o * .8], [c, 1, 0]], 0, 0, r, 1));
  const mawar = c => {
    const tua = pekat(c, .4), mid = pekat(c, .12), ter = terang(c, .3), kil = terang(c, .62);
    const kel = (s, a, g1, g2, m) => di(0, 0, P('M0 6C-35 5-47-20-34-41-22-56 20-57 33-42 47-21 35 5 0 6Z', lg([[g1, 0], [g2, .5], [ter, 1]], 0, 2, 0, -50, 1)) + P('M-34-41C-22-56 20-57 33-42 23-47 12-48.500 0-48.500-12-48.500-24-46-34-41Z', kil, ' opacity=".9"') + G('M-16-6Q-24-22-19-36M15-6Q24-22 19-37', 1, tua, ' opacity=".13"'), [s * (m || 1), s], a);
    return lingkar(5, 12, (a, i) => kel(1 - (i % 2) * .05, a, tua, mid)) + bayang(45, tua, .5) + lingkar(5, 47, (a, i) => kel(.79 + (i % 2) * .03, a, tua, mid)) + bayang(34, tua, .52) + lingkar(4, 18, a => kel(.61, a, tua, c, 1.12)) + bayang(25, tua, .55) +
      lingkar(3, 70, a => kel(.45, a, tua, c, 1.3)) + bayang(16, tua, .5) + C(0, 0, 13.500, pekat(c, .24)) + P('M-13-2C-12-15 9-17 13-3 15 8 5 14-4 11 6 9 9 1 5-5 0-10-8-7-13-2Z', ter) + P('M-10 4C-13-6 0-11 6-4 9 2 4 8-2 7 3 4 3-1-1-3-6-4-8 0-10 4Z', kil) + G('M-13 1Q-11 14 2 13 12 11 13 1', 1.500, tua, ' opacity=".42"') + G('M-3 3Q0 1 1-1', 1.400, tua, ' opacity=".5"');
  };
  const peony = (c, t) => {
    const tua = pekat(c, .3), ter = terang(c, .34), kil = terang(c, .7);
    const kel = (s, a, g1, g2, g3) => di(0, 0, P('M0 5C-24 2-34-25-26-42-24-49-17-46-14-50-10-55-4-49 0-53 4-49 10-55 14-50 17-46 24-49 26-42 34-25 24 2 0 5Z', lg([[g1, 0], [g2, .5], [g3, 1]], 0, 2, 0, -52, 1)) + G('M0-4V-44M-8-8Q-13-24-11-43M8-8Q13-24 11-43M-14-12Q-22-26-20-41M14-12Q22-26 20-41', .9, tua, ' opacity=".22"') + G('M-26-42C-24-49-17-46-14-50-10-55-4-49 0-53 4-49 10-55 14-50 17-46 24-49 26-42', 1.3, kil, ' opacity=".85"'), s, a);
    return lingkar(8, 0, (a, i) => kel(1 - i % 3 * .05, a + i % 2 * 5, pekat(c, .18), c, ter)) + bayang(43, tua, .36) + lingkar(7, 22, (a, i) => kel(.83 - i % 2 * .06, a, tua, c, ter)) + bayang(34, tua, .4) + lingkar(6, 8, (a, i) => kel(.66 - i % 2 * .05, a, tua, c, ter)) + bayang(27, tua, .4) +
      lingkar(6, 30, a => kel(.49, a, tua, pekat(c, .08), ter)) + bayang(19, tua, .45) + lingkar(13, 0, (a, i) => { const r = 9 + i % 3 * 2.4, q = a * Math.PI / 180; return G('M0 0L' + F(r * Math.cos(q)) + ' ' + F(r * Math.sin(q)), .9, pekat(t || '#F4C45A', .2)) + C(r * Math.cos(q), r * Math.sin(q), 1.9, t || '#F7CB62'); }) + lingkar(5, 10, a => kel(.24, a, tua, c, ter)) + C(0, 0, 3.4, t || '#F7CB62');
  };
  const sakura = (c, t) => {
    const tua = pekat(c, .22), ter = terang(c, .55);
    return lingkar(5, 0, a => di(0, 0, P('M0 0C-19-8-26-30-13-46Q-6-51 0-41 6-51 13-46C26-30 19-8 0 0Z', lg([[tua, 0], [c, .32], [ter, 1]], 0, 0, 0, -48, 1), ' stroke="' + terang(c, .2) + '" stroke-width=".8"') + G('M0-8V-32M-5-9Q-10-22-9-33M5-9Q10-22 9-33', .8, tua, ' opacity=".3"'), 1, a)) + C(0, 0, 10, rg([[tua, 0, .9], [tua, 1, 0]], 0, 0, 10, 1)) +
      lingkar(12, 6, (a, i) => { const r = 13 + i % 3 * 4, q = a * Math.PI / 180; return G('M0 0L' + F(r * Math.cos(q)) + ' ' + F(r * Math.sin(q)), .9, pekat(c, .35)) + C(r * Math.cos(q), r * Math.sin(q), 1.9, t || '#F6C64B'); }) + C(0, 0, 2.8, t || '#F6C64B');
  };
  const sepatu = (c, t) => {
    const tua = pekat(c, .5), ter = terang(c, .32);
    return lingkar(5, 8, a => di(0, 0, P('M0 4C-30-4-43-32-28-48-22-55-15-49-10-53-4-57 5-51 11-53 18-55 26-52 30-44 39-24 26-2 0 4Z', lg([[tua, 0], [c, .42], [ter, 1]], 0, 0, 0, -54, 1)) + G('M0-6Q-3-26-6-48M-5-8Q-17-24-20-44M5-8Q14-26 14-47M8-7Q24-20 26-40', 1, pekat(c, .3), ' opacity=".34"') + G('M-28-48C-22-55-15-49-10-53-4-57 5-51 11-53 18-55 26-52 30-44', 1.4, terang(c, .55), ' opacity=".75"'), 1, a)) +
      C(0, 0, 17, rg([[pekat(c, .72), 0, .95], [tua, .55, .75], [tua, 1, 0]], 0, 0, 17, 1)) + G('M0 0Q14-10 30-28', 4.2, terang(t || '#F7CF62', .3)) + [[17, -16], [21, -13], [21, -21], [26, -18], [25, -27], [31, -23], [30, -32], [35, -28]].map(p => C(p[0], p[1], 2.5, t || '#F7CF62')).join('') + [[31, -34], [35, -33], [36, -29]].map(p => C(p[0], p[1], 1.7, pekat(c, .3))).join('');
  };
  const kamboja = (c, t) => { const k = t || '#F9C62F'; return lingkar(5, 0, a => di(0, 0, P('M0 0C-19-10-29-34-13-50 4-57 23-42 18-22 15-10 8-3 0 0Z', lg([[k, 0], [terang(k, .45), .34], [c, .72], [terang(c, .5), 1]], 0, 0, 0, -52, 1), ' stroke="' + pekat(c, .12) + '" stroke-width=".9"') + G('M1-6Q-6-26-7-44', 1, pekat(k, .12), ' opacity=".28"') + G('M-13-50C4-57 23-42 18-22', 1.5, '#FFFFFF', ' opacity=".75"'), 1, a)); };
  const teratai = c => {
    const tua = pekat(c, .22), ter = terang(c, .72), kel = (s, a, x) => di(0, 0, P('M0 0C-17-13-16-40 0-60 16-40 17-13 0 0Z', lg([[ter, 0], [terang(c, .35), .5], [c, 1]], 0, 0, 0, -58, 1), ' stroke="' + terang(c, .5) + '" stroke-width=".9"') + G('M0-6V-46M-5-10Q-8-26-3-44M5-10Q8-26 3-44', .8, tua, ' opacity=".22"'), [s * (x || 1), s], a);
    return [-78, -52, -26, 0, 26, 52, 78].map(a => kel(.98, a)).join('') + O(0, -4, 34, 12, tua, ' opacity=".18"') + [-64, -38, -13, 13, 38, 64].map(a => kel(.84, a, 1.04)).join('') + C(0, -15, 9, '#F7CF62') + [-7, -3.500, 0, 3.500, 7].map((x, i) => C(x, -19 - i % 2 * 3, 1.8, '#E9A93A')).join('') + [-44, 0, 44].map(a => kel(.68, a, 1.16)).join('') + [-22, 22].map(a => kel(.5, a, 1.2)).join('');
  };
  const dahlia = (c, t) => {
    const tua = pekat(c, .35), ter = terang(c, .36);
    const kel = (s, a, g) => di(0, 0, P('M0 0C-10-14-11-34 0-52 11-34 10-14 0 0Z', lg([[tua, 0], [g, .5], [ter, 1]], 0, 0, 0, -50, 1)) + G('M0-8V-40', .9, tua, ' opacity=".28"'), s, a);
    return lingkar(14, 0, a => kel(1, a, c)) + bayang(42, tua, .3) + lingkar(14, 13, a => kel(.82, a, c)) + bayang(34, tua, .34) + lingkar(12, 0, a => kel(.63, a, pekat(c, .06))) + bayang(25, tua, .4) + lingkar(10, 18, a => kel(.45, a, pekat(c, .1))) + lingkar(8, 0, a => kel(.28, a, t || pekat(c, .16))) + C(0, 0, 4, t || tua);
  };
  const matahari = (c, t) => {
    const tg = t || '#7A4A22', tua = pekat(c, .26), kel = (s, a) => di(0, 0, P('M0 0C-9-18-10-38 0-54 10-38 9-18 0 0Z', lg([[tua, 0], [c, .5], [terang(c, .4), 1]], 0, -14, 0, -54, 1)) + G('M0-16V-44', .9, tua, ' opacity=".4"'), s, a);
    let b = ''; for (let i = 0; i < 46; i++) { const r = 2.55 * Math.sqrt(i), a = i * 2.39996; b += C(r * Math.cos(a), r * Math.sin(a), 1.15, i % 3 ? terang(tg, .3) : pekat(tg, .3)); }
    return lingkar(15, 0, a => kel(1, a)) + lingkar(15, 12, a => kel(.88, a)) + C(0, 0, 20.500, pekat(tg, .3)) + C(0, 0, 18.500, rg([[pekat(tg, .4), 0], [tg, .7], [terang(tg, .2), 1]], 0, 0, 18.500, 1)) + b;
  };
  const anggrek = (c, t) => {
    const tua = pekat(c, .22), ter = terang(c, .6), urat = pekat(c, .3), b = t || '#E0569B';
    const sep = a => di(0, 0, P('M0 0C-13-12-13-36 0-52 13-36 13-12 0 0Z', lg([[tua, 0], [c, .4], [ter, 1]], 0, 0, 0, -50, 1)) + G('M0-8V-42M-4-12Q-6-26-3-38M4-12Q6-26 3-38', .7, urat, ' opacity=".35"'), 1, a);
    const pet = m => di(0, 0, P('M0 0C8-30 36-42 50-24 58-8 44 14 24 13 12 12 4 6 0 0Z', lg([[tua, 0], [c, .35], [ter, 1]], 0, 0, 52, -14, 1)) + G('M6-3Q24-18 42-20M7 0Q26-6 48-9M7 3Q24 4 40 5', .8, urat, ' opacity=".35"'), [m, 1]);
    return sep(0) + sep(128) + sep(232) + pet(1) + pet(-1) + P('M0 0C-12 4-13 17-5 22-2 30 2 30 5 22 13 17 12 4 0 0Z', lg([[terang(b, .1), 0], [b, .6], [pekat(b, .25), 1]], 0, 0, 0, 1)) + P('M-7 6Q0 12 7 6 5 16 0 17-5 16-7 6Z', '#F9D25A') + C(0, 0, 4.500, ter) + C(-1.500, 7, 1, pekat(b, .4)) + C(2, 9, 1, pekat(b, .4));
  };
  const kastuba = (c, t) => {
    const tua = pekat(c, .4), kel = (s, a, g) => di(0, 0, P('M0 0C-9-9-20-18-17-28-13-30-14-36-9-42-6-50-3-54 0-58 3-54 6-50 9-42 14-36 13-30 17-28 20-18 9-9 0 0Z', lg([[tua, 0], [g, .5], [terang(g, .22), 1]], 0, 0, 0, -56, 1)) + G('M0-4V-52M0-16L-10-26M0-16L10-26M0-28L-8-38M0-28L8-38', 1, terang(g, .42), ' opacity=".6"'), s, a);
    return lingkar(6, 0, a => kel(1, a, pekat(c, .1))) + bayang(38, tua, .3) + lingkar(6, 30, a => kel(.78, a, c)) + bayang(25, tua, .35) + lingkar(5, 8, a => kel(.5, a, terang(c, .08))) + [[0, 0], [6, 2], [-5, 3], [1, -6], [-2, 7]].map(p => C(p[0], p[1], 3.4, t || '#F4C542') + C(p[0] - .8, p[1] - .9, 1.1, '#FFF3C4')).join('');
  };
  const melati = c => lingkar(6, 0, a => di(0, 0, P('M0 0C-13-10-15-33 0-48 15-33 13-10 0 0Z', lg([[pekat(c, .16), 0], [c, .5], ['#FFFFFF', 1]], 0, 0, 0, -46, 1), ' stroke="' + pekat(c, .12) + '" stroke-width=".9"') + G('M0-8V-34', .8, pekat(c, .3), ' opacity=".3"'), 1, a)) + C(0, 0, 6, '#F3D36B') + C(0, 0, 3, '#D9AE3E');
  const anemon = (c, t) => { const g = t || '#2B2545', tua = pekat(c, .2); return lingkar(7, 0, a => di(0, 0, P('M0 0C-24-7-30-36-14-48-6-53 6-53 14-48 30-36 24-7 0 0Z', lg([[tua, 0], [c, .4], [terang(c, .55), 1]], 0, 0, 0, -50, 1)) + G('M0-12V-40M-7-13Q-12-26-10-40M7-13Q12-26 10-40', .8, pekat(c, .3), ' opacity=".26"'), 1, a)) + C(0, 0, 9, g) + lingkar(20, 0, (a, i) => { const r = 14 + i % 2 * 3.500, q = a * Math.PI / 180; return G('M0 0L' + F(r * Math.cos(q)) + ' ' + F(r * Math.sin(q)), .7, g) + C(r * Math.cos(q), r * Math.sin(q), 1.7, g); }) + C(-2, -2, 3, terang(g, .3)); };
  /** Hortensia: kubah berisi puluhan bunga kecil berkelopak empat. */
  const hortensia = (c, c2, b) => {
    const r = acak(b || 5), w = [c, cmp(c, c2, .5), c2, terang(c, .35), pekat(c, .14)];
    const kc = i => pakai('ht' + w[i], () => lingkar(4, 0, a => di(0, 0, P('M0 0C-9-3-11-12-5-15.500-2-17 2-17 5-15.500 11-12 9-3 0 0Z', lg([[pekat(w[i], .22), 0], [w[i], .45], [terang(w[i], .5), 1]], 0, 0, 0, -16, 1)), 1, a)) + C(0, 0, 2, '#FFF6D8'), 0, 0, 1);
    let t = []; for (let i = 0; i < 44; i++) { const q = 6.9 * Math.sqrt(i), a = i * 2.39996; t.push([q * Math.cos(a), q * Math.sin(a) * .95, q]); }
    t.sort((a, b) => b[2] - a[2]);
    return C(0, 0, 44, pekat(c, .38)) + t.map(p => di(p[0], p[1], kc(Math.floor(r() * 5)), .62 + r() * .16, r() * 90)).join('') + C(0, 0, 47, rg([['#FFFFFF', 0, .26], ['#FFFFFF', .5, 0], [pekat(c, .5), 1, .16]], -14, -18, 64, 1));
  };
  /** Tulip tampak samping: pangkal di 0,0; tinggi kuntum 62. */
  const tulip = c => {
    const tua = pekat(c, .28), ter = terang(c, .32);
    return P('M-11-6C-22-30-12-54-6-64Q0-56 6-64C12-54 22-30 11-6Z', pekat(c, .2)) + P('M0 0C-25-1-31-32-22-61-8-53-1-34 2-6Z', lg([[tua, 0], [c, .5], [ter, 1]], 0, 0, -8, -58, 1)) + P('M0 0C25-1 31-32 22-61 8-53 1-34-2-6Z', lg([[tua, 0], [pekat(c, .06), .5], [ter, 1]], 0, 0, 8, -58, 1)) +
      P('M0 2C-17-1-19-33 0-57 19-33 17-1 0 2Z', lg([[pekat(c, .16), 0], [c, .4], [terang(c, .46), 1]], 0, 0, 0, -56, 1)) + G('M0-8V-46M-6-9Q-9-26-4-41M6-9Q9-26 4-41', 1, tua, ' opacity=".25"') + G('M-22-61Q-13-55-8-45M22-61Q13-55 8-45', 1.2, terang(c, .6), ' opacity=".7"');
  };
  const kuncup = (c, d) => P('M0 0C-13-3-15-22 0-36 15-22 13-3 0 0Z', lg([[pekat(c, .25), 0], [c, .5], [terang(c, .4), 1]], 0, 0, 0, -34, 1)) + G('M-2-6Q-8-20 0-32M4-5Q7-18 1-29', 1, pekat(c, .3), ' opacity=".4"') + P('M0 4C-12 3-14-8-11-15-6-9-3-9 0-14 3-9 6-9 11-15 14-8 12 3 0 4Z', d);
  const BUNGA = { mawar, peony, sakura, sepatu, kamboja, teratai, dahlia, matahari, anggrek, kastuba, melati, anemon, hortensia, tulip, kuncup };
  /** Tempatkan bunga: j jenis, w [warna, warna inti], s skala terhadap jari-jari 50. */
  const bunga = (j, w, x, y, s, a) => pakai(j + w.join(), () => BUNGA[j].apply(null, w), x, y, s, j === 'tulip' || j === 'teratai' ? (a || 0) : a);

  // ---------------------------------------------------------------- Dedaunan (pangkal 0,0; menjulur ke kanan)
  const daun = c => P('M0 0C14-21 44-23 62 0 44 21 14 19 0 0Z', lg([[pekat(c, .28), 0], [c, .5], [terang(c, .24), 1]], 0, 12, 40, -16, 1)) + P('M0 0C16 6 44 8 62 0 44 21 14 19 0 0Z', pekat(c, .3), ' opacity=".26"') + G('M2 0H57M14 0L22-9M14 0L23 9M26 0L35-10.500M26 0L36 10M38 0L46-8M38 0L47 8', 1, terang(c, .5), ' opacity=".55"');
  const eukaliptus = (c, n) => { let s = G('M0 0C30-6 62-16 ' + (n || 7) * 15 + '-34', 2, pekat(c, .3)); const m = n || 7; for (let i = 0; i < m; i++) { const t = (i + .7) / m, x = t * m * 15, y = -34 * t * t - 4 * t, r = 11.500 - i * .8; [-1, 1].forEach(k => { s += di(x, y, O(r * .95, 0, r, r * .82, lg([[pekat(c, .16), 0], [c, .5], [terang(c, .38), 1]], 0, 1, 1, 0)) + G('M2 0H' + F(r * 1.7), .8, terang(c, .6), ' opacity=".6"'), 1, k * 58 - 14 * t); }); } return s + di(m * 15, -34, O(8, 0, 9, 6, terang(c, .3)), 1, -24); };
  const zaitun = (c, n) => { const m = n || 9; let s = G('M0 0Q' + m * 6 + '-4 ' + m * 12 + '-26', 1.7, pekat(c, .25)); for (let i = 0; i < m; i++) { const t = (i + .5) / m, x = t * m * 12, y = -26 * t * t - 1.500 * t, l = 25 - i * 1.1; [-1, 1].forEach(k => { s += di(x, y, P('M0 0Q' + F(l * .5) + ' ' + F(-l * .24) + ' ' + F(l) + ' 0 ' + F(l * .5) + ' ' + F(l * .24) + ' 0 0Z', k > 0 ? c : terang(c, .2)) + G('M2 0H' + F(l * .82), .6, terang(c, .55), ' opacity=".6"'), 1, k * 38 - 18 * t); }); } return s + di(m * 12, -26, P('M0 0Q10-5 21 0 10 5 0 0Z', c), 1, -26); };
  const palem = (c, n) => { const m = n || 13, L = 120; let s = ''; for (let i = 0; i < m; i++) { const t = i / m, x = t * L, y = -30 * Math.sin(t * 1.7), l = 50 * Math.sin((t * .86 + .14) * Math.PI) + 12; [-1, 1].forEach(k => { s += di(x, y, P('M0 0Q' + F(l * .45) + ' ' + F(-l * .13) + ' ' + F(l) + ' 0 ' + F(l * .45) + ' ' + F(l * .13) + ' 0 0Z', k > 0 ? pekat(c, .16) : (i % 2 ? c : terang(c, .1))), 1, k * (62 - 26 * t) - 14); }); } return s + G('M0 0Q56-34 ' + L + '-29', 2.4, terang(c, .3)) + di(L, -29, P('M0 0Q14-6 30 2 14 7 0 0Z', c)); };
  const monstera = c => P('M0 0C-6-22-34-28-52-14-46-16-40-12-38-6-50-14-66-4-66 14-58 6-50 6-46 12-58 12-66 24-62 40-56 32-48 28-42 30-50 36-52 48-44 60-40 50-34 44-28 44-32 52-30 64-20 72-18 60-14 54-9 52-8 62-3 76 0 84 3 76 8 62 9 52 14 54 18 60 20 72 30 64 32 52 28 44 34 44 40 50 44 60 52 48 50 36 42 30 48 28 56 32 62 40 66 24 58 12 46 12 50 6 58 6 66 14 66-4 50-14 38-6 40-12 46-16 52-14 34-28 6-22 0 0Z', lg([[terang(c, .16), 0], [c, .5], [pekat(c, .3), 1]], 0, -20, 0, 80, 1)) + G('M0 0V76M0 12Q-20 6-34 8M0 12Q20 6 34 8M0 28Q-18 24-32 30M0 28Q18 24 32 30M0 44Q-12 42-20 50M0 44Q12 42 20 50', 1.5, terang(c, .42), ' opacity=".6"');
  const pisang = c => P('M0 0C10-34 70-52 150-30 80 6 26 18 0 0Z', lg([[pekat(c, .22), 0], [c, .5], [terang(c, .22), 1]], 0, 10, 60, -40, 1)) + P('M0 0C40-8 96-20 150-30 80 6 26 18 0 0Z', pekat(c, .3), ' opacity=".25"') + G('M0 0C40-8 96-20 150-30', 2, terang(c, .5)) + [20, 36, 52, 68, 84, 100, 116].map(x => G('M' + x + ' ' + F(-x * .2 + 1) + 'q8-14 20-' + F(20 - x * .08) + 'M' + x + ' ' + F(-x * .2 + 1) + 'q12 5 22 4', .9, terang(c, .4), ' opacity=".5"')).join('');
  const cemara = c => { let s = G('M0 0Q60-12 118-8', 3, '#7A5236'); for (let i = 0; i < 24; i++) { const x = 5 + i * 4.900, y = -x * .2 + x * x * .00112, l = 27 - Math.abs(i - 8) * .55; s += G('M' + F(x) + ' ' + F(y) + 'l' + F(l * .55) + ' ' + F(-l * .74) + 'M' + F(x) + ' ' + F(y) + 'l' + F(l * .62) + ' ' + F(l * .62), 2.6, i % 3 === 0 ? terang(c, .2) : i % 2 ? c : pekat(c, .14)); } return s; };
  const pakis = (c, n) => { const m = n || 14; let s = G('M0 0Q50-26 104-14', 1.6, pekat(c, .25)); for (let i = 0; i < m; i++) { const t = i / m, x = t * 104, y = -50 * t * (1 - t) - 14 * t, l = 26 * (1 - t * .72); [-1, 1].forEach(k => { s += di(x, y, P('M0 0Q' + F(l * .4) + ' -5 ' + F(l) + ' 0 ' + F(l * .4) + ' 5 0 0Z', k > 0 ? c : terang(c, .16)), 1, k * 58); }); } return s; };
  const halus = (c, t) => { let s = G('M0 0Q26-12 54-38M22-11Q40-10 62-16M34-19Q34-36 44-54M12-6Q18-24 20-36', 1, c); [[54, -38], [62, -16], [44, -54], [20, -36], [48, -30], [56, -26], [38, -44], [26, -30], [50, -12], [66, -24], [58, -48], [34, -58]].forEach((p, i) => { s += C(p[0], p[1], i % 3 ? 3.100 : 4.100, t || '#FFFFFF') + C(p[0] - .8, p[1] - .8, 1.200, '#FFFFFF'); }); return s; };
  const beri = (c, t) => { let s = G('M0 0Q24-10 50-32M20-8Q36-4 54-10M32-16Q34-32 42-46', 1.4, c); [[50, -32], [54, -10], [42, -46], [40, -8], [38, -34], [58, -22]].forEach(p => { s += C(p[0], p[1], 5, rg([[terang(t, .5), 0], [t, .5], [pekat(t, .3), 1]], .35, .3, .75)) + C(p[0] - 1.600, p[1] - 1.800, 1.300, '#FFFFFF', ' opacity=".8"'); }); return s; };
  const lavender = (c, d) => { let s = G('M0 0Q16-30 24-88', 1.8, d); for (let i = 0; i < 11; i++) { const t = .32 + i * .062, x = 32 * t - 8 * t * t, y = -88 * t, r = 5.200 - i * .22; s += O(x - 5, y, r, r * .72, i % 2 ? c : terang(c, .25), ' transform="rotate(-28 ' + F(x - 5) + ' ' + F(y) + ')"') + O(x + 5, y - 3, r, r * .72, i % 2 ? pekat(c, .14) : c, ' transform="rotate(28 ' + F(x + 5) + ' ' + F(y - 3) + ')"'); } return s + O(24, -90, 3.400, 5, terang(c, .3)); };
  const wisteria = (c, d) => { let s = G('M0 0Q2 20 0 40', 1.6, d); const r = acak(9); for (let i = 0; i < 46; i++) { const t = i / 46, l = (1 - t) * 17 + 1, x = (i % 3 - 1) * l * (.35 + r() * .65), y = 12 + t * 112; s += O(x, y, 6 - t * 2.600, 5 - t * 2, [c, terang(c, .28), pekat(c, .14), terang(c, .5)][i % 4], ' transform="rotate(' + F((r() - .5) * 80) + ' ' + F(x) + ' ' + F(y) + ')"'); } return s; };
  const DAUN = { daun, eukaliptus, zaitun, palem, monstera, pisang, cemara, pakis, halus, beri, lavender, wisteria };
  const helai = (j, w, x, y, s, a, balik) => pakai('d' + j + w.join(), () => DAUN[j].apply(null, w), x, y, s, a, balik);

  // ---------------------------------------------------------------- Benda hias
  const bintang = (x, y, r, f, e) => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r * .46 : r; d += (i ? 'L' : 'M') + F(x + q * Math.cos(a)) + ' ' + F(y + q * Math.sin(a)); } return P(d + 'Z', f, ' stroke="' + f + '" stroke-width="' + F(r * .2) + '" stroke-linejoin="round"' + (e || '')); };
  const kilau = (x, y, r, f, e) => P('M' + F(x) + ' ' + F(y - r) + 'Q' + F(x + r * .12) + ' ' + F(y - r * .12) + ' ' + F(x + r) + ' ' + F(y) + 'Q' + F(x + r * .12) + ' ' + F(y + r * .12) + ' ' + F(x) + ' ' + F(y + r) + 'Q' + F(x - r * .12) + ' ' + F(y + r * .12) + ' ' + F(x - r) + ' ' + F(y) + 'Q' + F(x - r * .12) + ' ' + F(y - r * .12) + ' ' + F(x) + ' ' + F(y - r) + 'Z', f, e);
  const hati = (x, y, s, f, e) => P('M0 6C-12-2-11.500-13-5.500-13-2.500-13 0-11 0-8.500 0-11 2.500-13 5.500-13 11.500-13 12-2 0 6Z', f, ' transform="translate(' + F(x) + ' ' + F(y) + ') scale(' + s + ')"' + (e || ''));
  const mutiara = (x, y, r) => C(x, y, r, rg([['#FFFFFF', 0], ['#FBF4EE', .45], ['#DCCBC6', 1]], .36, .3, .72)) + C(x - r * .32, y - r * .36, r * .24, '#FFFFFF');
  /** Untai mutiara sepanjang lengkung kuadratik. */
  const untai = (x0, y0, cx, cy, x1, y1, n, r) => { let s = ''; for (let i = 0; i <= n; i++) { const t = i / n, u = 1 - t; s += mutiara(u * u * x0 + 2 * u * t * cx + t * t * x1, u * u * y0 + 2 * u * t * cy + t * t * y1, r); } return s; };
  /** Pita kupu-kupu satin; lebar ±120, simpul di 0,0. */
  const pita = (c, tanpaEkor) => {
    const t = pekat(c, .26), m = pekat(c, .1), k = terang(c, .42), sisi = q => di(0, 0, (tanpaEkor ? '' : P('M4 4C16 22 22 46 40 66L46 54 60 60C44 40 30 18 10 0Z', lg([[t, 0], [c, .45], [m, 1]], 8, 4, 50, 62, 1)) + G('M12 10Q26 30 44 52', 1.400, k, ' opacity=".6"')) + P('M2 0C14-28 44-42 62-30 72-18 68 10 56 20 38 26 14 14 2 0Z', lg([[t, 0], [c, .42], [k, .72], [c, 1]], 0, 0, 62, -10, 1)) + P('M8 0C22-14 40-22 52-17 56-6 52 8 45 11 32 12 18 8 8 0Z', t, ' opacity=".55"') + P('M8 0C22-14 40-22 52-17 40-14 24-6 8 0Z', c, ' opacity=".5"') + G('M10-4Q28-24 50-28M10 4Q30 16 52 15', 1.300, k, ' opacity=".7"'), [q, 1]);
    return sisi(1) + sisi(-1) + P('M-9-10Q0-14 9-10 12 0 9 10 0 14-9 10-12 0-9-10Z', lg([[k, 0], [c, .4], [t, 1]], 0, 0, 0, 1)) + G('M-4-9Q-5 0-4 9M4-9Q5 0 4 9', 1, t, ' opacity=".6"');
  };
  const kupu = (c, c2) => { const s = q => di(0, 0, P('M1-2C8-26 36-32 42-18 44-4 22 4 1 2Z', lg([[c2, 0], [c, .55], [terang(c, .4), 1]], 0, 0, 40, -22, 1)) + P('M1 2C16 2 32 8 28 20 22 30 6 18 1 4Z', lg([[c2, 0], [terang(c, .2), 1]], 0, 0, 26, 20, 1)) + G('M4-3Q20-18 36-20M4-1Q22-8 38-10M4 4Q14 8 24 18', .9, pekat(c, .4), ' opacity=".45"') + C(35, -19, 2.200, '#FFFFFF', ' opacity=".85"') + C(23, 17, 1.700, '#FFFFFF', ' opacity=".85"'), [q, 1]); return s(1) + s(-1) + O(0, 1, 2, 11, '#4A3340') + G('M-1-9Q-5-18-10-20M1-9Q5-18 10-20', 1, '#4A3340'); };
  const awan = (c, c2) => { const f = lg([[c, 0], [c2, 1]], 0, -40, 0, 16, 1); return O(0, 4, 62, 14, f) + C(-32, -6, 20, f) + C(-4, -18, 27, f) + C(27, -9, 21, f) + C(44, 0, 13, f) + O(-10, -30, 13, 6, '#FFFFFF', ' opacity=".5"'); };
  const balon = (c, tali) => (tali ? G('M0 30q-8 ' + F(tali * .4) + ' 0 ' + F(tali * .6) + 't0 ' + F(tali * .4), 1.200, '#9A8C98') : '') + O(0, 0, 24, 29, rg([[terang(c, .55), 0], [c, .55], [pekat(c, .24), 1]], .34, .28, .8)) + P('M-4 32L0 27 4 32Z', pekat(c, .2)) + O(-9, -12, 5, 8, '#FFFFFF', ' opacity=".55" transform="rotate(24 -9 -12)"');
  const lentera = (c, k) => { const e = k || '#E3B44E'; return G('M0-46V-34', 1.500, e) + C(0, -48, 3, 'none', ' stroke="' + e + '" stroke-width="1.500"') + P('M0-36C-8-34-14-26-16-20H16C14-26 8-34 0-36Z', lg([[terang(e, .4), 0], [pekat(e, .2), 1]], 0, 0, 0, 1)) + P('M-16-20H16L20 14H-20Z', c) + P('M-12-17H-2V11H-15ZM2-17H12L15 11H2Z', rg([['#FFFBE0', 0], ['#FFD977', .6], ['#F2A83C', 1]], .5, .5, .7)) + G('M-7-17V11M7-17V11M-14-4H14', 1, e) + P('M-21 13H21L16 22H-16Z', lg([[terang(e, .3), 0], [pekat(e, .22), 1]], 0, 0, 0, 1)) + G('M0 22v8M-4 30v9M0 30v12M4 30v9', 1.500, e) + C(0, 30, 3, e); };
  const bulan = (r, c, c2) => P('M' + F(-r * .2) + ' ' + F(-r) + 'A' + r + ' ' + r + ' 0 1 0 ' + F(r * .92) + ' ' + F(r * .42) + 'A' + F(r * .84) + ' ' + F(r * .84) + ' 0 1 1 ' + F(-r * .2) + ' ' + F(-r) + 'Z', lg([[c, 0], [c2, 1]], -r, -r, r, r, 1));
  const bolaHias = (c, e) => G('M0-40V-24', 1.300, e) + R(-5, -26, 10, 7, 2, e) + C(0, 0, 20, rg([[terang(c, .55), 0], [c, .5], [pekat(c, .35), 1]], .34, .28, .8)) + G('M-19-5Q0 5 19-5M-19 4Q0 14 19 4', 1.600, e, ' opacity=".85"') + O(-7, -9, 3.500, 5.500, '#FFFFFF', ' opacity=".6" transform="rotate(26 -7 -9)"');

  // ---------------------------------------------------------------- Karakter: kaki di 0,0; tinggi ±190
  const kedip = (x, y, r, w) => '<g class="mw-kedip">' + O(x, y, r, r * 1.14, w || '#3A2430') + C(x - r * .3, y - r * .42, r * .38, '#FFFFFF') + C(x + r * .32, y + r * .4, r * .18, '#FFFFFF', ' opacity=".8"') + '</g>';
  const senyum = (y, w, h) => h ? P('M-8 ' + y + 'Q0 ' + (y + 13) + ' 8 ' + y + ' 0 ' + (y + 3) + '-8 ' + y + 'Z', '#8E3448') + P('M-4 ' + (y + 5) + 'Q0 ' + (y + 9) + ' 4 ' + (y + 5) + ' 0 ' + (y + 3.500) + '-4 ' + (y + 5) + 'Z', '#F58B9B') : G('M-6 ' + y + 'Q-3 ' + (y + 5) + ' 0 ' + y + ' 3 ' + (y + 5) + ' 6 ' + y, 1.800, w || '#6A3B48');
  const pipi = (x, y, c) => O(-x, y, 7.500, 5, c || '#F79AA6', ' opacity=".55"') + O(x, y, 7.500, 5, c || '#F79AA6', ' opacity=".55"');
  /** Karakter hewan. o: {j:'kelinci'|'kucing'|'beruang'|'gajah'|'panda', w bulu, d aksen, baju:'jas'|'gaun'|'rompi'|'', b warna baju, b2, tawa, mahkota, topi, buket, em} */
  function sosok(o) {
    const w = o.w || '#FFFFFF', wt = pekat(w, .1), wg = pekat(w, .2), a = o.d || '#F7B7C2', b = o.b || '#5B6FA8', b2 = o.b2 || '#FFFFFF', em = o.em || '#E3B44E';
    const bulu = rg([[terang(w, .35), 0], [w, .6], [wt, 1]], .42, .32, .75);
    // telinga
    let tl = '';
    if (o.j === 'kelinci') tl = di(-17, -146, '<g class="mw-kuping">' + P('M-9 4C-20-24-18-56-6-62 8-60 12-24 9 4Z', bulu) + P('M-4 0C-12-22-11-44-5-49 3-46 6-20 4 0Z', a, ' opacity=".8"') + '</g>', 1, -9) + di(17, -146, '<g class="mw-kuping b">' + P('M9 4C20-24 18-56 6-62-8-60-12-24-9 4Z', bulu) + P('M4 0C12-22 11-44 5-49-3-46-6-20-4 0Z', a, ' opacity=".8"') + '</g>', 1, 9);
    else if (o.j === 'kucing') tl = [-1, 1].map(q => di(q * 25, -146, P('M-15 8Q-13-24-3-33 11-20 17 4Z', bulu) + P('M-8 4Q-7-15-2-21 6-12 9 2Z', a, ' opacity=".8"'), [-q, 1], q * 14)).join('');
    else if (o.j === 'gajah') tl = [-1, 1].map(q => di(q * 32, -124, '<g class="mw-kuping' + (q > 0 ? ' b' : '') + '">' + O(q * 14, 0, 27, 32, bulu) + O(q * 15, 2, 18, 23, a, ' opacity=".55"') + '</g>')).join('');
    else tl = [-1, 1].map(q => C(q * 29, -151, 14, o.j === 'panda' ? '#3B3440' : bulu) + C(q * 29, -150, 7.500, o.j === 'panda' ? '#5A5060' : a, ' opacity=".85"')).join('');
    // badan
    const kaki = O(-15, -5, 13, 8, o.j === 'panda' ? '#3B3440' : wt) + O(15, -5, 13, 8, o.j === 'panda' ? '#3B3440' : wt);
    let bd = '';
    if (o.baju === 'gaun') bd = P('M-17-74C-22-46-42-20-46-6 -30 2 30 2 46-6 42-20 22-46 17-74Z', lg([[terang(b, .35), 0], [b, .6], [pekat(b, .08), 1]], 0, 0, 0, 1)) + G('M-44-7Q-36-13-29-6-21-13-14-6-7-13 0-6 7-13 14-6 21-13 29-6 36-13 44-7', 2.600, terang(b, .6)) + G('M-9-60Q-16-34-24-14M9-60Q16-34 24-14M0-58V-14', 1.200, pekat(b, .2), ' opacity=".35"') + P('M-18-76Q0-68 18-76L16-62Q0-56-16-62Z', b2) + P('M-16-63Q0-57 16-63L15-57Q0-51-15-57Z', em) ;
    else if (o.baju === 'jas') bd = kaki + P('M-24-76C-31-46-29-22-25-10H25C29-22 31-46 24-76Z', lg([[terang(b, .16), 0], [b, .5], [pekat(b, .2), 1]], 0, 0, 0, 1)) + P('M-10-78L0-42 10-78Z', '#FFFFFF') + P('M-12-79L-2-46-15-54-20-74ZM12-79L2-46 15-54 20-74Z', pekat(b, .28)) + G('M0-40V-12', 1.300, pekat(b, .35)) + C(0, -32, 1.900, em) + C(0, -22, 1.900, em) + di(15, -58, bungaMini(b2));
    else if (o.baju === 'rompi') bd = kaki + P('M-23-76C-31-46-29-22-24-10H24C29-22 31-46 23-76Z', bulu) + O(0, -34, 15, 20, terang(w, .5), ' opacity=".8"') + P('M-23-75C-31-46-29-30-27-22L-9-24Q-13-52-7-76ZM23-75C31-46 29-30 27-22L9-24Q13-52 7-76Z', b) + G('M-9-24Q-13-52-7-76M9-24Q13-52 7-76', 1.500, b2);
    else bd = kaki + P('M-23-76C-31-46-29-22-24-10Q0-2 24-10C29-22 31-46 23-76Z', bulu) + O(0, -34, 16, 21, terang(w, .55), ' opacity=".85"');
    // tangan
    const lt = o.j === 'panda' ? '#3B3440' : o.baju === 'jas' ? b : o.baju === 'gaun' ? bulu : bulu, tk = o.j === 'panda' ? '#3B3440' : wt;
    const tg = (q, ang, cls) => di(q * 22, -68, '<g' + (cls ? ' class="' + cls + '"' : '') + '>' + P('M-8 0C-9 14-8 26-3 32 4 33 8 26 8 0 6-6-6-6-8 0Z', lt) + (o.baju === 'jas' ? C(1, 31, 7, bulu) + R(-6, 22, 13, 4, 2, '#FFFFFF') : C(1, 30, 6.500, tk)) + '</g>', 1, ang);
    let tangan;
    if (o.buket) tangan = tg(-1, -38) + tg(1, 38) + di(0, -40, buketMini(o.buket, o.daun || '#7FA36B'));
    else if (o.lambai) tangan = tg(o.lambai > 0 ? -1 : 1, o.lambai > 0 ? 16 : -16) + tg(o.lambai > 0 ? 1 : -1, o.lambai > 0 ? -138 : 138, 'mw-lambai');
    else tangan = tg(-1, 18) + tg(1, -18);
    // kepala
    const kp = o.j === 'gajah' ? O(0, -120, 38, 37, bulu) : o.j === 'kelinci' ? O(0, -114, 40, 36, bulu) : o.j === 'kucing' ? P('M0-154C28-154 45-138 44-114 43-90 24-80 0-80-24-80-43-90-44-114-45-138-28-154 0-154Z', bulu) : O(0, -118, 43, 38, bulu);
    let mk = '';
    if (o.j === 'panda') mk = O(-18, -118, 11, 13, '#3B3440', ' transform="rotate(24 -18 -118)"') + O(18, -118, 11, 13, '#3B3440', ' transform="rotate(-24 18 -118)"');
    if (o.j === 'kucing' && o.belang) mk += P('M-8-153L-4-138 0-154 4-138 8-153Q0-156-8-153Z', o.belang) + P('M-44-118l14 3-13 5ZM44-118l-14 3 13 5Z', o.belang);
    const my = o.j === 'kelinci' ? -114 : -118;
    mk += kedip(-17, my, o.j === 'panda' ? 5.400 : 6.200) + kedip(17, my, o.j === 'panda' ? 5.400 : 6.200) + di(0, my, pipi(27, 14, o.pipi));
    if (o.j === 'gajah') mk += P('M-10-114C-12-98-10-84 0-78 12-74 22-80 21-90 14-86 8-88 9-98 10-106 10-110 10-114 6-120-6-120-10-114Z', lg([[w, 0], [wt, 1]], 0, 0, 0, 1)) + G('M-8-102Q0-99 8-102M-7-94Q0-91 7-95', 1.300, wg, ' opacity=".7"');
    else {
      mk += (o.j === 'beruang' || o.j === 'panda' ? O(0, my + 13, 15, 11, terang(w, .62)) : '') + (o.j === 'kelinci' || o.j === 'kucing' ? P('M-4.500 ' + (my + 9) + 'Q0 ' + (my + 7) + ' 4.500 ' + (my + 9) + ' 3 ' + (my + 14) + ' 0 ' + (my + 14) + '-3 ' + (my + 14) + '-4.500 ' + (my + 9) + 'Z', pekat(a, .12)) : O(0, my + 8, 6, 4.400, '#4A2F38') + C(-1.800, my + 6.800, 1.300, '#FFFFFF', ' opacity=".8"'));
      mk += di(0, 0, senyum(my + (o.j === 'beruang' || o.j === 'panda' ? 14 : 15), null, o.tawa));
      if (o.j === 'kucing') mk += G('M-30 ' + (my + 10) + 'l-19-4M-30 ' + (my + 15) + 'l-19 2M30 ' + (my + 10) + 'l19-4M30 ' + (my + 15) + 'l19 2', 1.300, wg);
      if (o.j === 'kelinci' && o.tawa) mk += R(-3.200, my + 17, 6.400, 5, 1.500, '#FFFFFF');
    }
    // hiasan kepala
    let hs = '';
    const atasK = o.j === 'kelinci' ? -147 : -153;
    if (o.mahkota === 'bunga') hs = [-24, -13, 0, 13, 24].map((x, i) => di(x, atasK + Math.abs(x) * .28 + 3, bungaMini([o.b3 || '#F28BA8', '#FFD27A', o.b3 || '#F28BA8', '#FFFFFF', o.b3 || '#F28BA8'][i], i === 2 ? 1.300 : 1))).join('');
    else if (o.mahkota === 'cadar') hs = P('M-30 ' + (atasK + 14) + 'C-62-116-58-70-54-40-44-62-40-104-26 ' + (atasK + 20) + 'ZM30 ' + (atasK + 14) + 'C62-116 58-70 54-40 44-62 40-104 26 ' + (atasK + 20) + 'Z', '#FFFFFF', ' opacity=".78"') + [-24, -12, 0, 12, 24].map((x, i) => di(x, atasK + Math.abs(x) * .28 + 3, bungaMini(i % 2 ? '#FFFFFF' : (o.b3 || '#F28BA8'), i === 2 ? 1.300 : 1))).join('');
    else if (o.mahkota === 'emas') hs = P('M-17 ' + (atasK + 6) + 'L-20 ' + (atasK - 15) + '-9 ' + (atasK - 6) + ' 0 ' + (atasK - 20) + ' 9 ' + (atasK - 6) + ' 20 ' + (atasK - 15) + ' 17 ' + (atasK + 6) + 'Q0 ' + (atasK + 1) + '-17 ' + (atasK + 6) + 'Z', lg([[terang(em, .45), 0], [em, 1]], 0, 0, 0, 1), ' stroke="' + pekat(em, .25) + '" stroke-width="1"') + C(0, atasK - 3, 2.400, '#E8537E') + C(-10, atasK, 1.800, '#5CC4C4') + C(10, atasK, 1.800, '#5CC4C4');
    else if (o.mahkota === 'pita') hs = di(22, atasK + 8, pita(o.b3 || '#F28BA8', 1), .38, 14);
    else if (o.mahkota === 'topi') hs = di(0, atasK + 5, O(0, 0, 25, 5.500, pekat(b, .35)) + R(-15, -26, 30, 27, 4, lg([[pekat(b, .1), 0], [pekat(b, .4), 1]], 0, 0, 1, 0)) + R(-15, -8, 30, 5, 0, em), 1, 7);
    else if (o.mahkota === 'pesta') hs = di(0, atasK + 6, P('M-14 0L0-34 14 0Q0 6-14 0Z', lg([[terang(b, .3), 0], [b, 1]], 0, 0, 1, 1)) + G('M-9-10L9-4M-5-20L6-15', 2.600, em) + C(0, -35, 5, em), 1, -8);
    const dasi = o.dasi ? di(0, -76, pita(o.dasi, 1), .3) : '';
    const ekor = o.j === 'kucing' ? G('M22-18C48-14 52-44 42-58', 9, wt, ' class="mw-ekor"') : o.j === 'kelinci' && o.baju !== 'gaun' ? C(27, -22, 9, terang(w, .5)) : '';
    return O(0, 0, 44, 6, 'rgba(60,30,50,.16)') + ekor + (o.baju === 'gaun' ? kaki : '') + tl + bd + (o.buket ? '' : tangan) + kp + mk + hs + dasi + (o.buket ? tangan : '');
  }
  const bungaMini = (c, s) => (s && s !== 1 ? '<g transform="scale(' + s + ')">' : '') + [0, 72, 144, 216, 288].map(q => O(0, -4.300, 3.300, 4, c, ' transform="rotate(' + q + ')"')).join('') + C(0, 0, 2.300, c === '#FFD27A' ? '#FFFFFF' : '#FFD45E') + (s && s !== 1 ? '</g>' : '');
  const buketMini = (w, d) => P('M-6 4L-3 26H3L6 4Z', pekat(d, .1)) + [[-20, -6, -30], [20, -6, 30], [-13, -18, -14], [13, -18, 14]].map(p => O(p[0], p[1], 5, 11, d, ' transform="rotate(' + p[2] + ' ' + p[0] + ' ' + p[1] + ')"')).join('') + [[-12, -4], [12, -4], [0, -13], [-6, 5], [7, 5], [0, -2]].map((p, i) => di(p[0], p[1], bungaMini(w[i % w.length], 1.750))).join('') + di(0, 13, pita('#FFFFFF', 1), .18);

  return { F, cmp, lum, terang, redup, pekat, P, G, C, O, R, di, acak, lg, rg, svg, logam, pakai, bunga, helai, bintang, kilau, hati, mutiara, untai, pita, kupu, awan, balon, lentera, bulan, bolaHias, sosok, bungaMini, buketMini, BUNGA: Object.keys(BUNGA), DAUN: Object.keys(DAUN), mulai, selesai };
})();
if (typeof module !== 'undefined') module.exports = window.TSDFlora;
