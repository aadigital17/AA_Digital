/**
 * pandu.js — pemandu memilih Kado Spesial, Kartu Ucapan, dan Kalender (v3.3).
 * Satu sumber untuk nama penerima, bentuk, gaya, momen, dan aturan rekomendasi: penerima yang dipilih menentukan tema, bahasa, dan bentuk yang disarankan.
 *   urut(items, saringan) · skor(f, saringan) · panel(el, o) · serupa(f, jumlah, saringan) · label(f)
 */
window.TSDPandu = (function () {
  'use strict';
  const E = window.Engine, K = window.TSDCeria, L = window.TSDFlora, Z = window.TSDKreasi, esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  // gaya & bentuk: urutan pertama = paling disarankan untuk penerima itu
  const PENERIMA = {
    anak: { nama: 'Anak', ik: '🧒', bahasa: 'Ceria dan penuh semangat, kalimatnya pendek.', gaya: ['kartun', 'superhero', 'langit', 'jelajah', 'popart'], bentuk: ['karakter', 'paket', 'main', 'box'] },
    ortu: { nama: 'Orang tua', ik: '👵', bahasa: 'Santun dan hangat, memakai sapaan Ibu dan Ayah.', gaya: ['adat', 'bunga', 'pondok', 'catair', 'elegan'], bentuk: ['box', 'frame', 'surat', 'karakter'] },
    pasangan: { nama: 'Pasangan', ik: '💞', bahasa: 'Mesra tetapi sederhana, seperti obrolan berdua.', gaya: ['bunga', 'langit', 'elegan', 'catair', 'retro'], bentuk: ['frame', 'box', 'paket', 'surat'] },
    sahabat: { nama: 'Sahabat', ik: '🤝', bahasa: 'Santai, jujur, dan boleh meledek sedikit.', gaya: ['retro', 'popart', 'tipografi', 'kartun', 'minimalis'], bentuk: ['main', 'frame', 'box', 'paket'] },
    kerja: { nama: 'Rekan kerja', ik: '💼', bahasa: 'Sopan dan rapi, cocok untuk atasan maupun tim.', gaya: ['elegan', 'tipografi', 'minimalis', 'adat'], bentuk: ['karakter', 'box', 'surat', 'paket'] },
    keluarga: { nama: 'Keluarga besar', ik: '👪', bahasa: 'Akrab untuk semua umur, dari cucu sampai kakek.', gaya: ['adat', 'musiman', 'pondok', 'kartun'], bentuk: ['paket', 'box', 'karakter', 'frame'] }
  };
  const BENTUK = {
    KADO: { box: ['Box & hampers', 'KDS-45-V1', 'Kotak dan keranjang yang isinya bermunculan'], frame: ['Frame & kartu interaktif', 'KDS-53-V1', 'Bingkai, bilik foto, dan kartu bertuliskan namanya'], paket: ['Paket kejutan', 'KDS-58-V1', 'Telur, laci, balon, dan kotak tebakan'], karakter: ['Edisi karakter', 'KDS-64-V1', 'Figur dan tokoh kartun orisinal'], main: ['Kado main', 'KDS-13-V1', 'Dibuka lewat permainan kecil'], surat: ['Surat bersegel', 'KDS-21-V1', 'Segel lilin berinisial'] },
    KALENDER: { meja: ['Kalender meja', 'KLS-25-V1', 'Spiral, dibalik per bulan, siap cetak'], dinding: ['Kalender dinding', 'KLS-30-V1', 'Poster gantung bergambar besar, siap cetak'], digital: ['Digital & target', 'KLS-35-V1', 'Kemajuan target, kebiasaan, dan tabungan'], kejutan: ['Kejutan harian', 'KLS-42-V1', 'Satu hadiah terbuka setiap hari'] }
  };
  const GAYA = { kartun: ['🎈', 'Kartun'], superhero: ['⚡', 'Superhero kartun'], adat: ['🏮', 'Adat Nusantara'], bunga: ['🌸', 'Floral & editorial'], retro: ['📼', 'Retro'], tipografi: ['🔤', 'Modern-bold'], elegan: ['👑', 'Elegan'], popart: ['💥', 'Pop-art'], catair: ['🖌', 'Cat air'], langit: ['🪐', 'Langit & bintang'], pondok: ['🧺', 'Cottagecore'], minimalis: ['◻', 'Minimalis'], musiman: ['🎊', 'Pesta & hari raya'], jelajah: ['🧭', 'Petualangan'], fokus: ['📋', 'Rapi & fokus'], islami: ['🕌', 'Islami'] };
  const MOMEN = { ultah: '🎂', anniversary: '💍', wisuda: '🎓', lebaran: '🌙', juara: '🏆', terimakasih: '🙏', semangat: '💪', maaf: '🕊', ortu: '👩‍👧', natal: '🎄', umum: '🎁' };
  const TUJUAN = { keluarga: '🏠 Keluarga', target: '🎯 Target & kerja', anak: '🎂 Anak & ulang tahun', ibadah: '🙏 Ibadah & hari besar', tabungan: '💰 Keuangan & tabungan', ultah: '🎈 Hitung mundur ulang tahun', anniversary: '💞 Anniversary', ramadhan: '🌙 Ramadhan', harih: '📍 Menuju hari H' };
  const namaGaya = k => GAYA[k] ? GAYA[k][0] + ' ' + GAYA[k][1] : k, desain = lini => lini === 'KADO' ? E.D.kadoSpesial : E.D.kalSpesial;
  // Desain yang ditampilkan lebih dulu bila belum ada saringan: dipilih supaya bentuk dan gayanya bergantian.
  const DEPAN = { KADO: [45, 48, 53, 64, 58, 50, 66, 49, 57, 59, 47, 55, 61, 46, 68, 60, 51, 63, 54, 56, 52, 62, 67, 65, 5, 13, 19, 7, 1, 14, 17, 3, 22, 10, 2, 16, 18, 12, 20, 11, 15, 6, 21, 4, 9, 8], KALENDER: [25, 30, 42, 35, 26, 32, 38, 31, 39, 27, 36, 33, 34, 28, 41, 37, 29, 44, 40, 43, 9, 7, 16, 11, 19, 23, 15, 24, 8, 17, 22, 18, 14, 10, 20, 12, 1, 3, 4, 2, 5, 6, 13, 21] };
  /** Seberapa cocok desain f dengan saringan { untuk, momen, bentuk, gaya }. */
  function skor(f, s) {
    const t = f.sx; let n = 0; if (!t) return -99; const P = PENERIMA[s.untuk];
    if (P) { const u = (t.untuk || []).indexOf(s.untuk), g = P.gaya.indexOf(t.gaya), b = P.bentuk.indexOf(t.bentuk); n += u < 0 ? -30 : 9 - u * 2; n += g < 0 ? 0 : 4 - g * .6; n += b < 0 ? 0 : 3 - b * .6; }
    if (s.momen) { const m = t.cocok.indexOf(s.momen); n += m < 0 ? -20 : 5 - m; }
    return n + (t.v33 ? 1 : 0);
  }
  /** Urutkan kode: paling cocok dulu, warna pertama tiap desain sebelum warna berikutnya, dan yang sering dipakai naik. */
  function urut(items, lini, s) {
    const D = DEPAN[lini] || [], ada = s && (s.untuk || s.momen); return items.map((it, i) => { const f = E.parse(it[0]); if (!f || !f.sp) return { it, k: 1e6 + i }; const r = D.indexOf(f.X), p = r < 0 ? f.X : r; return { it, k: (f.V - 1) * 1000 + (ada ? (40 - skor(f, s)) * 8 : 0) + p * (ada ? .5 : 1) - Math.min(40, +it[2] || 0) * .8 }; }).sort((a, b) => a.k - b.k).map(x => x.it);
  }
  /** Desain lain yang mirip: penerima, bentuk, dan gayanya berdekatan. */
  function serupa(f, jumlah, s) {
    const t = f.sx; return desain(f.lini).filter(x => x.id !== t.id && (x.jenis === 'kartu') === (t.jenis === 'kartu') && (x.jenis === 'bulan') === (t.jenis === 'bulan')).map(x => { const g = { lini: f.lini, X: x.id, sx: x, sp: true }; return { x, n: (x.gaya === t.gaya ? 4 : 0) + (x.bentuk === t.bentuk ? 2.5 : 0) + (x.untuk || x.cocok).filter(u => (t.untuk || t.cocok).indexOf(u) > -1).length + (s && s.untuk ? skor(g, s) * .5 : 0) + (x.v33 ? .6 : 0) }; }).sort((a, b) => b.n - a.n).slice(0, jumlah || 8).map(q => q.x);
  }
  // ---------------------------------------------------------------- Gambar penerima
  /** Chip dilipat: n pertama tampil, sisanya di balik tombol "+ N lagi". Pilihan yang sedang aktif selalu tampil. */
  const BUKA = {};
  function lipat(a, n, kunci) {
    if (a.length <= n + 2) return a.join(''); const b = !!BUKA[kunci];
    return a.map((h, i) => i < n ? h : h.replace('class="chip', (b || /class="chip[^"]* aktif/.test(h) ? '' : 'hidden ') + 'data-xt class="chip')).join('') + '<button type="button" class="chip-lagi" data-lagi="' + kunci + '" aria-expanded="' + b + '">' + (b ? 'Lebih sedikit' : '+ ' + (a.length - n) + ' lagi') + '</button>';
  }
  document.addEventListener('click', e => { const b = e.target.closest('[data-lagi]'); if (!b) return; const k = b.dataset.lagi, x = [...b.parentNode.querySelectorAll('[data-xt]')]; BUKA[k] = !BUKA[k]; x.forEach(c => { c.hidden = !BUKA[k] && !c.classList.contains('aktif'); }); b.setAttribute('aria-expanded', BUKA[k]); b.textContent = BUKA[k] ? 'Lebih sedikit' : '+ ' + x.length + ' lagi'; });
  let AV = null;
  function avatar(k) {
    if (!K || !L || !Z) return PENERIMA[k].ik; if (!AV) AV = {}; if (AV[k]) return AV[k];
    const W = { anak: ['#FFD34D', '#2F7BEA'], ortu: ['#F6C7B0', '#B5452F'], pasangan: ['#FFC2D6', '#D9336C'], sahabat: ['#BDE7DB', '#0E8F7E'], kerja: ['#C9D6F7', '#2B4C9B'], keluarga: ['#E2D3F7', '#6D45B8'] }[k], n = { f: [W[1], '#FFB23E', '#FFD766', '#FFFFFF'], d: ['#4F9A5B', '#8CC97A'], g: '#E6B54A', s: ['#FFFFFF', '#FFFFFF', '#FFFFFF'], v: 1 }, c = (o, x, y, s) => L.di(x, y, K.tepi(K.chibi(o, n), n, 2.8, 5), s), st = (j, x, y, s) => L.di(x, y, K.tepi(K.STK[j](n), n, 3, 5), s);
    const isi = {
      anak: () => c({ badan: 'kaos', baju: W[1], rambut: 'pendek', pose: 'rentang' }, 60, 118, .66) + st('balon', 96, 34, .62) + st('bintang', 24, 34, .42),
      ortu: () => c({ badan: 'kaos', baju: '#8A5A3C', rambut: 'pendek', pose: 'pinggang' }, 40, 122, .6) + c({ badan: 'gaun', baju: W[1], rambut: 'sanggul', pose: 'dadah' }, 82, 122, .6),
      pasangan: () => c({ badan: 'jas', baju: '#33406B', rambut: 'pendek', pose: 'pegang' }, 40, 122, .6) + c({ badan: 'gaun', baju: W[1], rambut: 'panjang', pose: 'dadah' }, 80, 122, .6) + st('hati', 60, 20, .4),
      sahabat: () => c({ badan: 'kaos', baju: W[1], rambut: 'kuncir', pose: 'dadah' }, 38, 122, .6) + c({ badan: 'kaos', baju: '#FFB23E', rambut: 'pendek', pose: 'rentang' }, 82, 122, .6),
      kerja: () => c({ badan: 'jas', baju: W[1], rambut: 'pendek', pose: 'pinggang' }, 48, 120, .64) + st('mug', 94, 92, .66) + st('labelB' in K.STK ? 'bintang' : 'bintang', 98, 32, .4),
      keluarga: () => c({ badan: 'kaos', baju: '#2F7BEA', rambut: 'pendek', pose: 'dadah' }, 26, 122, .5) + c({ badan: 'gaun', baju: W[1], rambut: 'panjang', pose: 'rentang' }, 94, 122, .5) + c({ badan: 'kaos', baju: '#FFB23E', rambut: 'kuncir', pose: 'rentang' }, 60, 126, .42)
    }[k];
    return (AV[k] = L.svg(120, 120, () => L.C(60, 60, 60, W[0], ' stroke="none"') + isi(), { sisip: true, cls: 'pd-av' }));
  }
  const gbr = k => '<img src="assets/kartu/' + k + '.webp" alt="" loading="lazy" decoding="async" onerror="this.remove()">';
  /** Label pendek untuk kartu katalog: [bentuk, gaya]. */
  const label = f => { const t = f.sx || {}, b = BENTUK[f.lini] && BENTUK[f.lini][t.bentuk]; return [f.ku ? 'Kartu lipat' : b ? b[0] : '', GAYA[t.gaya] ? GAYA[t.gaya][1] : ''].filter(Boolean); };

  /**
   * Panel pemandu di atas katalog. o = { slug, s: { untuk, momen, bentuk, gaya, warna, tujuan }, warna: [[tag, nama, hex]], hitung(s) → jumlah, ubah(kunci, nilai), hapus() }
   */
  function panel(el, o) {
    const s = o.s, kal = o.slug === 'kalender', kartu = o.slug === 'kartu', lini = kal ? 'KALENDER' : 'KADO', D = desain(lini).filter(t => kal ? 1 : kartu ? t.jenis === 'kartu' : t.jenis !== 'kartu'), P = PENERIMA[s.untuk];
    const jml = (k, v) => o.hitung(Object.assign({}, s, { [k]: v })), chip = (k, v, isi, n, x) => '<button type="button" class="chip' + (s[k] === v ? ' aktif' : '') + (x || '') + '" data-pd="' + k + '" data-v="' + v + '" aria-pressed="' + (s[k] === v) + '">' + isi + (n != null ? ' <small>' + n + '</small>' : '') + '</button>';
    const urutkan = (o2, L2) => { const a = Object.keys(o2); return L2 ? a.sort((x, y) => ((L2.indexOf(x) + 99) % 99) - ((L2.indexOf(y) + 99) % 99)) : a; }, baris = (judul, isi, x) => isi ? '<div class="pd-baris' + (x || '') + '"><h3>' + judul + '</h3><div class="chips">' + isi + '</div></div>' : '';
    const B = BENTUK[lini], pas = k => P && P.gaya.indexOf(k) > -1 && P.gaya.indexOf(k) < 3 ? ' pas' : '';
    let h = '';
    if (!kal) h += '<div class="pd-untuk"><h3>Untuk siapa?</h3><p class="pd-ajak">Pilih orangnya. Tema dan kata-katanya kami sesuaikan.</p><div class="pd-orang" role="group" aria-label="Untuk siapa">' + Object.keys(PENERIMA).map(k => '<button type="button" data-pd="untuk" data-v="' + k + '" class="' + (s.untuk === k ? 'aktif' : '') + '" aria-pressed="' + (s.untuk === k) + '">' + avatar(k) + '<b>' + PENERIMA[k].nama + '</b></button>').join('') + '</div></div>';
    if (P) { const m = s.momen || (window.TSDUcapan && 'umum'), a = window.TSDUcapan ? window.TSDUcapan.ambil(s.untuk, m)[0] : null; h += '<div class="pd-saran"><div><b>Saran untuk ' + esc(P.nama.toLowerCase()) + '</b><p class="pd-ringkas">' + P.gaya.slice(0, 3).map(g => GAYA[g][1]).join(', ') + '. ' + esc(P.bahasa) + '</p><ul><li><span>Tema</span>' + P.gaya.slice(0, 3).map(g => GAYA[g][1]).join(', ') + '</li>' + (kartu ? '' : '<li><span>Bentuk</span>' + P.bentuk.slice(0, 2).map(b => B[b][0]).join(', ') + '</li>') + '<li><span>Bahasa</span>' + esc(P.bahasa) + '</li></ul></div>' + (a ? '<blockquote><b>' + esc(a[0]) + '</b>' + esc(a[1].split('\n')[0]) + '</blockquote>' : '') + '</div>'; }
    if (kal) h += '<div class="pd-untuk"><h3>Mau kalender yang mana?</h3><p class="pd-ajak">Pilih bentuknya, lalu tujuannya.</p></div><div class="pd-bentuk" role="group" aria-label="Bentuk kalender">' + Object.keys(B).map(k => '<button type="button" data-pd="bentuk" data-v="' + k + '" class="' + (s.bentuk === k ? 'aktif' : '') + '" aria-pressed="' + (s.bentuk === k) + '">' + gbr(B[k][1]) + '<span><b>' + B[k][0] + '</b><small>' + B[k][2] + '</small></span></button>').join('') + '</div>' + baris('Tujuan', Object.keys(TUJUAN).filter(k => jml('tujuan', k)).map(k => chip('tujuan', k, TUJUAN[k].replace(/^\S+ /, ''), jml('tujuan', k))).join(''));
    else {
      const nk = {}; E.D.kategori.KADO.forEach(k => { nk[k.id] = k.nama; }); h += baris('Momen', lipat(Object.keys(MOMEN).filter(k => nk[k] && jml('momen', k)).map(k => chip('momen', k, esc(nk[k]), jml('momen', k))), 6, 'momen'));
      if (!kartu) h += baris('Bentuk', urutkan(B, P && P.bentuk).filter(k => jml('bentuk', k)).map(k => chip('bentuk', k, gbr(B[k][1]) + esc(B[k][0]), jml('bentuk', k), ' bergambar')).join(''));
    }
    const terbuka = el.querySelector('.pd-lain') ? el.querySelector('.pd-lain').open : !!(s.gaya || s.warna);
    h += '<details class="pd-lain"' + (terbuka ? ' open' : '') + '><summary>Tema &amp; warna</summary>' + baris('Tema', urutkan(GAYA, P && P.gaya).filter(k => D.some(t => t.gaya === k) && jml('gaya', k)).map(k => chip('gaya', k, GAYA[k][1], jml('gaya', k), pas(k))).join(''));
    h += baris('Warna', o.warna.filter(w => jml('warna', w[0])).map(w => chip('warna', w[0], '<i class="titik" style="background:' + w[2] + '"></i>' + esc(w[1]))).join('') + '<a class="pd-bebas" href="#/tentang-warna" data-pd-warna>atau warna bebas pilihanmu</a>', ' pd-warna') + '</details>';
    const aktif = ['untuk', 'momen', 'bentuk', 'tujuan', 'gaya', 'warna'].filter(k => s[k]);
    h += aktif.length ? '<div class="pd-aktif">' + aktif.map(k => '<button type="button" data-pd="' + k + '" data-v="' + esc(s[k]) + '" aria-label="Hapus saringan ini">' + esc(k === 'untuk' ? PENERIMA[s[k]].nama : k === 'gaya' ? GAYA[s[k]][1] : k === 'bentuk' ? B[s[k]] ? B[s[k]][0] : 'Kalender setahun' : k === 'tujuan' ? TUJUAN[s[k]].replace(/^\S+ /, '') : k === 'momen' ? (E.D.kategori.KADO.find(x => x.id === s[k]) || {}).nama : (o.warna.find(w => w[0] === s[k]) || [])[1] || s[k]) + ' ×</button>').join('') + '<button type="button" class="semua" data-pd-hapus>Hapus semua saringan</button></div>' : '';
    const geser = {}; el.querySelectorAll('.pd-baris').forEach((b, i) => { geser[i] = b.querySelector('.chips').scrollLeft; }); const go = el.querySelector('.pd-orang'), gx = go ? go.scrollLeft : 0;
    el.innerHTML = '<div class="pandu">' + h + '</div>'; el.querySelectorAll('.pd-baris').forEach((b, i) => { b.querySelector('.chips').scrollLeft = geser[i] || 0; }); const g2 = el.querySelector('.pd-orang'); if (g2) g2.scrollLeft = gx;
    el.onclick = e => { const b = e.target.closest('[data-pd]'); if (b) { const k = b.dataset.pd, v = b.dataset.v; o.ubah(k, s[k] === v ? '' : v); } else if (e.target.closest('[data-pd-hapus]')) o.hapus(); else if (e.target.closest('[data-pd-warna]')) { e.preventDefault(); if (o.bebas) o.bebas(); } };
  }
  return { PENERIMA, BENTUK, GAYA, MOMEN, TUJUAN, DEPAN, namaGaya, skor, urut, serupa, avatar, label, panel, gbr, lipat };
})();
