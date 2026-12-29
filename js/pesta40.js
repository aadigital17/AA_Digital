/**
 * pesta40.js — Suara, getar, dan efek meriah untuk Kado Spesial (v4.0).
 * Semua bunyi dibuat dari kode (WebAudio), jadi tidak ada berkas tambahan dan bebas royalti.
 *   TSDPesta.bunyi('pop') · TSDPesta.pasang(wrap, warna) → {letup, taburan, kembang, pita, kedip, sapu, lepas}
 */
window.TSDPesta = (function () {
  'use strict';
  let AC = null, G = null, bisu = false; try { bisu = localStorage.getItem('bd-sfx') === '0'; } catch (e) { }
  const tenang = () => matchMedia('(prefers-reduced-motion: reduce)').matches;
  const siap = () => { try { if (!AC) { AC = new (window.AudioContext || window.webkitAudioContext)(); G = AC.createDynamicsCompressor(); G.threshold.value = -16; const v = AC.createGain(); v.gain.value = .85; G.connect(v); v.connect(AC.destination); } if (AC.state === 'suspended') AC.resume(); return AC; } catch (e) { return null; } };
  const nada = (f, t, d, j, k, f2) => { if (!siap()) return; const o = AC.createOscillator(), g = AC.createGain(), m = AC.currentTime + (t || 0) + .005; o.type = j || 'sine'; o.frequency.setValueAtTime(f, m); if (f2) o.frequency.exponentialRampToValueAtTime(f2, m + d); g.gain.setValueAtTime(.0001, m); g.gain.linearRampToValueAtTime(k || .14, m + .012); g.gain.exponentialRampToValueAtTime(.0007, m + d); o.connect(g); g.connect(G); o.start(m); o.stop(m + d + .04); };
  const desis = (t, d, k, f, q, f2) => { if (!siap()) return; const n = Math.floor(AC.sampleRate * d), b = AC.createBuffer(1, n, AC.sampleRate), a = b.getChannelData(0); for (let i = 0; i < n; i++) a[i] = Math.random() * 2 - 1; const s = AC.createBufferSource(), w = AC.createBiquadFilter(), g = AC.createGain(), m = AC.currentTime + (t || 0) + .005; s.buffer = b; w.type = 'bandpass'; w.frequency.setValueAtTime(f || 2000, m); if (f2) w.frequency.exponentialRampToValueAtTime(f2, m + d); w.Q.value = q || .8; g.gain.setValueAtTime(k || .1, m); g.gain.exponentialRampToValueAtTime(.0006, m + d); s.connect(w); w.connect(g); g.connect(G); s.start(m); };
  const T = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.7, 1318.5];
  const B = {
    tik: () => nada(420, 0, .06, 'square', .04), pop: () => { nada(420, 0, .1, 'sine', .22, 980); nada(1250, .05, .09, 'triangle', .07); }, ding: i => { const f = T[(i || 0) % 8] * 1.5; nada(f, 0, .8, 'sine', .16); nada(f * 2.76, 0, .35, 'sine', .035); },
    kilau: () => [0, 2, 4, 5, 7].forEach((q, i) => nada(T[q] * 2, i * .05, .45, 'sine', .06)), salah: () => { nada(240, 0, .16, 'triangle', .13, 190); nada(200, .15, .24, 'triangle', .13, 150); }, benar: () => { nada(T[2], 0, .18, 'triangle', .15); nada(T[5], .11, .5, 'triangle', .16); },
    wus: () => desis(0, .34, .16, 500, .7, 3800), kertas: () => { desis(0, .1, .1, 4200, .5); desis(.08, .16, .08, 2800, .5); }, gosok: () => desis(0, .07, .045, 5200, .6), kunci: () => { nada(1700, 0, .05, 'square', .05); nada(900, .09, .07, 'square', .07); desis(.09, .05, .08, 2400); }, tiup: () => desis(0, .5, .12, 900, .5, 300),
    drum: () => { for (let i = 0; i < 16; i++) desis(i * .055, .06, .035 + i * .005, 1500, .6); }, simbal: () => desis(0, 1.1, .11, 7600, .4), jingle: () => { [[0, 0], [2, .13], [4, .26], [5, .39], [4, .58], [5, .71]].forEach(q => { nada(T[q[0]], q[1], .34, 'triangle', .14); nada(T[q[0]] * 2, q[1], .22, 'sine', .04); }); },
    fanfare: () => { [[0, 0, .16], [0, .17, .12], [0, .3, .12], [2, .43, .28], [0, .72, .16], [2, .89, .16], [3, 1.06, .8]].forEach(q => { [1, 1.26, 1.5].forEach((h, i) => nada(T[q[0]] * h, q[1], q[2] + .16, 'sawtooth', i ? .03 : .05)); nada(T[q[0]], q[1], q[2] + .2, 'triangle', .1); }); desis(1.06, 1.3, .1, 7200, .4); },
    kembang: () => { nada(320, 0, .42, 'sine', .05, 1500); desis(.42, .5, .2, 900, .5, 260); desis(.55, .7, .05, 6400, .5); }, koin: () => { nada(988, 0, .09, 'square', .06); nada(1319, .08, .4, 'square', .06); }, putar: () => nada(880, 0, .025, 'square', .05), statis: k => desis(0, .16, .05 * (k === undefined ? 1 : k), 3000, .3), jantung: () => { nada(64, 0, .14, 'sine', .4); nada(56, .2, .18, 'sine', .32); }, lompat: () => nada(260, 0, .22, 'sine', .15, 620)
  };
  const bunyi = (k, x) => { if (bisu || !B[k]) return; try { B[k](x); } catch (e) { } };
  const getar = p => { if (tenang()) return; try { navigator.vibrate && navigator.vibrate(p || 12); } catch (e) { } };
  const atur = v => { bisu = v; try { localStorage.setItem('bd-sfx', v ? '0' : '1'); } catch (e) { } if (!v) bunyi('ding', 3); };

  /** Satu kanvas di atas halaman kado; jalan hanya saat ada partikel. */
  function pasang(wrap, c) {
    const cv = document.createElement('canvas'); cv.className = 'ps-kanvas'; cv.setAttribute('aria-hidden', 'true'); wrap.append(cv); const x = cv.getContext('2d'); let P = [], jalan = 0, mati = false, W = 0, H = 0, D = 1;
    const WRN = [c.ac, '#FFC81A', '#FF6F31', '#86E5B5', '#FF8FBF', '#7FB6FF', '#FFFFFF', c.pr];
    const ukur = () => { D = Math.min(devicePixelRatio || 1, 2); W = cv.clientWidth; H = cv.clientHeight; if (cv.width !== Math.round(W * D) || cv.height !== Math.round(H * D)) { cv.width = Math.round(W * D); cv.height = Math.round(H * D); } };
    const bin = (r, n) => { x.beginPath(); for (let i = 0; i < n * 2; i++) { const a = i * Math.PI / n - Math.PI / 2, q = i % 2 ? r * .42 : r; x[i ? 'lineTo' : 'moveTo'](Math.cos(a) * q, Math.sin(a) * q); } x.closePath(); x.fill(); };
    let akhir = 0; const gambar = m => {
      jalan = 0; if (mati) return; const dt = Math.min(.04, (m - akhir) / 1000 || .016); akhir = m; ukur(); x.setTransform(D, 0, 0, D, 0, 0); x.clearRect(0, 0, W, H);
      P = P.filter(p => (p.u += dt) < p.l); P.forEach(p => { if (p.u < 0) return; p.vy += (p.g || 0) * dt; p.vx *= 1 - (p.r || 0) * dt; p.vy *= 1 - (p.r || 0) * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += (p.va || 0) * dt; const k = 1 - p.u / p.l; x.save(); x.translate(p.x, p.y); x.rotate(p.a); x.globalAlpha = Math.min(1, k * 2.2); x.fillStyle = p.w; const s = p.s;
        if (p.j === 'bintang') bin(s * (.5 + .5 * k), 5); else if (p.j === 'kilau') { const z = s * Math.abs(Math.sin(p.u * 9 + p.f)); bin(z, 4); } else if (p.j === 'pita') { x.scale(1, Math.cos(p.u * 8 + p.f)); x.fillRect(-s * 1.4, -s * .3, s * 2.8, s * .6); } else if (p.j === 'hati') { x.scale(s / 16, s / 16); x.beginPath(); x.moveTo(0, 12); x.bezierCurveTo(-22, -4, -10, -18, 0, -7); x.bezierCurveTo(10, -18, 22, -4, 0, 12); x.fill(); } else { x.beginPath(); x.arc(0, 0, s * .5 * (p.kc ? k : 1), 0, 7); x.fill(); } x.restore(); });
      if (P.length) jalan = requestAnimationFrame(gambar); else x.clearRect(0, 0, W, H);
    };
    const mulai = () => { if (!jalan && !mati) { akhir = performance.now(); jalan = requestAnimationFrame(gambar); } }, A = Math.random, w = i => WRN[i % WRN.length], tambah = a => { if (P.length > 520) P = P.slice(-300); P.push.apply(P, a); mulai(); };
    const titik = e => { const r = cv.getBoundingClientRect(); return [e.clientX - r.left, e.clientY - r.top]; };
    const O = {
      /** Letupan bintang kecil di titik sentuh. */
      letup: (px, py, n, jenis) => { if (tenang()) return; const sk = wrap.offsetWidth ? wrap.getBoundingClientRect().width / wrap.offsetWidth || 1 : 1; px /= sk; py /= sk; tambah(Array.from({ length: n || 12 }, (_, i) => { const a = i / (n || 12) * 6.28 + A() * .4, v = 90 + A() * 170; return { x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 260, r: 1.6, a: A() * 6, va: 6, s: 5 + A() * 8, w: w(i), j: jenis || ['bintang', 'kilau', 'bintang', 'bulat'][i % 4], u: 0, l: .55 + A() * .45, f: A() * 6 }; })); },
      taburan: (n, sepi) => { if (tenang()) return; ukur(); tambah(Array.from({ length: n || 130 }, (_, i) => ({ x: i % 2 ? -8 : W + 8, y: H * (.45 + A() * .2), vx: (i % 2 ? 1 : -1) * (130 + A() * 430), vy: -260 - A() * 420, g: 520, r: .7, a: A() * 6, va: (A() - .5) * 14, s: 6 + A() * 7, w: w(i), j: ['pita', 'pita', 'bulat', 'bintang', 'hati'][i % 5], u: -A() * .25, l: 2.6 + A() * 1.4, f: A() * 6 }))); if (!sepi) bunyi('simbal'); },
      kembang: (n) => { if (tenang()) return; ukur(); Array.from({ length: n || 5 }, (_, k) => { const px = W * (.18 + A() * .64), py = H * (.14 + A() * .34), c1 = w(k), c2 = w(k + 3), t = k * .38; setTimeout(() => { if (!mati) bunyi('kembang'); }, t * 1000); tambah(Array.from({ length: 46 }, (_, i) => { const a = i / 46 * 6.28, v = (i % 2 ? 210 : 130) + A() * 40; return { x: px, y: py, vx: Math.cos(a) * v, vy: Math.sin(a) * v, g: 90, r: 1.5, a: 0, va: 2, s: i % 2 ? 6 : 8, w: i % 2 ? c1 : c2, j: i % 5 ? 'bulat' : 'kilau', kc: 1, u: -t - .42, l: 1.2 + A() * .5, f: A() * 6 }; })); }); },
      kedip: n => { if (tenang()) return; ukur(); tambah(Array.from({ length: n || 16 }, (_, i) => ({ x: A() * W, y: A() * H, vx: 0, vy: -8, a: 0, va: .6, s: 6 + A() * 9, w: w(i + 1), j: 'kilau', u: -A() * 1.6, l: 1.3 + A(), f: A() * 6 }))); },
      hati: (px, py) => O.letup(px, py, 14, 'hati'),
      /** Sapuan layar berlapis sebelum bagian baru muncul. */
      sapu: () => new Promise(r => { if (tenang()) return r(); const e = document.createElement('div'); e.className = 'ps-sapu'; e.innerHTML = '<i></i><i></i><i></i>'; wrap.append(e); bunyi('wus'); setTimeout(r, 330); setTimeout(() => e.remove(), 900); }),
      lepas: () => { mati = true; cancelAnimationFrame(jalan); wrap.removeEventListener('pointerdown', ketuk, true); clearInterval(kd); cv.remove(); }, ukuran: () => { ukur(); return [W, H]; }, titik
    };
    let mk = 0; const ketuk = e => { const t = performance.now(); if (t - mk < 70) return; mk = t; siap(); const p = titik(e), b = e.target.closest && e.target.closest('button,a,.wd,[data-main]'); O.letup(p[0], p[1], b ? 16 : 8); if (b && !b.classList.contains('musik') && !b.closest('[data-sepi]')) { bunyi('pop'); getar(10); } };
    wrap.addEventListener('pointerdown', ketuk, true); O.kedip(14); const kd = setInterval(() => { if (!document.hidden && wrap.isConnected) O.kedip(7); }, 2600); return O;
  }
  return { bunyi, getar, pasang, tenang, atur, bisu: () => bisu, daftar: Object.keys(B) };
})();
