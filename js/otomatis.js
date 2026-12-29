/* ============================================================
 * bungsaini.digital — otomatis.js
 * "Buat Otomatis": membaca cerita/keinginan pembeli (bahasa sehari-hari),
 * mengisi data acara, lalu memilihkan template yang paling cocok.
 * Semua berjalan di browser (tanpa AI eksternal, tanpa kirim data).
 * ============================================================ */
(function () {
  'use strict';
  const E = window.Engine, D = E.D;
  const O = {};

  // ---------- Kamus kata kunci ----------
  const BULAN = { jan: 1, januari: 1, feb: 2, februari: 2, pebruari: 2, mar: 3, maret: 3, apr: 4, april: 4, mei: 5, jun: 6, juni: 6, jul: 7, juli: 7, agu: 8, agt: 8, agustus: 8, aug: 8, sep: 9, sept: 9, september: 9, okt: 10, oktober: 10, oct: 10, nov: 11, nop: 11, november: 11, des: 12, desember: 12, dec: 12 };
  const KATEGORI = {
    UNDANGAN: [['pemberkatan', /\b(pemberkatan|holy matrimony|sakramen pernikahan)/i], ['pertunangan', /\b(tunangan|pertunangan|lamaran|engagement|khitbah)/i],
      ['tujuhbulanan', /\b(7 ?bulanan|tujuh ?bulanan|tingkeban|mitoni|nujuh bulan)/i], ['tigabulanan', /\b(3 ?bulanan|tiga ?bulanan|ngotonin|nyambutin)/i], ['tedaksiten', /\b(tedak ?siten|turun tanah)/i],
      ['baptisan', /\b(baptis|baptisan|pembaptisan)/i], ['komuni', /\b(komuni)/i], ['mepandes', /\b(mepandes|potong gigi|metatah|mesangih)/i], ['melaspas', /\b(melaspas)/i],
      ['natal', /\b(natal|christmas|xmas)/i], ['halalbihalal', /\b(halal ?bi ?halal)/i], ['bukber', /\b(bukber|buka bersama|buka puasa)/i], ['tahlilan', /\b(tahlil|tahlilan|haul|yasinan|(40|100|1000) hari)/i],
      ['reuni', /\b(reuni|temu kangen|alumni)/i], ['perpisahan', /\b(perpisahan|pelepasan|purna ?tugas|farewell)/i], ['peresmian', /\b(peresmian|grand opening|launching|soft opening|pembukaan (toko|cabang|kantor))/i],
      ['gathering', /\b(gathering|outing|family day|outbound|team building)/i], ['rapattahunan', /\b(annual meeting|rapat tahunan|rups|rapat umum pemegang)/i], ['tahunbaru', /\b(tahun baru|new year|pergantian tahun|malam tahun)/i],
      ['gala', /\b(gala|gala dinner|malam apresiasi|awarding|malam penghargaan|appreciation night)/i],
      ['seminar', /\b(seminar|rapat|workshop|webinar|pelatihan|lokakarya|musyawarah)/i],
      ['pernikahan', /\b(nikah|menikah|pernikahan|wedding|resepsi|akad|ngunduh mantu|walimah)/i], ['khitanan', /\b(khitan|khitanan|sunat|sunatan)/i], ['aqiqah', /\b(aqiqah|akikah|aqiqoh)/i],
      ['ultah', /\b(ulang tahun|ultah|birthday|ulangtahun|milad)/i], ['wisuda', /\b(wisuda|graduation|kelulusan|lulus)/i], ['syukuran', /\b(syukuran|tasyakuran|selamatan|rumah baru|tumpengan)/i],
      ['olahraga', /\b(turnamen|kejuaraan|pertandingan|olahraga|futsal|sepak ?bola|basket|badminton|bulu tangkis|voli|renang|lari|marathon|fun run|senam|liga|cup\b)/i]],
    KADO: [['terimakasih', /\b(terima ?kasih|makasih|thank)/i], ['maaf', /\b(minta maaf|maafkan|permohonan maaf|sorry|baikan)/i], ['ortu', /\b(hari ibu|hari ayah|mother'?s day|father'?s day)/i], ['natal', /\b(natal|christmas|tahun baru)/i], ['semangat', /\b(semangat|lekas sembuh|cepat sembuh|get well|dukungan|ujian)/i], ['lebaran', /\b(lebaran|idul fitri|idulfitri|thr|angpao|hari raya)/i], ['anniversary', /\b(anniversary|anniv|ulang tahun pernikahan|jadian)/i], ['wisuda', /\b(wisuda|graduation|lulus)/i], ['juara', /\b(juara|menang|prestasi|medali|piala)/i], ['ultah', /\b(ulang tahun|ultah|birthday|milad)/i]],
    KALENDER: [['tabungan', /\b(tabungan|menabung|nabung|keuangan|cicilan|dana)/i], ['target', /\b(target|resolusi|kerja|produktif\w*|kantor|proyek|deadline)/i], ['keluarga', /\b(kalender keluarga|keluarga|jadwal rumah)/i], ['ibadah', /\b(ibadah|hari besar|hijriah|hijriyah|pengajian)/i], ['anak', /\b(kalender anak|anak|sekolah)/i], ['ramadhan', /\b(ramadhan|ramadan|puasa|sahur|takjil)/i], ['anniversary', /\b(anniversary|anniv|jadian)/i], ['harih', /\b(hari h|menuju|countdown|hitung mundur)/i], ['ultah', /\b(ulang tahun|ultah|birthday)/i]]
  };
  const WARNA = [['hijau', /\b(hijau|green|sage|emerald|zamrud|tosca tua|olive|mint tua)/i], ['biru', /\b(biru|blue|navy|dongker|langit|sky)/i], ['pink', /\b(pink|merah muda|rose|dusty|blush|peach pink|peony)/i],
    ['emas', /\b(emas|gold|krem|cream|champagne|beige|nude)/i], ['merah', /\b(merah|red|maroon|marun|burgundy)/i], ['ungu', /\b(ungu|purple|lilac|lavender|lavendel)/i], ['hitam', /\b(hitam|black|gelap|dark)/i],
    ['coklat', /\b(coklat|cokelat|brown|mocca|mocha|kopi|sogan)/i], ['oranye', /\b(oranye|orange|jingga|terakota|terracotta|peach)/i], ['tosca', /\b(tosca|toska|turquoise|mint)/i], ['abu', /\b(abu|grey|gray|silver|putih|white|monokrom)/i], ['kuning', /\b(kuning|yellow|mustard)/i]];
  const TEMA = [['islami', /\b(islami|islamic|syar'?i|muslim|masjid|islam|religi)/i], ['nusantara', /\b(adat|tradisional|nusantara|jawa|jawi|sunda|bali|minang|batik|songket|kebaya|keraton|budaya)/i],
    ['bunga', /\b(bunga|floral|flower|rustic|boho|garden|watercolor|cat air|pampas)/i], ['anak', /\b(anak|lucu|ceria|kartun|balon|kids|bocah|imut|playful)/i],
    ['modern', /\b(modern|minimalis|minimalist|simple|simpel|elegan modern|clean)/i], ['sport', /\b(sport|sporty|olahraga|bola|futsal|basket|badminton|renang|lari|juara|atlet)/i]];
  const SUB = [['jawa', /\b(jawa|jawi|solo|jogja|yogya|keraton|kawung)/i], ['sunda', /\b(sunda|cirebon|mega ?mendung|priangan)/i], ['bali', /\b(bali|dewata|kamboja)/i], ['minang', /\b(minang|padang|songket|rumah gadang)/i]];
  // v3.1: kartun, superhero, adat ceria, dan aneka gaya. Yang lebih khusus ditulis lebih dulu.
  const SERI31 = [[63, /\bmonster/i], [73, /\b(robot (raksasa|penjaga)|mecha)/i], [64, /\b(robot|berkebun)/i], [65, /\b(buah|jeruk|semangka|stroberi)/i], [66, /\b(kapibara|capybara|masbro)/i], [67, /\b(naga|dragon)/i], [68, /\b(alien|es krim|ufo)/i], [71, /\b(superhero|pahlawan|jagoan)\b.*\bbatik|\bbatik\b.*\b(superhero|pahlawan|jagoan)/i], [70, /\b(superhero|pahlawan|jagoan)\b.*\b(perempuan|cewek|putri|angin)/i], [74, /\b(superhero|pahlawan|jagoan)\b.*\b(hewan|kucing|panda|gajah)/i], [72, /\b(superhero|pahlawan|jagoan)\b.*\b(bintang|antariksa|komet)/i], [69, /\b(superhero|super hero|pahlawan super|pahlawan|jagoan)/i],
    [80, /\b(melayu|riau|jambi)/i], [81, /\b(bugis|makassar|pinisi)\b.*\b(ceria|kartun|chibi)|\bpinisi/i], [82, /\b(dayak|enggang)\b.*\b(ceria|kartun|chibi)|\bdayak/i], [83, /\b(banjar|sasirangan|kalsel)/i], [84, /\b(sasak|lombok|rinjani)/i], [85, /\b(ntt|flores|timor|rote|kupang|sasando)/i], [86, /\b(maluku|ambon|banda)/i], [87, /\b(papua|cenderawasih|honai)/i],
    [75, /\bjawa\b.*\b(ceria|kartun|chibi)|\b(ceria|kartun|chibi)\b.*\bjawa/i], [76, /\bsunda\b.*\b(ceria|kartun|chibi)|\b(ceria|kartun|chibi)\b.*\bsunda/i], [77, /\bbali\b.*\b(ceria|kartun|chibi)|\b(ceria|kartun|chibi)\b.*\bbali/i], [78, /\b(minang|padang)\b.*\b(ceria|kartun|chibi)|\b(ceria|kartun|chibi)\b.*\b(minang|padang)/i], [79, /\bbatak\b.*\b(ceria|kartun|chibi)|\b(ceria|kartun|chibi)\b.*\bbatak/i], [88, /\b(adat modern|beda daerah|beda suku|lintas daerah|fusion)/i],
    [92, /\b(retro|vintage|jadul|80 ?-?an|90 ?-?an|80s|90s|kaset|disko)/i], [93, /\b(cottagecore|cozy|pondok|toko roti|piknik)/i], [94, /\b(anime|manga|cel ?-?shad\w*)/i], [95, /\b(dongeng|storybook|hutan ajaib|fantasi|fantasy)/i], [96, /\b(astronaut|astronot|nebula|galaksi|semesta|luar angkasa)\b.*\b(nikah|menikah|wedding|lamaran)|\b(nikah|menikah|wedding|lamaran)\b.*\b(galaksi|semesta|luar angkasa|antariksa)/i], [98, /\b(imlek|lunar new year|17 ?an|agustusan|kemerdekaan|hut ri)/i], [97, /\b(konfeti|confetti)/i], [89, /\b(editorial|majalah|magazine)/i], [90, /\b(botani|botanical|herbarium)/i]];
  const GAYA = [['elegan', /\b(elegan|elegant|mewah|luxury)/i], ['romantis', /\b(romantis|romantic)/i], ['minimalis', /\b(minimalis|simple|simpel)/i], ['klasik', /\b(klasik|classic|vintage)/i], ['tradisional', /\b(tradisional|adat)/i], ['berani', /\b(berani|bold|poster|sporty)/i], ['modern', /\b(modern)/i]];
  const STOP = new Set('Undangan Pernikahan Wedding The Of Nikah Acara Hari Tanggal Jam Pukul Di Ke Dan Dengan Untuk Dari Yang Kami Kita Saya Aku Mau Ingin Tolong Buatkan Buat Tema Warna Nuansa Gaya Khitanan Aqiqah Ulang Tahun Ultah Birthday Wisuda Syukuran Kado Hadiah Kalender Ramadhan Lebaran Selamat Happy Anniversary Bapak Ibu Bpk Mas Mbak Kak Dik Adik Minggu Senin Selasa Rabu Kamis Jumat Sabtu Januari Februari Maret April Mei Juni Juli Agustus September Oktober November Desember Gedung Masjid Hotel Rumah Jl Jalan Islami Modern Adat Jawa Sunda Bali Minang Rustic Boho Hijau Biru Pink Emas Merah Ungu Hitam Putih Coklat Sport Turnamen Kejuaraan Event'.split(' '));

  // v3.2: gaya kado, kartu ucapan, dan kalender bulanan
  const GAYA32 = [['superhero', /\b(superhero|pahlawan|jagoan)/i], ['kartun', /\b(kartun|chibi|monster|lucu)/i], ['adat', /\b(adat|nusantara|batik|tradisional|jawa|sunda|bali|minang|batak|papua)/i], ['retro', /\b(retro|vintage|jadul|90-?an|kaset|memphis)/i], ['catair', /\b(cat air|watercolor)/i], ['minimalis', /\b(minimalis|simple|simpel|editorial)/i], ['pondok', /\b(cottagecore|cozy|pondok|dapur|kebun)/i], ['popart', /\b(pop ?-?art|komik)/i], ['langit', /\b(bintang|langit|galaksi|bulan|astronaut|roket|angkasa)/i], ['bunga', /\b(bunga|floral|botani|daun)/i], ['tipografi', /\b(tipografi|huruf besar|bold)/i], ['jelajah', /\b(petualang\w*|travel|jelajah|wisata)/i], ['islami', /\b(islami|masjid)/i], ['fokus', /\b(produktif|rapi|clean)/i], ['elegan', /\b(elegan|mewah|resmi)/i], ['musiman', /\b(pesta|hari raya)/i]];
  // v3.3: bentuk kado & kalender, dan desain yang disebut namanya
  const BENTUK33 = [['karakter', /\b(figur|action figure|boneka|robot|wayang|karakter|tokoh)/i], ['frame', /\b(frame|bingkai|foto ?booth|photo ?booth|bilik foto|bioskop|gebyok|majalah|album)/i], ['paket', /\b(kejutan bertema|mystery|misteri|blind ?box|telur|laci|gerobak|lampion|lentera)/i], ['surat', /\b(surat|amplop|segel)/i], ['box', /\b(box|kotak|hampers?|keranjang|parsel|peti|besek|koper|hat ?box)/i], ['meja', /\b(kalender meja|di meja|duduk)/i], ['dinding', /\b(kalender dinding|dinding|gantung|poster)/i], ['digital', /\b(digital|dashboard|pelacak|tracker)/i]];
  const KDS33 = [[58, /\b(telur naga|dino|naga)/i], [45, /\bhampers?\b.*\b(ceria|anak|lucu)|\bkeranjang\b.*\banak/i], [47, /\b(besek|jajanan)/i], [48, /\bsongket/i], [54, /\bgebyok/i], [55, /\b(bilik foto|foto ?booth|photo ?booth)/i], [57, /\bbioskop/i], [60, /\bbalon udara/i], [61, /\blampion/i], [63, /\bgerobak/i], [64, /\baction figure|figur (pahlawan|superhero|jagoan)/i], [65, /\bfigur\b/i], [66, /\bboneka (adat|nusantara)/i], [67, /\brobot kurir/i], [68, /\bwayang/i], [50, /\bkoper/i], [59, /\bblind ?box/i]];
  const pad2 = n => String(n).padStart(2, '0');
  const hariIni = () => new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
  const kapital = w => /^[A-Z][a-zA-Z'.-]*$/.test(w) && !STOP.has(w.replace(/[.,]/g, ''));
  function namaDi(kata, i, arah) { // ambil s.d. 3 kata berhuruf kapital ke kiri/kanan dari posisi i
    const out = [];
    for (let j = i; j >= 0 && j < kata.length && out.length < 3; j += arah) { const w = kata[j].replace(/[,.;:!?]+$/, ''); if (!kapital(w)) break; arah < 0 ? out.unshift(w) : out.push(w); if (/[,.;:!?]$/.test(kata[j]) && arah > 0) break; }
    return out.join(' ');
  }
  function cocokPertama(daftar, t) { for (const [id, re] of daftar) if (re.test(t)) return id; return ''; }

  /** Urai cerita bebas → isian terstruktur (hanya yang terdeteksi). */
  O.urai = function (teks, liniPilihan) {
    const t = ' ' + String(teks || '').replace(/\s+/g, ' ') + ' ', hasil = {};
    if (!t.trim()) return hasil;
    // lini
    hasil.lini = liniPilihan || (/\b(kalender|amplop harian|tiap hari|setiap hari|hitung mundur)/i.test(t) ? 'KALENDER' : /\b(kado|hadiah|surprise|kejutan|angpao|thr|kartu ucapan|kartu)\b/i.test(t) && !/\b(undangan|undang)/i.test(t) ? 'KADO' : 'UNDANGAN');
    hasil.kategori = cocokPertama(KATEGORI[hasil.lini] || [], t);
    // tanggal
    let m = t.match(/\b(\d{1,2})\s+(jan\w*|feb\w*|peb\w*|mar\w*|apr\w*|mei|jun\w*|jul\w*|agu\w*|agt|aug\w*|sep\w*|okt\w*|oct\w*|nov\w*|nop\w*|des\w*|dec\w*)\.?\s*(\d{4})?/i);
    if (m) {
      const kunci = m[2].toLowerCase(), bln = BULAN[kunci] || BULAN[kunci.slice(0, 3)];
      if (bln) {
        let th = +m[3] || +hariIni().slice(0, 4), tgl = th + '-' + pad2(bln) + '-' + pad2(+m[1]);
        if (!m[3] && tgl < hariIni()) tgl = (th + 1) + tgl.slice(4);
        hasil.tanggal = tgl;
      }
    }
    if (!hasil.tanggal && (m = t.match(/\b(\d{1,2})[\/.-](\d{1,2})[\/.-](\d{2,4})\b/))) { const th = m[3].length === 2 ? '20' + m[3] : m[3]; hasil.tanggal = th + '-' + pad2(m[2]) + '-' + pad2(m[1]); }
    if (!hasil.tanggal && (m = t.match(/\b(20\d{2})-(\d{2})-(\d{2})\b/))) hasil.tanggal = m[1] + '-' + m[2] + '-' + m[3];
    if (hasil.tanggal && !/^\d{4}-(0[1-9]|1[0-2])-(0[1-9]|[12]\d|3[01])$/.test(hasil.tanggal)) delete hasil.tanggal;
    // jam
    if ((m = t.match(/\b(?:jam|pukul|pkl\.?)\s*(\d{1,2})(?:[.:](\d{2}))?/i)) || (m = t.match(/\b(\d{1,2})[.:](\d{2})\s*(?:wib|wita|wit)\b/i))) { const h = +m[1]; if (h < 24) hasil.jam = pad2(h) + ':' + (m[2] || '00'); }
    // tempat
    if ((m = t.match(/\b(?:bertempat di|lokasi(?:nya)?(?: di)?|tempat(?:nya)?(?: di)?)\s*:?\s*([^,.;\n]{3,70})/i)) || (m = t.match(/\bdi\s+((?:gedung|masjid|musholla|mushola|hotel|aula|balai|rumah|gor|lapangan|stadion|sekolah|kampus|restoran|resto|cafe|kafe|taman|villa|vila|pendopo|ballroom|graha|wisma|hall|convention|sport ?center|kolam)[^,.;\n]{0,60})/i))) hasil.tempat = m[1].trim().replace(/\s+(jam|pukul|tanggal|tgl)\b.*$/i, '');
    // nama
    const kata = t.trim().split(' ');
    const iDan = kata.findIndex((w, i) => (w === '&' || /^(dan|dengan|x)$/i.test(w)) && i > 0 && kapital(kata[i - 1].replace(/[,.]$/, '')) && kata[i + 1] && kapital(kata[i + 1].replace(/[,.]$/, '')));
    if (iDan > 0 && (hasil.lini === 'UNDANGAN' && (!hasil.kategori || hasil.kategori === 'pernikahan'))) {
      const a = namaDi(kata, iDan - 1, -1), b = namaDi(kata, iDan + 1, 1);
      if (a && b) { hasil.tokoh = [{ nama: a }, { nama: b }]; if (!hasil.kategori) hasil.kategori = 'pernikahan'; }
    }
    const setelah = (re) => { // nama berhuruf kapital tepat setelah kata kunci (coba setiap kemunculan)
      const g = new RegExp(re.source, 'gi'); let mm;
      while ((mm = g.exec(t))) {
        const akhir = mm.index + mm[0].length; let pos = 0, i = -1;
        for (let k = 0; k < kata.length; k++) { if (pos >= akhir - 1) { i = k; break; } pos += kata[k].length + 1; }
        const n = i > -1 ? namaDi(kata, i, 1) : ''; if (n) return n;
      }
      return '';
    };
    if (!hasil.tokoh && hasil.lini === 'UNDANGAN') {
      const n = setelah(/\b(?:khitanan|sunatan|aqiqah|akikah|ulang tahun|ultah|birthday|wisuda|baptisan|baptis|komuni pertama|komuni|tedak siten|mepandes|almarhum|almarhumah|alm\.|anak(?:ku| saya| kami)?(?: bernama)?|putra(?:ku| kami)?|putri(?:ku| kami)?|bernama|namanya)\s/i);
      if (n) hasil.tokoh = [{ nama: n }];
    }
    if ((m = t.match(/\bke[- ]?(\d{1,3})\b/i)) && (hasil.kategori === 'ultah')) hasil.usia = +m[1];
    if (hasil.lini !== 'UNDANGAN') {
      const untuk = setelah(/\b(?:untuk|buat|kepada|to)\s/i), dari = setelah(/\b(?:dari|from)\s/i);
      if (untuk) hasil.penerima = untuk;
      if (dari) hasil.pengirim = dari;
      hasil.bentuk = cocokPertama(BENTUK33.filter(b => (hasil.lini === 'KALENDER') === (['meja', 'dinding', 'digital'].indexOf(b[0]) > -1)), t); if (!hasil.bentuk) delete hasil.bentuk; if (hasil.lini === 'KADO') { const x = cocokPertama(KDS33, t); if (x) hasil.spesial = String(x); }
      if (hasil.lini === 'KALENDER' && hasil.tanggal) hasil.mulai = hasil.tanggal;
    }
    hasil.warna = cocokPertama(WARNA, t);
    hasil.tema = cocokPertama(TEMA, t);
    hasil.sub = cocokPertama(SUB, t);
    if (hasil.sub) hasil.tema = 'nusantara';
    hasil.gaya = cocokPertama(GAYA, t);
    if (/\b(signature|premium|eksklusif|sinematik|cinematic)/i.test(t)) hasil.signature = 1;
    if (/\b(story|stories|mode cerita|ala instagram|seperti instagram)/i.test(t)) hasil.format = 'story';
    if (/\b(mode aplikasi|seperti aplikasi|kayak aplikasi|menu (di )?bawah|tab bawah)/i.test(t)) hasil.format = 'aplikasi';
    const kn = [[1, /\b(paspor|passport)/i], [2, /\b(boarding|tiket pesawat|penerbangan|pesawat)/i], [3, /\b(playlist|spotify|pemutar musik|lagu)/i], [4, /\b(penghargaan|award|piala|red carpet|karpet merah)/i], [5, /\b(koran|surat kabar|berita|newspaper)/i], [6, /\b(konser|concert|tiket konser|festival musik)/i]].find(x => x[1].test(t));
    if (kn) hasil.konsep = String(kn[0]);
    // v3.0: motif khas Seri Signature ikut diusulkan (tanpa menutup pilihan seri lain)
    const sgk = [[18, /\b(kelinci|bunny|rabbit)/i], [19, /\b(kucing|kitty|kitten)/i], [20, /\b(beruang|teddy|lebah|madu)/i], [22, /\b(negeri dongeng|pelangi|istana awan|fairy ?tale)/i], [17, /\b(pita|coquette|mutiara|renda)/i], [21, /\bmerak/i], [24, /\b(mozaik|mosaik|maroko|andalusia|turki)/i], [14, /\b(sakura|jepang)/i], [15, /\b(tulip|kincir angin|belanda)/i], [16, /\b(peony|peoni)/i], [23, /\b(teratai|telaga|koi)/i], [13, /\bmawar/i]].find(x => x[1].test(t));
    if (hasil.lini === 'UNDANGAN' && sgk) hasil.sigTema = String(sgk[0]);
    // v2.8: Seri Petualangan (dunia kesukaan anak), Buku Pop-up, dan Seri Acara
    if (!kn && hasil.lini === 'UNDANGAN') {
      const anak = ['ultah', 'khitanan', 'aqiqah', 'syukuran', 'umum', ''].indexOf(hasil.kategori || '') > -1;
      const pt = anak && [[49, /\b(penyelamat|pemadam|regu siaga|rescue|damkar|polisi cilik)/i], [50, /\b(astronot|antariksa|luar angkasa|roket|planet|galaksi|space)/i], [51, /\b(bawah laut|kapal selam|samudra|ikan paus|dunia laut|penyelam|under ?the ?sea)/i], [52, /\b(dino|dinosaurus|t-?rex|jurassic)/i], [53, /\b(safari|jungle|kebun binatang|hewan|binatang|gajah|harimau)/i], [54, /\b(peri|putri|princess|istana|kastil|unicorn|kerajaan)/i], [55, /\b(kereta|train|lokomotif)/i], [56, /\b(pasar malam|sirkus|circus|karnaval|carnival|bianglala)/i]].find(x => x[1].test(t));
      const pp = /\b(pop ?-?up|buku (3d|dongeng|terbuka)|3d)/i.test(t) ? (/\b(islami|masjid|muslim|aqiqah|khitan)/i.test(t) ? 60 : /\b(pantai|laut|pesisir)/i.test(t) ? 61 : /\b(gunung|hutan|pinus|outdoor)/i.test(t) ? 59 : /\b(gereja|kapel|salju|natal|pemberkatan)/i.test(t) ? 62 : /\b(kota|malam|lentera|lampion)/i.test(t) ? 58 : 57) : 0;
      const ac = ['seminar', 'peresmian', 'gala', 'rapattahunan', 'gathering'].indexOf(hasil.kategori) > -1 && [[44, /\b(kesehatan|klinik|dokter|medis|kecantikan|skincare|spa|yoga|gizi)/i], [46, /\b(teknologi|digital|coding|it\b|startup|aplikasi|ai\b|robot|siber|data)/i], [47, /\b(grand opening|pembukaan|peresmian|soft opening|gunting pita|buka cabang)/i], [45, /\b(panggung|konser|gala|teater|pentas|malam puncak)/i], [48, /\b(kreatif|kelas|melukis|kerajinan|menulis|anak|komunitas|crafting)/i], [43, /\b(workshop|kelopak|emas|mewah|elegan|bisnis|eksekutif)/i]].find(x => x[1].test(t));
      if (pt) hasil.konsep = String(pt[0]); else if (pp) hasil.konsep = String(pp); else if (ac) hasil.konsep = String(ac[0]);
    }
    if (hasil.lini === 'KADO') { if (/\bkartu( ucapan)?\b/i.test(t) && !/kartu gosok/i.test(t)) hasil.jenis = 'kartu'; const un = cocokPertama([['ortu', /\b(ibu|ayah|mama|papa|bunda|orang ?tua|nenek|kakek|mertua)\b/i], ['pasangan', /\b(suami|istri|pacar|sayang|kekasih|tunangan|pasangan)\b/i], ['anak', /\b(anak|adik|keponakan|si kecil)\b/i], ['kerja', /\b(rekan kerja|kantor|bos|atasan|klien|karyawan|tim)\b/i], ['sahabat', /\b(sahabat|teman|bestie|kawan)\b/i]], t); if (un) hasil.untuk = un; const gy = cocokPertama(GAYA32, t); if (gy) hasil.gaya = gy; const x = hasil.jenis === 'kartu' ? '' : cocokPertama([[11, /\b(monster|gelitik)/i], [12, /\b(sinyal|superhero|pahlawan)/i], [13, /\b(gong|gamelan|adat)/i], [14, /\b(kaset|boombox|walkman)/i], [15, /\b(lukis\w*|cat air)/i], [16, /\b(majalah|sampul majalah)/i], [17, /\b(piknik)/i], [19, /\b(pop ?-?art|komik)/i], [20, /\b(kembang api|petasan)/i], [21, /\b(segel|surat resmi|lilin segel)/i], [22, /\b(album|foto kenangan)/i], [1, /\b(kotak musik|music ?box|berdansa)/i], [2, /\b(mesin capit|capit|claw)/i], [3, /\b(bola salju|snow ?globe|salju)/i], [4, /\b(toples|bintang|harapan)/i], [5, /\b(kue|lilin|cake)/i], [6, /\b(roket|kembang api)/i], [7, /\b(buket|bouquet|bunga)/i], [8, /\b(harta karun|peta|bajak laut|treasure)/i], [9, /\b(kapsul|gacha|gashapon)/i], [10, /\b(kotak berlapis|berlapis|kotak dalam kotak)/i]], t); if (x) { hasil.spesial = String(x); delete hasil.wadah; } }
    const BL = ['keluarga', 'target', 'anak', 'ibadah', 'tabungan']; if (hasil.lini === 'KALENDER' && BL.indexOf(hasil.kategori) > -1) { const gy = cocokPertama(GAYA32, t); if (gy) hasil.gaya = gy; } else if (hasil.lini === 'KALENDER') { const x = cocokPertama([[1, /\b(kota|rumah|jendela)/i], [2, /\b(pohon|ranting)/i], [3, /\b(kereta|gerbong)/i], [4, /\b(rasi|bintang|langit)/i], [5, /\b(peta|pulau|petualangan)/i], [6, /\b(rak|toples|kenangan)/i]], t); if (x) hasil.spesial = String(x); }
    // Seri Lukisan: "cat air", "lukisan", "karakter/kartun pasangan", atau nama bunganya
    if (!kn && !hasil.konsep && hasil.lini === 'UNDANGAN') { const b31 = SERI31.find(x => x[1].test(t)); if (b31) hasil.konsep = String(b31[0]); }
    if (!kn && !hasil.konsep) {
      // Seri Pusaka: nama bangunan, nama kain, atau gaya sketsa/krayon
      const ps = [[27, /\b(rumah gadang|gonjong)/i], [28, /\bjoglo/i], [29, /\b(candi bentar|gapura bali|gapura)/i], [30, /\b(tongkonan|toraja)/i], [31, /\b(rumah bolon|gorga)/i], [32, /\brumah kebaya/i], [33, /\b(rumah limas|palembang)/i], [34, /\b(masjid|menara)/i], [35, /\btruntum/i], [36, /\b(mega ?mendung|cirebon)/i], [37, /\bsido ?mukti/i], [38, /\b(songket|pucuk rebung)/i], [39, /\b(sumba|tenun ikat)/i], [40, /\b(enggang|dayak)/i], [41, /\b(tapis|lampung)/i], [42, /\b(cenderawasih|cendrawasih|papua)/i]].find(x => x[1].test(t));
      const lk = ps ? null : [[24, /\bhortensia/i], [23, /\b(sage|eukaliptus|eucalyptus)/i], [21, /\bkamboja/i], [19, /\bteratai/i], [22, /\bulos/i]].find(x => x[1].test(t));
      if (ps) hasil.konsep = String(ps[0]);
      else if (/\b(sketsa|krayon|crayon|coretan|gambar tangan|rumah adat)/i.test(t)) hasil.konsep = String({ jawa: 28, minang: 27, bali: 29 }[hasil.sub || ''] || (/\b(batak|toba)/i.test(t) ? 31 : /\bbetawi/i.test(t) ? 32 : 28));
      else if (/\b(wastra|kain adat|kain nusantara|tenun)/i.test(t)) hasil.konsep = String({ jawa: 37, minang: 38, bali: 39 }[hasil.sub || ''] || 38);
      else if (lk) hasil.konsep = String(lk[0]);
      else if (/\b(cat air|watercolou?r|lukisan|karakter|kartun|animasi pasangan)/i.test(t)) hasil.konsep = String({ jawa: 16, sunda: 17, minang: 18, bali: 21 }[hasil.sub || ''] || (/\b(bugis|makassar|bodo)/i.test(t) ? 19 : /\bbetawi/i.test(t) ? 20 : /\b(batak|toba)/i.test(t) ? 22 : 0) || (/\b(sunatan|khitan|islami|halal bihalal)/i.test(t) ? 26 : /\b(aqiqah|bayi|anak|ulang tahun)/i.test(t) ? 25 : 15));
    }
    if (hasil.kategori === 'olahraga' && !hasil.tema) hasil.tema = 'sport';
    Object.keys(hasil).forEach(k => { if (hasil[k] === '' || hasil[k] == null) delete hasil[k]; });
    return hasil;
  };

  /** Ringkasan hasil urai untuk ditampilkan sebagai chip. */
  O.ringkas = function (h) {
    const out = [];
    const kat = h.lini && (D.kategori[h.lini] || []).find(k => k.id === h.kategori);
    if (kat) out.push(kat.nama);
    if (h.tokoh) out.push(h.tokoh.map(x => x.nama).join(' & '));
    if (h.penerima) out.push('Untuk ' + h.penerima);
    if (h.pengirim) out.push('Dari ' + h.pengirim);
    if (h.tanggal) out.push(E.tglPanjang(h.tanggal));
    if (h.jam) out.push('Pukul ' + h.jam);
    if (h.tempat) out.push(h.tempat);
    if (h.tema) out.push('Tema ' + E.tema(h.tema).nama + (h.sub ? ' (' + h.sub[0].toUpperCase() + h.sub.slice(1) + ')' : ''));
    if (h.warna) out.push('Warna ' + h.warna);
    if (h.gaya) out.push('Gaya ' + h.gaya);
    if (h.signature) out.push('Seri Signature');
    if (h.konsep) out.push('Konsep ' + D.konsep[+h.konsep - 1].nama);
    if (h.spesial) out.push((h.lini === 'KADO' ? 'Kado ' : 'Kalender ') + (h.lini === 'KADO' ? D.kadoSpesial : D.kalSpesial)[+h.spesial - 1].nama);
    if (h.format === 'story') out.push('Mode Story');
    if (h.format === 'aplikasi') out.push('Mode Aplikasi');
    return out;
  };

  // ---------- Rekomendasi template ----------
  const AFIN_UND = { pernikahan: ['klasik', 'bunga', 'islami', 'nusantara', 'modern'], khitanan: ['islami', 'anak', 'nusantara'], aqiqah: ['islami', 'anak', 'bunga'], ultah: ['anak', 'modern', 'sport'], syukuran: ['islami', 'nusantara', 'klasik'], wisuda: ['sekolah', 'modern', 'klasik'], olahraga: ['sport', 'modern'], umum: ['modern', 'klasik'], seminar: ['kantor', 'modern', 'klasik'], gathering: ['kantor', 'modern', 'sport'], rapattahunan: ['kantor', 'modern', 'klasik'], gala: ['modern', 'kantor', 'perayaan'], tahunbaru: ['perayaan', 'modern'], natal: ['perayaan', 'klasik'], perpisahan: ['sekolah', 'kantor', 'modern'], peresmian: ['kantor', 'modern'], reuni: ['sekolah', 'modern'] };

  /** Semua kombinasi kurasi (dipakai bila katalog belum diterbitkan). */
  O.daftarKurasi = function (lini) {
    const N = E.N, out = [];
    if (lini === 'UNDANGAN') { D.signature.forEach(t => t.varian.forEach((_, v) => out.push(E.kode({ sig: true, S: t.id, V: v + 1 })))); D.konsep.forEach(t => t.varian.forEach((_, v) => out.push(E.kode({ kon: true, K: t.id, V: v + 1 })))); for (let L = 1; L <= N.L; L++) D.ornamen.forEach(o => E.tema(o.tema).palet.forEach(P => out.push(E.kode({ lini, L, P, O: o.id })))); return out; }
    return E.kodeKhusus(lini); // v3.3: kombinasi wadah polosan sudah pensiun
  };
  function acak(seed) { let x = seed || 1; return () => { x = (x * 1103515245 + 12345) % 2147483648; return x / 2147483648; }; }

  /** Skor & pilih template paling cocok, beragam (maks 3 per ornamen/wadah & per palet). */
  O.rekomendasi = function (lini, pref, items, jumlah, seed) {
    jumlah = jumlah || 12;
    const r = acak(seed || 7), skorPop = {};
    let kandidat = (items || []).map(it => { skorPop[it[0]] = +it[2] || 0; return it[0]; }).filter(k => !E.pensiun(k));
    if (!kandidat.length) kandidat = O.daftarKurasi(lini);
    const af = lini === 'UNDANGAN' ? (AFIN_UND[pref.kategori] || []) : [];
    const skor = kandidat.map(k => {
      const f = E.parse(k); if (!f) return null;
      const pal = f.pal; let s = 0;
      if (pref.warna) s += pal.tag === pref.warna ? 6 : 0;
      if (lini === 'UNDANGAN') {
        const orn = D.ornamen[f.O - 1], cv = D.cover[f.cover - 1];
        if (pref.tema) s += f.tema === pref.tema || (pref.tema === 'nusantara' && f.luk && f.kn.adat) ? 10 : -4;
        if (pref.sub) s += orn.tag === pref.sub ? 6 : 0;
        if (pref.gaya) s += cv.gaya === pref.gaya ? 3 : 0;
        const ia = af.indexOf(f.tema); if (ia > -1) s += 2.5 - ia * .4;
        if (f.tema === 'sport' && pref.kategori === 'pernikahan' && !pref.tema) s -= 3;
        if (f.tema === 'anak' && ['pernikahan', 'syukuran'].indexOf(pref.kategori) > -1 && !pref.tema) s -= 3;
        if (f.sig) s += pref.signature ? 12 : (f.sg.cocok.indexOf(pref.kategori) > -1 ? 1.5 : -6);
        else if (pref.signature) s -= 12;
        if (f.sig && pref.sigTema && f.S === +pref.sigTema) s += 13;
        if (f.kon) s += pref.konsep ? (f.K === +pref.konsep ? 16 : 3) : (f.kn.cocok.indexOf(pref.kategori) > -1 ? 0.5 : -7);
        else if (pref.konsep) s -= 10;
        const ka = (D.kategori.UNDANGAN.find(k => k.id === pref.kategori) || {}).agama || '', ta = f.agama || (D.naskah.tema[f.tema] || {}).agama || '';
        if (ka && ta) s += ka === ta ? 4 : -8;
        else if (!ka && f.sig && f.agama && !pref.tema) s -= 4;
      } else {
        s += pref.spesial ? (f.X === +pref.spesial ? 16 : -4) : (f.sx.cocok.indexOf(pref.kategori) > -1 ? 3.2 : -3);
        if (pref.bentuk && !f.ku) s += f.sx.bentuk === pref.bentuk ? 7 : -3; if (f.sx.v33) s += .8;
        if (pref.untuk && window.TSDPandu && f.lini === 'KADO') s += Math.max(-4, window.TSDPandu.skor(f, { untuk: pref.untuk }) * .35);
        if (pref.jenis === 'kartu') s += f.ku ? 8 : -20; else if (pref.jenis === 'main') s += f.sp && !f.ku ? 5 : -12;
        if (lini === 'KALENDER') { const bl = (D.kategori.KALENDER.find(k => k.id === pref.kategori) || {}).bulan; s += !!f.kb === !!bl ? 0 : -40; }
        if (pref.gaya && f.br) s += f.sx.gaya === pref.gaya ? 7 : -3; else if (pref.gaya) s -= 5; if (pref.untuk && f.sx && f.sx.untuk) s += f.sx.untuk.indexOf(pref.untuk) > -1 ? 2.5 : -3;
      }
      s += Math.min(skorPop[k] || 0, 30) / 15 + r() * 1.6;
      return { k, s, f };
    }).filter(Boolean).sort((a, b) => b.s - a.s);
    const pilih = [], perBentuk = {}, perPalet = {};
    for (const x of skor) {
      const b = x.f.sig ? 'sg' + x.f.S : x.f.kon ? 'kn' + x.f.K : x.f.sp ? 'sp' + x.f.X : x.f.lini === 'UNDANGAN' ? 'o' + x.f.O + 'c' + x.f.cover : 'w' + x.f.W, pk = x.f.pal.nama;
      if ((perBentuk[b] || 0) >= (x.f.lini === 'UNDANGAN' ? 1 : x.f.sp ? (pref.spesial ? 3 : 1) : 4) || (perPalet[pk] || 0) >= 3) continue;
      pilih.push(x.k); perBentuk[b] = (perBentuk[b] || 0) + 1; perPalet[pk] = (perPalet[pk] || 0) + 1;
      if (pilih.length >= jumlah) break;
    }
    for (const x of skor) { if (pilih.length >= jumlah) break; if (pilih.indexOf(x.k) === -1) pilih.push(x.k); }
    return pilih;
  };

  // ---------- Data pratinjau & isian untuk server ----------
  /** Bangun isian (hanya yang diisi pembeli) dari form. */
  O.isian = function (lini, f) {
    const ada = v => v !== undefined && v !== null && String(v).trim() !== '';
    if (lini === 'UNDANGAN') {
      const o = {};
      const tokoh = (f.tokoh || []).map(t => { const x = {}; if (ada(t.nama)) { x.nama = t.nama.trim(); x.panggilan = ada(t.panggilan) ? t.panggilan.trim() : x.nama.split(' ')[0]; } if (ada(t.ortu)) x.ortu = t.ortu.trim(); return x; });
      if (tokoh.some(t => t.nama)) o.tokoh = tokoh;
      const a = {}; if (ada(f.tanggal)) a.tanggal = f.tanggal; if (ada(f.jam)) a.mulai = f.jam; if (ada(f.tempat)) a.tempat = f.tempat.trim(); if (ada(f.alamat)) a.alamat = f.alamat.trim();
      if (Object.keys(a).length) o.acara = [a];
      if (f.format === 'story' || f.format === 'aplikasi') o.format = f.format;
      return o;
    }
    const o = {};
    ['pengirim', 'penerima', 'pesan'].concat(lini === 'KADO' ? ['untuk', 'judul'] : []).forEach(k => { if (ada(f[k])) o[k] = String(f[k]).trim(); });
    if (lini === 'KADO' && ada(f.jadwal)) o.jadwal = f.jadwal;
    if (lini === 'KALENDER' && ada(f.mulai)) o.mulai = f.mulai;
    return o;
  };
  /** Data pratinjau = contoh sesuai kategori/tema + isian pembeli (logika sama dengan server). */
  O.GAYA32 = GAYA32;
  O.dataPratinjau = function (lini, kategori, kode, isian) {
    const f = E.parse(kode) || {}, d = E.contoh(lini, kategori, f.tema, E.agamaDari(kategori, f));
    if (lini === 'UNDANGAN') {
      (isian.tokoh || []).forEach((t, i) => { if (!d.tokoh[i]) return; ['nama', 'panggilan', 'ortu'].forEach(k => { if (t[k]) d.tokoh[i][k] = t[k]; }); });
      const a0 = (isian.acara || [])[0];
      if (a0) d.acara.forEach((a, i) => { if (a0.tanggal) a.tanggal = a0.tanggal; if (a0.tempat) { a.tempat = a0.tempat; a.alamat = a0.alamat || ''; } if (i === 0 && a0.mulai) a.mulai = a0.mulai; });
      if (isian.tokoh) d.hashtag = E.hashtag(d.tokoh, kategori);
      if (kategori === 'ultah' && isian.usia && d.tokoh[0]) d.tokoh[0].ortu = 'Ulang tahun ke-' + isian.usia;
      if (isian.format) d.format = isian.format;
      return d;
    }
    if (f.br && E.contohDesain) Object.assign(d, E.contohDesain(kode, kategori, d));
    ['pengirim', 'penerima', 'pesan', 'untuk', 'judul'].forEach(k => { if (isian[k]) d[k] = isian[k]; });
    if (lini === 'KADO' && isian.jadwal) d.jadwal = isian.jadwal;
    if (lini === 'KALENDER' && isian.mulai) d.mulai = isian.mulai;
    return d;
  };

  window.Otomatis = O;
})();
