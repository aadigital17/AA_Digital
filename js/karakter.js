/* ============================================================
 * bungsaini.digital — karakter.js
 * Karakter kartun orisinal untuk Seri Lukisan: 9 busana pengantin (hijab/tanpa hijab),
 * anak, bayi, dan wisudawan. Semua digambar dengan SVG dari kode (tanpa gambar luar).
 * window.TSDKarakter.pasangan({busana,hijab,kulit,c1,c2,em}) → isi <g>; .avatar(...) → <svg> kepala & bahu.
 * Titik acuan tiap tokoh: tengah kaki = (0,0), tinggi ± 235.
 * ============================================================ */
(function () {
  'use strict';
  let uid = 0;
  const n = v => Math.round(v * 10) / 10;
  const P = (d, f, x) => '<path d="' + d + '" fill="' + f + '"' + (x || '') + '/>';
  const G = (d, w, s, x) => '<path d="' + d + '" fill="none" stroke="' + s + '" stroke-width="' + w + '" stroke-linecap="round" stroke-linejoin="round"' + (x || '') + '/>';
  const O = (x, y, rx, ry, f, e) => '<ellipse cx="' + n(x) + '" cy="' + n(y) + '" rx="' + n(rx) + '" ry="' + n(ry == null ? rx : ry) + '" fill="' + f + '"' + (e || '') + '/>';
  const g = (x, y, isi, s, e) => '<g transform="translate(' + n(x) + ' ' + n(y) + ')' + (s ? ' scale(' + s + ')' : '') + '"' + (e || '') + '>' + isi + '</g>';
  const rgb = h => [1, 3, 5].map(i => parseInt(h.slice(i, i + 2), 16));
  const cmp = (a, b, t) => { const x = rgb(a), y = rgb(b); return '#' + x.map((v, i) => Math.round(v * (1 - t) + y[i] * t).toString(16).padStart(2, '0')).join(''); };
  const gelap = (c, t) => cmp(c, '#1A1018', t), terang = (c, t) => cmp(c, '#FFFFFF', t);
  const BAY = 'rgba(40,16,30,.13)', KIL = 'rgba(255,255,255,.28)';
  const KULIT = { terang: ['#FBDCC6', '#EFB99B', '#F2A59A'], kuning: ['#F4C9A2', '#DFA47A', '#E8917E'], sawo: ['#DBA27A', '#BD8058', '#D07C63'], gelap: ['#B77B55', '#945C3B', '#B0624A'] };

  /** Bulan sabit = lingkaran (cx,cy,r) dikurangi lingkaran (bx,by,q). */
  function sabit(cx, cy, r, bx, by, q) {
    const dx = bx - cx, dy = by - cy, d = Math.hypot(dx, dy), a = (r * r - q * q + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r * r - a * a));
    const mx = cx + a * dx / d, my = cy + a * dy / d, p = [n(mx + h * dy / d), n(my - h * dx / d)], z = [n(mx - h * dy / d), n(my + h * dx / d)];
    return 'M' + p + 'A' + r + ' ' + r + ' 0 1 0 ' + z + 'A' + q + ' ' + q + ' 0 ' + (a > d ? 1 : 0) + ' 1 ' + p + 'Z';
  }

  // ---------- pola kain ----------
  function pola(j, a, b, c) {
    const id = 'kr' + (++uid);
    const isi = {
      kawung: ['16', '<g fill="' + b + '"><ellipse cx="4" cy="4" rx="3.6" ry="1.8" transform="rotate(45 4 4)"/><ellipse cx="12" cy="4" rx="3.6" ry="1.8" transform="rotate(-45 12 4)"/><ellipse cx="4" cy="12" rx="3.6" ry="1.8" transform="rotate(-45 4 12)"/><ellipse cx="12" cy="12" rx="3.6" ry="1.8" transform="rotate(45 12 12)"/></g><circle cx="8" cy="8" r="1" fill="' + c + '"/><circle cx="0" cy="0" r="1" fill="' + c + '"/><circle cx="16" cy="16" r="1" fill="' + c + '"/><circle cx="16" cy="0" r="1" fill="' + c + '"/><circle cx="0" cy="16" r="1" fill="' + c + '"/>'],
      parang: ['12', '<path d="M-2 8q4-6 8-6t8-6M-2 14q4-6 8-6t8-6M4 16q4-6 8-6" stroke="' + b + '" stroke-width="2" fill="none"/><path d="M-2 11q4-6 8-6t8-6" stroke="' + c + '" stroke-width=".8" fill="none"/>'],
      songket: ['12', '<path d="M6 0l6 6-6 6-6-6z" fill="none" stroke="' + b + '" stroke-width="1.2"/><path d="M6 3.4L8.6 6 6 8.6 3.4 6z" fill="' + b + '"/><circle cx="0" cy="0" r="1" fill="' + c + '"/><circle cx="12" cy="12" r="1" fill="' + c + '"/><circle cx="12" cy="0" r="1" fill="' + c + '"/><circle cx="0" cy="12" r="1" fill="' + c + '"/>'],
      kotak: ['14', '<path d="M0 3.5h14M0 10h14" stroke="' + b + '" stroke-width="2" opacity=".75"/><path d="M3.5 0v14M10 0v14" stroke="' + c + '" stroke-width="1.6" opacity=".75"/>'],
      ulos: ['18', '<path d="M0 3h18M0 15h18" stroke="' + b + '" stroke-width="1.6"/><path d="M0 9l3-3 3 3 3-3 3 3 3-3 3 3" stroke="' + c + '" stroke-width="1.6" fill="none"/><circle cx="3" cy="11.6" r=".9" fill="' + b + '"/><circle cx="9" cy="11.6" r=".9" fill="' + b + '"/><circle cx="15" cy="11.6" r=".9" fill="' + b + '"/>'],
      prada: ['16', '<path d="M8 1c3 3 3 6 0 7-3-1-3-4 0-7zM8 15c-3-3-3-6 0-7 3 1 3 4 0 7zM1 8c3-3 6-3 7 0-1 3-4 3-7 0zM15 8c-3 3-6 3-7 0 1-3 4-3 7 0z" fill="' + b + '"/><circle cx="0" cy="0" r="1.4" fill="' + c + '"/><circle cx="16" cy="16" r="1.4" fill="' + c + '"/><circle cx="16" cy="0" r="1.4" fill="' + c + '"/><circle cx="0" cy="16" r="1.4" fill="' + c + '"/>'],
      titik: ['11', '<circle cx="3" cy="3" r="1.1" fill="' + b + '"/><circle cx="8.5" cy="8.5" r="1.1" fill="' + c + '"/>']
    }[j];
    return { url: 'url(#' + id + ')', def: '<defs><pattern id="' + id + '" width="' + isi[0] + '" height="' + isi[0] + '" patternUnits="userSpaceOnUse"><rect width="' + isi[0] + '" height="' + isi[0] + '" fill="' + a + '"/>' + isi[1] + '</pattern></defs>' };
  }
  const bunga5 = (x, y, r, c, p) => { let s = ''; for (let i = 0; i < 5; i++) { const a = i * 1.2566 - 1.57; s += O(x + Math.cos(a) * r * .55, y + Math.sin(a) * r * .55, r * .48, r * .48, c); } return s + O(x, y, r * .3, r * .3, p || '#F2C94C'); };
  const melatiUntai = pts => pts.map(p => O(p[0], p[1], 2.7, 2.7, '#FFFDF4', ' stroke="#E4DDC2" stroke-width=".7"')).join('');
  const untai = (x0, y0, x1, y1, k, lk) => { const a = []; for (let i = 0; i <= k; i++) { const t = i / k; a.push([x0 + (x1 - x0) * t + (lk || 0) * Math.sin(Math.PI * t), y0 + (y1 - y0) * t]); } return melatiUntai(a); };
  function buket(x, y, c1, c2, s) {
    const h = '#6F9270';
    return g(x, y, P('M-3 4L-7 26 0 23 7 26 3 4Z', h) + P('M-18-2Q-26 8-20 14-14 8-10 4ZM18-2Q26 8 20 14 14 8 10 4ZM-6-16Q-16-26-20-18-16-10-8-8ZM8-16Q16-26 21-17 16-9 8-8Z', h) +
      bunga5(-9, -5, 9, terang(c1, .15)) + bunga5(9, -6, 9, terang(c2, .1)) + bunga5(0, -12, 8.5, '#FFFDF6') + bunga5(-3, 4, 9, terang(c2, .25)) + bunga5(10, 4, 7.5, terang(c1, .3)) + bunga5(-13, 5, 6.5, '#FFFDF6') + P('M-5 9h10l-1 5h-8z', '#FFF6E4'), s);
  }

  // ---------- wajah ----------
  function wajah(k, w) {
    const m = '#33222A';
    let s = O(0, -180, 31, 32, k[0]) + O(-30.5, -178, 4.5, 6.5, k[0]) + O(30.5, -178, 4.5, 6.5, k[0]) + O(-31, -178, 2.2, 3.6, k[1], ' opacity=".6"') + O(31, -178, 2.2, 3.6, k[1], ' opacity=".6"');
    s += O(-18, -168, 6.4, 4, k[2], ' opacity=".55"') + O(18, -168, 6.4, 4, k[2], ' opacity=".55"');
    // mata tersenyum
    s += O(-12, -177, 3.3, 4.5, m) + O(12, -177, 3.3, 4.5, m) + O(-10.9, -178.8, 1.2, 1.5, '#fff') + O(13.1, -178.8, 1.2, 1.5, '#fff');
    if (w) s += G('M-17-179.5q2-4.6 6.4-4M17-179.5q-2-4.6-6.4-4', 1.7, m) + G('M-18.6-181l-2.4-1.6M18.6-181l2.4-1.6', 1.4, m) + G('M-17.5-188.5q5-3 10-.8M17.5-188.5q-5-3-10-.8', 1.5, gelap(k[1], .55)) + P('M-5-163.4q2.6-1.9 5-.5 2.4-1.4 5 .5-2 5-5 5t-5-5z', '#D0565F') + G('M-4.6-163q4.6 1.6 9.2 0', .8, '#9E3440');
    else s += G('M-18-188q5.4-3.6 11-1M18-188q-5.4-3.6-11-1', 2.4, gelap(k[1], .62)) + G('M-6-163.5q6 5.4 12 0', 1.9, '#8A3B3B');
    return s + G('M-1.6-171q1.6 1.7 3.4 0', 1.3, k[1]);
  }
  const leher = (k, b) => P('M-9-156h18v' + (b || 18) + 'q-9 6-18 0z', k[1]) + P('M-9-154h18v' + ((b || 18) - 6) + 'q-9 6-18 0z', k[0], ' opacity=".55"');
  const tangan = (x, y, k, r) => O(x, y, r || 5.6, r || 5.6, k[0]);
  const sepatu = c => P('M-22-6h18v6h-22q-1-5 4-6zM22-6H4v6h22q1-5-4-6z', c);

  // ---------- rambut & penutup kepala dasar ----------
  const rambutPria = r => P('M-32-178Q-36-216 0-217 36-216 32-178 30-190 24-197 8-191-8-198-22-196-26-193-30-186-32-178Z', r) + G('M-14-207q10-5 22-2', 1.6, terang(r, .22));
  const sanggul = r => O(0, -205, 24, 15, r) + P('M-33-172Q-38-216 0-217 38-216 33-172 31-192 18-200 0-205-18-200-31-192-33-172Z', r) + G('M-24-198q9-11 20-13M24-198q-9-11-20-13', 1.3, terang(r, .2));
  function kerudung(c, dada) { // hijab: bingkai wajah + juntai dada
    const b = gelap(c, .12);
    return { blk: P('M-37-176Q-40-222 0-223 40-222 37-176 38-150 44-128H-44Q-38-150-37-176Z', b),
      dpn: P('M0-219C-30-219-37-196-35-174-34-152-24-146 0-144 24-146 34-152 35-174 37-196 30-219 0-219ZM0-206C18-206 27-194 27-177 27-160 15-150 0-150-15-150-27-160-27-177-27-194-18-206 0-206Z', c, ' fill-rule="evenodd"') +
        P('M-34-160Q-46-140-42-' + (dada || 112) + ' -20-' + ((dada || 112) - 12) + ' 0-' + ((dada || 112) - 6) + ' 22-' + ((dada || 112) - 14) + ' 42-' + (dada || 112) + ' 46-140 34-160 20-146 0-146-20-146-34-160Z', c) +
        G('M-30-154Q-8-134 28-152M-34-140Q-4-116 36-140M-32-126Q-2-108 30-124', 1.5, BAY) + G('M-25-205Q-10-216 8-215', 2, KIL) };
  }

  // ---------- badan pria ----------
  function badanPria(o) {
    const k = o.k, a = o.a, gl = gelap(a, .2);
    let s = '';
    if (o.sarung) s += P('M-27-96H27L30-8Q0-2-30-8Z', o.sarung) + P('M-5-94H9L12-5H-8Z', 'rgba(20,8,16,.12)') + G('M9-92L12-6', 1.4, BAY) + sepatu(o.spt || '#3A2620');
    else s += P('M-25-92H25L23-5H4L0-66-4-5H-23Z', o.cln || gl) + G('M0-86v20', 1.4, BAY) + sepatu(o.spt || '#2B2126');
    // lengan
    s += P('M-30-138Q-43-128-42-96L-39-78-28-80-27-120Z', gl) + P('M30-138Q43-128 42-96L39-78 28-80 27-120Z', gl) + tangan(-34, -75, k) + tangan(34, -75, k);
    // tubuh
    s += P(o.jubah ? 'M-31-140Q0-152 31-140L36-20Q0-10-36-20Z' : 'M-31-140Q0-152 31-140L30-' + (o.pjg || 80) + 'Q0-' + ((o.pjg || 80) - 7) + '-30-' + (o.pjg || 80) + 'Z', a);
    s += P(o.jubah ? 'M14-144L31-140 36-20Q26-16 18-15Z' : 'M16-144L31-140 30-' + (o.pjg || 80) + 'Q24-' + ((o.pjg || 80) - 5) + ' 19-' + ((o.pjg || 80) - 5) + 'Z', BAY);
    return s;
  }
  // ---------- badan wanita ----------
  function badanWanita(o) {
    const a = o.a, gl = gelap(a, .16);
    let s = '';
    if (o.gaun) {
      s += P('M-20-104Q-30-70-52-6-26 4 0 3 26 4 52-6 30-70 20-104Z', a) + P('M-9-96Q-14-46-22-1M9-96Q14-46 22-1M0-94V1M-15-98Q-28-50-40-4M15-98Q28-50 40-4', 'none', ' stroke="' + BAY + '" stroke-width="1.6"') +
        P('M-52-6Q-26 4 0 3 26 4 52-6L49.500-13Q26-3 0-4-26-3-49.500-13Z', o.renda || KIL);
    } else {
      s += sepatu(o.spt || o.em) + P('M-23-100H23L25-6Q0 0-25-6Z', o.kain) + P('M2-98L10-98 15-4 0-3Z', 'rgba(20,8,16,.14)') + P('M-5-98H3L2-3-7-3Z', KIL);
    }
    // tubuh & lengan (tangan bertaut memegang buket)
    if (o.bodo) s += P('M-24-146Q0-154 24-146L46-122 42-92Q0-82-42-92L-46-122Z', a, ' opacity=".9"') + G('M-22-142L-30-92M22-142L30-92M-9-146L-12-88M9-146L12-88', 1.5, BAY) + P('M-42-92Q0-82 42-92L42-97Q0-87-42-97Z', o.em);
    else {
      s += P('M-25-140Q0-152 25-140L23-' + (o.pjg || 92) + 'Q0-' + ((o.pjg || 92) - 8) + '-23-' + (o.pjg || 92) + 'Z', a);
      s += P('M-25-139Q-38-128-36-108-28-92-8-88L-6-98Q-20-102-23-112Z', gl) + P('M25-139Q38-128 36-108 28-92 8-88L6-98Q20-102 23-112Z', gl);
    }
    return s;
  }
  const keris = em => '<g transform="rotate(28 24 -106)">' + P('M20-138q8-6 9 2l-2 14h-7z', '#6B3F22') + P('M16-124h16l-2 5H18z', em) + P('M20-119h8l-2 34h-4z', '#7B4A28') + '</g>';
  const kerahTeratai = (c1, c2, em) => { let s = ''; for (let i = 0; i < 7; i++) { const a = Math.PI * (i / 6), x = Math.cos(a) * 25, y = -140 + Math.sin(a) * 17; s += O(x, y, 9, 10, i % 2 ? c2 : c1, ' stroke="' + em + '" stroke-width="1.4"'); } return s + P('M-17-146Q0-134 17-146 12-150 0-150-12-150-17-146Z', em); };

  // ---------- mahkota & penutup kepala adat ----------
  const TOPI = {
    peci: (c, em) => P('M-31-192Q-31-222-27-226 0-232 27-226 31-222 31-192 0-201-31-192Z', c) + G('M-30-196Q0-205 30-196', 1.8, em || terang(c, .25)),
    blangkon: (kn, em) => P('M-33-186Q-36-222 0-224 36-222 33-186 22-198 0-199-22-198-33-186Z', kn) + P('M-33-186Q-22-198 0-199 22-198 33-186L33-192Q20-206 0-207-20-206-33-192Z', gelap(em, .15)) + P('M-14-222Q0-212 14-222L0-200Z', BAY) + O(0, -203, 3.6, 3.6, em),
    bendo: (kn, em) => P('M-32-188Q-37-224 0-226 37-224 32-188 0-202-32-188Z', kn) + P('M-32-188Q0-202 32-188L30-196Q0-210-30-196Z', em) + P('M0-228L6-212 0-200-6-212Z', em) + O(0, -212, 2.6, 2.6, '#C0392B'),
    saluak: (kn, em) => P('M-33-188Q-42-208-26-218-14-230 4-226 26-232 34-212 40-200 33-188 0-202-33-188Z', em) + P('M-30-196Q-10-216 8-212 24-210 32-198 20-206 6-204-12-206-30-196Z', gelap(em, .25)) + P('M-24-212Q-6-224 12-218L4-210Q-10-212-24-212Z', kn),
    recca: (c, em) => P('M-31-192Q-32-218-28-224 0-231 28-224 32-218 31-192 0-201-31-192Z', '#241A1C') + P('M-31-192Q0-201 31-192L30.500-208Q0-217-30.500-208Z', em) + G('M-26-197v-10M-18-199v-11M-9-200v-12M0-201v-12M9-200v-12M18-199v-11M26-197v-10', 1.1, gelap(em, .3)),
    sorban: (c, em) => P('M-34-188Q-44-212-22-224 0-236 22-224 44-212 34-188 0-202-34-188Z', c) + G('M-34-196Q-8-220 26-222M-30-190Q4-214 34-206M-12-229Q-28-214-34-200', 2, BAY) + O(0, -204, 4.6, 5.6, em) + O(0, -204, 2.4, 3, '#C0392B') + untai(-33, -190, -37, -150, 9, -3) + bunga5(-37, -146, 5, '#E0526A'),
    udeng: (c, em) => P('M-33-187Q-36-216 0-218 36-216 33-187 0-201-33-187Z', c) + P('M-33-187Q0-201 33-187L32-196Q0-210-32-196Z', em) + P('M-4-206Q-18-226-10-236 0-228 2-210 8-226 18-226 14-214 4-204Z', c, ' stroke="' + em + '" stroke-width="1.6"') + bunga5(25, -198, 6, '#E0526A'),
    sortali: (c, em) => P('M-32-190Q0-206 32-190L32-200Q0-216-32-200Z', c) + G('M-31-192.500Q0-208 31-192.500M-31-198Q0-213.500 31-198', 1.5, em) + [-22, -11, 0, 11, 22].map(x => P('M' + (x - 3) + ' ' + n(-201.5 - (1 - x * x / 900) * 6) + 'l3-5 3 5-3 5z', em)).join('')
  };
  const paes = P('M-30-186Q-28-206 0-209 28-206 30-186 26-196 20-198 18-186 13-184 9-188 8-197 6-188 0-182-6-188-8-197-9-188-13-184-18-186-20-198-26-196-30-186Z', '#1E2A26', ' stroke="#D9A93F" stroke-width=".9"');
  const MAHKOTA = {
    cunduk: em => [-26, -13, 0, 13, 26].map((x, i) => { const y = -232 - (2 - Math.abs(i - 2)) * 7; return G('M' + n(x * .55) + '-212L' + x + ' ' + y, 1.5, em) + bunga5(x, y, 6.2, em, '#FFF4C8'); }).join('') + P('M-20-207Q0-222 20-207L16-201Q0-213-16-201Z', em),
    siger: em => P('M-32-190Q-36-206-30-218L-22-208-17-226-9-212 0-240 9-212 17-226 22-208 30-218Q36-206 32-190 0-210-32-190Z', em, ' stroke="' + gelap(em, .25) + '" stroke-width="1"') + O(0, -219, 3, 4.4, '#C0392B') + O(-15, -210, 2.2, 3, '#2E8B6E') + O(15, -210, 2.2, 3, '#2E8B6E') + G('M-29-196Q0-214 29-196', 1.2, '#FFF4C8') + [-20, -10, 0, 10, 20].map(x => O(x, -200 - (1 - Math.abs(x) / 24) * 5, 1.3, 1.3, '#FFF9E0')).join('') + untai(-33, -188, -37, -140, 11, -3) + untai(33, -188, 37, -140, 11, 3) + G('M-14-232v-14M14-232v-14M0-242v-12', 1.3, em) + bunga5(-14, -248, 5, em, '#fff') + bunga5(14, -248, 5, em, '#fff') + bunga5(0, -256, 5.6, em, '#fff'),
    suntiang: (em, c) => { let s = ''; [[56, 15, 4.9], [47, 13, 4.5], [39, 11, 4.2]].forEach((r, q) => { for (let i = 0; i <= r[1]; i++) { const a = Math.PI * (1.06 - 1.12 * i / r[1]); const x = Math.cos(a) * r[0], y = -190 - Math.sin(a) * r[0] * .98; s += G('M' + n(x * .5) + ' ' + n(-192 - Math.sin(a) * 22) + 'L' + n(x) + ' ' + n(y), .9, em) + bunga5(x, y, r[2], q === 1 ? terang(em, .35) : em, q === 1 ? c : '#FFF6D2'); } }); return s + P('M-33-188Q-34-222 0-224 34-222 33-188 20-204 0-205-20-204-33-188Z', em, ' stroke="' + gelap(em, .25) + '" stroke-width="1"') + [-22, -11, 0, 11, 22].map((x, i) => O(x, -212 + Math.abs(x) * .35, 2.4, 2.4, i % 2 ? c : '#FFF6D2')).join('') + untai(-34, -186, -38, -148, 8, -2) + untai(34, -186, 38, -148, 8, 2); },
    bugis: (em, c) => P('M-31-194Q0-216 31-194L30-202Q0-226-30-202Z', em) + [-24, -12, 0, 12, 24].map((x, i) => { const y = -226 - (2 - Math.abs(i - 2)) * 6; return G('M' + n(x * .7) + '-210L' + x + ' ' + y, 1.4, em) + P('M' + (x - 4) + ' ' + y + 'q4-9 8 0-4 5-8 0z', i % 2 ? c : em); }).join('') + [-20, -10, 0, 10, 20].map(x => O(x, -205 - (1 - Math.abs(x) / 24) * 4, 1.5, 1.5, '#C0392B')).join(''),
    betawi: (em, c1, c2) => P('M-32-190Q-36-218 0-222 36-218 32-190 0-208-32-190Z', em, ' stroke="' + gelap(em, .25) + '" stroke-width="1"') + [-28, -17, -6, 6, 17, 28].map((x, i) => { const y = -230 - (3 - Math.abs(i - 2.5)) * 6; return G('M' + n(x * .6) + '-214L' + x + ' ' + n(y), 1.4, em) + bunga5(x, y, 5.6, [c1, em, c2][i % 3], '#FFF6D2'); }).join('') + [-24, -16, -8, 0, 8, 16, 24].map(x => G('M' + x + ' ' + n(-199 - (1 - Math.abs(x) / 30) * 5) + 'v9', 1.1, em) + O(x, n(-188 - (1 - Math.abs(x) / 30) * 5), 1.5, 1.5, em)).join('') + untai(33, -192, 39, -142, 11, 3) + bunga5(39, -138, 5, c1),
    bali: (em, c) => { let s = ''; [[46, 11, 5.4], [36, 9, 5]].forEach((r, q) => { for (let i = 0; i <= r[1]; i++) { const a = Math.PI * (.98 - .96 * i / r[1]); s += G('M0-200L' + n(Math.cos(a) * r[0]) + ' ' + n(-198 - Math.sin(a) * r[0]), 1.1, em) + bunga5(Math.cos(a) * r[0], -198 - Math.sin(a) * r[0], r[2], q ? '#FFFDF4' : em, q ? '#F2B63C' : '#FFF6D2'); } }); return s + P('M-32-190Q-30-216 0-222 30-216 32-190 16-206 0-207-16-206-32-190Z', em, ' stroke="' + gelap(em, .25) + '" stroke-width="1"') + O(0, -213, 3, 4, c) + O(-13, -209, 2, 2.6, c) + O(13, -209, 2, 2.6, c); },
    tiara: em => P('M-24-203Q-22-212-17-208-13-222-7-212 0-229 7-212 13-222 17-208 22-212 24-203 0-217-24-203Z', em) + O(0, -217, 1.8, 1.8, '#fff') + O(-12, -211, 1.4, 1.4, '#fff') + O(12, -211, 1.4, 1.4, '#fff'),
    bungaKepala: (c1, c2) => [-26, -17, -7, 4, 15, 25].map((x, i) => bunga5(x, -207 - (1 - x * x / 900) * 9, i % 2 ? 6 : 7.4, [terang(c1, .2), '#FFFDF6', terang(c2, .2)][i % 3])).join('')
  };

  const BUSANA = {
    modern: { nama: 'Modern', hijab: true }, gaun: { nama: 'Gaun & jas', hijab: false }, jawa: { nama: 'Jawa' }, sunda: { nama: 'Sunda' }, minang: { nama: 'Minang' },
    bugis: { nama: 'Bugis' }, betawi: { nama: 'Betawi' }, bali: { nama: 'Bali' }, batak: { nama: 'Batak' }
  };
  function wanita(o) {
    const k = KULIT[o.kulit] || KULIT.terang, r = o.rambut || '#2B1D1B', em = o.em, c1 = o.c1, c2 = o.c2, H = !!o.hijab, b = o.busana;
    const putih = '#FFFBF4';
    let blk = '', bd = '', kpl = '', dada = '', pl = null, hj = null, warnaH = terang(c2, .55);
    const kain = (j, x, y, z) => { pl = pola(j, x, y, z); return pl.url; };
    if (b === 'jawa') { bd = badanWanita({ a: c1, kain: kain('kawung', '#F1E3C6', '#8A5A34', em), em, pjg: 84 }); dada = P('M-8-146L0-100 8-146 3-149H-3Z', H ? warnaH : k[0]) + G('M-9-146L-2-100V-86M9-146L2-100V-86', 2.6, em) + G('M-22-89Q0-81 22-89', 2.6, em) + [[-15, -126], [15, -126], [-15, -108], [15, -108]].map(p => O(p[0], p[1], 2, 2, em)).join('') + untai(24, -140, 12, -96, 8, 5); warnaH = cmp(terang(em, .72), '#FFFFFF', .25); kpl = MAHKOTA.cunduk(em) + (H ? '' : ''); }
    else if (b === 'sunda') { bd = badanWanita({ a: putih, kain: kain('parang', '#EFE0C2', c1, em), em, pjg: 84 }); dada = P('M-8-146L0-108 8-146 3-149H-3Z', H ? warnaH : k[0]) + G('M-9-146L-1-108-6-86M9-146L1-108 6-86', 2.2, em) + G('M-22-89Q0-81 22-89', 2.6, em) + [[-16, -124], [16, -124], [-13, -106], [13, -106], [-17, -112], [17, -112]].map(p => bunga5(p[0], p[1], 3, em, '#fff')).join(''); warnaH = '#FFF6EC'; kpl = MAHKOTA.siger(em); }
    else if (b === 'minang') { bd = badanWanita({ a: c1, kain: kain('songket', gelap(c1, .1), em, terang(em, .4)), em, pjg: 62 }); dada = [[-15, -130], [15, -130], [-9, -114], [9, -114], [-17, -98], [17, -98], [0, -76], [-14, -78], [14, -78]].map(p => bunga5(p[0], p[1], 2.9, em, '#FFF4C8')).join('') + G('M-23-66Q0-58 23-66', 3.4, em) + G('M-15-146Q0-126 15-146M-12-146Q0-133 12-146', 2.6, em) + P('M-26-140L20-72 27-78-18-146Z', em, ' opacity=".8"'); warnaH = terang(c1, .1); kpl = MAHKOTA.suntiang(em, terang(c1, .1)); }
    else if (b === 'bugis') { bd = badanWanita({ a: c1, kain: kain('kotak', terang(c2, .25), em, gelap(c1, .1)), em, bodo: true }); dada = G('M-14-147Q0-122 14-147M-17-147Q0-108 17-147', 2.4, em) + O(0, -116, 4.4, 4.4, em); warnaH = terang(c1, .55); kpl = MAHKOTA.bugis(em, c1); }
    else if (b === 'betawi') { bd = badanWanita({ a: c1, kain: kain('titik', gelap(c1, .08), em, terang(em, .3)), em, pjg: 70 }); dada = kerahTeratai(terang(c2, .1), terang(c1, .25), em) + G('M-22-75Q0-67 22-75', 3, em) + [[-10, -108], [10, -108], [0, -94], [-13, -88], [13, -88]].map(p => bunga5(p[0], p[1], 2.8, em, '#fff')).join(''); warnaH = terang(c1, .15); kpl = MAHKOTA.betawi(em, terang(c1, .15), terang(c2, .1)); }
    else if (b === 'bali') { bd = badanWanita({ a: H ? terang(c1, .1) : k[0], kain: kain('prada', c1, em, terang(em, .3)), em, pjg: 92 }); dada = P('M-24-132Q0-124 24-132L23-90Q0-82-23-90Z', c1) + G('M-24-130Q0-122 24-130M-23-94Q0-86 23-94', 3, em) + P('M-26-140L18-86 26-92-17-146Z', em, ' opacity=".92"') + G('M-14-146Q0-134 14-146', 3, em) + [[-12, -112], [2, -104], [12, -118]].map(p => bunga5(p[0], p[1], 3.2, terang(em, .4), c1)).join(''); warnaH = terang(c1, .2); kpl = MAHKOTA.bali(em, '#C0392B'); }
    else if (b === 'batak') { const u = pola('ulos', gelap(c1, .2), '#F4E9D8', em); bd = badanWanita({ a: terang(c2, .3), kain: kain('ulos', gelap(c1, .1), em, '#F4E9D8'), em, pjg: 86 }); pl.def += u.def; dada = P('M-8-146L0-114 8-146 3-149H-3Z', H ? warnaH : k[0]) + G('M-9-146L-1-112V-88M9-146L1-112V-88', 2, em) + P('M12-148Q26-146 28-136L30-66 15-64 13-120Z', u.url) + G('M15-64v7M19-64v7M23-65v7M27-66v7', 1.4, em) + G('M-16-145Q0-130 16-145', 2, em); warnaH = terang(c1, .1); kpl = TOPI.sortali(c1, em) + bunga5(-25, -203, 5, em, '#fff'); }
    else if (b === 'gaun') { bd = badanWanita({ a: putih, gaun: true, renda: 'rgba(210,180,150,.3)' }); dada = H ? '' : P('M-25-141Q0-128 25-141L22-147Q0-154-22-147Z', k[0]) + G('M-24-140Q-12-130 0-134 12-130 24-140', 2.4, '#F0E3D2'); dada += G('M-22-100Q0-92 22-100', 3.6, terang(c2, .35)) + [[-12, -122], [0, -116], [12, -122], [-7, -108], [7, -108]].map(p => bunga5(p[0], p[1], 3, '#F3E5D3', '#fff')).join('') + [[-34, -22], [-14, -14], [12, -18], [33, -24], [0, -38], [-22, -44], [22, -46]].map(p => bunga5(p[0], p[1], 3.6, '#F3E5D3', '#fff')).join(''); warnaH = '#FFFDF8'; kpl = MAHKOTA.tiara(em); blk = P('M-24-214Q-44-170-44-10-20-2 0-4 30-2 62-10 64-170 24-214Z', '#FFFFFF', ' opacity=".62"') + G('M40-140Q50-80 48-14', 1.4, 'rgba(120,110,130,.18)'); }
    else { bd = badanWanita({ a: terang(c2, .55), gaun: true, renda: terang(c2, .82) }); dada = G('M-22-100Q0-92 22-100', 4, terang(c1, .25)) + [[-34, -22], [-14, -14], [12, -18], [33, -24]].map((p, i) => bunga5(p[0], p[1], 4.4, i % 2 ? terang(c1, .45) : '#FFFDF6')).join(''); warnaH = terang(c2, .72); kpl = MAHKOTA.bungaKepala(c1, c2); blk = P('M-26-210Q-42-160-42-30-20-22 0-22 30-22 56-30 58-160 26-210Z', terang(c2, .8), ' opacity=".6"'); }
    if (H) hj = kerudung(warnaH, b === 'betawi' ? 132 : b === 'modern' ? 104 : 120);
    let s = (pl ? pl.def : '') + blk + (H ? hj.blk : O(0, -205, 25, 16, r) + (b === 'gaun' || b === 'modern' ? P('M-33-178Q-40-140-30-122-20-126-22-150ZM33-178Q40-140 30-122 20-126 22-150Z', r) : ''));
    s += bd + (H ? '' : leher(k)) + dada + wajah(k, 1) + (H ? hj.dpn : sanggul(r) + (b === 'jawa' ? paes : '') + O(-31, -170, 2, 2.8, em) + O(31, -170, 2, 2.8, em));
    if (H && b === 'betawi') s += kerahTeratai(terang(c2, .1), terang(c1, .25), em);
    if (H && b === 'sunda') s += G('M-20-128Q0-114 20-128', 1.8, em);
    return s + kpl + tangan(-6, -92, k, 5.4) + tangan(6, -92, k, 5.4) + (o.tanpaBuket ? '' : buket(0, -98, c1, c2, .82));
  }
  function pria(o) {
    const k = KULIT[o.kulit] || KULIT.terang, r = o.rambut || '#241816', em = o.em, c1 = o.c1, c2 = o.c2, b = o.busana;
    let pl = null, bd = '', dada = '', tp = '', blk = '';
    const kain = (j, x, y, z) => { pl = pola(j, x, y, z); return pl.url; }, mel = P('M-7-148L0-128 7-148Z', '#FFFDF8');
    if (b === 'jawa') { blk = keris(em); bd = badanPria({ k, a: c1, sarung: kain('kawung', '#F1E3C6', '#8A5A34', em), pjg: 88 }); dada = P('M-8-148Q0-142 8-148L7-138Q0-133-7-138Z', gelap(c1, .15)) + G('M0-138V-92', 2, em) + [-128, -116, -104].map(y => O(0, y, 1.9, 1.9, em)).join('') + G('M-29-92Q0-84 29-92', 3.6, em) + untai(-13, -146, -6, -98, 9, -7) + untai(13, -146, 6, -98, 9, 7) + bunga5(0, -92, 5.6, '#E0526A'); tp = TOPI.blangkon(gelap(c1, .1), em); }
    else if (b === 'sunda') { bd = badanPria({ k, a: '#FFFBF4', sarung: kain('parang', '#EFE0C2', c1, em), pjg: 86 }); dada = P('M-8-148Q0-142 8-148L7-138Q0-133-7-138Z', em) + G('M0-138V-90M-24-142L-22-92M24-142L22-92', 1.8, em) + [-126, -114, -102].map(y => O(0, y, 1.8, 1.8, em)).join('') + G('M-29-90Q0-82 29-90', 3.4, em) + untai(-15, -146, 0, -96, 11, -8) + untai(15, -146, 0, -96, 11, 8) + bunga5(0, -93, 5.4, '#E0526A'); tp = TOPI.bendo(gelap(c1, .1), em); }
    else if (b === 'minang') { bd = badanPria({ k, a: c1, cln: gelap(c1, .12), pjg: 78 }) ; pl = pola('songket', gelap(em, .12), '#FFF0B8', c1); dada = P('M-30-96H30L28-54Q0-46-28-54Z', pl.url) + G('M-30-94Q0-86 30-94', 4, em) + P('M-10-148L0-112 10-148Z', '#FFFDF8') + G('M-11-148L-2-112V-96M11-148L2-112V-96', 2.6, em) + [[-19, -128], [19, -128], [-17, -110], [17, -110]].map(p => bunga5(p[0], p[1], 3.4, em, '#FFF4C8')).join('') + P('M-31-139L-22-143-10-96-18-94Z', em, ' opacity=".75"'); tp = TOPI.saluak(c1, em); }
    else if (b === 'bugis') { bd = badanPria({ k, a: c1, sarung: kain('kotak', terang(c2, .25), em, gelap(c1, .1)), pjg: 88 }); dada = P('M-9-149Q0-143 9-149L8-138Q0-133-8-138Z', gelap(c1, .14)) + G('M0-138V-90', 1.6, em) + [-130, -119, -108, -97].map(y => O(0, y, 2.2, 2.2, em)).join('') + G('M4-120q9 9 18-1', 1.6, em) + G('M-29-90Q0-82 29-90', 3, em); tp = TOPI.recca('#241A1C', em); }
    else if (b === 'betawi') { bd = badanPria({ k, a: c1, jubah: true }); dada = P('M-12-148L-8-18H8L12-148Q0-140-12-148Z', '#FFFBF2') + G('M-12-147L-8-17M12-147L8-17', 3.6, em) + G('M-36-24Q-22-17-9-16M36-24Q22-17 9-16', 3.2, em) + P('M-10-98H10V-90H-10Z', terang(c2, .1)) + [[-22, -118], [22, -118], [-24, -86], [24, -86], [-26, -52], [26, -52]].map(p => bunga5(p[0], p[1], 3.4, em, '#fff')).join('') + sepatu('#3A2620'); tp = TOPI.sorban(terang(c2, .55), em); }
    else if (b === 'bali') { bd = badanPria({ k, a: terang(c1, .02), sarung: kain('prada', gelap(c1, .1), em, terang(em, .3)), pjg: 92 }); dada = P('M-9-149Q0-143 9-149L8-139Q0-134-8-139Z', em) + G('M0-138V-94', 2, em) + P('M-31-98Q0-88 31-98L30-80Q0-70-30-80Z', em) + P('M-9-90H9L6-40 0-32-6-40Z', em, ' stroke="' + gelap(em, .25) + '" stroke-width="1"') + P('M-30-141L-20-145 26-100 28-92Z', em, ' opacity=".85"') + bunga5(-17, -128, 4.6, '#FFFDF4', '#F2B63C'); blk = keris(em); tp = TOPI.udeng(terang(em, .12), gelap(em, .2)); }
    else if (b === 'batak') { const u = pola('ulos', gelap(c1, .2), '#F4E9D8', em); pl = u; bd = badanPria({ k, a: '#2C2630', cln: '#241F28', pjg: 80 }); dada = mel + P('M-2-138h4l2 28-4 7-4-7z', c1) + P('M-8-148L-17-140-5-104 0-122ZM8-148L17-140 5-104 0-122Z', '#3A3340') + P('M-31-141Q-20-149-12-146L-10-66-31-64Z', u.url) + G('M-30-64v7M-24-64v7M-18-65v7M-12-66v7', 1.4, em); tp = rambutPria(r) + TOPI.sortali(c1, em); }
    else { const jas = b === 'gaun' ? '#3A4152' : c1; bd = badanPria({ k, a: jas, cln: gelap(jas, .12), pjg: 78 }); dada = P('M-12-149L0-104 12-149Z', '#FFFDF8') + P('M-10-132L0-104 10-132 8-98H-8Z', terang(c2, b === 'gaun' ? .5 : .35)) + (b === 'gaun' ? P('M-7-145L0-140 7-145 7-135 0-139-7-135Z', '#2A2433') : P('M-2.500-143h5l2.500 26-5 6-5-6z', gelap(c2, .1))) + P('M-9-149L-20-140-15-128-18-124-2-98 0-106-12-146ZM9-149L20-140 15-128 18-124 2-98 0-106 12-146Z', terang(jas, .1)) + bunga5(-19, -120, 5, terang(c2, .25)) + P('M-21-116q-3 6 0 8 4-3 3-8z', '#6F9270') + O(0, -92, 1.6, 1.6, em); tp = o.peci ? TOPI.peci(gelap(jas, .35), em) : ''; }
    const rb = tp && b !== 'batak' ? P('M-32-176Q-36-202-28-206L28-206Q36-202 32-176 29-190 26-194H-26Q-29-190-32-176Z', r) : b === 'batak' ? '' : rambutPria(r);
    return (pl ? pl.def : '') + blk + bd + leher(k) + dada + wajah(k, 0) + rb + tp;
  }
  // ---------- tunggal: anak, bayi, wisuda ----------
  function anak(o) {
    const k = KULIT[o.kulit] || KULIT.terang, c1 = o.c1, c2 = o.c2, em = o.em, L = o.kelamin !== 'P';
    let s;
    if (L) { const pl = pola('kotak', terang(c2, .2), '#FFFFFF', gelap(c2, .2)); s = pl.def + badanPria({ k, a: '#FFFDF8', sarung: pl.url, pjg: 84, spt: '#5A3B2A' }) + P('M-7-149Q0-144 7-149L6-139Q0-135-6-139Z', terang(c1, .3)) + G('M0-139V-104', 1.8, terang(c1, .15)) + [-130, -120, -110].map(y => O(0, y, 1.7, 1.7, em)).join('') + P('M10-128h11v10q-5.500 5-11 0z', '#F3ECDF') + leher(k, 10) + wajah(k, 0) + P('M-32-176Q-36-202-28-206L28-206Q36-202 32-176 29-190 26-194H-26Q-29-190-32-176Z', '#241816') + TOPI.peci(c1, em); }
    else { const kd = o.hijab ? kerudung(terang(c1, .55), 122) : null; s = (kd ? kd.blk : P('M-34-184Q-46-150-36-128-24-130-24-150ZM34-184Q46-150 36-128 24-130 24-150Z', '#3A2622')) + badanWanita({ a: terang(c1, .2), gaun: true, renda: terang(c1, .6) }) + (kd ? '' : leher(k, 12)) + G('M-21-100Q0-92 21-100', 5, terang(c2, .1)) + [[-30, -26], [-10, -20], [12, -22], [32, -28]].map(p => bunga5(p[0], p[1], 4.6, '#FFFDF6')).join('') + wajah(k, 1) + (kd ? kd.dpn : P('M-33-174Q-37-215 0-216 37-215 33-174 30-194 22-198L-22-198Q-30-194-33-174Z', '#3A2622')) + MAHKOTA.bungaKepala(c1, c2) + tangan(-6, -92, k, 5.4) + tangan(6, -92, k, 5.4) + buket(0, -97, c1, c2, .7); }
    return s;
  }
  function wisuda(o) {
    const k = KULIT[o.kulit] || KULIT.terang, em = o.em, c1 = gelap(o.c1, .25), w = o.kelamin === 'P', kd = w && o.hijab ? kerudung(terang(o.c2, .6), 126) : null;
    return (kd ? kd.blk : w ? P('M-34-184Q-44-146-36-122-22-126-24-150ZM34-184Q44-146 36-122 22-126 24-150Z', '#2B1D1B') : '') + sepatu('#241C24') + P('M-31-140Q0-152 31-140L46-14Q0-2-46-14Z', c1) + P('M-31-139Q-50-120-52-86L-34-80-26-110ZM31-139Q50-120 52-86L34-80 26-110Z', gelap(c1, .16)) + G('M0-136V-10', 2, BAY) + (kd ? '' : leher(k)) +
      P('M-20-146L0-84 20-146 12-149 0-108-12-149Z', em) + O(0, -82, 6, 6, em) + O(0, -82, 3, 3, gelap(em, .25)) + wajah(k, w) + (kd ? kd.dpn : w ? P('M-33-174Q-37-215 0-216 37-215 33-174 28-196 0-202-28-196-33-174Z', '#2B1D1B') : rambutPria('#241816')) +
      P('M-26-203Q0-212 26-203V-216H-26Z', c1) + P('M0-240L48-221 0-204-48-221Z', gelap(c1, .1)) + G('M0-221L38-216V-196', 2, em) + O(38, -194, 3, 5, em) + tangan(-42, -80, k) + tangan(42, -80, k) + g(44, -84, P('M-5-14H5V14H-5Z', '#FFF9EC') + P('M-6-3H6V3H-6Z', '#C0392B'), 1, ' ');
  }
  function bayi(o) {
    const k = KULIT[o.kulit] || KULIT.terang, c1 = terang(o.c1, .45), c2 = terang(o.c2, .5), em = o.em, m = '#33222A';
    // bayi tidur di bulan sabit
    return P(sabit(-6, -92, 104, 22, -122, 88), terang(em, .5), ' stroke="' + em + '" stroke-width="1.6"') + bunga5(-74, -92, 7, terang(o.c1, .3)) + bunga5(-66, -72, 5.4, '#FFFDF6') + bunga5(40, -4, 7, terang(o.c2, .2)) + bunga5(54, -12, 5.4, '#FFFDF6') +
      P('M-46-96Q-60-52-24-32 18-18 52-44 60-64 44-82 0-112-46-96Z', c1) + G('M-38-86Q-8-58 40-66M-40-66Q-8-40 34-46', 2, BAY) + P('M-46-96Q-22-80-16-58-28-44-40-46-58-70-46-96Z', c2) + O(-26, -104, 30, 28, k[0]) + P('M-56-104Q-58-138-24-138 8-136 6-102 0-122-24-124-48-122-56-104Z', c2) + O(-24, -140, 6, 6, '#FFFDF6') + G('M-54-108Q-46-122-24-123-2-122 5-106', 2.4, terang(o.c2, .75)) +
      G('M-41-102q4.500 4 9 0M-20-102q4.500 4 9 0', 2, m) + O(-42, -94, 4.6, 3, k[2], ' opacity=".55"') + O(-10, -94, 4.6, 3, k[2], ' opacity=".55"') + G('M-29-90q3 3 6 0', 1.6, '#8A3B3B') + O(-2, -72, 6, 5, k[0]) + bunga5(12, -64, 6, '#FFFDF6') + bunga5(28, -58, 5, terang(em, .2), '#fff');
  }

  // ================= BINGKAI & LATAR (Seri Lukisan) =================
  // Kotak gambar 300 × 340; kaki tokoh di y ≈ 318. Bentuk umum & motif tradisi, digambar sendiri.
  const BINGKAI = {
    lengkung: 'M40 336V152a110 110 0 0 1 220 0V336Z',
    kubah: 'M36 336V176C36 128 92 118 122 78 136 60 146 44 150 22 154 44 164 60 178 78 208 118 264 128 264 176V336Z',
    gunungan: 'M42 336V220C16 184 34 154 60 136 92 112 110 84 128 54 138 38 146 28 150 12 154 28 162 38 172 54 190 84 208 112 240 136 266 154 284 184 258 220V336Z',
    gonjong: 'M46 336V152L22 92C42 122 72 128 95 116 98 90 95 66 84 38 106 74 128 88 150 88 172 88 194 74 216 38 205 66 202 90 205 116 228 128 258 122 278 92L254 152V336Z',
    oval: 'M150 20C222 20 266 92 266 178S222 336 150 336 34 264 34 178 78 20 150 20Z',
    candi: 'M36 336V196H50V160H66V128H84V98H102V70H122V44H178V70H198V98H216V128H234V160H250V196H264V336Z',
    walasuji: 'M38 336V126L150 24 262 126V336Z',
    gigi: 'M40 336V84H260V336Z',
    gorga: 'M40 336V120C40 60 92 34 150 34S260 60 260 120V336Z',
    awan: 'M74 336C30 336 18 290 44 268 14 244 26 196 62 194 56 150 92 122 126 138 142 96 204 98 212 144 250 136 274 172 252 204 286 218 286 262 256 274 276 304 262 336 226 336Z'
  };
  const awanKecil = (x, y, s, f) => g(x, y, O(0, 0, 26, 9, f) + O(-12, -6, 12, 9, f) + O(8, -9, 14, 11, f), s, ' opacity=".85"');
  const burung = (x, y, s, c) => g(x, y, G('M-10 0q5-7 10 0 5-7 10 0', 1.8, c), s);
  const bint = (x, y, r, c) => P('M' + n(x) + ' ' + n(y - r) + 'l' + n(r * .28) + ' ' + n(r * .72) + ' ' + n(r * .72) + ' ' + n(r * .28) + ' ' + n(-r * .72) + ' ' + n(r * .28) + ' ' + n(-r * .28) + ' ' + n(r * .72) + ' ' + n(-r * .28) + ' ' + n(-r * .72) + ' ' + n(-r * .72) + ' ' + n(-r * .28) + ' ' + n(r * .72) + ' ' + n(-r * .28) + 'z', c, ' class="lk-kelip"');
  /** Pemandangan lembut di dalam bingkai. w = {wash, daun, c1, c2, em, bg, malam} */
  function latar(k, w) {
    const h1 = cmp(w.wash, w.daun, .34), h2 = cmp(w.wash, w.daun, .6), jauh = cmp(w.wash, w.c2, .3), pt = w.malam ? 'rgba(255,255,255,.2)' : '#FFFFFF';
    let s = '';
    if (w.malam) s += P(sabit(204, 104, 26, 216, 96, 23), w.em) + [[74, 150, 5], [104, 96, 4], [236, 160, 4], [150, 74, 5], [120, 140, 3], [186, 150, 3]].map(p => bint(p[0], p[1], p[2], w.em)).join('');
    else s += O(k === 'oval' ? 196 : 200, 128, 26, 26, terang(w.em, .45), ' opacity=".55"') + awanKecil(108, 118, .62, pt) + awanKecil(232, 172, .5, pt) + burung(150, 92, .6, gelap(jauh, .3)) + burung(166, 84, .42, gelap(jauh, .3));
    const bukit = P('M0 258Q50 214 104 240T204 224 300 250V340H0Z', h1, ' opacity=".55"') + P('M0 286Q70 252 140 274T300 266V340H0Z', h2, ' opacity=".6"');
    if (k === 'gunungan') s += P('M20 262L96 188 128 220 178 172 280 262Z', jauh, ' opacity=".6"') + g(80, 252, P('M-34 0L-18-20H18L34 0ZM-16-20L0-36 16-20Z', gelap(jauh, .25)) + P('M-24 0H24V18H-24Z', jauh), .9, ' opacity=".7"');
    else if (k === 'gonjong') s += P('M20 262Q80 168 118 214 150 176 196 206 240 176 290 262Z', jauh, ' opacity=".6"');
    else if (k === 'candi') s += [[72, 262, .9], [232, 262, .8]].map(p => g(p[0], p[1], [0, 1, 2, 3, 4].map(i => P('M' + (-24 + i * 4) + ' ' + (-i * 14) + 'H' + (24 - i * 4) + 'L' + (16 - i * 3.2) + ' ' + (-10 - i * 14) + 'H' + (-16 + i * 3.2) + 'Z', gelap(jauh, .22))).join(''), p[2], ' opacity=".6"')).join('');
    else if (k === 'walasuji') s += P('M0 240H300V340H0Z', cmp(w.wash, '#5AA9C9', .4), ' opacity=".6"') + g(88, 238, P('M-34-2Q0 12 38-8L28 6H-24Z', '#7B4A2E') + G('M-8-2V-46M12-4V-42', 1.6, '#7B4A2E') + P('M-6-44Q18-26 10-6H-6ZM14-40Q32-26 28-8H14ZM-10-40Q-30-22-26-6H-10Z', '#FFFDF6'), .82, ' opacity=".9"');
    else if (k === 'gorga') s += P('M10 250L78 176 116 214 168 160 226 214 258 190 300 250Z', jauh, ' opacity=".65"') + P('M0 246H300V290H0Z', cmp(w.wash, '#5A8FC0', .45), ' opacity=".6"') + G('M70 258h34M170 266h44M110 276h30', 1.6, 'rgba(255,255,255,.7)');
    else if (k === 'awan') s += G('M70 262a80 80 0 0 1 160 0', 9, '#F7A8B8', ' opacity=".6"') + G('M79 262a71 71 0 0 1 142 0', 9, '#FBDD8C', ' opacity=".6"') + G('M88 262a62 62 0 0 1 124 0', 9, '#A7DCC0', ' opacity=".6"') + awanKecil(76, 262, 1.1, pt) + awanKecil(228, 262, 1.1, pt);
    else if (k === 'kubah') s += g(150, 262, P('M-62 0V-34H62V0ZM-34-34Q0-84 34-34Z', w.malam ? '#2E4378' : jauh) + P('M-2-74H2V-60H-2Z', w.em) + P('M-84 0V-62H-74V0ZM-86-62L-79-78-72-62ZM74 0V-62H84V0ZM72-62L79-78 86-62Z', w.malam ? '#2E4378' : jauh), 1, ' opacity=".7"');
    return s + bukit;
  }
  /** Hiasan tepi khusus tiap bingkai (di luar garis). */
  function hias(k, w) {
    const em = w.em;
    if (k === 'gigi') { let s = P('M26 74L56 44H244L274 74Z', w.c1) + P('M30 74H270V84H30Z', em); for (let x = 33; x < 268; x += 13) s += P('M' + x + ' 84h12l-6 14z', x % 2 ? em : terang(w.c2, .1)); return s + P('M40 98H48V336H40ZM252 98H260V336H252Z', terang(w.c2, .15)); }
    if (k === 'walasuji') { const pl = pola('songket', terang(em, .55), em, w.c1); return pl.def + '<path d="M38 336V126L150 24 262 126V336" fill="none" stroke="' + pl.url + '" stroke-width="13"/>'; }
    if (k === 'gorga') { const pl = pola('ulos', gelap(w.c1, .12), '#FFF3E2', em); return pl.def + '<path d="M40 336V120C40 60 92 34 150 34S260 60 260 120V336" fill="none" stroke="' + pl.url + '" stroke-width="14"/>'; }
    if (k === 'gonjong') return [[22, 92], [84, 38], [216, 38], [278, 92]].map(p => O(p[0], p[1] - 3, 3.4, 3.4, em)).join('') + G('M58 152H242', 2, em) + [70, 90, 110, 130, 150, 170, 190, 210, 230].map(x => P('M' + (x - 5) + ' 152h10l-5 9z', em)).join('');
    if (k === 'candi') return P('M122 44L136 26 150 10 164 26 178 44Z', em) + [[50, 196], [66, 160], [84, 128], [102, 98], [122, 70]].map(p => P('M' + (p[0] - 12) + ' ' + p[1] + 'q-3-12 6-16 1 8 6 16z', em) + P('M' + (300 - p[0] + 12) + ' ' + p[1] + 'q3-12-6-16-1 8-6 16z', em)).join('');
    if (k === 'gunungan') return bunga5(150, 8, 7, em, '#fff') + bunga5(38, 178, 5.4, em, '#fff') + bunga5(262, 178, 5.4, em, '#fff');
    if (k === 'kubah') return G('M150 20V6', 2, em) + P(sabit(150, -2, 8, 154, -5, 7), em);
    if (k === 'mega') return '';
    return '';
  }
  // awan mega mendung (motif pesisir Cirebon) untuk sisi bingkai Priangan
  const mega = (x, y, s, w, balik) => '<g transform="translate(' + x + ' ' + y + ') scale(' + (balik ? -s : s) + ' ' + s + ')">' + [0, 1, 2, 3].map(i => P('M' + (-58 + i * 9) + ' 0Q' + (-60 + i * 10) + ' ' + (-20 + i * 4) + ' ' + (-38 + i * 7) + ' ' + (-20 + i * 4) + ' ' + (-34 + i * 7) + ' ' + (-42 + i * 7) + ' ' + (-8 + i * 2) + ' ' + (-36 + i * 6) + ' ' + (8) + ' ' + (-52 + i * 8) + ' ' + (28 - i * 5) + ' ' + (-30 + i * 6) + ' ' + (54 - i * 9) + ' ' + (-24 + i * 5) + ' ' + (52 - i * 8) + ' 0Z', [w.c1, terang(w.c1, .3), terang(w.c1, .55), terang(w.c1, .8)][i])).join('') + '</g>';
  /**
   * Adegan sampul: bingkai + pemandangan + tokoh/monogram.
   * o = { bingkai, jenis:'pasangan'|'bayi'|'anak'|'wisuda'|'pria'|'wanita'|'mono', mono:'RD', w:{...}, kr:{busana,hijab,…}, mega:true }
   */
  function adegan(o) {
    const d = BINGKAI[o.bingkai] || BINGKAI.lengkung, w = o.w, id = 'lk' + (++uid), dalam = 'transform="translate(150 336) scale(.945 .955) translate(-150 -336)"';
    let tk = '';
    if (o.jenis === 'pasangan') tk = '<g class="lk-napas"><g transform="translate(150 318) scale(.9)">' + K.pasangan(o.kr) + '</g></g>';
    else if (o.jenis === 'bayi') tk = '<g class="lk-napas"><g transform="translate(146 292) scale(.86)">' + K.tunggal('bayi', o.kr) + '</g></g>';
    else if (o.jenis && o.jenis !== 'mono') tk = '<g class="lk-napas"><g transform="translate(150 318) scale(.94)">' + K.tunggal(o.jenis, o.kr) + '</g></g>';
    else if (o.mono) tk = O(150, 206, 62, 62, w.malam ? 'rgba(20,30,60,.5)' : 'rgba(255,255,255,.72)', ' stroke="' + w.em + '" stroke-width="2"') + '<circle cx="150" cy="206" r="55" fill="none" stroke="' + w.em + '" stroke-width="1" stroke-dasharray="2 4"/>';
    return '<svg class="lk-adegan" viewBox="0 0 300 340" aria-hidden="true"><defs><linearGradient id="' + id + 'g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="' + w.wash + '"/><stop offset="1" stop-color="' + (w.malam ? cmp(w.wash, '#FFFFFF', .12) : terang(w.wash, .55)) + '"/></linearGradient><clipPath id="' + id + 'c"><path d="' + d + '"/></clipPath></defs>' +
      (o.mega ? mega(48, 226, .9, w) + mega(252, 246, .9, w, true) : '') + '<path d="' + d + '" fill="url(#' + id + 'g)"/>' + (o.foto ? '' : '<g clip-path="url(#' + id + 'c)">' + latar(o.bingkai, w) + '</g>') +
      '<path d="' + d + '" fill="none" stroke="' + w.em + '" stroke-width="3.4" stroke-linejoin="round"/>' + (['walasuji', 'gorga', 'gigi'].indexOf(o.bingkai) > -1 ? '' : '<path d="' + d + '" ' + dalam + ' fill="none" stroke="' + w.em + '" stroke-width="1.2" opacity=".75"/>') + hias(o.bingkai, w) + (o.foto ? '' : tk) + '</svg>';
  }
  /** Pemisah kecil: tangkai daun + bunga (viewBox 0 0 200 30). */
  const pemisah = w => '<svg class="lk-pm" viewBox="0 0 200 30" aria-hidden="true">' + G('M8 16Q46 8 78 15M192 16Q154 8 122 15', 1.4, w.em) + [22, 38, 54, 68].map((x, i) => P('M' + x + ' 14q3-9 12-9-1 9-12 9zM' + x + ' 14q3 9 12 8-2-8-12-8z', cmp(w.daun, '#FFFFFF', i % 2 ? .25 : .05)) + P('M' + (200 - x) + ' 14q-3-9-12-9 1 9 12 9zM' + (200 - x) + ' 14q-3 9-12 8 2-8 12-8z', cmp(w.daun, '#FFFFFF', i % 2 ? .25 : .05))).join('') + bunga5(100, 15, 10.5, w.c1, w.em) + bunga5(85, 17, 6, w.c2, '#FFF6D2') + bunga5(115, 17, 6, w.c2, '#FFF6D2') + '</svg>';
  const topeng = k => 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 300 340" preserveAspectRatio="none"><path d="' + (BINGKAI[k] || BINGKAI.lengkung) + '"/></svg>') + '")';

  function norma(o) { o = Object.assign({ busana: 'modern', kulit: 'terang', c1: '#8E2F45', c2: '#5F7FA8', em: '#D9A93F' }, o || {}); if (!BUSANA[o.busana]) o.busana = 'modern'; if (o.hijab == null) o.hijab = BUSANA[o.busana].hijab !== false; if (o.peci == null) o.peci = o.busana === 'modern' && o.hijab; return o; }
  const svg = (vb, isi, cls) => '<svg class="' + (cls || 'kr-svg') + '" viewBox="' + vb + '" aria-hidden="true">' + isi + '</svg>';
  const K = {
    BUSANA: BUSANA, KULIT: Object.keys(KULIT),
    /** Pasangan berdiri berdampingan; lebar ± 190, tinggi ± 255, kaki di y=0. */
    pasangan: function (o) { o = norma(o); const pr = pria(Object.assign({}, o, { kulit: o.kulitPria || o.kulit })); return O(0, 0, 88, 7, 'rgba(60,30,40,.14)') + (o.busana === 'minang' || o.busana === 'bali' ? g(-44, 0, pr) + g(46, 0, wanita(o), .96) : g(-38, 0, pr) + g(39, 0, wanita(o), .96)); },
    tunggal: function (jenis, o) { o = norma(o); if (o.jenisHijab) o.hijab = true; return (jenis === 'bayi' ? '' : O(0, 0, 46, 6, 'rgba(60,30,40,.14)')) + (jenis === 'bayi' ? bayi(o) : jenis === 'wisuda' ? wisuda(o) : jenis === 'pria' ? pria(o) : jenis === 'wanita' ? wanita(o) : anak(o)); },
    /** Kepala & bahu untuk bingkai foto bundar bila foto belum diisi. */
    avatar: function (siapa, o) { o = norma(o); o.tanpaBuket = true; const isi = siapa === 'bayi' ? g(24, -84, bayi(o), 1.05) : siapa === 'anak' ? anak(o) : siapa === 'wisuda' ? wisuda(o) : siapa === 'pria' ? pria(o) : wanita(o); return svg('-66 -258 132 132', isi, 'kr-avatar'); },
    adegan: adegan, pemisah: pemisah, topeng: topeng, BINGKAI: BINGKAI, terang: terang, svg: svg
  };
  if (typeof window !== 'undefined') window.TSDKarakter = K;
  if (typeof module !== 'undefined') module.exports = K;
})();
