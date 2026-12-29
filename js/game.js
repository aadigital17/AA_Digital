/* Game Pasangan bungsaini.digital — mesin permainan (versi web appweb & file HTML).
   AAGame.mulai({ el, data, games, mode: 'web'|'file', judul, linkKuis(kode)->url, kode: {g, k} }) */
(function () {
  'use strict';
  const INFO = {
    deeptalk: { ik: '💬', nama: 'Kenal Lebih Dalam', ket: 'Kartu deep talk 3 level' },
    kuis: { ik: '🧠', nama: 'Seberapa Kenal Aku?', ket: 'Tebak jawaban pasangan' },
    tantangan: { ik: '🔥', nama: 'Jujur atau Tantangan Manis', ket: 'Truth or dare berdua' },
    papan: { ik: '🎲', nama: 'Petualangan Cinta', ket: 'Permainan papan & dadu' }
  };
  const PETAK = { mulai: ['🚩', 'Mulai'], tanya: ['💬', 'Pertanyaan'], tantang: ['⭐', 'Tantangan'], kenang: ['📷', 'Kenangan'], maju1: ['⏩', 'Maju 1'], maju2: ['⏩', 'Maju 2'], mundur2: ['⏪', 'Mundur 2'], mundur3: ['⏪', 'Mundur 3'], istirahat: ['☕', 'Istirahat'], bonus: ['🎁', 'Bonus hati'], finis: ['🏁', 'Finis'] };
  let O, D, S, el;

  // ---------- pembantu ----------
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const acak = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
  const simpan = (k, v) => { try { localStorage.setItem('aag_' + k, JSON.stringify(v)); } catch (e) { /* mode privat */ } };
  const ambil = (k, d) => { try { const v = localStorage.getItem('aag_' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } };
  const org = (s) => '<span class="org ' + s + '"><i>' + esc((S[s] || '?').charAt(0).toUpperCase()) + '</i>' + esc(S[s]) + '</span>';
  const lain = s => s === 'a' ? 'b' : 'a';
  const $ = q => el.querySelector(q);
  const jeda = ms => new Promise(r => setTimeout(r, ms));
  function toast(t) { const d = document.createElement('div'); d.className = 'toast'; d.setAttribute('role', 'status'); d.textContent = t; document.body.appendChild(d); setTimeout(() => d.remove(), 2200); }
  function salin(t) {
    const ok = () => toast('Tersalin ✓');
    if (navigator.clipboard && navigator.clipboard.writeText) navigator.clipboard.writeText(t).then(ok, () => prompt('Salin teks ini:', t));
    else prompt('Salin teks ini:', t);
  }
  function b64e(o) { return btoa(unescape(encodeURIComponent(JSON.stringify(o)))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, ''); }
  function b64d(s) { s = String(s).trim().replace(/-/g, '+').replace(/_/g, '/'); while (s.length % 4) s += '='; return JSON.parse(decodeURIComponent(escape(atob(s)))); }

  function layar(judul, sub, isi, kembali, g) {
    document.body.dataset.g = g || '';
    el.innerHTML = '<div class="app"><div class="atas">' + (kembali ? '<button class="kembali" id="kmb" aria-label="Kembali">←</button>' : '') +
      '<div class="jd"><b>' + esc(judul) + '</b>' + (sub ? '<small>' + sub + '</small>' : '') + '</div><span class="merek">BUNGSAINI.DIGITAL</span></div><div class="isi">' + isi + '</div>' +
      '<div class="kaki">' + esc(O.judul || 'Game Pasangan') + ' · bungsaini.digital</div></div>';
    if (kembali) $('#kmb').onclick = kembali;
    window.scrollTo(0, 0);
  }
  function jendela(html, ikat) {
    const t = document.createElement('div'); t.className = 'tirai'; t.innerHTML = '<div class="jendela" role="dialog" aria-modal="true">' + html + '</div>';
    document.body.appendChild(t); const tutup = () => t.remove();
    ikat(t, tutup); return tutup;
  }

  // ---------- awal ----------
  function mulai(opt) {
    O = opt; D = opt.data; el = opt.el;
    S = Object.assign({ a: '', b: '' }, ambil('nama', {}));
    if (opt.kode && opt.kode.g === 'kuis') {
      try { const k = b64d(opt.kode.k); return kzTebak(k, true); } catch (e) { toast('Kode tantangan tidak bisa dibaca.'); }
    }
    if (!S.a || !S.b) return hNama();
    menu();
  }
  function hNama(lanjut) {
    layar('Siapa yang bermain?', 'Nama dipakai untuk giliran main', '<h1 class="besar">Halo, <em>pasangan</em> serasi!</h1><p class="lead">Tulis nama panggilan kalian berdua. Nama hanya tersimpan di HP ini.</p>' +
      '<div class="fld"><label for="na">Nama kamu</label><input id="na" maxlength="16" autocomplete="off" placeholder="Contoh: Dinda" value="' + esc(S.a) + '"></div>' +
      '<div class="fld"><label for="nb">Nama pasangan</label><input id="nb" maxlength="16" autocomplete="off" placeholder="Contoh: Raka" value="' + esc(S.b) + '"></div>' +
      '<button class="btn" id="ok" style="margin-top:6px">Mulai bermain</button>', S.a && S.b ? (lanjut || menu) : null);
    $('#ok').onclick = () => {
      const a = $('#na').value.trim(), b = $('#nb').value.trim();
      if (!a || !b) return toast('Isi kedua nama dulu ya.');
      S.a = a; S.b = b; simpan('nama', { a, b }); (lanjut || menu)();
    };
  }
  function menu() {
    const g = O.games;
    if (g.length === 1) return BUKA[g[0]]();
    layar(O.judul || 'Game Pasangan', org('a') + ' &amp; ' + org('b'), '<h1 class="besar">Mau main <em>apa</em> malam ini?</h1>' +
      '<div class="ubin">' + g.map(k => '<button class="g-' + k + '" data-g="' + k + '"><span class="ik">' + INFO[k].ik + '</span><b>' + INFO[k].nama + '</b><small>' + INFO[k].ket + '</small></button>').join('') + '</div>' +
      '<button class="btn ghost" id="gn">Ganti nama pemain</button>');
    el.querySelectorAll('[data-g]').forEach(b => b.onclick = () => BUKA[b.dataset.g]());
    $('#gn').onclick = () => hNama();
  }
  const keMenu = () => O.games.length > 1 ? menu() : null;

  // ---------- 1. Deep talk ----------
  function dtLevel() {
    const d = D.deeptalk, fav = ambil('fav_dt', []);
    layar(d.judul, d.sub, '<p class="lead">Ambil kartu, bacakan untuk pasangan, lalu dengarkan jawabannya baik-baik. Tidak ada jawaban yang salah.</p><div class="daftar">' +
      d.levels.map((l, i) => '<button class="pil" data-l="' + i + '"><span class="nm">' + (i + 1) + '</span><span><b>' + esc(l.nama) + '</b><small>' + esc(l.ket) + ' · ' + l.kartu.length + ' kartu</small></span></button>').join('') +
      '<button class="pil" data-l="all"><span class="nm">∞</span><span><b>Campur semua</b><small>Semua level diacak, plus kartu bonus</small></span></button>' +
      (fav.length ? '<button class="pil" data-l="fav"><span class="nm">★</span><span><b>Kartu tersimpan</b><small>' + fav.length + ' kartu yang kalian tandai</small></span></button>' : '') +
      '</div>', O.games.length > 1 ? menu : (S.a ? () => hNama(dtLevel) : null), 'deeptalk');
    if (O.games.length === 1) { const k = $('#kmb'); if (k) k.setAttribute('aria-label', 'Ganti nama'); }
    el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => dtMain(b.dataset.l));
  }
  function dtMain(lv) {
    const d = D.deeptalk; let deck;
    if (lv === 'fav') deck = ambil('fav_dt', []).map(t => ({ t, lv: 'Tersimpan' }));
    else if (lv === 'all') deck = acak([].concat(...d.levels.map(l => l.kartu.map(t => ({ t, lv: l.nama })))));
    else deck = acak(d.levels[lv].kartu.map(t => ({ t, lv: d.levels[lv].nama })));
    if (lv !== 'fav') { const bon = acak(d.bonus); const out = []; deck.forEach((c, i) => { out.push(c); if ((i + 1) % 6 === 0 && bon.length) out.push({ t: bon.pop(), lv: 'Kartu bonus', bonus: 1 }); }); deck = out; }
    let i = 0, penanya = 'a';
    const tampil = () => {
      if (i >= deck.length) return dtSelesai(deck.length);
      const c = deck[i], fav = ambil('fav_dt', []), on = fav.indexOf(c.t) > -1;
      layar(d.judul, esc(c.lv) + ' · kartu ' + (i + 1) + ' dari ' + deck.length,
        '<div class="prog"><i style="width:' + ((i + 1) / deck.length * 100) + '%"></i></div>' +
        '<div class="giliran">' + (c.bonus ? 'Kartu bonus untuk kalian berdua 💛' : org(penanya) + ' bertanya, ' + org(lain(penanya)) + ' menjawab') + '</div>' +
        '<div class="panggung"><div class="kartu' + (c.bonus ? ' bonus' : '') + '" id="kt" role="button" tabindex="0" aria-label="Buka kartu"><div class="sisi blk"><div class="lg">' + (c.bonus ? '💛' : '💬') + '</div><b>' + esc(c.lv) + '</b><small>Ketuk untuk membuka</small></div>' +
        '<div class="sisi dpn"><div class="lv">' + esc(c.lv) + '</div><div class="tx">' + esc(c.t) + '</div><div class="kk"><span>' + esc(d.judul) + '</span><span>bungsaini.digital</span></div></div></div></div>' +
        '<div class="aksi"><button class="bulat' + (on ? ' on' : '') + '" id="fv" aria-label="Simpan kartu">★</button><button class="btn ghost" id="lw">Lewati</button><button class="btn" id="nx">Lanjut →</button></div>' +
        '<button class="btn ghost" id="tk" style="min-height:44px;font-size:14px">⇄ Tukar penanya</button>', dtLevel, 'deeptalk');
      const k = $('#kt'); const buka = () => k.classList.add('buka'); k.onclick = buka; k.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); buka(); } };
      $('#fv').onclick = () => { let f = ambil('fav_dt', []); const p = f.indexOf(c.t); if (p > -1) f.splice(p, 1); else f.push(c.t); simpan('fav_dt', f); $('#fv').classList.toggle('on'); toast(p > -1 ? 'Dihapus dari kartu tersimpan' : 'Kartu disimpan ★'); };
      $('#lw').onclick = () => { i++; tampil(); };
      $('#nx').onclick = () => { if (!k.classList.contains('buka')) return buka(); i++; if (!c.bonus) penanya = lain(penanya); tampil(); };
      $('#tk').onclick = () => { penanya = lain(penanya); tampil(); };
    };
    if (!deck.length) return toast('Belum ada kartu tersimpan.');
    tampil();
  }
  function dtSelesai(n) {
    layar(D.deeptalk.judul, 'Selesai', '<div class="menang">💞</div><h1 class="besar" style="text-align:center">Semua <em>' + n + ' kartu</em> sudah dibuka</h1><p class="lead" style="text-align:center">Terima kasih sudah saling mendengarkan. Simpan obrolan terbaik malam ini di hati, atau tandai kartunya dengan ★ untuk diulang lain waktu.</p><button class="btn" id="lg">Pilih level lagi</button>' + (O.games.length > 1 ? '<button class="btn ghost" id="mn">Game lain</button>' : ''), dtLevel, 'deeptalk');
    $('#lg').onclick = dtLevel; if ($('#mn')) $('#mn').onclick = menu;
  }

  // ---------- 2. Kuis ----------
  function kzMode() {
    const d = D.kuis;
    layar(d.judul, d.sub, '<p class="lead">Satu orang menjawab 10 pertanyaan tentang dirinya sendiri. Pasangannya lalu menebak jawaban itu. Siapa yang paling kenal?</p><div class="daftar">' +
      '<button class="pil" id="m1"><span class="nm">📱</span><span><b>Main di satu HP</b><small>Gantian memegang HP, cocok saat bersama</small></span></button>' +
      (O.mode === 'web' && O.linkKuis ? '<button class="pil" id="m2"><span class="nm">🔗</span><span><b>Kirim lewat link</b><small>Jawab dulu, lalu kirim link ke pasangan lewat WhatsApp</small></span></button>' :
        '<button class="pil" id="m3"><span class="nm">🔑</span><span><b>Buat kode tantangan</b><small>Jawab dulu, kirim kodenya ke pasangan yang juga punya file game ini</small></span></button>') +
      '<button class="pil" id="m4"><span class="nm">⌨️</span><span><b>Punya kode dari pasangan?</b><small>Tempel kode untuk mulai menebak</small></span></button></div>', O.games.length > 1 ? menu : () => hNama(kzMode), 'kuis');
    $('#m1').onclick = () => kzSiapa('hp');
    if ($('#m2')) $('#m2').onclick = () => kzJawab('a', 'link');
    if ($('#m3')) $('#m3').onclick = () => kzJawab('a', 'kode');
    $('#m4').onclick = kzMasukKode;
  }
  function kzSiapa(cara) {
    layar(D.kuis.judul, 'Siapa yang menjawab dulu?', '<p class="lead">Orang pertama menjawab tentang dirinya sendiri, lalu HP diserahkan ke pasangannya untuk menebak.</p><div class="daftar">' +
      ['a', 'b'].map(s => '<button class="pil" data-s="' + s + '"><span class="nm" style="background:var(--' + s + ');color:#fff">' + esc(S[s].charAt(0).toUpperCase()) + '</span><span><b>' + esc(S[s]) + ' menjawab dulu</b><small>' + esc(S[lain(s)]) + ' yang menebak</small></span></button>').join('') + '</div>', kzMode, 'kuis');
    el.querySelectorAll('[data-s]').forEach(b => b.onclick = () => kzJawab(b.dataset.s, cara));
  }
  function kzJawab(s, cara, set) {
    const d = D.kuis, idx = set || acak(d.soal.map((x, i) => i)).slice(0, 10), jw = [];
    let i = 0;
    const tampil = () => {
      const q = d.soal[idx[i]];
      layar(d.judul, 'Giliran ' + esc(S[s]) + ' menjawab', '<div class="prog"><i style="width:' + (i / 10 * 100) + '%"></i></div><div class="giliran">' + org(s) + ' jawab jujur tentang dirimu. ' + esc(S[lain(s)]) + ' jangan mengintip!</div>' +
        '<div class="soal"><div class="no">Pertanyaan ' + (i + 1) + ' / 10</div><h2>' + esc(q[0]) + '</h2></div><div class="opsi">' + q[1].map((o, k) => '<button data-k="' + k + '"><span>' + 'ABCD'[k] + '</span>' + esc(o) + '</button>').join('') + '</div>', kzMode, 'kuis');
      el.querySelectorAll('[data-k]').forEach(b => b.onclick = () => { jw.push(+b.dataset.k); i++; if (i < 10) tampil(); else selesai(); });
    };
    const selesai = () => {
      const data = { n: S[s], m: S[lain(s)], q: idx, j: jw };
      if (cara === 'hp') return kzOper(data);
      const kode = b64e(data);
      if (cara === 'link') {
        const url = O.linkKuis(kode), teks = 'Hai ' + S[lain(s)] + '! Seberapa kenal kamu sama aku? Coba tebak 10 jawabanku di sini 😄\n' + url;
        layar(d.judul, 'Kirim ke pasangan', '<div class="menang">💌</div><h1 class="besar">Jawabanmu <em>siap</em> dikirim</h1><p class="lead">Kirim link ini ke ' + esc(S[lain(s)]) + '. Saat dibuka, ' + esc(S[lain(s)]) + ' langsung bisa menebak jawabanmu.</p>' +
          '<a class="btn" href="https://wa.me/?text=' + encodeURIComponent(teks) + '" target="_blank" rel="noopener">Kirim lewat WhatsApp</a><button class="btn ghost" id="sl">Salin link</button>' + (navigator.share ? '<button class="btn ghost" id="sh">Bagikan…</button>' : ''), kzMode, 'kuis');
        $('#sl').onclick = () => salin(url); if ($('#sh')) $('#sh').onclick = () => navigator.share({ text: teks }).catch(() => {});
      } else {
        layar(d.judul, 'Kode tantangan', '<h1 class="besar">Kirim <em>kode</em> ini ke pasangan</h1><p class="lead">Pasangan membuka file game yang sama, memilih "Punya kode dari pasangan?", lalu menempelkan kode ini.</p><div class="kotak-kode">' + esc(kode) + '</div><button class="btn" id="sl">Salin kode</button>' +
          '<a class="btn ghost" href="https://wa.me/?text=' + encodeURIComponent('Kode kuis "Seberapa Kenal Aku?" dari ' + S[s] + ':\n' + kode) + '" target="_blank" rel="noopener">Kirim lewat WhatsApp</a>', kzMode, 'kuis');
        $('#sl').onclick = () => salin(kode);
      }
    };
    tampil();
  }
  function kzOper(data) {
    layar(D.kuis.judul, 'Serahkan HP', '<div class="menang">🤫</div><h1 class="besar" style="text-align:center">Serahkan HP ke <em>' + esc(data.m) + '</em></h1><p class="lead" style="text-align:center">' + esc(data.n) + ' sudah menjawab 10 pertanyaan. Sekarang giliran ' + esc(data.m) + ' menebak.</p><button class="btn" id="ok">Aku ' + esc(data.m) + ', siap menebak!</button>', kzMode, 'kuis');
    $('#ok').onclick = () => kzTebak(data, false);
  }
  function kzMasukKode() {
    layar(D.kuis.judul, 'Masukkan kode', '<p class="lead">Tempel kode yang dikirim pasanganmu.</p><div class="fld"><label for="kd">Kode tantangan</label><input id="kd" autocomplete="off" placeholder="Tempel kode di sini"></div><button class="btn" id="ok">Mulai menebak</button>', kzMode, 'kuis');
    $('#ok').onclick = () => { try { const v = $('#kd').value; const m = v.match(/[?#&]k=([A-Za-z0-9_-]+)/); kzTebak(b64d(m ? m[1] : v), true); } catch (e) { toast('Kode tidak valid. Periksa lagi.'); } };
  }
  function kzTebak(data, jauh) {
    const d = D.kuis; let i = 0, benar = 0; const tb = [];
    if (!data || !Array.isArray(data.q) || data.q.length !== data.j.length || data.q.some(x => !d.soal[x])) return toast('Kode tidak cocok dengan game ini.');
    const tampil = () => {
      const q = d.soal[data.q[i]];
      layar(d.judul, 'Tebak jawaban ' + esc(data.n), '<div class="prog"><i style="width:' + (i / data.q.length * 100) + '%"></i></div><div class="giliran">Skor sementara: <b>' + benar + '</b></div>' +
        '<div class="soal"><div class="no">' + esc(data.n) + ' · ' + (i + 1) + ' / ' + data.q.length + '</div><h2>“' + esc(q[0]) + '”</h2></div><div class="opsi">' + q[1].map((o, k) => '<button data-k="' + k + '"><span>' + 'ABCD'[k] + '</span>' + esc(o) + '</button>').join('') + '</div>', jauh ? null : kzMode, 'kuis');
      el.querySelectorAll('[data-k]').forEach(b => b.onclick = async () => {
        const k = +b.dataset.k, ok = k === data.j[i]; tb.push(k); if (ok) benar++;
        el.querySelectorAll('[data-k]').forEach(x => { x.disabled = true; if (+x.dataset.k === data.j[i]) x.classList.add(ok ? 'benar' : 'kunci'); });
        if (!ok) b.classList.add('salah');
        await jeda(ok ? 700 : 1300); i++; if (i < data.q.length) tampil(); else kzHasil(data, tb, benar, jauh);
      });
    };
    tampil();
  }
  function kzHasil(data, tb, benar, jauh) {
    const d = D.kuis, n = data.q.length; let h = d.hasil[0];
    d.hasil.forEach(x => { if (benar >= x[0]) h = x; });
    const teks = data.m + ' menebak ' + benar + '/' + n + ' jawaban ' + data.n + ' di kuis "Seberapa Kenal Aku?" — ' + h[1] + ' 💞';
    layar(d.judul, 'Hasil', '<div class="skor">' + benar + '<small>/' + n + '</small></div><h1 class="besar" style="text-align:center">' + esc(h[1]) + '</h1><p class="lead" style="text-align:center">' + esc(h[2]) + '</p>' +
      (jauh ? '<a class="btn" href="https://wa.me/?text=' + encodeURIComponent(teks) + '" target="_blank" rel="noopener">Kirim hasil ke ' + esc(data.n) + '</a>' : '<button class="btn" id="gt">Gantian: ' + esc(data.m) + ' yang menjawab</button>') +
      '<button class="btn ghost" id="lg">Main lagi</button><div class="ulas">' + data.q.map((x, i) => { const q = d.soal[x], ok = tb[i] === data.j[i]; return '<div class="' + (ok ? 'ok' : 'no') + '"><b>' + esc(q[0]) + '</b>' + esc(data.n) + ': ' + esc(q[1][data.j[i]]) + (ok ? ' ✓' : ' · tebakan: ' + esc(q[1][tb[i]])) + '</div>'; }).join('') + '</div>', jauh ? null : kzMode, 'kuis');
    if ($('#gt')) $('#gt').onclick = () => { const s = S.a === data.m ? 'a' : 'b'; kzJawab(s, 'hp'); };
    $('#lg').onclick = () => { if (jauh && !S.a) return hNama(kzMode); kzMode(); };
  }

  // ---------- 3. Jujur atau tantangan ----------
  function ttLevel() {
    const d = D.tantangan;
    layar(d.judul, d.sub, '<p class="lead">Bergiliran memilih <b>Jujur</b> atau <b>Tantangan</b>. Selesaikan untuk dapat ❤. Masing-masing punya 2 kesempatan melewati.</p><div class="daftar">' +
      d.levels.map((l, i) => '<button class="pil" data-l="' + i + '"><span class="nm">' + (i + 1) + '</span><span><b>' + esc(l.nama) + '</b><small>' + esc(l.ket) + '</small></span></button>').join('') +
      '<button class="pil" data-l="all"><span class="nm">∞</span><span><b>Campur semua level</b><small>Dari santai sampai seru</small></span></button></div>' +
      '<div class="giliran">Jumlah ronde:</div><div class="baris" id="rd">' + [5, 10, 15].map(n => '<button class="btn ' + (n === 5 ? '' : 'ghost') + '" data-r="' + n + '">' + n + '</button>').join('') + '</div>', O.games.length > 1 ? menu : () => hNama(ttLevel), 'tantangan');
    let ronde = 5;
    el.querySelectorAll('[data-r]').forEach(b => b.onclick = () => { ronde = +b.dataset.r; el.querySelectorAll('[data-r]').forEach(x => x.className = 'btn' + (x === b ? '' : ' ghost')); });
    el.querySelectorAll('[data-l]').forEach(b => b.onclick = () => ttPutar(b.dataset.l, ronde));
  }
  function ttPutar(lv, ronde) {
    layar(D.tantangan.judul, 'Siapa yang mulai?', '<p class="lead" style="text-align:center">Putar jarum untuk menentukan siapa yang mulai.</p><div class="putar"><span class="nm l">' + esc(S.a) + '</span><span class="nm r">' + esc(S.b) + '</span><div class="jarum" id="jr"></div><div class="pus"></div></div><button class="btn" id="pt">Putar!</button>', ttLevel, 'tantangan');
    $('#pt').onclick = async () => {
      $('#pt').disabled = true; const s = Math.random() < .5 ? 'b' : 'a';
      const deg = 360 * 5 + (s === 'b' ? 90 : 270) + (Math.random() * 60 - 30);
      $('#jr').style.transform = 'rotate(' + deg + 'deg)'; await jeda(2800);
      toast(S[s] + ' mulai duluan!'); await jeda(700); ttMain(lv, ronde, s);
    };
  }
  function ttMain(lv, ronde, mulaiDari) {
    const d = D.tantangan, ls = lv === 'all' ? d.levels : [d.levels[lv]];
    const kol = j => acak([].concat(...ls.map(l => l[j].map(t => ({ t, lv: l.nama })))));
    const kartu = { jujur: kol('jujur'), tantangan: kol('tantangan') };
    const st = { skor: { a: 0, b: 0 }, lewat: { a: 2, b: 2 }, giliran: mulaiDari, ke: 0 };
    const total = ronde * 2;
    const skor = () => '<div class="papan-skor">' + ['a', 'b'].map(s => '<div class="' + (st.giliran === s ? 'giliran-ini' : '') + '">' + org(s) + '<span>❤ ' + st.skor[s] + '</span></div>').join('') + '</div>';
    const pilih = () => {
      if (st.ke >= total) return ttHasil(st);
      layar(d.judul, 'Ronde ' + (Math.floor(st.ke / 2) + 1) + ' dari ' + ronde, skor() + '<div class="giliran" style="font-size:17px;margin-top:10px">Giliran ' + org(st.giliran) + '. Pilih!</div>' +
        '<div class="dua"><button class="j" id="pj"><i>🤍</i>Jujur</button><button class="t" id="pt"><i>🔥</i>Tantangan</button></div><button class="btn ghost" id="pa">🎲 Pilihkan acak</button><button class="btn ghost" id="sl" style="min-height:44px;font-size:14px">Akhiri permainan</button>', ttLevel, 'tantangan');
      $('#pj').onclick = () => tunjuk('jujur'); $('#pt').onclick = () => tunjuk('tantangan');
      $('#pa').onclick = () => tunjuk(Math.random() < .5 ? 'jujur' : 'tantangan');
      $('#sl').onclick = () => ttHasil(st);
    };
    const tunjuk = jenis => {
      if (!kartu[jenis].length) kartu[jenis] = kol(jenis);
      const c = kartu[jenis].pop(), s = st.giliran;
      layar(d.judul, (jenis === 'jujur' ? 'Jujur' : 'Tantangan') + ' · ' + esc(c.lv), skor() +
        '<div class="panggung"><div class="kartu buka ' + (jenis === 'jujur' ? 'jujur' : 'tantang') + '"><div class="sisi blk"></div><div class="sisi dpn"><div class="lv">' + (jenis === 'jujur' ? '🤍 Jujur' : '🔥 Tantangan') + ' · ' + esc(c.lv) + '</div><div class="tx">' + esc(c.t) + '</div><div class="kk"><span>Untuk ' + esc(S[s]) + '</span><span>bungsaini.digital</span></div></div></div></div>' +
        '<div class="aksi"><button class="btn ghost" id="lw"' + (st.lewat[s] ? '' : ' disabled') + '>Lewati (' + st.lewat[s] + ')</button><button class="btn" id="ok">Selesai ❤ +1</button></div>', ttLevel, 'tantangan');
      $('#ok').onclick = () => { st.skor[s]++; lanjut(); };
      $('#lw').onclick = () => { if (!st.lewat[s]) return; st.lewat[s]--; lanjut(); };
    };
    const lanjut = () => { st.ke++; st.giliran = lain(st.giliran); pilih(); };
    pilih();
  }
  function ttHasil(st) {
    const a = st.skor.a, b = st.skor.b, w = a === b ? null : (a > b ? 'a' : 'b');
    layar(D.tantangan.judul, 'Hasil', '<div class="menang">' + (w ? '🏆' : '🤝') + '</div><h1 class="besar" style="text-align:center">' + (w ? esc(S[w]) + ' <em>menang!</em>' : '<em>Seri!</em> Kalian kompak') + '</h1>' +
      '<div class="papan-skor">' + ['a', 'b'].map(s => '<div>' + org(s) + '<span>❤ ' + st.skor[s] + '</span></div>').join('') + '</div>' +
      '<p class="lead" style="text-align:center">' + (w ? 'Pemenang boleh meminta satu permintaan manis dari pasangannya 😉' : 'Hadiahnya: pelukan untuk berdua.') + '</p><button class="btn" id="lg">Main lagi</button>' + (O.games.length > 1 ? '<button class="btn ghost" id="mn">Game lain</button>' : ''), ttLevel, 'tantangan');
    $('#lg').onclick = ttLevel; if ($('#mn')) $('#mn').onclick = menu;
  }

  // ---------- 4. Papan ----------
  function ppSetup() {
    const d = D.papan;
    layar(d.judul, d.sub, '<p class="lead">Lempar dadu bergantian. Setiap petak punya misi: pertanyaan, tantangan, atau kenangan. Selesaikan untuk dapat ❤. Yang lebih dulu sampai 🏁 menang!</p>' +
      '<div class="fld"><label for="hd">Hadiah untuk pemenang</label><input id="hd" maxlength="60" placeholder="Contoh: dipijat 10 menit" value="' + esc(ambil('hadiah', '')) + '"></div>' +
      '<div class="legenda">' + ['tanya', 'tantang', 'kenang', 'maju2', 'mundur2', 'istirahat', 'bonus'].map(k => '<span>' + PETAK[k][0] + ' ' + PETAK[k][1].replace(/ \d/, '') + '</span>').join('') + '</div>' +
      '<button class="btn" id="ok">Mulai permainan</button>', O.games.length > 1 ? menu : () => hNama(ppSetup), 'papan');
    $('#ok').onclick = () => { const h = $('#hd').value.trim(); simpan('hadiah', h); ppMain(h); };
  }
  function ppMain(hadiah) {
    const d = D.papan, P = d.petak, akhir = P.length - 1;
    const pool = { tanya: acak(d.tanya), tantang: acak(d.tantang), kenang: acak(d.kenangan) };
    const st = { pos: { a: 0, b: 0 }, hati: { a: 0, b: 0 }, rehat: { a: 0, b: 0 }, giliran: Math.random() < .5 ? 'a' : 'b', sibuk: false };
    const urut = []; for (let r = 5; r >= 0; r--) { const baris = []; for (let c = 0; c < 5; c++) baris.push(r * 5 + c); if (r % 2) baris.reverse(); urut.push(...baris); }
    const papan = () => '<div class="papan">' + urut.map(n => '<div class="ptk ' + P[n] + '" data-n="' + n + '"><small>' + (n || '') + '</small>' + PETAK[P[n]][0] + '</div>').join('') + '</div>';
    const ambilKartu = j => { if (!pool[j].length) pool[j] = acak(j === 'kenang' ? d.kenangan : d[j]); return pool[j].pop(); };
    const gambar = () => {
      layar(d.judul, hadiah ? '🎁 ' + esc(hadiah) : 'Permainan papan', '<div class="papan-skor">' + ['a', 'b'].map(s => '<div class="' + (st.giliran === s ? 'giliran-ini' : '') + '">' + org(s) + '<span>❤ ' + st.hati[s] + '</span></div>').join('') + '</div>' + papan() +
        '<div class="aksi"><div class="dadu" id="dd">🎲</div><button class="btn" id="lp">' + esc(S[st.giliran]) + ', lempar dadu!</button></div>', ppSetup, 'papan');
      bidak(); $('#lp').onclick = lempar;
    };
    const bidak = () => {
      el.querySelectorAll('.bidak').forEach(b => b.remove());
      ['a', 'b'].forEach(s => { const t = el.querySelector('.ptk[data-n="' + st.pos[s] + '"]'); if (t) { const b = document.createElement('span'); b.className = 'bidak ' + s; b.textContent = S[s].charAt(0).toUpperCase(); t.appendChild(b); } });
    };
    const lempar = async () => {
      if (st.sibuk) return; st.sibuk = true; const s = st.giliran, dd = $('#dd'); $('#lp').disabled = true;
      dd.classList.add('goyang'); for (let k = 0; k < 8; k++) { dd.textContent = 1 + Math.floor(Math.random() * 6); await jeda(70); }
      const n = 1 + Math.floor(Math.random() * 6); dd.textContent = n; dd.classList.remove('goyang');
      await jeda(300);
      for (let k = 0; k < n && st.pos[s] < akhir; k++) { st.pos[s]++; bidak(); await jeda(220); }
      await mendarat(s);
    };
    const pindah = async (s, langkah) => { const arah = Math.sign(langkah); for (let k = 0; k < Math.abs(langkah); k++) { st.pos[s] = Math.max(0, Math.min(akhir, st.pos[s] + arah)); bidak(); await jeda(220); } };
    const mendarat = async s => {
      const jenis = P[st.pos[s]];
      if (jenis === 'finis') return ppHasil(st, s, hadiah);
      if (/^maju|^mundur/.test(jenis)) { const n = +jenis.replace(/\D/g, ''), m = jenis.indexOf('maju') === 0 ? n : -n; toast(S[s] + ' ' + PETAK[jenis][1].toLowerCase() + ' petak'); await jeda(500); await pindah(s, m); if (P[st.pos[s]] === 'finis') return ppHasil(st, s, hadiah); return selesai(); }
      if (jenis === 'istirahat') { st.rehat[s] = 1; toast(S[s] + ' istirahat, lewati satu giliran ☕'); await jeda(900); return selesai(); }
      if (jenis === 'bonus') { st.hati[s]++; toast('Bonus! ' + S[s] + ' dapat ❤'); await jeda(900); return selesai(); }
      if (jenis === 'mulai') return selesai();
      const teks = ambilKartu(jenis), lbl = PETAK[jenis];
      jendela('<div class="lv">' + lbl[0] + ' ' + lbl[1] + ' untuk ' + esc(S[s]) + '</div><h2>' + esc(teks) + '</h2><div class="baris"><button class="btn ghost" id="jl">Lewati</button><button class="btn" id="jo">Selesai ❤ +1</button></div>', (t, tutup) => {
        t.querySelector('#jo').onclick = () => { st.hati[s]++; tutup(); selesai(); };
        t.querySelector('#jl').onclick = () => { tutup(); selesai(); };
      });
    };
    const selesai = () => {
      st.sibuk = false; let g = lain(st.giliran);
      if (st.rehat[g]) { st.rehat[g] = 0; toast(S[g] + ' sedang istirahat'); g = st.giliran; }
      st.giliran = g; gambar();
    };
    gambar(); toast(S[st.giliran] + ' mulai duluan!');
  }
  function ppHasil(st, s, hadiah) {
    layar(D.papan.judul, 'Finis!', '<div class="menang">🏁</div><h1 class="besar" style="text-align:center">' + esc(S[s]) + ' <em>sampai duluan!</em></h1>' +
      (hadiah ? '<div class="soal" style="text-align:center"><div class="no">Hadiah pemenang</div><h2>' + esc(hadiah) + '</h2></div>' : '') +
      '<div class="papan-skor">' + ['a', 'b'].map(x => '<div>' + org(x) + '<span>❤ ' + st.hati[x] + '</span></div>').join('') + '</div><p class="lead" style="text-align:center">Hati yang terkumpul menandakan berapa banyak misi yang kalian selesaikan bersama. Siapa pun pemenangnya, kalian berdua dapat kenangan baru 💛</p>' +
      '<button class="btn" id="lg">Main lagi</button>' + (O.games.length > 1 ? '<button class="btn ghost" id="mn">Game lain</button>' : ''), ppSetup, 'papan');
    $('#lg').onclick = ppSetup; if ($('#mn')) $('#mn').onclick = menu;
  }

  const BUKA = { deeptalk: dtLevel, kuis: kzMode, tantangan: ttLevel, papan: ppSetup };
  window.AAGame = { mulai, INFO };
})();
