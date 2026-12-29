/**
 * poster.js — kartu ucapan & konten medsos (v3.1) dari desain undangan yang sama.
 * Digambar di canvas peramban, jadi tidak memakai kuota server. Keluaran PNG: kartu 4:5, feed 1:1, Story 9:16.
 */
window.TSDPoster = (function () {
  'use strict';
  const E = window.Engine, UKURAN = { kartu: ['Kartu ucapan 4:5', 1080, 1350], feed: ['Feed 1:1', 1080, 1080], story: ['Story 9:16', 1080, 1920] };
  const JENIS = {
    undangan: ['Save the date', d => ({ judul: d.judul || 'Save the Date', pesan: '' })],
    terimakasih: ['Terima kasih', () => ({ judul: 'Terima Kasih', pesan: 'Atas doa, kehadiran, dan perhatiannya. Kebaikan Anda sangat berarti bagi kami.' })],
    ucapan: ['Kartu ucapan', () => ({ judul: 'Selamat & Sukses', pesan: 'Semoga hari istimewanya penuh kebahagiaan dan kenangan indah.' })],
    hitung: ['Hitung mundur', d => ({ judul: sisaHari(d), pesan: 'Sampai jumpa di hari bahagia kami.' })]
  };
  const a0 = d => (d.acara || [])[0] || {};
  function sisaHari(d) { const t = Date.parse(a0(d).tanggal || ''); if (!t) return 'Sebentar Lagi'; const h = Math.ceil((t - Date.now()) / 864e5); return h > 1 ? h + ' Hari Lagi' : h === 1 ? 'Besok!' : h === 0 ? 'Hari Ini!' : 'Terima Kasih'; }
  const muat = u => new Promise((ok, no) => { const i = new Image(); i.onload = () => ok(i); i.onerror = () => no(new Error('gambar')); i.src = u; });
  const nama = d => (d.tokoh || []).filter(t => t && (t.nama || t.panggilan)).map(t => t.panggilan || String(t.nama).split(' ')[0]).join(' & ') || 'Nama Anda';
  function kotak(x, X, Y, W, H, r) { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); }
  /** Pecah teks menjadi baris; ukuran huruf turun sampai muat. */
  function teks(x, t, o) {
    let u = o.u; const kata = String(t).split(/\s+/); let L;
    for (;;) { x.font = (o.tebal || 400) + ' ' + u + "px '" + o.font + "', sans-serif"; L = []; let b = ''; kata.forEach(k => { const c = b ? b + ' ' + k : k; if (x.measureText(c).width > o.w && b) { L.push(b); b = k; } else b = c; }); L.push(b); if ((L.length <= o.baris && L.every(l => x.measureText(l).width <= o.w)) || u <= o.min) break; u -= 2; }
    L = L.slice(0, o.baris); const tg = u * (o.spasi || 1.2); if (o.gambar) L.forEach((l, i) => x.fillText(l, o.x, o.y + tg * (i + .5))); return { h: L.length * tg, u };
  }
  /** Gambar poster ke canvas. o = {ukuran, jenis, judul, nama, pesan, kaki}. */
  async function buat(kode, data, o) {
    o = o || {}; const d = data || {}, kat = o.kategori, B = E.bahanPoster(kode, d, kat); if (!B) throw new Error('Template tidak dikenal.');
    const [, W, H] = UKURAN[o.ukuran || 'kartu'], cv = o.canvas || document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'), c = B.c, fj = B.font.judul, fi = B.font.isi;
    E.muatFont([fj, fi]); try { await Promise.race([Promise.all([document.fonts.load("700 60px '" + fj + "'"), document.fonts.load("400 60px '" + fj + "'"), document.fonts.load("600 30px '" + fi + "'"), document.fonts.load("400 30px '" + fi + "'")]), new Promise(r => setTimeout(r, 2500))]); } catch (e) { /* huruf cadangan */ }
    const bw = JENIS[o.jenis || 'undangan'][1](d), isi = { judul: o.judul != null ? o.judul : bw.judul, pesan: o.pesan != null ? o.pesan : bw.pesan, nama: o.nama || nama(d), kaki: o.kaki || '' }, tgl = o.jenis !== 'terimakasih' && o.jenis !== 'ucapan' && a0(d).tanggal ? E.tglPanjang(a0(d).tanggal) : '', tempat = tgl ? a0(d).tempat || '' : '';
    // latar
    const gr = x.createLinearGradient(0, 0, 0, H); (B.mw ? B.n.s : [c.bg, c.sf, c.bg]).forEach((w, i) => gr.addColorStop(i / 2, w)); x.fillStyle = gr; x.fillRect(0, 0, W, H); x.textAlign = 'center'; x.textBaseline = 'middle';
    let atas = H * .09;
    if (B.mw) {
      const [pl, kl, kb, jd] = await Promise.all([B.pola, B.kalung, B.kebun, B.jendela].map(muat)), z = 1.5, pt = document.createElement('canvas'); pt.width = Math.round(pl.naturalWidth * z); pt.height = Math.round(pl.naturalHeight * z); pt.getContext('2d').drawImage(pl, 0, 0, pt.width, pt.height); x.fillStyle = x.createPattern(pt, 'repeat'); x.fillRect(0, 0, W, H);
      const hj = H * (o.ukuran === 'feed' ? .52 : o.ukuran === 'story' ? .5 : .54), wj = hj * 360 / 428, yj = H * (o.ukuran === 'story' ? .085 : .045);
      x.drawImage(kl, 0, 0, W, W * 170 / 400); x.drawImage(kb, 0, H - W * .5, W, W * .5); x.drawImage(jd, W / 2 - wj / 2, yj, wj, hj); atas = yj + hj;
    } else if (B.lukis) {
      const [s, r] = await Promise.all([B.lukis.s, B.lukis.r].map(u => muat(u).catch(() => null)));
      if (s) { const q = W * .5, hh = q * s.naturalHeight / s.naturalWidth; x.drawImage(s, 0, 0, q, hh); x.save(); x.translate(W, H); x.rotate(Math.PI); x.drawImage(s, 0, 0, q, hh); x.restore(); }
      if (r) { const hr = H * .34, wr = hr * r.naturalWidth / r.naturalHeight; x.drawImage(r, W / 2 - wr / 2, H * .1, wr, hr); atas = H * .1 + hr * .94; } else atas = H * .3;
    } else {
      x.globalAlpha = .16; x.fillStyle = c.ac; [[.02, .04, .34], [1, .2, .22], [.96, 1, .4], [.04, .9, .24]].forEach(p => { x.beginPath(); x.arc(W * p[0], H * p[1], W * p[2], 0, 7); x.fill(); }); x.globalAlpha = 1; x.strokeStyle = c.ac; x.lineWidth = 5; kotak(x, 44, 44, W - 88, H - 88, 46); x.stroke(); x.lineWidth = 2; kotak(x, 62, 62, W - 124, H - 124, 34); x.stroke(); atas = H * .2;
    }
    // kartu teks
    const wk = W * (o.ukuran === 'feed' ? .72 : .78), dl = wk - 90, ukur = g => { let y = o._y || 0; const pakai = (t, p, jarak) => { if (!t) return; x.fillStyle = p.warna; const r = teks(x, t, Object.assign({ x: W / 2, y, w: dl, gambar: g }, p)); y += r.h + jarak; };
      const k = o.ukuran === 'feed' ? .84 : 1;
      pakai(isi.judul.toUpperCase(), { font: fi, tebal: 700, u: 30 * k, min: 20, baris: 1, warna: c.mut, spasi: 1.3 }, 10 * k); pakai(isi.nama, { font: fj, tebal: 700, u: 92 * k, min: 40, baris: 2, warna: c.pr, spasi: 1.14 }, 14 * k);
      pakai(isi.pesan, { font: fi, tebal: 400, u: 34 * k, min: 24, baris: 4, warna: c.ink, spasi: 1.45 }, 10 * k); pakai(tgl, { font: fi, tebal: 700, u: 36 * k, min: 24, baris: 1, warna: c.ink, spasi: 1.4 }, 2); pakai(tempat, { font: fi, tebal: 400, u: 30 * k, min: 22, baris: 2, warna: c.mut, spasi: 1.4 }, 4); pakai(isi.kaki, { font: fi, tebal: 600, u: 26 * k, min: 18, baris: 1, warna: c.mut, spasi: 1.5 }, 0); return y - (o._y || 0); };
    if (isi.judul === isi.judul && o.jenis === 'hitung') { const j = isi.judul; isi.judul = isi.nama; isi.nama = j; }
    const ht = ukur(false), hk = ht + 84; let yk = B.mw ? atas + (o.ukuran === 'story' ? 26 : -26) : Math.max(atas, (H - hk) * (B.lukis ? .62 : .5)); const batas = H - (B.mw ? W * (o.ukuran === 'feed' ? .07 : .2) : 90) - hk; if (yk > batas) yk = Math.max(atas - H * .16, batas);
    const xk = W / 2 - wk / 2, tebal = B.krt ? 9 : B.halus === 2 ? 0 : 3, rr = B.krt ? 46 : B.mw && B.halus ? 8 : 34;
    if (B.krt) { x.fillStyle = B.tinta; kotak(x, xk, yk + 18, wk, hk, rr); x.fill(); } else { x.save(); x.shadowColor = 'rgba(20,16,40,.2)'; x.shadowBlur = 50; x.shadowOffsetY = 20; x.fillStyle = c.sf; kotak(x, xk, yk, wk, hk, rr); x.fill(); x.restore(); }
    x.fillStyle = c.sf; kotak(x, xk, yk, wk, hk, rr); x.fill(); if (tebal) { x.strokeStyle = B.mw ? B.tinta : c.ac; x.lineWidth = tebal; x.stroke(); if (!B.krt) { x.lineWidth = 1.5; kotak(x, xk + 14, yk + 14, wk - 28, hk - 28, Math.max(2, rr - 10)); x.stroke(); } }
    o._y = yk + 44; ukur(true); delete o._y; return cv;
  }
  const blob = cv => new Promise((ok, no) => cv.toBlob(b => b ? ok(b) : no(new Error('Gambar gagal dibuat.')), 'image/png'));
  /** Jendela pembuat gambar. o = {T, kode, data, kategori, berkas, contoh} */
  function buka(o) {
    const T = o.T, esc = T.esc, s = { ukuran: 'kartu', jenis: 'undangan', judul: null, pesan: null, nama: '' }, kaki = o.contoh ? 'Contoh desain · bungsaini.digital' : '';
    return T.modal({
      judul: 'Kartu ucapan & konten medsos', lebar: 'lebar', isi: '<div class="ps-tata"><div class="ps-kanvas"><canvas id="ps-cv" aria-label="Pratinjau gambar"></canvas></div><div class="ps-alat"><b>Ukuran</b><div class="chips" id="ps-uk">' + Object.keys(UKURAN).map(k => '<button type="button" class="chip" data-u="' + k + '">' + UKURAN[k][0] + '</button>').join('') + '</div><b>Isi</b><div class="chips" id="ps-jn">' + Object.keys(JENIS).map(k => '<button type="button" class="chip" data-j="' + k + '">' + JENIS[k][0] + '</button>').join('') + '</div>' +
        '<label class="fld"><span>Judul</span><input id="ps-judul" maxlength="50"></label><label class="fld"><span>Nama</span><input id="ps-nama-kt" maxlength="60"></label><label class="fld"><span>Pesan</span><textarea id="ps-pesan" rows="3" maxlength="220"></textarea></label>' + (o.contoh ? '<p class="mut kecil">Setelah membeli, gambar ini memakai data dan warnamu, tanpa tulisan contoh, dan bisa dibuat sebanyak yang kamu mau.</p>' : '<div class="adm-alat"><button type="button" class="btn utama" id="ps-unduh">' + T.ikon('download', 16) + ' Unduh PNG</button><button type="button" class="btn garis" id="ps-bagi" hidden>' + T.ikon('share', 16) + ' Bagikan</button></div><p class="mut kecil">Ukuran PNG 1080 px, siap untuk Instagram, WhatsApp, TikTok, atau dicetak kecil.</p>') + '</div></div>',
      onBuka: m => {
        const q = z => m.querySelector(z), cv = q('#ps-cv'); let ke = 0;
        const isiKolom = () => { const b = JENIS[s.jenis][1](o.data); q('#ps-judul').value = b.judul; q('#ps-pesan').value = b.pesan; if (!q('#ps-nama-kt').value) q('#ps-nama-kt').value = nama(o.data); };
        const gambar = async () => { const n = ++ke; m.querySelectorAll('[data-u]').forEach(b => b.classList.toggle('aktif', b.dataset.u === s.ukuran)); m.querySelectorAll('[data-j]').forEach(b => b.classList.toggle('aktif', b.dataset.j === s.jenis)); try { const h = await buat(o.kode, o.data, { ukuran: s.ukuran, jenis: s.jenis, kategori: o.kategori, judul: q('#ps-judul').value, nama: q('#ps-nama-kt').value, pesan: q('#ps-pesan').value, kaki }); if (n !== ke) return; cv.width = h.width; cv.height = h.height; cv.getContext('2d').drawImage(h, 0, 0); cv.dataset.siap = s.ukuran + '-' + s.jenis; } catch (e) { T.toast('Gambar belum bisa dibuat: ' + e.message, 'err'); } };
        m.querySelectorAll('[data-u]').forEach(b => { b.onclick = () => { s.ukuran = b.dataset.u; gambar(); }; }); m.querySelectorAll('[data-j]').forEach(b => { b.onclick = () => { s.jenis = b.dataset.j; isiKolom(); gambar(); }; });
        let tm = 0; ['#ps-judul', '#ps-nama-kt', '#ps-pesan'].forEach(z => { q(z).oninput = () => { clearTimeout(tm); tm = setTimeout(gambar, 260); }; }); isiKolom(); gambar();
        const nmBerkas = () => (o.berkas || 'kartu') + '-' + s.jenis + '-' + s.ukuran + '.png';
        if (q('#ps-unduh')) q('#ps-unduh').onclick = async () => { const b = await blob(cv), a = document.createElement('a'); a.href = URL.createObjectURL(b); a.download = nmBerkas(); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); T.toast('Gambar disimpan.'); };
        if (q('#ps-bagi') && navigator.canShare) blob(document.createElement('canvas')).catch(() => null).then(() => { const uji = new File(['x'], 'x.png', { type: 'image/png' }); if (!navigator.canShare({ files: [uji] })) return; q('#ps-bagi').hidden = false; q('#ps-bagi').onclick = async () => { try { await navigator.share({ files: [new File([await blob(cv)], nmBerkas(), { type: 'image/png' })] }); } catch (e) { /* dibatalkan */ } }; });
      }
    });
  }
  return { buat, buka, UKURAN, JENIS };
})();
