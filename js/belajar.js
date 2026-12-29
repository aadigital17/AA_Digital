/* Alat Belajar bungsaini.digital — mesin latihan (versi web appweb & file HTML).
   AABelajar.mulai({ el, data, paket: 'anak'|'pelajar'|'english'|'lansia', judul }) */
(function () {
  'use strict';
  let el, D, P, O, jam = null;
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const rnd = (a, b) => a + Math.floor(Math.random() * (b - a + 1));
  const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = rnd(0, i); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const simpan = (k, v) => { try { localStorage.setItem('aab_' + P + '_' + k, JSON.stringify(v)); } catch (e) { /* mode privat */ } };
  const ambil = (k, d) => { try { const v = localStorage.getItem('aab_' + P + '_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const $ = q => el.querySelector(q), $$ = q => Array.from(el.querySelectorAll(q));
  const hariIni = () => { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); };
  function toast(t) { const d = document.createElement('div'); d.className = 'ts'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
  // ---------- suara ----------
  let AC = null;
  function nada(f, d, t) { if (ambil('bisu', false)) return; try { AC = AC || new (window.AudioContext || window.webkitAudioContext)(); const o = AC.createOscillator(), g = AC.createGain(), w = AC.currentTime + (t || 0); o.type = 'triangle'; o.frequency.value = f; g.gain.setValueAtTime(.16, w); g.gain.exponentialRampToValueAtTime(.001, w + d); o.connect(g); g.connect(AC.destination); o.start(w); o.stop(w + d); } catch (e) { /* tanpa suara */ } }
  const bunyi = { y: () => { nada(660, .14); nada(880, .22, .1); }, n: () => nada(220, .25), m: () => { nada(523, .16); nada(659, .16, .14); nada(784, .34, .28); } };
  const bisaUcap = 'speechSynthesis' in window;
  function ucap(t, lang) { if (!bisaUcap) return toast('Browser ini belum mendukung suara.'); try { const u = new SpeechSynthesisUtterance(t); u.lang = lang || 'id-ID'; u.rate = lang === 'en-US' ? .9 : .85; const v = speechSynthesis.getVoices().find(x => x.lang.replace('_', '-').startsWith(u.lang.slice(0, 2))); if (v) u.voice = v; speechSynthesis.cancel(); speechSynthesis.speak(u); } catch (e) { /* abaikan */ } }
  // ---------- kerangka ----------
  const bintang = () => ambil('bintang', 0);
  function tambah(n) { simpan('bintang', bintang() + n); const h = ambil('hari', {}); h[hariIni()] = (h[hariIni()] || 0) + n; const k = Object.keys(h); while (k.length > 60) delete h[k.shift()]; simpan('hari', h); }
  function layar(judul, sub, isi, balik) {
    if (jam) { clearInterval(jam); jam = null; } if (bisaUcap) speechSynthesis.cancel();
    el.innerHTML = '<div class="ap"><header class="at">' + (balik ? '<button class="kb" id="kb" aria-label="Kembali">←</button>' : '') + '<div class="jd"><b>' + esc(judul) + '</b>' + (sub ? '<small>' + esc(sub) + '</small>' : '') + '</div><span class="bt" aria-label="Jumlah bintang">⭐ <span id="bt">' + bintang() + '</span></span></header><main class="is">' + isi + '</main><footer class="kk">' + esc(O.judul) + ' · bungsaini.digital</footer></div>';
    if (balik) $('#kb').onclick = balik; window.scrollTo(0, 0);
  }
  function pilih(judul, sub, daftar, balik, cat) {
    layar(judul, sub, '<div class="ub">' + daftar.map((x, i) => '<button data-i="' + i + '"><span class="ik">' + x.ik + '</span><b>' + esc(x.nama) + '</b><small>' + esc(x.ket || '') + '</small></button>').join('') + '</div>' + (cat ? '<p class="pt">' + esc(cat) + '</p>' : ''), balik);
    $$('.ub button').forEach(b => b.onclick = () => daftar[+b.dataset.i].buka());
  }
  function hasil(benar, total, ulang, balik, teks) {
    const r = benar / total, n = r >= .9 ? 3 : r >= .6 ? 2 : benar ? 1 : 0; tambah(n); bunyi.m();
    layar('Selesai', '', '<div class="kt hs"><div class="em">' + (r >= .9 ? '🏆' : r >= .6 ? '🎉' : '💪') + '</div><h2>' + (r >= .9 ? 'Luar biasa!' : r >= .6 ? 'Bagus sekali!' : 'Terus berlatih, ya!') + '</h2><div class="bs">' + benar + '/' + total + '</div><p class="ld">' + esc(teks || 'Kamu mendapat ' + n + ' bintang.') + '</p><div>' + '⭐'.repeat(n) + '</div></div><div class="rw"><button class="b" id="ul">Main lagi</button><button class="b g" id="mn">Pilih yang lain</button></div>', balik);
    $('#ul').onclick = ulang; $('#mn').onclick = balik;
  }
  /* kuis pilihan ganda: buat() → {html, benar, opsi[], panjang, ucap:[teks,bahasa], ket} */
  function kuis(judul, sub, buat, n, balik, ulang) {
    let i = 0, benar = 0;
    (function soal() {
      if (i >= n) return hasil(benar, n, ulang, balik);
      const q = buat(i); let selesai = false;
      layar(judul, sub, '<div class="pg"><i style="width:' + (i / n * 100) + '%"></i></div><div class="kt so" id="so">' + q.html + (q.ucap ? '<button class="b g" id="uc">🔊 Dengarkan</button>' : '') + '</div><div class="op' + (q.panjang ? ' pj' : '') + '">' + q.opsi.map((o, k) => '<button data-k="' + k + '">' + esc(o) + '</button>').join('') + '</div><div class="kb2" id="kbr" role="status">Soal ' + (i + 1) + ' dari ' + n + '</div>', balik);
      if (q.ucap) { $('#uc').onclick = () => ucap(q.ucap[0], q.ucap[1]); if (q.auto) setTimeout(() => ucap(q.ucap[0], q.ucap[1]), 250); }
      $$('.op button').forEach(b => b.onclick = () => {
        if (selesai) return; selesai = true; const ok = q.opsi[+b.dataset.k] === q.benar, k = $('#kbr');
        $$('.op button').forEach(x => { if (q.opsi[+x.dataset.k] === q.benar) x.classList.add('y'); }); if (!ok) b.classList.add('n');
        ok ? (benar++, bunyi.y()) : bunyi.n(); k.className = 'kb2 ' + (ok ? 'y' : 'n'); k.textContent = (ok ? 'Benar! ' : 'Jawabannya ' + q.benar + '. ') + (q.ket || ''); i++;
        setTimeout(soal, ok ? (q.ket ? 1500 : 850) : (q.ket ? 2800 : 1900));
      });
    })();
  }
  const opsiAngka = (b, j) => { const s = new Set([b]); let c = 0; while (s.size < 4 && c++ < 200) { const x = b + rnd(-j, j); if (x >= 0) s.add(x); } return acak([...s]).map(String); };
  const opsiDari = (b, semua, n) => acak([b].concat(acak([...new Set(semua)].filter(x => x !== b)).slice(0, (n || 4) - 1)));
  // ---------- memori ----------
  function memori(gb, pasang, balik, ulang) {
    const k = acak(acak(gb).slice(0, pasang).flatMap(x => [x, x])); let buka = [], dapat = 0, langkah = 0, kunci = false;
    layar('Kartu Pasangan', 'Temukan ' + pasang + ' pasang gambar yang sama', '<div class="mm" style="' + (pasang === 3 ? 'grid-template-columns:repeat(3,1fr)' : '') + '">' + k.map((x, i) => '<button data-i="' + i + '" aria-label="Kartu ' + (i + 1) + '">' + x + '</button>').join('') + '</div><div class="kb2" id="kbr">Langkah: 0</div>', balik);
    $$('.mm button').forEach(b => b.onclick = () => {
      if (kunci || b.classList.contains('bk') || b.classList.contains('jd')) return; b.classList.add('bk'); buka.push(b); nada(440, .07); if (buka.length < 2) return;
      langkah++; $('#kbr').textContent = 'Langkah: ' + langkah; const [x, y] = buka; buka = [];
      if (k[x.dataset.i] === k[y.dataset.i]) { x.className = y.className = 'jd'; bunyi.y(); if (++dapat === pasang) setTimeout(() => hasil(langkah <= pasang * 2 ? 10 : langkah <= pasang * 3 ? 8 : 5, 10, ulang, balik, 'Selesai dalam ' + langkah + ' langkah.'), 700); }
      else { kunci = true; setTimeout(() => { x.classList.remove('bk'); y.classList.remove('bk'); kunci = false; }, P === 'lansia' ? 1500 : 900); }
    });
  }
  // ---------- kartu hafalan (Leitner 3 kotak) ----------
  function kartu(judul, kunci, isi, balik, bhs) {
    const kot = ambil('kotak_' + kunci, {}), urut = acak(isi.map((x, i) => i)).sort((a, b) => (kot[isi[a][0]] || 0) - (kot[isi[b][0]] || 0)).slice(0, 20); let i = 0, hafal = 0;
    (function tampil() {
      if (i >= urut.length) return hasil(hafal, urut.length, () => kartu(judul, kunci, isi, balik, bhs), balik, 'Kartu yang belum hafal akan muncul lebih dulu di sesi berikutnya.');
      const c = isi[urut[i]]; let bl = false;
      layar(judul, 'Kartu ' + (i + 1) + ' dari ' + urut.length, '<div class="pg"><i style="width:' + (i / urut.length * 100) + '%"></i></div><button class="fl" id="fl"><span class="dp' + (c[0].length > 16 ? ' rm' : '') + '">' + esc(c[0]) + '</span><small>Ketuk untuk melihat jawabannya</small></button><div class="rw">' + (bhs ? '<button class="b g" id="uc">🔊 Suara</button>' : '') + '<button class="b g" id="bl">Belum hafal</button><button class="b" id="hf">Sudah hafal</button></div>', balik);
      const lanjut = ok => { kot[c[0]] = ok ? Math.min(3, (kot[c[0]] || 0) + 1) : 0; simpan('kotak_' + kunci, kot); if (ok) hafal++; i++; tampil(); };
      $('#fl').onclick = () => { bl = !bl; const f = $('#fl'); f.classList.toggle('bl', bl); f.innerHTML = bl ? '<span class="dp rm">' + esc(c[1]) + '</span>' + (c[2] ? '<small>' + esc(c[2]) + '</small>' : '') : '<span class="dp' + (c[0].length > 16 ? ' rm' : '') + '">' + esc(c[0]) + '</span><small>Ketuk untuk melihat jawabannya</small>'; };
      if (bhs) $('#uc').onclick = () => ucap(c[0], bhs); $('#bl').onclick = () => lanjut(false); $('#hf').onclick = () => { bunyi.y(); lanjut(true); };
    })();
  }
  // ---------- susun (huruf / kata) ----------
  function susun(judul, buat, n, balik, ulang) {
    let i = 0, benar = 0;
    (function soal() {
      if (i >= n) return hasil(benar, n, ulang, balik);
      const q = buat(i), pot = acak(q.bagian.map((t, k) => ({ t, k }))); let isi = [], salah = false; const kl = q.kata ? ' kl' : '';
      layar(judul, 'Soal ' + (i + 1) + ' dari ' + n, '<div class="pg"><i style="width:' + (i / n * 100) + '%"></i></div><div class="kt so" style="min-height:150px">' + q.html + '</div><div class="kos' + kl + '" id="ks"></div><div class="hr' + kl + '">' + pot.map((p, k) => '<button data-k="' + k + '">' + esc(p.t) + '</button>').join('') + '</div><div class="kb2" id="kbr" role="status"></div><div class="rw"><button class="b g" id="hp">⌫ Hapus</button><button class="b g" id="lw">Lihat jawaban</button></div>', balik);
      const gb = () => { $('#ks').innerHTML = q.bagian.map((_, k) => '<span class="' + (isi[k] != null ? 'is2' : '') + '">' + (isi[k] != null ? esc(pot[isi[k]].t) : '') + '</span>').join(''); $$('.hr button').forEach(b => b.disabled = isi.includes(+b.dataset.k)); }; gb();
      const habis = ok => { const k = $('#kbr'); k.className = 'kb2 ' + (ok ? 'y' : 'n'); k.textContent = (ok ? 'Benar! ' : 'Jawabannya: ') + q.bagian.join(q.kata ? ' ' : ''); if (q.ucap) ucap(q.ucap[0], q.ucap[1]); if (ok && !salah) benar++; $$('.hr button,.rw button').forEach(b => b.disabled = true); i++; setTimeout(soal, ok ? 1500 : 2600); };
      $$('.hr button').forEach(b => b.onclick = () => { isi.push(+b.dataset.k); nada(500, .06); gb(); if (isi.length < q.bagian.length) return; if (isi.map(k => pot[k].t).join('|') === q.bagian.join('|')) { bunyi.y(); habis(true); } else { salah = true; bunyi.n(); $('#kbr').className = 'kb2 n'; $('#kbr').textContent = 'Belum tepat, coba lagi.'; isi = []; setTimeout(() => $('#ks') && gb(), 500); } });
      $('#hp').onclick = () => { isi.pop(); gb(); }; $('#lw').onclick = () => { salah = true; habis(false); };
    })();
  }
  const rp = n => 'Rp' + String(n).replace(/\B(?=(\d{3})+$)/g, '.');
  // ---------- ANAK ----------
  const gbr = () => D.anak.map(x => x[0]);
  const HIT = [
    ['🍎', 'Tambah sampai 10', 'TK – kelas 1', () => { const a = rnd(1, 5), b = rnd(1, 5), g = D.anak[rnd(16, 31)][0]; return [a + ' + ' + b, a + b, 3, '<div class="bj">' + g.repeat(a) + ' <b>+</b> ' + g.repeat(b) + '</div>']; }],
    ['🎈', 'Kurang sampai 10', 'TK – kelas 1', () => { const a = rnd(3, 10), b = rnd(1, a - 1); return [a + ' − ' + b, a - b, 3]; }],
    ['🚀', 'Tambah & kurang sampai 100', 'Kelas 2 – 3', () => { const t = Math.random() < .5, a = rnd(12, 70), b = t ? rnd(5, 99 - a) : rnd(5, a - 1); return [a + (t ? ' + ' : ' − ') + b, t ? a + b : a - b, 11]; }],
    ['✖️', 'Perkalian 1 – 10', 'Kelas 2 – 4', () => { const a = rnd(2, 10), b = rnd(2, 10); return [a + ' × ' + b, a * b, 9]; }],
    ['➗', 'Pembagian', 'Kelas 3 – 5', () => { const a = rnd(2, 10), b = rnd(2, 10); return [a * b + ' ÷ ' + a, b, 4]; }],
    ['🧩', 'Campuran', 'Kelas 4 – 6', () => { const a = rnd(2, 9), b = rnd(2, 9), c = rnd(1, 20); return [a + ' × ' + b + ' + ' + c, a * b + c, 10]; }]];
  const mulaiHitung = (h, balik) => kuis(h[1], h[2], () => { const q = h[3](); return { html: (q[3] || '') + '<div class="bs">' + q[0] + ' = ?</div>', benar: String(q[1]), opsi: opsiAngka(q[1], q[2]) }; }, 10, balik, () => mulaiHitung(h, balik));
  function jamSvg(j, m) { const r = (a, p) => [100 + p * Math.sin(a * Math.PI / 180), 100 - p * Math.cos(a * Math.PI / 180)]; const [hx, hy] = r((j % 12) * 30 + m / 2, 46), [mx, my] = r(m * 6, 68); let t = ''; for (let i = 1; i <= 12; i++) { const [x, y] = r(i * 30, 78); t += '<text x="' + x + '" y="' + (y + 6) + '" text-anchor="middle" font-size="17" font-weight="800" fill="currentColor">' + i + '</text>'; } return '<svg viewBox="0 0 200 200" width="230" role="img" aria-label="Jam dinding"><circle cx="100" cy="100" r="94" fill="none" stroke="var(--ak)" stroke-width="9"/>' + t + '<path d="M100 100L' + hx + ' ' + hy + '" stroke="currentColor" stroke-width="9" stroke-linecap="round"/><path d="M100 100L' + mx + ' ' + my + '" stroke="var(--no)" stroke-width="5" stroke-linecap="round"/><circle cx="100" cy="100" r="7" fill="currentColor"/></svg>'; }
  const jamT = (j, m) => (j < 10 ? '0' : '') + j + '.' + (m < 10 ? '0' : '') + m;
  function belajarJam(lv, balik) { const l = [[0], [0, 30], [0, 15, 30, 45], [5, 10, 20, 25, 35, 40, 50, 55]][lv]; kuis('Belajar Jam', 'Jarum pendek = jam, jarum panjang = menit', () => { const j = rnd(1, 12), m = l[rnd(0, l.length - 1)], b = jamT(j, m), s = new Set([b]); while (s.size < 4) s.add(jamT(rnd(1, 12), l[rnd(0, l.length - 1)])); return { html: jamSvg(j, m) + '<div class="td">Pukul berapa ini?</div>', benar: b, opsi: acak([...s]) }; }, 8, balik, () => belajarJam(lv, balik)); }
  function huruf(balik) {
    const H = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ'.split(''), kt = {}; D.anak.forEach(x => { const c = x[1][0].toUpperCase(); if (!kt[c]) kt[c] = x; });
    let mode = 0; const V = ['a', 'i', 'u', 'e', 'o'], K = 'bcdghjklmnprstwy'.split('');
    (function g() {
      const isi = mode === 0 ? H.map(h => [h, kt[h] ? kt[h][0] + ' ' + kt[h][1] : '', kt[h] ? h + '. ' + h + ', ' + kt[h][1] : h]) : mode === 1 ? K.flatMap(k => V.map(v => [k + v, '', k + v])) : Array.from({ length: 50 }, (_, i) => [String(i + 1), '', String(i + 1)]);
      layar('Huruf, Suku Kata, Angka', 'Ketuk kartu untuk mendengar', '<div class="pl">' + ['Huruf A – Z', 'Suku kata', 'Angka 1 – 50'].map((t, i) => '<button class="' + (i === mode ? 'on' : '') + '" data-m="' + i + '">' + t + '</button>').join('') + '</div><div class="gr">' + isi.map((x, i) => '<button data-i="' + i + '">' + x[0] + (x[1] ? '<small>' + x[1] + '</small>' : '') + '</button>').join('') + '</div>', balik);
      $$('.pl button').forEach(b => b.onclick = () => { mode = +b.dataset.m; g(); });
      $$('.gr button').forEach(b => b.onclick = () => { $$('.gr .nw').forEach(x => x.classList.remove('nw')); b.classList.add('nw'); ucap(isi[+b.dataset.i][2]); });
    })();
  }
  const tebak = b => kuis('Tebak Gambar', 'Gambar apa ini?', () => { const x = D.anak[rnd(0, D.anak.length - 1)]; return { html: '<div class="em">' + x[0] + '</div>', benar: x[1], opsi: opsiDari(x[1], D.anak.map(y => y[1])), ucap: [x[1], 'id-ID'] }; }, 10, b, () => tebak(b));
  const eja = b => { const p = acak(D.anak.filter(x => /^[a-z]{3,7}$/.test(x[1]))); susun('Susun Huruf', i => ({ html: '<div class="em">' + p[i][0] + '</div>', bagian: p[i][1].split(''), ucap: [p[i][1], 'id-ID'] }), 8, b, () => eja(b)); };
  const lvMemori = (b, gb, pas) => pilih('Kartu Pasangan', 'Pilih tingkat', pas.map((p, i) => ({ ik: ['🌱', '🌿', '🌳', '🏔️'][i], nama: p + ' pasang', ket: ['Mudah', 'Sedang', 'Menantang', 'Ahli'][i], buka: function f() { memori(gb, p, () => lvMemori(b, gb, pas), f); } })), b);
  // ---------- PELAJAR ----------
  function fokus(balik) {
    let kerja = ambil('fk', 25), sisa = kerja * 60, jalan = false, rehat = false, akhir = 0; const j = ambil('fokus', {}), tl = document.title;
    layar('Timer Fokus', 'Belajar fokus, lalu istirahat 5 menit', '<div class="pl">' + [15, 25, 45].map(m => '<button data-m="' + m + '" class="' + (m === kerja ? 'on' : '') + '">' + m + ' menit</button>').join('') + '</div><div class="kt so"><div class="td" id="st">Siap belajar?</div><div class="jm" id="jm"></div></div><div class="rw"><button class="b" id="mu">Mulai</button><button class="b g" id="rs">Ulang</button></div><p class="pt">Sesi selesai hari ini: <b id="ss">' + (j[hariIni()] || 0) + '</b>. Biarkan halaman ini tetap terbuka agar bunyi pengingat terdengar.</p>', () => { document.title = tl; balik(); });
    const g = () => { if ($('#jm')) { const t = Math.floor(sisa / 60) + ':' + String(sisa % 60).padStart(2, '0'); $('#jm').textContent = t; document.title = jalan ? t + ' · ' + tl : tl; } }; g();
    const stop = () => { jalan = false; clearInterval(jam); jam = null; $('#mu').textContent = 'Mulai'; };
    $('#mu').onclick = () => { if (jalan) { stop(); return g(); } jalan = true; akhir = Date.now() + sisa * 1000; $('#mu').textContent = 'Jeda'; $('#st').textContent = rehat ? 'Istirahat dulu' : 'Fokus belajar'; nada(1, .01); jam = setInterval(() => { sisa = Math.max(0, Math.round((akhir - Date.now()) / 1000)); if (sisa) return g(); stop(); bunyi.m(); setTimeout(bunyi.m, 900); if (!rehat) { j[hariIni()] = (j[hariIni()] || 0) + 1; simpan('fokus', j); tambah(2); $('#ss').textContent = j[hariIni()]; $('#bt').textContent = bintang(); } rehat = !rehat; sisa = (rehat ? 5 : kerja) * 60; $('#st').textContent = rehat ? 'Hebat! Waktunya istirahat 5 menit' : 'Siap sesi berikutnya?'; g(); }, 250); };
    $('#rs').onclick = () => { stop(); rehat = false; sisa = kerja * 60; $('#st').textContent = 'Siap belajar?'; g(); };
    $$('.pl button').forEach(b => b.onclick = () => { kerja = +b.dataset.m; simpan('fk', kerja); $$('.pl button').forEach(x => x.classList.toggle('on', x === b)); $('#rs').onclick(); });
  }
  function kilat(balik) {
    let skor = 0, sisa = 60, akhir = Date.now() + 60000, b; const rek = ambil('kilat', 0);
    layar('Hitung Kilat', 'Rekor: ' + rek + ' benar dalam 60 detik', '<div class="pg"><i id="wk" style="width:100%"></i></div><div class="kt so"><div class="bs" id="sl"></div></div><div class="op"></div><div class="kb2" id="kbr">Skor: 0</div>', balik);
    const soal = () => { const t = rnd(0, 3), x = rnd(2, 12), y = rnd(2, 12), a = rnd(11, 89), c = rnd(4, 60); const q = t === 0 ? [x + ' × ' + y, x * y] : t === 1 ? [x * y + ' ÷ ' + x, y] : t === 2 ? [a + ' + ' + c, a + c] : [Math.max(a, c) + ' − ' + Math.min(a, c), Math.abs(a - c)]; b = String(q[1]); $('#sl').textContent = q[0]; $('.op').innerHTML = opsiAngka(q[1], 9).map(o => '<button>' + o + '</button>').join(''); $$('.op button').forEach(z => z.onclick = () => { if (z.textContent === b) { skor++; bunyi.y(); } else { skor = Math.max(0, skor - 1); bunyi.n(); } $('#kbr').textContent = 'Skor: ' + skor; soal(); }); }; soal();
    jam = setInterval(() => { sisa = (akhir - Date.now()) / 1000; if ($('#wk')) $('#wk').style.width = Math.max(0, sisa / .6) + '%'; if (sisa <= 0) { clearInterval(jam); jam = null; const baru = skor > rek; if (baru) simpan('kilat', skor); hasil(Math.min(skor, 20), 20, () => kilat(balik), balik, 'Skor kamu ' + skor + (baru ? '. Rekor baru!' : '. Rekor: ' + Math.max(rek, skor) + '.')); } }, 200);
  }
  function kartuku(balik) {
    const d = ambil('kartuku', []);
    layar('Kartu Buatanku', d.length + ' kartu tersimpan di perangkat ini', '<div class="kt" style="display:grid;gap:12px"><div class="g2"><div class="fd"><label for="dp">Sisi depan (pertanyaan)</label><input id="dp" maxlength="200" placeholder="Contoh: Ibu kota Kalimantan Timur"></div><div class="fd"><label for="bk">Sisi belakang (jawaban)</label><input id="bk" maxlength="300" placeholder="Contoh: Samarinda"></div></div><button class="b" id="sm">Tambah kartu</button></div><div class="rw"><button class="b" id="lt"' + (d.length ? '' : ' disabled') + '>Mulai latihan</button><button class="b g" id="im">Tempel banyak kartu</button></div><div class="tk">' + d.map((x, i) => '<div class="r"><div><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></div><button data-i="' + i + '" aria-label="Hapus kartu">🗑</button></div>').join('') + '</div>', balik);
    $('#sm').onclick = () => { const a = $('#dp').value.trim(), b = $('#bk').value.trim(); if (!a || !b) return toast('Isi kedua sisi kartu.'); d.unshift([a, b]); simpan('kartuku', d); kartuku(balik); $('#dp').focus(); };
    $('#lt').onclick = () => kartu('Kartu Buatanku', 'ku', d, () => kartuku(balik));
    $$('.tk button').forEach(b => b.onclick = () => { d.splice(+b.dataset.i, 1); simpan('kartuku', d); kartuku(balik); });
    $('#im').onclick = () => { layar('Tempel banyak kartu', 'Satu baris = satu kartu', '<div class="fd"><label for="tx">Tulis: pertanyaan | jawaban</label><textarea id="tx" placeholder="Mitokondria | Tempat respirasi sel&#10;Proklamasi | 17 Agustus 1945"></textarea></div><button class="b" id="ok">Simpan kartu</button>', () => kartuku(balik)); $('#ok').onclick = () => { const n = $('#tx').value.split('\n').map(r => r.split(/\||\t/).map(s => s.trim())).filter(r => r[0] && r[1]).map(r => [r[0].slice(0, 200), r[1].slice(0, 300)]); if (!n.length) return toast('Belum ada baris yang sesuai format.'); simpan('kartuku', n.concat(d).slice(0, 500)); toast(n.length + ' kartu tersimpan'); kartuku(balik); }; };
  }
  function target(balik) {
    layar('Target Nilai', 'Berapa nilai yang dibutuhkan di ujian berikutnya?', '<div class="kt" style="display:grid;gap:14px"><div class="fd"><label for="nl">Nilai yang sudah ada (pisahkan dengan spasi)</label><input id="nl" inputmode="decimal" placeholder="78 82 75"></div><div class="g2"><div class="fd"><label for="tg">Target rata-rata</label><input id="tg" inputmode="decimal" value="80"></div><div class="fd"><label for="ss2">Sisa ulangan</label><input id="ss2" inputmode="numeric" value="1"></div></div></div><div class="kt so" style="min-height:170px"><div class="td" id="hs1">Isi nilaimu dulu</div><div class="bs" id="hs2">–</div></div>', balik);
    const h = () => { const a = ($('#nl').value.replace(/(\d),(\d)/g, '$1.$2').match(/\d+(\.\d+)?/g) || []).map(Number), t = parseFloat($('#tg').value.replace(',', '.')), s = Math.max(1, parseInt($('#ss2').value, 10) || 1); if (!a.length || !t) return; const r = a.reduce((x, y) => x + y, 0), b = (t * (a.length + s) - r) / s; $('#hs1').textContent = 'Rata-rata sekarang ' + (r / a.length).toFixed(1).replace('.', ',') + '. ' + (b <= 0 ? 'Target sudah tercapai!' : b > 100 ? 'Butuh di atas 100. Coba turunkan target atau tambah ulangan.' : 'Nilai rata-rata yang dibutuhkan:'); $('#hs2').textContent = b <= 0 ? '🎉' : b.toFixed(1).replace('.', ','); }; ['nl', 'tg', 'ss2'].forEach(i => $('#' + i).oninput = h);
  }
  // ---------- ENGLISH ----------
  const semuaKata = () => D.inggris.flatMap(t => t.isi);
  const tema = (judul, sub, balik, buka, campur) => pilih(judul, sub, (campur ? [{ ik: '🎯', nama: 'Campuran', ket: semuaKata().length + ' kata', buka: () => buka({ nama: 'Campuran', isi: semuaKata() }) }] : []).concat(D.inggris.map((t, i) => ({ ik: ['💼', '📧', '✈️', '🛍️', '🩺', '🍜', '🏠', '⚡', '😊', '🧭'][i], nama: t.nama, ket: t.isi.length + ' kata', buka: () => buka(t) }))), balik);
  const kEng = (t, m, b) => kuis(t.nama, ['Pilih artinya', 'Pilih bahasa Inggrisnya', 'Dengar, lalu pilih kata yang tepat'][m], () => { const x = t.isi[rnd(0, t.isi.length - 1)]; return m === 1 ? { html: '<div class="bs">' + esc(x[1]) + '</div>', benar: x[0], opsi: opsiDari(x[0], t.isi.map(y => y[0])), ket: x[2] } : { html: m === 0 ? '<div class="bs">' + esc(x[0]) + '</div>' : '<div class="em">🎧</div>', benar: m === 0 ? x[1] : x[0], opsi: opsiDari(m === 0 ? x[1] : x[0], t.isi.map(y => y[m === 0 ? 1 : 0])), ucap: [x[0], 'en-US'], auto: m === 2, ket: m === 0 ? x[2] : x[1] }; }, 10, b, () => kEng(t, m, b));
  const kalimat = b => { const s = acak(D.frasa.flatMap(f => f.isi).filter(x => { const n = x[0].split(' ').length; return n >= 4 && n <= 8; })); susun('Susun Kalimat', i => ({ html: '<div class="td">' + esc(s[i][1]) + '</div>', bagian: s[i][0].split(' '), kata: 1, ucap: [s[i][0], 'en-US'] }), 8, b, () => kalimat(b)); };
  function frasa(b) { const i0 = { i: 0 }; (function g() { const f = D.frasa[i0.i]; layar('Frasa Siap Pakai', 'Ketuk 🔊 untuk mendengar', '<div class="pl">' + D.frasa.map((x, i) => '<button data-m="' + i + '" class="' + (i === i0.i ? 'on' : '') + '">' + esc(x.nama) + '</button>').join('') + '</div><div class="tk">' + f.isi.map((x, i) => '<div class="r"><div><b>' + esc(x[0]) + '</b><small>' + esc(x[1]) + '</small></div><button data-i="' + i + '" aria-label="Dengarkan">🔊</button></div>').join('') + '</div>', b); $$('.pl button').forEach(z => z.onclick = () => { i0.i = +z.dataset.m; g(); }); $$('.tk button').forEach(z => z.onclick = () => ucap(f.isi[+z.dataset.i][0], 'en-US')); })(); }
  // ---------- LANSIA ----------
  function urut(n, balik) { let k = 1, salah = 0; const t0 = Date.now(); layar('Urutan Angka', 'Sentuh angka 1 sampai ' + n + ' secara berurutan', '<div class="kb2" id="kbr">Cari angka 1</div><div class="gr" style="grid-template-columns:repeat(' + (n > 12 ? 4 : 3) + ',1fr)">' + acak(Array.from({ length: n }, (_, i) => i + 1)).map(x => '<button>' + x + '</button>').join('') + '</div>', balik); $$('.gr button').forEach(b => b.onclick = () => { if (+b.textContent !== k) { salah++; return bunyi.n(); } nada(400 + k * 25, .12); b.classList.add('nw'); b.disabled = true; if (++k > n) return setTimeout(() => hasil(Math.max(1, 10 - salah), 10, () => urut(n, balik), balik, 'Selesai dalam ' + Math.round((Date.now() - t0) / 1000) + ' detik.'), 500); $('#kbr').textContent = 'Cari angka ' + k; }); }
  const WRN = [['MERAH', '#C62828'], ['BIRU', '#1557C0'], ['HIJAU', '#1B7A3D'], ['UNGU', '#7A2BA8'], ['HITAM', '#111111']];
  const warna = b => kuis('Warna atau Kata', 'Pilih WARNA tulisannya, bukan bunyinya', () => { const a = rnd(0, 4); let c = rnd(0, 4); if (c === a) c = (c + 1) % 5; return { html: '<div class="bs" style="color:' + WRN[c][1] + '">' + WRN[a][0] + '</div><div class="td">Tulisan ini berwarna apa?</div>', benar: WRN[c][0], opsi: opsiDari(WRN[c][0], [WRN[a][0]].concat(WRN.map(x => x[0]))) }; }, 10, b, () => warna(b));
  const pepatah = b => { const s = acak(D.lansia); kuis('Lengkapi Peribahasa', 'Pilih lanjutan yang tepat', i => ({ html: '<div class="td">' + esc(s[i][0]) + ' …</div>', benar: s[i][1], opsi: acak(s[i].slice(1)), panjang: 1 }), 10, b, () => pepatah(b)); };
  const BLJ = [['🥚', 'Telur', 14000], ['🍌', 'Pisang', 12000], ['🥬', 'Sayur', 5000], ['🍞', 'Roti', 16000], ['🍅', 'Tomat', 8000], ['🐟', 'Ikan', 25000], ['🍵', 'Teh', 7000], ['🧅', 'Bawang', 10000]];
  const belanja = b => kuis('Hitung Belanja', 'Berapa jumlahnya, atau berapa kembaliannya?', i => { const a = acak(BLJ).slice(0, 2), t = a[0][2] + a[1][2], kb = i % 2; const by = t < 20000 ? 20000 : 50000, j = kb ? by - t : t; const s = new Set([j]); while (s.size < 4) { const x = j + rnd(-5, 5) * 1000; if (x > 0) s.add(x); } return { html: a.map(x => '<div class="td">' + x[0] + ' ' + x[1] + ' ' + rp(x[2]) + '</div>').join('') + (kb ? '<div class="td">Dibayar ' + rp(by) + '. Kembaliannya?</div>' : '<div class="td">Jumlahnya?</div>'), benar: rp(j), opsi: acak([...s]).map(rp) }; }, 8, b, () => belanja(b));
  function ingat(n, balik) { const s = acak(D.anak).slice(0, n + 6), ya = s.slice(0, n); let t = 4 + n * 2; layar('Ingat Daftar', 'Perhatikan ' + n + ' gambar ini', '<div class="gr" style="grid-template-columns:repeat(auto-fill,minmax(130px,1fr))">' + ya.map(x => '<button tabindex="-1">' + x[0] + '<small>' + x[1] + '</small></button>').join('') + '</div><div class="kb2" id="kbr"></div><button class="b" id="sp">Saya sudah ingat</button>', balik); const main = () => { layar('Ingat Daftar', 'Sentuh ' + n + ' gambar yang tadi ditampilkan', '<div class="gr" style="grid-template-columns:repeat(auto-fill,minmax(130px,1fr))">' + acak(s).map(x => '<button data-t="' + x[1] + '">' + x[0] + '<small>' + x[1] + '</small></button>').join('') + '</div><button class="b" id="sp">Periksa</button>', balik); $$('.gr button').forEach(b => b.onclick = () => { b.classList.toggle('nw'); nada(480, .07); }); $('#sp').onclick = () => { const p = $$('.gr .nw').map(b => b.dataset.t), bn = p.filter(x => ya.some(y => y[1] === x)).length; hasil(Math.max(0, bn - (p.length - bn)), n, () => ingat(n, balik), balik, 'Daftarnya: ' + ya.map(x => x[1]).join(', ') + '.'); }; }; $('#sp').onclick = main; const w = () => { if ($('#kbr')) $('#kbr').textContent = 'Sisa waktu ' + t + ' detik'; if (t-- <= 0) main(); }; w(); jam = setInterval(w, 1000); }
  // ---------- menu ----------
  const MENU = {
    anak: { ik: '🎒', j: 'Belajar sambil bermain', s: 'Untuk TK sampai kelas 6 SD. Kumpulkan bintang di setiap latihan.', m: () => [
      { ik: '🔤', nama: 'Huruf & suku kata', ket: 'Ketuk dan dengarkan', buka: () => huruf(menu) }, { ik: '🖼️', nama: 'Tebak gambar', ket: 'Kenal ' + D.anak.length + ' benda', buka: () => tebak(menu) }, { ik: '🧱', nama: 'Susun huruf', ket: 'Belajar mengeja', buka: () => eja(menu) },
      { ik: '🔢', nama: 'Berhitung', ket: '6 tingkat, dari TK', buka: function h() { pilih('Berhitung', 'Pilih tingkat', HIT.map(x => ({ ik: x[0], nama: x[1], ket: x[2], buka: () => mulaiHitung(x, h) })), menu); } },
      { ik: '🕒', nama: 'Belajar jam', ket: 'Jam tepat sampai menit', buka: function h() { pilih('Belajar Jam', 'Pilih tingkat', ['Jam tepat', 'Setengah jam', 'Seperempat jam', 'Per 5 menit'].map((x, i) => ({ ik: '🕐🕧🕒🕔'.match(/./gu)[i], nama: x, ket: 'Tingkat ' + (i + 1), buka: () => belajarJam(i, h) })), menu); } },
      { ik: '🃏', nama: 'Kartu pasangan', ket: 'Latih ingatan', buka: () => lvMemori(menu, gbr(), [3, 6, 8, 10]) }] },
    pelajar: { ik: '📐', j: 'Belajar lebih terarah', s: 'Untuk SMP dan SMA: rumus, kartu hafalan, timer fokus, dan latihan cepat.', m: () => [
      { ik: '📐', nama: 'Kartu rumus', ket: D.rumus.reduce((a, t) => a + t.isi.length, 0) + ' rumus & fakta', buka: function h() { pilih('Kartu Rumus', 'Pilih pelajaran', D.rumus.map((t, i) => ({ ik: ['📏', '📈', '🧲', '🧪'][i], nama: t.nama, ket: t.isi.length + ' kartu', buka: () => kartu(t.nama, 'r' + i, t.isi, h) })), menu); } },
      { ik: '🗂️', nama: 'Kartu buatanku', ket: 'Buat kartu sendiri', buka: () => kartuku(menu) }, { ik: '⏱️', nama: 'Timer fokus', ket: '15, 25, 45 menit', buka: () => fokus(menu) }, { ik: '⚡', nama: 'Hitung kilat', ket: 'Skor dalam 60 detik', buka: () => kilat(menu) },
      { ik: '🎯', nama: 'Target nilai', ket: 'Hitung nilai yang dibutuhkan', buka: () => target(menu) }, { ik: '🃏', nama: 'Kartu pasangan', ket: 'Istirahat sejenak', buka: () => lvMemori(menu, D.anak.map(x => x[0]), [6, 8, 10]) }] },
    english: { ik: '💬', j: 'English harian untuk kerja', s: 'Belajar 10 menit sehari: kosakata, mendengar, dan frasa siap pakai.', m: () => [
      { ik: '🗂️', nama: 'Kartu kosakata', ket: semuaKata().length + ' kata, 10 tema', buka: function h() { tema('Kartu Kosakata', 'Pilih tema', menu, t => kartu(t.nama, 'e' + t.nama, t.isi, h, 'en-US')); } },
      { ik: '✅', nama: 'Kuis arti', ket: 'Inggris → Indonesia', buka: function h() { tema('Kuis Arti', 'Pilih tema', menu, t => kEng(t, 0, h), 1); } }, { ik: '🔁', nama: 'Kuis terjemah', ket: 'Indonesia → Inggris', buka: function h() { tema('Kuis Terjemah', 'Pilih tema', menu, t => kEng(t, 1, h), 1); } },
      { ik: '🎧', nama: 'Dengar & pilih', ket: 'Latih telinga', buka: function h() { tema('Dengar & Pilih', 'Pilih tema', menu, t => kEng(t, 2, h), 1); } }, { ik: '🧩', nama: 'Susun kalimat', ket: 'Latih struktur kalimat', buka: () => kalimat(menu) }, { ik: '💼', nama: 'Frasa siap pakai', ket: D.frasa.length + ' situasi kerja', buka: () => frasa(menu) }] },
    lansia: { ik: '🌻', j: 'Latihan otak santai', s: 'Huruf besar, tombol besar, tanpa batas waktu yang menekan.', m: () => [
      { ik: '🃏', nama: 'Kartu Pasangan', ket: 'Temukan gambar yang sama', buka: () => lvMemori(menu, D.anak.map(x => x[0]), [3, 4, 6, 8]) },
      { ik: '🔢', nama: 'Urutan Angka', ket: 'Sentuh angka berurutan', buka: function h() { pilih('Urutan Angka', 'Pilih tingkat', [9, 12, 16, 20].map((n, i) => ({ ik: '🌱🌿🌳🌻'.match(/./gu)[i], nama: '1 sampai ' + n, buka: () => urut(n, h) })), menu); } },
      { ik: '🎨', nama: 'Warna atau Kata', ket: 'Latih perhatian', buka: () => warna(menu) }, { ik: '📜', nama: 'Peribahasa', ket: 'Lengkapi kalimatnya', buka: () => pepatah(menu) }, { ik: '🛒', nama: 'Hitung Belanja', ket: 'Jumlah dan kembalian', buka: () => belanja(menu) },
      { ik: '📝', nama: 'Ingat Daftar', ket: 'Ingat 3 sampai 8 gambar', buka: function h() { pilih('Ingat Daftar', 'Pilih jumlah gambar', [3, 4, 6, 8].map((n, i) => ({ ik: '🌱🌿🌳🌻'.match(/./gu)[i], nama: n + ' gambar', buka: () => ingat(n, h) })), menu); } }], c: 'Permainan ini untuk hiburan dan latihan ringan, bukan alat pemeriksaan kesehatan. Bila ada keluhan daya ingat, periksakan ke dokter.' }
  };
  function menu() {
    const M = MENU[P], d = M.m(), h = ambil('hari', {})[hariIni()] || 0;
    layar(O.judul, h ? 'Hari ini dapat ' + h + ' bintang' : 'Ayo mulai latihan hari ini', '<section class="hero"><h1>' + M.j + '</h1><p class="ld">' + M.s + '</p><span class="hi" aria-hidden="true">' + M.ik + '</span></section><div class="ub">' + d.map((x, i) => '<button data-i="' + i + '"><span class="ik">' + x.ik + '</span><b>' + esc(x.nama) + '</b><small>' + esc(x.ket) + '</small></button>').join('') + '</div>' + (M.c ? '<p class="pt">' + M.c + '</p>' : '') + '<div class="pl"><button id="bs">' + (ambil('bisu', false) ? '🔇 Bunyi mati' : '🔔 Bunyi nyala') + '</button><button id="hp">Ulang dari nol</button></div>', O.balik || null);
    $$('.ub button').forEach(b => b.onclick = () => d[+b.dataset.i].buka()); $('#bs').onclick = () => { simpan('bisu', !ambil('bisu', false)); menu(); };
    $('#hp').onclick = e => { if (e.target.dataset.y) { simpan('bintang', 0); simpan('hari', {}); toast('Bintang diulang dari nol'); return menu(); } e.target.dataset.y = 1; e.target.textContent = 'Yakin? Ketuk sekali lagi'; };
  }
  window.AABelajar = { mulai: function (o) { O = o; el = o.el; D = o.data; P = o.paket; document.body.dataset.p = P; O.judul = o.judul || 'Alat Belajar'; menu(); } };
})();
