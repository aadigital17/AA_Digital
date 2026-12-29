/* ============================================================
 * bungsaini.digital — lihat.js (halaman publik untuk tamu/penerima)
 * Undangan: tampil instan dari cache lalu segarkan (SWR).
 * Kado & kalender: selalu data terbaru (isi dijaga server).
 * ============================================================ */
(function () {
  'use strict';
  const T = window.TSD, E = window.Engine, $ = T.$;
  const q = new URLSearchParams(location.search);
  const slug = String(q.get('s') || '').toLowerCase(), to = (q.get('to') || '').slice(0, 80);
  let ctrl = null, kodeAktif = '';

  function pesan(ikon, judul, teks) {
    $('#wadah').hidden = true;
    const p = $('#pesan');
    p.innerHTML = T.ikon(ikon, 56) + '<h2>' + T.esc(judul) + '</h2><p class="mut">' + T.esc(teks) + '</p>';
    p.hidden = false;
  }
  if (!slug) return pesan('link', 'Link tidak lengkap', 'Periksa kembali link yang Anda terima.');
  $('#host').innerHTML = '<div class="layar-pesan"><span class="spinner" style="width:36px;height:36px;color:var(--pr)"></span><p class="mut">Menyiapkan halaman…</p></div>';

  const hooks = {
    rsvp: fd => T.api('lihat.rsvp', Object.assign({ slug, to }, fd), { tulis: true }),
    bukaKado: j => T.api('kado.buka', Object.assign({ slug, to }, j && typeof j === 'object' ? j : { jawab: j }), { tulis: true }),
    cekKado: x => T.api('kado.cek', Object.assign({ slug, to }, x), { tulis: true }),
    balas: teks => T.api('kado.balas', { slug, to, pesan: teks }, { tulis: true }),
    bukaAmplop: no => T.api('kalender.buka', { slug, no, to }, { tulis: true }),
    klaim: no => T.api('kalender.klaim', { slug, no }, { tulis: true }),
    media: id => T.api('media.ambil', { slug, id })
  };

  function judulHalaman(d) {
    if (d.lini === 'UNDANGAN' && d.data) {
      const n = (d.data.tokoh || []).map(t => t.panggilan || (t.nama || '').split(' ')[0]).filter(Boolean).join(' & ');
      return (d.data.judul ? d.data.judul + ' ' : '') + n;
    }
    return (d.meta && d.meta.judul) || 'Kejutan untukmu';
  }
  function pasang(d) {
    document.title = judulHalaman(d) || document.title;
    const opsi = { kode: d.kode, kategori: d.kategori, mode: 'live', slug, to, hooks, branding: d.branding, linkToko: d.linkToko, data: d.data, rsvp: d.rsvp, meta: d.meta, items: d.items, klaim: d.klaim, tamu: d.tamu };
    if (ctrl && kodeAktif === d.kode) { ctrl.update(d.data || {}, opsi); return; }
    if (ctrl) ctrl.destroy();
    $('#host').innerHTML = '';
    kodeAktif = d.kode;
    ctrl = E.mount($('#host'), opsi);
  }

  const kunci = 'lihat:' + slug;
  const cache = T.ls.get(kunci);
  if (cache && cache.lini === 'UNDANGAN') pasang(cache);
  T.api('lihat.get', { slug, to }).then(r => {
    if (!r.success) {
      if (cache && r.offline) return;
      T.ls.del(kunci);
      const m = { NOTFOUND: ['search', 'Halaman tidak ditemukan'], DRAFT: ['lock', 'Belum diterbitkan'], EXPIRED: ['calendar', 'Masa tayang berakhir'], OFF: ['lock', 'Halaman tidak aktif'] }[r.code] || ['info', 'Halaman belum bisa dibuka'];
      return pesan(m[0], m[1], r.message || 'Coba lagi beberapa saat lagi.');
    }
    const d = r.data;
    if (d.lini === 'UNDANGAN') {
      T.ls.set(kunci, d);
      const lama = cache ? JSON.stringify(Object.assign({}, cache, { sekarang: '' })) : '';
      if (!cache || lama !== JSON.stringify(Object.assign({}, d, { sekarang: '' }))) pasang(d);
    } else pasang(d);
  });
})();
