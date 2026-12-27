/**
 * ruang.js — alat gambar berkedalaman (v3.3): balok tiga sisi, silinder, podium, pita, anyaman, logam, dan bayangan lembut.
 * Dipakai kado33.js, kejut33.js, dan alat pembuat gambar depan. Semua gambar buatan sendiri, dibuat dari kode.
 */
window.TSDRuang = (function () {
  'use strict';
  const L = window.TSDFlora, K = window.TSDCeria, Z = window.TSDKreasi; if (!L || !K || !Z) return null;
  const { F, cmp, terang, pekat, lum, P, G, C, O, R, di, acak, lg, rg } = L, { STK, kain, tepi, tinta, bint, kelopak, X, PUTIH, HATI, AWAN } = K;
  let uid = 0; const id = () => 'rg' + (++uid).toString(36);

  /** Logam: [gelap, dasar, terang, kilau] dari warna logam palet. */
  const logam = g => [pekat(g, .42), pekat(g, .1), terang(g, .28), terang(g, .72)];
  const lgm = (g, a) => { const q = logam(g); return a ? lg([[q[2], 0], [q[3], .22], [q[1], .48], [q[0], .74], [q[2], 1]], 0, 0, 0, 1) : lg([[q[0], 0], [q[2], .22], [q[3], .4], [q[1], .62], [q[0], .86], [q[2], 1]], 0, 0, 1, 0); };
  const bayang = (x, y, a, b, o) => O(x, y, a, b, rg([['#170A26', 0, o || .34], ['#170A26', .55, (o || .34) * .55], ['#170A26', 1, 0]], .5, .5, .5), X);
  const pendar = (x, y, r, c, o) => C(x, y, r, rg([[c, 0, o || .8], [c, .5, (o || .8) * .4], [c, 1, 0]], .5, .5, .5), X);

  /** Balok miring. x tengah alas depan, y alas; w lebar, h tinggi, d dalam, c warna. o: {isi motif depan, sisi, atas, buka (tanpa sisi atas), pita [warna, lebar], r} */
  function balok(x, y, w, h, d, c, o) {
    o = o || {}; const dx = d * .5, dy = d * .3, a = x - w / 2 - dx / 2, b = a + w, t = y - h, pw = o.pita && o.pita[1] || 0, pc = o.pita && o.pita[0], xm = a + w / 2;
    const depan = R(a, t, w, h, o.r || 0, o.isi || lg([[terang(c, .1), 0], [c, .55], [pekat(c, .1), 1]], 0, 0, 0, 1)) + (o.isi ? R(a, t, w, h, o.r || 0, lg([['#FFFFFF', 0, .16], ['#FFFFFF', .4, 0], ['#000000', 1, .16]], 0, 0, 0, 1), X) : '');
    const sisi = P('M' + F(b) + ' ' + F(t) + 'L' + F(b + dx) + ' ' + F(t - dy) + 'V' + F(y - dy) + 'L' + F(b) + ' ' + F(y) + 'Z', o.sisi || pekat(c, .24)) + (o.isi && o.sisi ? P('M' + F(b) + ' ' + F(t) + 'L' + F(b + dx) + ' ' + F(t - dy) + 'V' + F(y - dy) + 'L' + F(b) + ' ' + F(y) + 'Z', '#1B0F2A', X + ' opacity=".28"') : '');
    const jj = 'M' + F(a) + ' ' + F(t) + 'L' + F(a + dx) + ' ' + F(t - dy) + 'H' + F(b + dx) + 'L' + F(b) + ' ' + F(t) + 'Z', atas = o.buka ? '' : P(jj, o.atas || terang(c, .26)) + (o.atas && o.isi ? P(jj, '#FFFFFF', X + ' opacity=".2"') : '');
    const pt = pc ? R(xm - pw / 2, t, pw, h, 0, lg([[pekat(pc, .14), 0], [terang(pc, .22), .35], [pc, .7], [pekat(pc, .2), 1]], 0, 0, 1, 0)) + P('M' + F(b + dx * .5 - pw * .16) + ' ' + F(t - dy * .5 + pw * .1) + 'l' + F(pw * .32) + ' ' + F(-pw * .2) + 'V' + F(y - dy * .5 - pw * .1) + 'l' + F(-pw * .32) + ' ' + F(pw * .2) + 'Z', pekat(pc, .3)) + (o.buka ? '' : P('M' + F(xm - pw / 2) + ' ' + F(t) + 'L' + F(xm - pw / 2 + dx) + ' ' + F(t - dy) + 'h' + F(pw) + 'L' + F(xm + pw / 2) + ' ' + F(t) + 'Z', terang(pc, .3)) + P('M' + F(a + dx * .5 - 3) + ' ' + F(t - dy * .5 + pw * .14) + 'l6 ' + F(-pw * .28) + 'H' + F(b + dx * .5 + 3) + 'l-6 ' + F(pw * .28) + 'Z', terang(pc, .16))) : '';
    return { depan: depan, sisi: sisi, atas: atas, pita: pt, semua: sisi + depan + atas + pt, a: a, b: b, t: t, dx: dx, dy: dy, xm: xm, dalam: P(jj, lg([[pekat(c, .62), 0], [pekat(c, .42), 1]], 0, 0, 0, 1)) + P('M' + F(a) + ' ' + F(t) + 'L' + F(a + dx) + ' ' + F(t - dy) + 'v' + F(Math.min(h, dy * 1.2)) + 'L' + F(a) + ' ' + F(t + 2) + 'Z', pekat(c, .5), X) };
  }
  /** Silinder: x tengah, y alas, r jari-jari, h tinggi. */
  function silinder(x, y, r, h, c, o) {
    o = o || {}; const e = r * (o.e || .26), t = y - h, bd = 'M' + F(x - r) + ' ' + F(t) + 'V' + F(y) + 'A' + F(r) + ' ' + F(e) + ' 0 0 0 ' + F(x + r) + ' ' + F(y) + 'V' + F(t) + 'A' + F(r) + ' ' + F(e) + ' 0 0 1 ' + F(x - r) + ' ' + F(t) + 'Z', bay = lg([['#000000', 0, .26], ['#FFFFFF', .28, .26], ['#FFFFFF', .42, .04], ['#000000', 1, .34]], 0, 0, 1, 0);
    return { badan: P(bd, o.isi || c) + P(bd, bay, X), atas: O(x, t, r, e, o.atas || lg([[terang(c, .46), 0], [terang(c, .14), 1]], 0, 0, 0, 1)), dalam: O(x, t, r, e, pekat(c, .5)) + O(x, t + e * .3, r * .9, e * .78, pekat(c, .64), X), t: t, e: e };
  }
  const podium = (x, y, r, h, c) => { const s = silinder(x, y, r, h, c, { e: .2 }); return bayang(x, y + r * .12, r * 1.24, r * .3, .3) + s.badan + s.atas; };

  /** Simpul pita bervolume, tengah di x,y. */
  function simpul(x, y, s, c, o) {
    o = o || {}; const a = pekat(c, .3), b = terang(c, .3), u = o.isi || lg([[b, 0], [c, .5], [a, 1]], 0, 0, 0, 1), sayap = q => '<g transform="scale(' + q + ' 1)">' + P('M4 2C16 24 32 34 50 38L40 47 45 60C22 52 6 34 0 10Z', o.isi || lg([[c, 0], [pekat(c, .18), 1]], 0, 0, 0, 1)) + P('M2 0C10-32 52-52 66-32 78-12 54 14 2 6Z', u) + P('M10-1C22-18 44-28 52-20 57-11 36 2 10 3Z', a, X + ' opacity=".7"') + G('M16-20Q36-38 54-32', 3, PUTIH, ' opacity=".5" stroke-linecap="round"') + '</g>';
    return di(x, y, sayap(-1) + sayap(1) + R(-11, -13, 22, 25, 9, lg([[terang(c, .4), 0], [c, .5], [a, 1]], 0, 0, 0, 1)) + G('M-4-8V5', 2.6, PUTIH, ' opacity=".5"'), s, o.a);
  }
  /** Anyaman bambu atau rotan. */
  function anyam(c, u) { const i = id(), a = terang(c, .22), b = pekat(c, .2), w = u || 16; return { d: '<defs><pattern id="' + i + '" width="' + w * 2 + '" height="' + w + '" patternUnits="userSpaceOnUse">' + R(0, 0, w * 2, w, 0, pekat(c, .42), X) + [[0, 0, 0], [w, w / 2, 0], [-w, w / 2, 0]].map(p => R(p[0] + .7, p[1] + .7, w * 1.2, w / 2 - 1.4, 2, a, X) + R(p[0] + .7, p[1] + w * .26, w * 1.2, w * .18, 2, b, X + ' opacity=".55"')).join('') + [[w * 1.2, 0], [w * .2, w / 2]].map(p => R(p[0] + .7, p[1] + .7, w * .74, w / 2 - 1.4, 2, c, X)).join('') + '</pattern></defs>', u: 'url(#' + i + ')' }; }
  /** Papan kayu dengan serat. */
  const kayu = (x, y, w, h, c, r) => R(x, y, w, h, r || 0, lg([[terang(c, .16), 0], [c, .5], [pekat(c, .16), 1]], 0, 0, 0, 1)) + G([.22, .5, .78].map((k, i) => 'M' + F(x + 5) + ' ' + F(y + h * k) + 'q' + F(w * .25) + ' ' + (i % 2 ? -3 : 3) + ' ' + F(w * .5) + ' 0t' + F(w * .42) + ' 0').join(''), 1.1, pekat(c, .34), ' opacity=".5"');
  const paku = (l, g) => l.map(p => C(p[0], p[1], p[2] || 3.2, logam(g)[1], X) + C(p[0] - .8, p[1] - .9, (p[2] || 3.2) * .45, logam(g)[3], X)).join('');
  /** Bokeh untuk latar foto produk. */
  const bokeh = (m, w, x0, x1, y0, y1, b, r) => { const q = acak(b || 3); let s = ''; for (let i = 0; i < m; i++) s += C(x0 + q() * (x1 - x0), y0 + q() * (y1 - y0), (r || 10) * (.5 + q()), w[i % w.length], X + ' opacity="' + F(.16 + q() * .3) + '"'); return s; };
  const daunSalju = null;

  // ================================================================ LATAR (menutup 320 × 420, mulai y = -40)
  const penuh = c => R(-4, -44, 328, 470, 0, c, X);
  const mal = n => lum(n.s[2]) < .2;
  /** Studio produk: dinding, lengkung, lingkar cahaya, lantai. o: {dinding, lantai, lengkung, garis y lantai} */
  function studio(n, o) {
    o = o || {}; const g = mal(n), y = o.y || 262, w = o.dinding || (g ? n.s[1] : n.s[0]), l = o.lantai || (g ? cmp(n.s[0], '#000000', .15) : terang(n.f[2], .28));
    return penuh(lg([[terang(w, g ? .02 : .3), 0], [w, 1]], 0, 0, 0, 1)) + (o.lengkung === 0 ? '' : P('M' + (o.lx || 52) + ' ' + y + 'V120A' + (160 - (o.lx || 52)) + ' ' + (160 - (o.lx || 52)) + ' 0 0 1 ' + (320 - (o.lx || 52)) + ' 120V' + y + 'Z', o.lengkung || (g ? terang(n.s[1], .09) : terang(n.f[1] === PUTIH ? n.f[0] : n.f[1], .56)), X)) + pendar(160, 150, 170, g ? n.g : '#FFFFFF', g ? .3 : .75) +
      R(-4, y, 328, 200, 0, lg([[l, 0], [pekat(l, g ? .3 : .1), 1]], 0, 0, 0, 1), X) + R(-4, y, 328, 5, 0, '#000000', X + ' opacity=".07"');
  }
  const pancar = (n, a, b, y) => penuh(lg([[a, 0], [b || a, 1]], 0, 0, 0, 1)) + Z.sinar(160, y || 190, PUTIH, 18, mal(n) ? .07 : .3);
  const lantai = (y, c) => R(-4, y, 328, 200, 0, lg([[c, 0], [pekat(c, .16), 1]], 0, 0, 0, 1), X) + R(-4, y, 328, 4, 0, '#000000', X + ' opacity=".09"');
  return { logam, lgm, bayang, pendar, balok, silinder, podium, simpul, anyam, kayu, paku, bokeh, penuh, mal, studio, pancar, lantai, id };
})();
