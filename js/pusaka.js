/**
 * pusaka.js — Gambar orisinal Seri Pusaka Nusantara (v2.7), seluruhnya dibuat dari kode.
 *  - rumah()  : 8 sketsa bangunan bergaya krayon (goresan & arsiran dihitung, bukan gambar tempel)
 *  - ubin()   : 8 motif kain sebagai ubin SVG; tumpal() pinggiran; lambang() lambang tengah
 * Warna diambil dari varian.n di shared/data.js: sketsa [dinding, garis, atap], kain [dasar, garis, aksen].
 */
window.TSDPusaka = (function () {
  'use strict';
  const RUMAH = ['gadang', 'joglo', 'gapura', 'tongkonan', 'bolon', 'kebaya', 'limas', 'menara'];
  const KAIN = ['truntum', 'megamendung', 'sidomukti', 'songket', 'sumba', 'dayak', 'tapis', 'papua'];
  const hex = h => [1, 3, 5].map(i => parseInt(h.substr(i, 2), 16));
  /** Campur dua warna: t = 0 → a, t = 1 → b. */
  function campur(a, b, t) { const x = hex(a), y = hex(b); return '#' + x.map((v, i) => Math.round(v + (y[i] - v) * t).toString(16).padStart(2, '0')).join(''); }
  const uri = svg => "url('data:image/svg+xml," + encodeURIComponent(svg).replace(/'/g, '%27').replace(/\(/g, '%28').replace(/\)/g, '%29') + "')";
  const F = n => Math.round(n * 10) / 10;

  // ---------------------------------------------------------------- Pensil krayon
  /** halus = jarak arsir; makin besar makin ringan (dipakai kartu kecil). */
  function Krayon(benih, halus) {
    let s = benih * 7919 + 11, u = 0, out = '';
    const rnd = () => (s = (s * 16807) % 2147483647) / 2147483647, j = a => (rnd() - .5) * a;
    const tunda = n => '--d:' + (Math.min(u += (n || 1), 90) * .026).toFixed(2) + 's';
    function jalur(p, tutup, goyang) {
      const q = tutup ? p.concat([p[0]]) : p; let d = 'M' + F(q[0][0] + j(goyang)) + ' ' + F(q[0][1] + j(goyang));
      for (let i = 1; i < q.length; i++) {
        const a = q[i - 1], b = q[i], pj = Math.hypot(b[0] - a[0], b[1] - a[1]), g = Math.min(goyang * 1.5, pj * .06);
        if (pj < 9) d += 'L' + F(b[0] + j(goyang * .5)) + ' ' + F(b[1] + j(goyang * .5));
        else d += 'Q' + F((a[0] + b[0]) / 2 + j(g * 2)) + ' ' + F((a[1] + b[1]) / 2 + j(g * 2)) + ' ' + F(b[0] + j(goyang)) + ' ' + F(b[1] + j(goyang));
      }
      return d;
    }
    const K = {
      rnd, get svg() { return out; }, mentah: x => { out += x; return K; },
      garis: function (p, o) {
        o = o || {}; const w = o.w || 2.1, g = o.g === undefined ? 1.5 : o.g, st = o.c ? 'stroke:' + o.c + ';' : '';
        out += '<path class="pk-g" pathLength="1" style="' + st + tunda() + '" stroke-width="' + w + '" d="' + jalur(p, o.tutup, g) + '"/>';
        if (!o.tunggal && halus < 6) out += '<path class="pk-g pk-g2" pathLength="1" style="' + st + tunda(.3) + '" stroke-width="' + F(w * .6) + '" d="' + jalur(p, o.tutup, g * 1.7) + '"/>';
        return K;
      },
      /** Arsir poligon: garis miring dipotong tepat di tepi bentuk. */
      isi: function (p, warna, o) {
        o = o || {}; const a = (o.sudut === undefined ? -38 : o.sudut) * Math.PI / 180, ca = Math.cos(a), sa = Math.sin(a), jr = (o.jarak || halus) + 0;
        const r = p.map(q => [q[0] * ca + q[1] * sa, -q[0] * sa + q[1] * ca]);
        let y0 = Infinity, y1 = -Infinity; r.forEach(q => { y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
        let d = '', balik = 0;
        for (let y = y0 + jr * .45; y < y1; y += jr) {
          const x = []; r.forEach((q, i) => { const n = r[(i + 1) % r.length]; if ((q[1] <= y) !== (n[1] <= y)) x.push(q[0] + (y - q[1]) / (n[1] - q[1]) * (n[0] - q[0])); });
          x.sort((m, n) => m - n);
          for (let i = 0; i + 1 < x.length; i += 2) {
            let A = x[i] + 1.2 + j(1.4), B = x[i + 1] - 1.2 + j(1.4); if (B - A < .8) continue; if (balik ^= 1) { const t = A; A = B; B = t; }
            const yb = y + j(jr * .45); d += 'M' + F(A * ca - y * sa) + ' ' + F(A * sa + y * ca) + 'L' + F(B * ca - yb * sa) + ' ' + F(B * sa + yb * ca);
          }
        }
        out += '<path class="pk-f' + (o.kelas ? ' ' + o.kelas : '') + '" style="--w:' + warna + ';' + tunda(.2) + '" d="M' + p.map(q => F(q[0]) + ' ' + F(q[1])).join('L') + 'Z"/>' +
          (d ? '<path class="pk-h' + (o.kelas ? ' ' + o.kelas : '') + '" pathLength="1" style="--w:' + (o.arsir || warna) + ';' + tunda() + '" stroke-width="' + F(jr * (o.tebal || .92)) + '" d="' + d + '"/>' : '');
        return K;
      },
      bentuk: function (p, warna, o) { o = o || {}; K.isi(p, warna, o); return o.tanpaGaris ? K : K.garis(p, { tutup: true, w: o.w || 2.1, c: o.c }); },
      jendela: function (x, y, w, h, warna) { const p = kotak(x, y, w, h); K.isi(p, warna || '#4A3428', { sudut: 90, jarak: Math.max(halus, 4) }); out += '<path class="pk-lampu" d="M' + p.map(q => q.join(' ')).join('L') + 'Z"/>'; K.garis(p, { tutup: true, w: 1.8 }); K.garis([[x + w / 2, y], [x + w / 2, y + h]], { w: 1.3, tunggal: true }); return K; }
    };
    return K;
  }
  const kotak = (x, y, w, h) => [[x, y], [x + w, y], [x + w, y + h], [x, y + h]];
  const cermin = p => p.map(q => [400 - q[0], q[1]]).reverse();
  /** Titik-titik kurva kuadrat p0 → p1 dengan kendali c. */
  const busur = (p0, c, p1, n) => { const o = []; n = n || 12; for (let i = 0; i <= n; i++) { const t = i / n, k = 1 - t; o.push([k * k * p0[0] + 2 * k * t * c[0] + t * t * p1[0], k * k * p0[1] + 2 * k * t * c[1] + t * t * p1[1]]); } return o; };
  const lingkar = (x, y, r, a0, a1, n) => { const o = []; n = n || 18; for (let i = 0; i <= n; i++) { const t = (a0 + (a1 - a0) * i / n) * Math.PI / 180; o.push([x + r * Math.cos(t), y + r * Math.sin(t)]); } return o; };
  const zigzag = (x0, x1, y, h, l) => { const o = []; let x = x0, k = 0; while (x <= x1 + .1) { o.push([x, y + (k++ % 2 ? h : 0)]); x += l / 2; } return o; };

  // ---------------------------------------------------------------- Delapan bangunan (bidang 400 × 320, tanah di y = 268, pintu di x = 200)
  const GAMBAR = {
    gadang: function (K, w) {
      const L = campur(w.atap, w.garis, .28);
      [[34, 74, 58], [84, 50, 96]].forEach((v, i) => {          // gonjong berlapis: luar lalu dalam
        const kiri = busur([v[0], v[1]], [v[0] + 26, 128], [200, 138], 14), kanan = cermin(kiri);
        K.bentuk(kiri.concat(kanan.slice(1), [[400 - v[2], 176], [v[2], 176]]), i ? w.atap : L, { sudut: 78 });
      });
      [[34, 74], [84, 50], [316, 50], [366, 74]].forEach(p => K.garis([[p[0], p[1]], [p[0] + (p[0] < 200 ? -3 : 3), p[1] - 16]], { w: 2.4 }));
      K.bentuk([[70, 176], [330, 176], [312, 232], [88, 232]], w.dinding, { sudut: 88 });
      K.garis(zigzag(76, 324, 183, 7, 13), { w: 1.5, c: w.aksen, tunggal: true }); K.garis([[82, 222], [318, 222]], { w: 1.6, c: w.aksen });
      [100, 134, 242, 276].forEach(x => K.jendela(x, 194, 23, 24));
      [96, 128, 160, 240, 272, 304].forEach(x => K.bentuk(kotak(x - 4, 232, 8, 34), w.kayu, { sudut: 90 }));
      const pk = busur([156, 112], [168, 152], [200, 156], 8);   // atap serambi bergonjong kecil
      K.bentuk(pk.concat(cermin(pk).slice(1), [[232, 178], [168, 178]]), w.atap, { sudut: 78 });
      K.garis([[156, 112], [153, 100]], { w: 2.2 }); K.garis([[244, 112], [247, 100]], { w: 2.2 });
      K.bentuk(kotak(176, 178, 48, 54), campur(w.dinding, '#FFFFFF', .25), { sudut: 90 });
      pintu(K, w, 186, 188, 28, 44); tangga(K, w, 200, 232, 268, 30, 44);
    },
    joglo: function (K, w) {
      K.bentuk(kotak(74, 176, 252, 74), campur(w.dinding, '#FFFFFF', .2), { sudut: 90 });
      [[92, 192], [132, 192], [244, 192], [284, 192]].forEach(p => K.jendela(p[0], p[1], 24, 34));
      K.bentuk(kotak(170, 182, 60, 68), w.kayu, { sudut: 90 }); K.garis(zigzag(172, 228, 184, 6, 9), { w: 1.4, c: w.aksen, tunggal: true }); pintu(K, w, 184, 196, 32, 54);
      K.bentuk([[112, 130], [288, 130], [362, 178], [38, 178]], w.atap, { sudut: 62 }); [[150, 131, 112, 176], [200, 131, 200, 176], [250, 131, 288, 176]].forEach(l => K.garis([[l[0], l[1]], [l[2], l[3]]], { w: 1.2, tunggal: true }));
      K.bentuk([[152, 66], [248, 66], [288, 130], [112, 130]], campur(w.atap, w.garis, .18), { sudut: 74 });
      K.garis([[146, 66], [254, 66]], { w: 4 }); K.bentuk([[146, 66], [140, 52], [156, 62]], w.aksen); K.bentuk([[254, 66], [260, 52], [244, 62]], w.aksen); K.bentuk([[192, 64], [200, 46], [208, 64]], w.aksen);
      [56, 104, 296, 344].forEach(x => { K.bentuk(kotak(x - 4, 178, 8, 74), w.kayu, { sudut: 90 }); K.garis([[x - 13, 180], [x, 192], [x + 13, 180]], { w: 1.6 }); });
      K.bentuk(kotak(36, 250, 328, 9), campur(w.dinding, w.garis, .25), { sudut: 0 }); K.bentuk(kotak(140, 259, 120, 9), campur(w.dinding, w.garis, .12), { sudut: 0 });
    },
    gapura: function (K, w) {
      // Pelinggih kecil di kejauhan, tampak lewat celah gapura
      [[200, 150, 34], [200, 168, 42], [200, 188, 50]].forEach(a => K.bentuk([[a[0], a[1] - 20], [a[0] + a[2] / 2, a[1]], [a[0] - a[2] / 2, a[1]]], w.atap, { sudut: 70, w: 1.4 }));
      K.bentuk(kotak(184, 188, 32, 40), campur(w.dinding, '#FFFFFF', .3), { sudut: 90, w: 1.4 });
      K.bentuk([[186, 228], [214, 228], [238, 268], [162, 268]], campur(w.dinding, '#FFFFFF', .45), { sudut: 0, w: 1.4 });
      const s = [[172, 268], [172, 74], [166, 56], [158, 74], [158, 96], [144, 96], [140, 84], [134, 96], [134, 126], [118, 126], [113, 112], [107, 126], [107, 158], [92, 158], [87, 145], [81, 158], [81, 192], [66, 192], [66, 214], [56, 214], [56, 268]];
      [s, cermin(s)].forEach((p, sisi) => {
        const X = x => sisi ? 400 - x : x;
        K.bentuk(p, w.dinding, { sudut: sisi ? 40 : -40 });
        [[96, 158, 172], [126, 134, 172], [158, 107, 172], [192, 81, 172], [214, 66, 172], [240, 56, 172]].forEach(b => K.garis([[X(b[1]), b[0]], [X(b[2]), b[0]]], { w: 1.9 }));
        [[152, 110], [140, 142], [128, 174], [104, 203], [148, 203], [90, 228], [146, 228]].forEach(c => K.bentuk([[X(c[0]), c[1] - 8], [X(c[0] + 9), c[1]], [X(c[0]), c[1] + 8], [X(c[0] - 9), c[1]]], w.aksen, { w: 1.4, sudut: 20 }));
        const tx = X(34); K.garis([[tx, 268], [tx, 176]], { w: 2.4 }); K.bentuk(busur([tx - 24, 188], [tx, 150], [tx + 24, 188], 10), w.atap, { sudut: 90 }); K.garis(zigzag(tx - 24, tx + 24, 188, 6, 8), { w: 1.6, c: w.aksen, tunggal: true }); K.garis([[tx, 168], [tx, 160]], { w: 2.4 });
      });
    },
    tongkonan: function (K, w) {
      const kiri = busur([20, 58], [84, 122], [200, 128], 14), bawah = busur([20, 58], [58, 142], [112, 176], 10).reverse();
      K.bentuk(kiri.concat(cermin(kiri).slice(1), cermin(bawah), bawah), w.atap, { sudut: 82 });
      K.garis(busur([32, 78], [92, 138], [200, 143], 12).concat(cermin(busur([32, 78], [92, 138], [200, 143], 12)).slice(1)), { w: 1.4, tunggal: true });
      K.garis(busur([46, 98], [104, 153], [200, 158], 12).concat(cermin(busur([46, 98], [104, 153], [200, 158], 12)).slice(1)), { w: 1.4, tunggal: true });
      [44, 356].forEach(x => K.bentuk(kotak(x - 3.5, x < 200 ? 106 : 106, 7, 162), w.kayu, { sudut: 90 }));
      K.bentuk([[114, 176], [286, 176], [276, 228], [124, 228]], w.dinding, { sudut: 88 });
      [[120, 180, 160], [122, 214, 156]].forEach(b => { K.bentuk(kotak(b[0], b[1], b[2], 11), campur(w.garis, w.dinding, .15), { sudut: 0, w: 1.4 }); K.garis(zigzag(b[0] + 3, b[0] + b[2] - 3, b[1] + 2, 7, 10), { w: 1.5, c: w.aksen, tunggal: true }); });
      [146, 254].forEach(x => { K.garis(lingkar(x, 202, 8, 0, 360), { w: 1.7, c: w.aksen }); K.garis(lingkar(x, 202, 3.4, 0, 360, 10), { w: 1.5, c: w.aksen, tunggal: true }); });
      [132, 158, 242, 268].forEach(x => K.bentuk(kotak(x - 4.5, 228, 9, 40), w.kayu, { sudut: 90 }));
      pintu(K, w, 186, 193, 28, 35); tangga(K, w, 200, 228, 268, 28, 40);
      K.garis(busur([182, 160], [200, 178], [218, 160], 8), { w: 3.2 }); K.bentuk([[194, 168], [206, 168], [200, 182]], w.garis, { w: 1.4 });  // kepala kerbau
    },
    bolon: function (K, w) {
      const kr = busur([200, 40], [148, 112], [70, 176], 12);
      K.bentuk(kr.concat(cermin(kr)), w.atap, { sudut: 60 });
      const mk = busur([200, 66], [162, 124], [110, 170], 10); K.bentuk(mk.concat(cermin(mk)), campur(w.dinding, '#FFFFFF', .12), { sudut: 0 });
      [96, 118, 142].forEach((y, i) => { const l = [16, 30, 52][i]; K.garis([[200 - l, y], [200 + l, y]], { w: 1.7 }); });
      K.garis(lingkar(200, 131, 8, 0, 360), { w: 2, c: w.atap }); K.garis(lingkar(200, 131, 3, 0, 360, 8), { w: 2, c: w.atap, tunggal: true });
      [[176, 131], [224, 131], [152, 156], [200, 156], [248, 156]].forEach(c => { K.garis(busur([c[0] - 10, c[1] + 5], [c[0] - 6, c[1] - 11], [c[0] + 2, c[1]], 6), { w: 1.7, c: w.atap, tunggal: true }); K.garis(busur([c[0] + 10, c[1] - 5], [c[0] + 6, c[1] + 11], [c[0] - 2, c[1]], 6), { w: 1.7, c: w.atap, tunggal: true }); });
      K.garis(busur([200, 40], [184, 38], [174, 20], 6), { w: 3 }); K.garis(busur([200, 40], [216, 38], [226, 20], 6), { w: 3 });
      K.bentuk([[88, 176], [312, 176], [292, 226], [108, 226]], w.dinding, { sudut: 88 }); K.bentuk([[86, 174], [314, 174], [312, 185], [88, 185]], campur(w.garis, w.dinding, .1), { sudut: 0, w: 1.4 }); K.garis(zigzag(92, 308, 176, 7, 11), { w: 1.5, c: w.aksen, tunggal: true });
      [[122, 194], [254, 194]].forEach(p => K.jendela(p[0], p[1], 24, 22)); [[160, 205], [240, 205]].forEach(p => K.garis(lingkar(p[0], p[1], 6, 0, 360, 10), { w: 1.6, c: w.atap }));
      [118, 146, 254, 282].forEach(x => K.bentuk(kotak(x - 5, 226, 10, 42), w.kayu, { sudut: 90 })); K.garis([[110, 246], [290, 246]], { w: 3 });
      pintu(K, w, 184, 190, 32, 36); tangga(K, w, 200, 226, 268, 32, 46);
    },
    kebaya: function (K, w) {
      K.bentuk(kotak(82, 172, 236, 78), campur(w.dinding, '#FFFFFF', .22), { sudut: 90 });
      [[100, 190], [256, 190]].forEach(p => { K.jendela(p[0], p[1], 44, 34, w.kayu); [6, 13, 20, 27].forEach(d => K.garis([[p[0] + 2, p[1] + d], [p[0] + 42, p[1] + d]], { w: 1, tunggal: true })); });
      K.bentuk(kotak(172, 180, 56, 70), w.kayu, { sudut: 90 }); pintu(K, w, 182, 190, 36, 60);
      K.bentuk([[96, 130], [304, 130], [368, 172], [32, 172]], w.atap, { sudut: 60 }); K.bentuk([[138, 88], [262, 88], [304, 130], [96, 130]], campur(w.atap, w.garis, .15), { sudut: 72 });
      [104, 120].forEach(y => K.garis([[138 - (y - 88), y], [262 + (y - 88), y]], { w: 1.1, tunggal: true })); K.garis([[134, 88], [266, 88]], { w: 3.6 });
      K.bentuk([[32, 172], [368, 172], [368, 175]].concat(zigzag(32, 368, 175, 11, 14).reverse()), w.aksen, { sudut: 90, w: 1.5 });   // gigi balang
      [48, 88, 312, 352].forEach(x => K.bentuk(kotak(x - 4, 178, 8, 76), w.kayu, { sudut: 90 }));
      [[52, 112], [288, 60]].forEach((b, i) => { const x0 = i ? 252 : 52, x1 = i ? 348 : 148; K.garis([[x0, 228], [x1, 228]], { w: 2.6, c: w.aksen }); K.garis([[x0, 247], [x1, 247]], { w: 2, c: w.aksen }); for (let x = x0 + 8; x < x1; x += 13) K.garis([[x, 229], [x, 246]], { w: 2, c: w.aksen, tunggal: true }); });
      K.bentuk(kotak(34, 252, 332, 8), campur(w.dinding, w.garis, .25), { sudut: 0 }); K.bentuk(kotak(156, 260, 88, 8), campur(w.dinding, w.garis, .12), { sudut: 0 });
    },
    limas: function (K, w) {
      K.bentuk([[142, 76], [258, 76], [362, 168], [38, 168]], w.atap, { sudut: 66 }); [98, 122, 146].forEach(y => { const t = (y - 76) / 92 * 104; K.garis([[142 - t, y], [258 + t, y]], { w: 1.1, tunggal: true }); });
      K.garis([[138, 76], [262, 76]], { w: 3.6 }); [[150, 74], [175, 74], [200, 74], [225, 74], [250, 74]].forEach((p, i) => K.bentuk([[p[0] - 7, p[1]], [p[0], p[1] - (i === 2 ? 26 : 16)], [p[0] + 7, p[1]]], w.aksen, { w: 1.5 }));
      K.bentuk(kotak(92, 168, 216, 48), w.dinding, { sudut: 90 }); [[108, 178], [142, 178], [234, 178], [268, 178]].forEach(p => K.jendela(p[0], p[1], 24, 28)); pintu(K, w, 184, 176, 32, 40);
      [[70, 216, 260], [48, 228, 304]].forEach((t, i) => { K.bentuk(kotak(t[0], t[1], t[2], 12), campur(w.dinding, i ? w.garis : '#FFFFFF', .2), { sudut: 0 }); K.garis(zigzag(t[0] + 4, t[0] + t[2] - 4, t[1] + 3, 5, 12), { w: 1.3, c: w.aksen, tunggal: true }); });
      [60, 96, 132, 268, 304, 340].forEach(x => K.bentuk(kotak(x - 5, 240, 10, 28), w.kayu, { sudut: 90 })); tangga(K, w, 200, 216, 268, 40, 66);
    },
    menara: function (K, w) {
      [62, 338].forEach(x => {
        K.bentuk([[x - 15, 268], [x - 11, 112], [x + 11, 112], [x + 15, 268]], campur(w.dinding, '#FFFFFF', .18), { sudut: 88 }); [150, 190, 230].forEach(y => { K.garis([[x - 13, y], [x + 13, y]], { w: 1.6 }); });
        K.bentuk(kotak(x - 19, 104, 38, 9), w.aksen, { sudut: 0, w: 1.6 }); K.bentuk(kotak(x - 11, 78, 22, 26), w.dinding, { sudut: 90 }); K.jendela(x - 5, 84, 10, 16);
        const kb = busur([x - 14, 78], [x - 15, 58], [x, 44], 8); K.bentuk(kb.concat(kb.map(q => [2 * x - q[0], q[1]]).reverse()), w.atap, { sudut: 70 }); K.garis([[x, 44], [x, 32]], { w: 2 }); K.garis(lingkar(x + 1, 27, 5, 50, 310, 10), { w: 2, c: w.aksen });
      });
      const kb = busur([144, 146], [132, 104], [200, 62], 12); K.bentuk(kotak(144, 146, 112, 20), campur(w.dinding, '#FFFFFF', .25), { sudut: 90 }); K.bentuk(kb.concat(cermin(kb)), w.atap, { sudut: 72 });
      K.garis(busur([172, 144], [168, 106], [200, 64], 8), { w: 1.2, tunggal: true }); K.garis(busur([228, 144], [232, 106], [200, 64], 8), { w: 1.2, tunggal: true }); K.garis([[200, 62], [200, 46]], { w: 2.4 }); K.garis(lingkar(202, 38, 7, 50, 310, 12), { w: 2.6, c: w.aksen });
      [160, 180, 200, 220, 240].forEach(x => { K.garis(lingkar(x, 157, 4.4, 180, 360, 6), { w: 1.4, tunggal: true }); });
      K.bentuk(kotak(92, 166, 216, 102), w.dinding, { sudut: 88 }); K.bentuk(kotak(88, 162, 224, 9), w.aksen, { sudut: 0, w: 1.6 });
      [[104, 26], [138, 26], [236, 26], [270, 26]].forEach(a => { const p = lingkar(a[0] + 13, 200, 13, 180, 360, 10).concat([[a[0] + 26, 240], [a[0], 240]]); K.isi(p, w.kayu, { sudut: 90 }); K.mentah('<path class="pk-lampu" d="M' + p.map(q => F(q[0]) + ' ' + F(q[1])).join('L') + 'Z"/>'); K.garis(p, { tutup: true, w: 1.8 }); K.garis([[a[0], 218], [a[0] + 26, 218]], { w: 1.2, tunggal: true }); });
      K.bentuk(kotak(170, 180, 60, 88), campur(w.dinding, '#FFFFFF', .35), { sudut: 90 });
      const pt = lingkar(200, 214, 20, 180, 360, 12).concat([[220, 268], [180, 268]]); K.isi(pt, w.kayu, { sudut: 90 }); K.mentah('<path class="pk-lampu pk-pintu" d="M' + pt.map(q => F(q[0]) + ' ' + F(q[1])).join('L') + 'Z"/>'); K.garis(pt, { tutup: true }); K.garis([[200, 196], [200, 268]], { w: 1.4 });
    }
  };
  function pintu(K, w, x, y, l, t) {
    const p = kotak(x, y, l, t); K.isi(p, campur(w.kayu, '#2A1A12', .35), { sudut: 90 }); K.mentah('<path class="pk-lampu pk-pintu" d="M' + p.map(q => q.join(' ')).join('L') + 'Z"/>');
    K.garis(p, { tutup: true, c: w.aksen, w: 2.6 }); K.garis([[x + l / 2, y], [x + l / 2, y + t]], { w: 1.4 });
  }
  function tangga(K, w, x, y0, y1, l0, l1) {
    K.bentuk([[x - l0 / 2, y0], [x + l0 / 2, y0], [x + l1 / 2, y1], [x - l1 / 2, y1]], campur(w.dinding, '#FFFFFF', .3), { sudut: 0, w: 1.8 });
    const n = Math.max(3, Math.round((y1 - y0) / 9)); for (let i = 1; i < n; i++) { const t = i / n, l = l0 + (l1 - l0) * t, y = y0 + (y1 - y0) * t; K.garis([[x - l / 2, y], [x + l / 2, y]], { w: 1.5, tunggal: true }); }
  }
  function kelapa(K, w, x, y, t, s) {
    const p = [x + s * 16, y - t]; K.garis(busur([x, y], [x - s * 5, y - t * .6], p, 8), { w: 5, c: campur(w.kayu, '#B08A5E', .35) }); K.garis(busur([x + 3, y], [x - s * 5 + 3, y - t * .6], [p[0] + 1, p[1]], 8), { w: 1.4, tunggal: true });
    [[-34, 4], [-27, -17], [-7, -27], [17, -23], [33, -5], [29, 14]].forEach(a => { const u = [p[0] + a[0], p[1] + a[1] + 8], c = [p[0] + a[0] * .55, p[1] + a[1] - 9]; K.garis(busur(p, c, u, 7), { w: 4.4, c: w.daun, tunggal: true }); K.garis(busur(p, c, u, 7), { w: 1.1, c: campur(w.daun, '#143018', .5), tunggal: true }); });
    K.isi(lingkar(p[0], p[1] + 5, 5, 0, 360, 8), campur(w.kayu, '#7A4A1E', .4));
  }
  function rimbun(K, w, x, y, r) { const o = []; for (let a = 180; a <= 360; a += 30) o.push([x + r * Math.cos(a * Math.PI / 180) * (1 + (a % 60 ? .1 : -.05)), y + r * .74 * Math.sin(a * Math.PI / 180) * (1 + (a % 60 ? .14 : 0))]); K.isi(o, w.daun, { sudut: -50 }); K.garis(o, { w: 1.6, c: campur(w.daun, '#143018', .45) }); }
  function awan(x, y, s) { return '<g class="pk-awan" transform="translate(' + x + ' ' + y + ') scale(' + s + ')"><path d="M-34 8q-12 0-11-10 1-9 12-8 3-13 17-12 12 1 14 11 13-6 19 4 14 0 13 10-1 6-9 6z"/></g>'; }

  /** Pemandangan lengkap satu bangunan sebagai SVG. o = { n, c, kecil, tulis, benih } */
  const _SIMPAN = {};
  function rumah(kunci, o) {
    const id = kunci + '|' + o.n.join('') + '|' + o.c.ac + (o.kecil ? '|k' : ''), kls = 'pk-rumah pk-' + kunci + (o.tulis ? ' pk-tulis' : '');
    if (!_SIMPAN[id]) {
      const w = { dinding: o.n[0], garis: o.n[1], atap: o.n[2], aksen: o.c.ac, kayu: campur(o.n[0], '#5B3A22', .62), daun: o.daun || '#6E8B4E' };
      const ix = RUMAH.indexOf(kunci) + 1, K = Krayon(ix * 13 + 5, o.kecil ? 6.4 : 3.9), T = Krayon(ix * 29 + 3, o.kecil ? 7 : 5);
      T.isi(busur([-6, 226], [80, 176], [190, 232], 10).concat(busur([190, 232], [300, 182], [406, 222], 10), [[406, 272], [-6, 272]]), campur(w.daun, o.c.bg, .58), { sudut: -20, tebal: .8 });
      T.isi([[-6, 268], [120, 264], [280, 264], [406, 268], [406, 322], [-6, 322]], campur(w.daun, o.c.bg, .22), { sudut: 4 }); T.isi([[178, 268], [222, 268], [262, 322], [138, 322]], campur(w.dinding, o.c.bg, .5), { sudut: 0 });
      T.garis([[-4, 268], [120, 266], [280, 267], [404, 268]], { w: 1.8 });
      if (kunci === 'gapura' || kunci === 'menara') { rimbun(T, w, 14, 270, 20); rimbun(T, w, 386, 270, 20); } else { kelapa(T, w, 14, 268, 118, 1); kelapa(T, w, 384, 268, 96, -1); }
      GAMBAR[kunci](K, w);
      const D = Krayon(ix * 17 + 9, o.kecil ? 7 : 5); [[78, 272, 15], [104, 274, 11], [322, 272, 16], [296, 274, 11]].forEach(r => rimbun(D, w, r[0], r[1], r[2]));
      for (let i = 0; i < 9; i++) { const x = 20 + D.rnd() * 360, y = 284 + D.rnd() * 30; if (x > 140 && x < 262) continue; D.garis([[x, y], [x + 1, y - 7]], { w: 1.6, c: campur(w.daun, '#143018', .3), tunggal: true }); D.mentah('<circle class="pk-kembang" cx="' + F(x + 1) + '" cy="' + F(y - 9) + '" r="2.6" style="--w:' + (i % 2 ? w.atap : w.aksen) + '"/>'); }
      let bintang = ''; const B = Krayon(ix + 71, 5); for (let i = 0; i < 26; i++) bintang += '<circle cx="' + F(B.rnd() * 400) + '" cy="' + F(B.rnd() * 130) + '" r="' + F(.7 + B.rnd() * 1.3) + '"/>';
      const lk = [['82%', 326, 44], ['18%', 74, 42]][ix % 2];
      _SIMPAN[id] = 'viewBox="0 0 400 320" preserveAspectRatio="xMidYMax meet" aria-hidden="true"><g class="pk-langit"><g class="pk-bintang">' + bintang + '</g><circle class="pk-surya" cx="' + lk[1] + '" cy="' + lk[2] + '" r="21" style="--w:' + campur(w.aksen, '#F6B73C', .5) + '"/><path class="pk-bulan" d="M' + (lk[1] + 5) + ' ' + (lk[2] - 20) + 'a20 20 0 1 0 14 30 17 17 0 0 1-14-30z"/>' + awan(ix % 2 ? 300 : 96, 34, .72) + awan(ix % 2 ? 190 : 214, 18, .46) + '<g class="pk-burung"><path d="M118 40q6-7 11 0 5-7 11 0M146 54q4-5 8 0 4-5 8 0"/></g></g><g class="pk-tanah">' + T.svg + '</g><g class="pk-badan">' + K.svg + '</g><g class="pk-depan">' + D.svg + '</g></svg>';
    }
    return '<svg class="' + kls + '" ' + _SIMPAN[id];
  }
  /** Coretan kecil pemisah antarbagian. */
  function pernik(kunci, n, c) {
    const i = RUMAH.indexOf(kunci), g = 'fill="none" stroke-linecap="round" stroke-linejoin="round"';
    const tengah = {
      gadang: '<path d="M88 26q8 12 32 12t32-12l-6 20H94z" fill="' + n[2] + '" stroke="' + n[1] + '"/>', joglo: '<path d="M102 24h36l10 12 16 10H76l16-10z" fill="' + n[2] + '" stroke="' + n[1] + '"/>', gapura: '<path d="M114 46V18l-7 9v6l-7 3v5l-8 3v5zM126 46V18l7 9v6l7 3v5l8 3v5z" fill="' + n[0] + '" stroke="' + n[1] + '"/>',
      tongkonan: '<path d="M78 16q14 18 42 18t42-18q-6 22-20 30H98Q84 38 78 16z" fill="' + n[2] + '" stroke="' + n[1] + '"/>', bolon: '<path d="M120 14q-12 20-30 32h60q-18-12-30-32zM120 14l-7-7M120 14l7-7" fill="' + n[2] + '" stroke="' + n[1] + '"/>', kebaya: '<path d="M102 22h36l10 10 18 12H74l18-12zM76 44l5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6 5 6 5-6" fill="' + n[2] + '" stroke="' + n[1] + '"/>',
      limas: '<path d="M104 24h32l28 22H76zM112 24l4-9 4 9 4-9 4 9" fill="' + n[2] + '" stroke="' + n[1] + '"/>', menara: '<path d="M100 46V36q0-14 20-22 20 8 20 22v10zM120 14V6" fill="' + n[2] + '" stroke="' + n[1] + '"/>'
    }[kunci] || '';
    return '<svg class="pk-pernik" viewBox="0 0 240 56" aria-hidden="true"><g ' + g + ' stroke-width="2" stroke="' + c.ac + '"><path d="M8 40q16-8 30-1t28-1M232 40q-16-8-30-1t-28-1"/><path d="M22 34l-4-6M34 35l1-7M218 34l4-6M206 35l-1-7"/></g><g stroke-width="2" stroke-linejoin="round" stroke-linecap="round">' + tengah + '</g>' + (i % 2 ? '<circle cx="66" cy="38" r="2.6" fill="' + c.ac + '"/><circle cx="174" cy="38" r="2.6" fill="' + c.ac + '"/>' : '') + '</svg>';
  }
  /** Bingkai kartu bergaya krayon (dipakai lewat border-image). */
  function bingkaiKrayon(warna, aksen) {
    const K = Krayon(41, 5); const p = kotak(6, 6, 108, 108);
    const q = 'fill="none" stroke-linecap="round" stroke-linejoin="round"'; let d = '';
    [[1.6, 2.6, .95], [2.8, 1.4, .55]].forEach(v => { const r = x => F(x + (K.rnd() - .5) * v[0]); d += '<path ' + q + ' stroke="' + warna + '" stroke-width="' + v[1] + '" opacity="' + v[2] + '" d="M' + p.map(a => r(a[0]) + ' ' + r(a[1])).join('L') + 'Z"/>'; });
    d += '<g ' + q + ' stroke="' + aksen + '" stroke-width="2.2"><path d="M14 24V14h10M96 14h10v10M106 96v10H96M24 106H14V96"/></g>';
    return uri('<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 120 120" width="120" height="120">' + d + '</svg>');
  }

  // ---------------------------------------------------------------- Kain
  /** Gambar titik tenun dari peta huruf: '#' warna utama, 'o' aksen. */
  function piksel(peta, x, y, u, a, b, balik) {
    let s = '', t = ''; peta.forEach((r, i) => { const q = balik ? r.split('').reverse().join('') : r; for (let k = 0; k < q.length; k++) { let l = 1; const h = q[k]; if (h === '.') continue; while (q[k + l] === h) l++; const p = 'M' + F(x + k * u) + ' ' + F(y + i * u) + 'h' + F(l * u) + 'v' + F(u * 1.04) + 'h-' + F(l * u) + 'z'; if (h === '#') s += p; else t += p; k += l - 1; } });
    return '<path fill="' + a + '" d="' + s + '"/>' + (t ? '<path fill="' + b + '" d="' + t + '"/>' : '');
  }
  const KUDA = ['............##.', '...........####', '..........#####', '#........#####.', '##.##########..', '#.###o##o####..', '#.##o##o#####..', '#.###########..', '..###.....###..', '..##.......##..', '..#.#......#.#.', '..#.#......#.#.', '.##.##....##.##'];
  const KAPAL = ['..........#..........', '....#....###....#....', '...###..##o##..###...', '....#....###....#....', '#...#..#######..#...#', '##..#..#o#o#o#..#..##', '.##.#############.##.', '..##o##o##o##o##o##..', '...###############...', '....#############....'];
  const POHON = ['...#...', '..###..', '.#.#.#.', '...#...', '.#####.', '#..#..#', '...#...', '..###..'];
  function bunga8(x, y, r, a, b) { let s = ''; for (let i = 0; i < 8; i++) s += '<path transform="rotate(' + i * 45 + ' ' + x + ' ' + y + ')" d="M' + x + ' ' + (y - r * .18) + 'q-' + F(r * .3) + '-' + F(r * .42) + ' 0-' + F(r * .82) + 'q' + F(r * .3) + ' ' + F(r * .4) + ' 0 ' + F(r * .82) + 'z" fill="' + (i % 2 ? b : a) + '"/>'; return s + '<circle cx="' + x + '" cy="' + y + '" r="' + F(r * .2) + '" fill="' + b + '"/>'; }
  /** Pilin: spiral halus untuk ukir Dayak dan Papua. */
  function pilin(x, y, r, arah, mulai, putar) { let d = ''; const n = 26; for (let i = 0; i <= n; i++) { const t = i / n, a = (mulai + arah * putar * 360 * t) * Math.PI / 180, q = r * (1 - t * .86); d += (i ? 'L' : 'M') + F(x + q * Math.cos(a)) + ' ' + F(y + q * Math.sin(a)); } return d; }
  function enggang(x, y, s, a, b, balik) {
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (balik ? -s : s) + ' ' + s + ')"><path fill="' + a + '" d="M-26 30q-14-4-16-20 12 8 20 4-10-14-2-28 8 14 18 14 4-12 14-16 10-3 17 1 22-3 38 17-20-4-37 1-1 9-8 13 2 12-8 20-14 12-38-2z"/><path fill="' + b + '" d="M4-19q4-17 24-16 14 2 13 12-1 4-5 3-3-6-12-6-10 0-14 6z"/><circle cx="18" cy="-8" r="2.600" fill="' + b + '"/><path fill="none" stroke="' + b + '" stroke-width="2.400" stroke-linecap="round" d="M-20 22q12 6 24-2M-14 12q10 4 18-4"/></g>';
  }
  function cendrawasih(x, y, s, a, b, balik) {
    let bulu = ''; for (let i = 0; i < 7; i++) bulu += '<path d="M-4 4Q' + (-30 - i * 3) + ' ' + (-26 + i * 9) + ' ' + (-52 + i * 4) + ' ' + (-20 + i * 11) + '"/>';
    return '<g transform="translate(' + x + ' ' + y + ') scale(' + (balik ? -s : s) + ' ' + s + ')"><g fill="none" stroke="' + b + '" stroke-width="2.400" stroke-linecap="round">' + bulu + '</g><path fill="none" stroke="' + a + '" stroke-width="1.600" d="M2 14q-18 26-40 30M4 14q-12 30-30 40"/><circle cx="-40" cy="45" r="2.600" fill="' + a + '"/><circle cx="-28" cy="55" r="2.600" fill="' + a + '"/><path fill="' + a + '" d="M-12 12q-4-16 12-22 4-12 14-12 8 0 9 7l10 4-10 2q-1 9-9 11-2 14-14 16-8 0-12-6z"/><circle cx="17" cy="-14" r="1.900" fill="' + b + '"/></g>';
  }
  function mega(x, y, s, w) { // awan bergulung berlapis
    const d = 'M-66 14C-52 13-50 8-46 3-47-9-31-16-22-8-20-25 6-29 13-12 24-20 41-11 38 3 44 8 50 13 66 14 40 24-40 24-66 14z'; let g = '';
    w.forEach((c, i) => { const k = 1 - i * .17; g += '<path transform="translate(' + F(i * .6) + ' ' + F(i * 1.5) + ') scale(' + F(k * 100) / 100 + ')" d="' + d + '" fill="' + c + '"/>'; }); g += '<g fill="none" stroke="' + w[0] + '" stroke-width="1.500" stroke-linecap="round"><path d="' + pilin(-20, 5, 7, 1, 180, 1.1) + '"/><path d="' + pilin(17, 4, 8, -1, 0, 1.1) + '"/></g>'; return '<g transform="translate(' + x + ' ' + y + ') scale(' + s + ')">' + g + '</g>';
  }
  const rebung = (x, y, l, t, a, b, d) => '<path fill="' + a + '" d="M' + x + ' ' + y + 'l' + l / 2 + ' -' + t + ' ' + l / 2 + ' ' + t + 'z"/><path fill="' + d + '" d="M' + F(x + l * .16) + ' ' + F(y - t * .05) + 'l' + F(l * .34) + ' -' + F(t * .7) + ' ' + F(l * .34) + ' ' + F(t * .7) + 'z"/><path fill="' + b + '" d="M' + F(x + l * .32) + ' ' + F(y - t * .08) + 'l' + F(l * .18) + ' -' + F(t * .4) + ' ' + F(l * .18) + ' ' + F(t * .4) + 'z"/>';
  const ISI = {
    truntum: function (d, g, a) { let s = ''; [[30, 30, 15], [90, 30, 11], [60, 62, 13], [120, 62, 15], [0, 62, 15], [30, 94, 11], [90, 94, 15]].forEach((v, i) => { s += bunga8(v[0], v[1], v[2], g, i % 2 ? a : g); }); for (let i = 0; i < 12; i++) for (let k = 0; k < 12; k++) if ((i + k) % 2 === 0) s += '<circle cx="' + (i * 10 + 5) + '" cy="' + (k * 10 + 4) + '" r=".9" fill="' + a + '" opacity=".75"/>'; return [120, 124, s]; },
    megamendung: function (d, g, a) { const w = [0, .2, .42, .64, .86].map(t => campur(g, d, t)), v = [a, campur(a, d, .28), campur(a, d, .55), campur(a, d, .8)]; return [180, 128, mega(48, 34, .86, w) + mega(138, 98, .92, w) + mega(140, 30, .52, v) + mega(40, 100, .56, v) + mega(-42, 98, .92, w) + mega(228, 34, .86, w)]; },
    sidomukti: function (d, g, a) { const m = campur(d, g, .16); return [96, 96, '<path d="M48 0L96 48 48 96 0 48z" fill="' + m + '"/><path d="M48 3L93 48 48 93 3 48zM48 9L87 48 48 87 9 48z" fill="none" stroke="' + g + '" stroke-width="1.500"/>' + bunga8(48, 48, 25, g, a) + bunga8(0, 0, 19, a, g) + bunga8(96, 0, 19, a, g) + bunga8(0, 96, 19, a, g) + bunga8(96, 96, 19, a, g) + [[48, 17], [48, 79], [17, 48], [79, 48]].map(p => '<path d="M' + p[0] + ' ' + (p[1] - 5) + 'l5 5-5 5-5-5z" fill="' + a + '"/>').join('')]; },
    songket: function (d, g, a) { let s = ''; for (let i = 0; i < 3; i++) s += rebung(i * 40, 140, 40, 46, g, a, d); s += '<path d="M0 142h120v3H0zM0 90h120v2H0zM0 5h120v2H0z" fill="' + g + '"/>'; for (let r = 0; r < 4; r++) for (let k = 0; k < 6; k++) { const x = k * 20 + (r % 2 ? 10 : 0) + 5, y = 18 + r * 19; s += '<path d="M' + x + ' ' + (y - 6) + 'l2 4 4 2-4 2-2 4-2-4-4-2 4-2z" fill="' + (r % 2 ? a : g) + '"/>'; } return [120, 148, s]; },
    sumba: function (d, g, a) { const z = y => { let s = ''; for (let i = 0; i < 10; i++) s += '<path d="M' + i * 16 + ' ' + (y + 8) + 'l8-8 8 8-8 8z" fill="' + (i % 2 ? a : g) + '"/><path d="M' + (i * 16 + 4) + ' ' + (y + 8) + 'l4-4 4 4-4 4z" fill="' + d + '"/>'; return s; }; return [160, 150, '<path d="M0 0h160v3H0zM0 22h160v2H0zM0 100h160v2H0zM0 122h160v3H0z" fill="' + a + '"/>' + z(4) + z(104) + piksel(KUDA, 8, 34, 4, g, a) + piksel(POHON, 66, 36, 4, a, g) + piksel(KUDA, 92, 34, 4, g, a, true) + '<path d="M0 134h160v8H0z" fill="' + campur(d, a, .5) + '"/>']; },
    dayak: function (d, g, a) { const p = (c, l, x) => '<g fill="none" stroke="' + c + '" stroke-width="' + l + '" stroke-linecap="round" stroke-linejoin="round">' + x + '</g>'; const l = [[34, 40, 1, 200], [126, 40, -1, 340], [34, 120, -1, 160], [126, 120, 1, 20]].map(v => '<path d="' + pilin(v[0], v[1], 25, v[2], v[3], 1.35) + '"/>').join('') + '<path d="M80 8q-26 14-22 38M80 8q26 14 22 38M80 152q-26-14-22-38M80 152q26-14 22-38M8 80q22-10 40 0M152 80q-22-10-40 0"/>'; return [160, 160, p(g, 5.4, l) + p(d, 1.5, l) + '<path d="M80 58l14 22-14 22-14-22z" fill="' + a + '"/><path d="M80 68l7 12-7 12-7-12z" fill="' + d + '"/>' + [[0, 0], [160, 0], [0, 160], [160, 160], [80, 0], [80, 160]].map(q => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="6" fill="' + a + '"/>').join('')]; },
    tapis: function (d, g, a) { let s = ''; const zz = (y, h, c) => { let q = 'M0 ' + (y + h); for (let i = 1; i <= 16; i++) q += 'L' + i * 10 + ' ' + (y + (i % 2 ? 0 : h)); return '<path d="' + q + '" fill="none" stroke="' + c + '" stroke-width="2.600"/>'; }; s += '<path d="M0 0h160v7H0zM0 66h160v5H0zM0 98h160v5H0z" fill="' + g + '"/><path d="M0 9h160v2H0zM0 62h160v2H0z" fill="' + a + '"/>' + piksel(KAPAL, 6, 18, 3.3, g, a) + piksel(KAPAL, 86, 18, 3.3, g, a); s += zz(74, 9, a) + zz(83, 9, g); for (let i = 0; i < 8; i++) s += '<path d="M' + (i * 20 + 10) + ' 106l8 8-8 8-8-8z" fill="' + (i % 2 ? a : g) + '"/><path d="M' + (i * 20 + 10) + ' 111l3 3-3 3-3-3z" fill="' + d + '"/>'; return [160, 128, s]; },
    papua: function (d, g, a) { const l = [[30, 34, 1, 90], [30, 116, -1, 270], [150, 34, -1, 90], [150, 116, 1, 270]].map(v => '<path d="' + pilin(v[0], v[1], 21, v[2], v[3], 1.2) + '"/>').join(''); return [180, 150, '<g fill="none" stroke="' + g + '" stroke-width="5" stroke-linecap="round">' + l + '</g><g fill="none" stroke="' + a + '" stroke-width="2" stroke-dasharray="1 5" stroke-linecap="round">' + [[30, 34], [30, 116], [150, 34], [150, 116]].map(q => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="28"/>').join('') + '</g>' + cendrawasih(98, 40, .72, g, a) + cendrawasih(82, 112, .72, g, a, true) + '<path d="M90 68l6 8-6 8-6-8zM0 68l6 8-6 8zM180 68l-6 8 6 8z" fill="' + a + '"/>']; }
  };
  /** Ubin motif kain. o.polos = kain belum dicelup (hanya garis malam/benang tipis). */
  function ubin(kunci, n, o) {
    o = o || {}; const d = o.polos ? '#F1E6D0' : n[0], g = o.polos ? campur('#F1E6D0', n[0], .3) : n[1], a = o.polos ? campur('#F1E6D0', n[0], .2) : n[2], u = ISI[kunci](d, g, a);
    return { l: u[0], t: u[1], svg: '<svg xmlns="http://www.w3.org/2000/svg" width="' + u[0] + '" height="' + u[1] + '" viewBox="0 0 ' + u[0] + ' ' + u[1] + '"><rect width="100%" height="100%" fill="' + d + '"/>' + u[2] + '</svg>' };
  }
  /** Pinggiran kain (diulang mendatar). */
  function tumpal(kunci, n) {
    const d = n[0], g = n[1], a = n[2]; let s = '<rect width="60" height="44" fill="' + d + '"/><path d="M0 0h60v3H0zM0 41h60v3H0z" fill="' + a + '"/>';
    if (kunci === 'megamendung') s += mega(30, 25, .42, [g, campur(g, d, .35), campur(g, d, .7)]); else if (kunci === 'sumba') s += '<path d="M30 7l15 15-15 15-15-15zM0 7l15 15L0 37zM60 7L45 22l15 15z" fill="' + g + '"/><path d="M30 14l8 8-8 8-8-8z" fill="' + a + '"/>'; else if (kunci === 'dayak' || kunci === 'papua') s += '<g fill="none" stroke="' + g + '" stroke-width="3.400" stroke-linecap="round"><path d="' + pilin(16, 23, 10, 1, 0, 1.1) + '"/><path d="' + pilin(44, 23, 10, -1, 180, 1.1) + '"/></g><path d="M30 13l5 9-5 9-5-9z" fill="' + a + '"/>';
    else s += rebung(0, 39, 30, 33, g, a, d) + rebung(30, 39, 30, 33, g, a, d);
    return { l: 60, t: 44, svg: '<svg xmlns="http://www.w3.org/2000/svg" width="60" height="44" viewBox="0 0 60 44">' + s + '</svg>' };
  }
  /** Lambang tengah (medali) untuk sampul kain. */
  function lambang(kunci, n) {
    const d = n[0], g = n[1], a = n[2]; let tepi = ''; for (let i = 0; i < 32; i++) tepi += '<path transform="rotate(' + F(i * 11.25) + ' 100 100)" d="M95 14l5-9 5 9z" fill="' + (i % 2 ? a : g) + '"/>';
    const isi = {
      truntum: bunga8(100, 100, 62, g, a) + [0, 60, 120, 180, 240, 300].map(r => '<g transform="rotate(' + r + ' 100 100)">' + bunga8(100, 34, 11, a, g) + '</g>').join(''), megamendung: mega(102, 84, 1.02, [0, .18, .38, .58, .78].map(t => campur(g, d, t))) + mega(76, 128, .62, [a, campur(a, d, .3), campur(a, d, .6)]) + mega(134, 134, .54, [a, campur(a, d, .3), campur(a, d, .6)]),
      sidomukti: '<path d="M100 30l70 70-70 70-70-70z" fill="' + campur(d, g, .18) + '" stroke="' + g + '" stroke-width="2"/>' + bunga8(100, 100, 48, g, a) + [[100, 44], [156, 100], [100, 156], [44, 100]].map(p => bunga8(p[0], p[1], 12, a, g)).join(''),
      songket: [0, 90, 180, 270].map(r => '<g transform="rotate(' + r + ' 100 100)">' + rebung(78, 88, 44, 56, g, a, d) + '</g>').join('') + bunga8(100, 100, 17, a, g) + [45, 135, 225, 315].map(r => '<g transform="rotate(' + r + ' 100 100)">' + bunga8(100, 48, 10, a, g) + '</g>').join(''),
      sumba: piksel(KUDA, 33, 62, 4.1, g, a) + piksel(KUDA, 106, 62, 4.1, g, a, true) + piksel(POHON, 86, 122, 4, a, g) + '<path d="M100 34l9 9-9 9-9-9z" fill="' + a + '"/>', dayak: enggang(66, 88, .8, g, a, true) + enggang(134, 88, .8, g, a) + '<g fill="none" stroke="' + g + '" stroke-width="5" stroke-linecap="round"><path d="' + pilin(74, 138, 18, 1, 270, 1.2) + '"/><path d="' + pilin(126, 138, 18, -1, 270, 1.2) + '"/><path d="M100 150V52M100 52q-14-6-14-20M100 52q14-6 14-20"/></g>',
      tapis: piksel(KAPAL, 47, 62, 5, g, a) + [0, 1, 2, 3, 4, 5].map(i => '<path d="M' + (46 + i * 18) + ' 122q9 9 18 0" fill="none" stroke="' + a + '" stroke-width="3.400"/>').join('') + [0, 1, 2, 3].map(i => '<path d="M' + (64 + i * 18) + ' 136q9 9 18 0" fill="none" stroke="' + g + '" stroke-width="3.400"/>').join('') + bunga8(100, 40, 12, a, g), papua: cendrawasih(112, 98, 1.22, g, a) + '<g fill="none" stroke="' + g + '" stroke-width="4.400" stroke-linecap="round"><path d="' + pilin(142, 142, 15, -1, 200, 1.2) + '"/><path d="' + pilin(58, 56, 13, 1, 20, 1.2) + '"/></g>'
    }[kunci];
    return '<svg class="pk-lambang" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="98" fill="' + a + '"/><circle cx="100" cy="100" r="95" fill="' + d + '"/>' + tepi + '<circle cx="100" cy="100" r="82" fill="' + d + '" stroke="' + g + '" stroke-width="2"/><circle cx="100" cy="100" r="78" fill="none" stroke="' + a + '" stroke-width="1"/>' + isi + '</svg>';
  }
  return { RUMAH, KAIN, rumah, pernik, bingkaiKrayon, ubin, tumpal, lambang, campur, uri };
})();
