/**
 * tema.js — Jelajah Tema (v3.1): katalog semua tema bungsaini.digital untuk pembeli, pencari cepat di beranda,
 * filter dinamis (jumlahnya langsung menyesuaikan, pilihan yang kosong menghilang) dan filter spesifik.
 * Data dasarnya dibaca dari Engine.D (shared/data.js); di sini hanya kategori, suasana, gaya, dan contoh pemakaian.
 */
window.TSDTema = (function () {
  'use strict';
  const E = window.Engine, D = E.D, esc = s => String(s == null ? '' : s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
  // ---------------------------------------------------------------- KAMUS
  const KAT = { kartun: ['🎈', 'Kartun & karakter'], superhero: ['⚡', 'Superhero'], adat: ['🏮', 'Adat Nusantara'], bunga: ['🌸', 'Floral & botani'], catair: ['🖌', 'Cat air & ilustrasi'], minimalis: ['◻', 'Minimalis & editorial'], elegan: ['👑', 'Elegan & mewah'], islami: ['🕌', 'Islami'], retro: ['📼', 'Retro 80-an & 90-an'], pondok: ['🧺', 'Cozy & cottagecore'], anime: ['🌤', 'Anime'], fantasi: ['📖', 'Fantasi & dongeng'], langit: ['🪐', 'Langit & antariksa'], pesta: ['🎉', 'Pesta anak'], musiman: ['🎊', 'Musiman & hari raya'], konsep: ['🎫', 'Konsep unik'], acara: ['📣', 'Seminar & kantor'], popart: ['💥', 'Pop-art & komik'], jelajah: ['🧭', 'Petualangan'], tipografi: ['🔤', 'Huruf besar & blok warna'], fokus: ['📋', 'Rapi & produktif'], main: ['🎮', 'Bisa dimainkan'] };
  const SUA = { ceria: 'Ceria', lucu: 'Lucu', romantis: 'Romantis', elegan: 'Elegan', megah: 'Megah', tenang: 'Tenang', hangat: 'Hangat', religius: 'Religius', modern: 'Modern', nostalgia: 'Nostalgia', ajaib: 'Ajaib' };
  const DAERAH = { jawa: 'Jawa', sunda: 'Sunda', bali: 'Bali', minang: 'Minangkabau', batak: 'Batak', melayu: 'Melayu', bugis: 'Bugis-Makassar', dayak: 'Dayak', banjar: 'Banjar', sasak: 'Sasak', ntt: 'NTT', maluku: 'Maluku', papua: 'Papua', betawi: 'Betawi', palembang: 'Palembang', lampung: 'Lampung', toraja: 'Toraja', padu: 'Paduan modern' };
  const PRODUK = { UNDANGAN: '💌 Undangan web', KADO: '🎁 Kado Spesial', UCAPAN: '💌 Kartu Ucapan', KALENDER: '📅 Kalender', MEDSOS: '📱 Konten medsos' };
  const PENERIMA = { anak: 'Anak', ortu: 'Orang tua', pasangan: 'Pasangan', sahabat: 'Sahabat', kerja: 'Rekan kerja', keluarga: 'Keluarga besar' };
  const HARI = { anniversary: 'Anniversary', lebaran: 'Lebaran / Angpao', juara: 'Selamat juara', ramadhan: 'Ramadhan', harih: 'Menuju hari H' };
  const FIT = { karakter: 'Karakter bisa diganti', gim: 'Ada gim kecil', gerak: 'Latar 3D bergerak', malam: 'Mode siang dan malam', aplikasi: 'Tampil seperti aplikasi', cerita: 'Cerita rumah / makna kain', formulir: 'Kuota dan reservasi', main: 'Dibuka sambil bermain' };
  const POLA = { terang: 'Latar terang', gelap: 'Latar gelap' };
  // Gaya visual baku tiap seri
  const GY = { krt: 'Kartun chibi, garis tinta tebal, warna rata, tepi stiker putih', hero: 'Kartun chibi bergaya komik, garis tebal, titik raster', adat: 'Kartun chibi flat vector, motif kain asli, aksen emas', sig: 'Vektor berlapis, bunga rimbun, aksen logam', ilu: 'Flat vector berwarna yang bergerak', luk: 'Cat air dengan karakter kartun', skt: 'Sketsa krayon ala buku cerita', kain: 'Motif kain datar beraksen emas', aca: 'Grafis modern datar', pet: 'Kartun flat vector membulat', pop: 'Potongan kertas 3D', kon: 'Tata letak menyerupai benda nyata', main: 'Kartun interaktif' };
  /** kunci: [kategori, suasana, gaya, daerah, fitur, elemen dekoratif, contoh penggunaan]. Kosong di dua kolom terakhir = memakai deskripsi tema dan daftar acaranya. */
  const M = {
    K63: ['kartun pesta', 'ceria lucu', 'krt', '', '', 'Tiga monster berbulu, rak donat dan kapkek, bendera segitiga, permen', 'Undangan ulang tahun 1–7 tahun, kartu terima kasih, Story hitung mundur'],
    K64: ['kartun pondok', 'ceria hangat', 'krt', '', '', 'Robot berantena daun, penyiram, wortel, roda gigi, lampu taman', 'Ulang tahun anak, acara sekolah hijau, konten edukasi berkebun'],
    K65: ['kartun pesta', 'ceria lucu', 'krt', '', '', 'Jeruk, stroberi, dan semangka bermuka, pantai, pohon kelapa', 'Ulang tahun musim liburan, promo minuman segar, kartu ucapan anak'],
    K66: ['kartun', 'tenang lucu', 'krt', '', '', 'Dua kapibara berendam, bebek karet, jeruk, payung, uap hangat', 'Ulang tahun santai, tujuh bulanan, kartu “istirahat dulu” untuk teman'],
    K67: ['kartun fantasi', 'ceria ajaib', 'krt', '', '', 'Naga kecil, kastel, api lilin, permata, telur berbintik, panji', 'Ulang tahun anak pemberani, khitanan, pengumuman lomba anak'],
    K68: ['kartun langit pesta', 'lucu ajaib', 'krt', '', '', 'Alien mungil, planet permen, piring terbang, es krim tiga rasa', 'Ulang tahun anak, pembukaan kedai es krim, stiker Story'],
    K69: ['superhero pesta', 'ceria', 'hero', '', 'karakter', 'Pahlawan cilik berjubah, pelangi, perisai hati, awan, bendera', 'Ulang tahun anak, khitanan, poster acara sekolah'],
    K70: ['superhero', 'ceria tenang', 'hero', '', 'karakter', 'Pahlawan angin berselendang, layang-layang, bulu, padang bunga', 'Ulang tahun anak perempuan, pentas seni, kartu semangat ujian'],
    K71: ['superhero adat retro', 'ceria megah', 'hero', 'padu', 'karakter', 'Jubah kawung, topeng, ledakan komik, siluet kota', 'Ulang tahun, khitanan, Hari Batik, perpisahan sekolah'],
    K72: ['superhero langit', 'ceria ajaib', 'hero', '', 'karakter', 'Kakak beradik penjaga bintang, komet, planet, roket, bulan', 'Ulang tahun kakak-adik, aqiqah kembar, konten hitung mundur'],
    K73: ['superhero', 'ceria megah', 'hero', '', '', 'Robot raksasa penjaga, gedung, sirine, roda gigi, titik raster', 'Ulang tahun anak laki-laki, lomba robotik, pembukaan bengkel kreatif'],
    K74: ['superhero kartun pesta', 'ceria lucu', 'hero', '', '', 'Kucing, panda, dan gajah bertopeng, tapak kaki, bintang', 'Ulang tahun anak, acara komunitas hewan, kartu ucapan'],
    K75: ['adat', 'megah ceria hangat', 'adat', 'jawa', 'karakter', 'Kawung, joglo, blangkon, cunduk mentul, gong, ronce melati', 'Pernikahan adat Jawa, tedak siten, khitanan, ucapan Lebaran keluarga'],
    K76: ['adat', 'hangat ceria', 'adat', 'sunda', 'karakter', 'Parang rusak pesisir, siger, bendo, angklung, payung geulis', 'Pernikahan adat Sunda, syukuran, promosi wisata Priangan'],
    K77: ['adat', 'megah ceria', 'adat', 'bali', 'karakter', 'Poleng dan prada, candi bentar, udeng, canang, kamboja', 'Pernikahan Bali, mepandes, melaspas, tigabulanan'],
    K78: ['adat', 'megah', 'adat', 'minang', 'karakter', 'Pucuk rebung songket, bagonjong, suntiang, marawa, talempong', 'Baralek, batagak gala, promo rumah makan'],
    K79: ['adat', 'megah hangat', 'adat', 'batak', 'karakter', 'Gorga, ulos, rumah bolon, gendang, danau', 'Pesta unjuk, pemberkatan nikah, partangiangan keluarga'],
    K80: ['adat islami', 'megah hangat', 'adat', 'melayu', 'karakter', 'Pucuk rebung, tanjak, tudung bersunting, lampu colok, rebana', 'Pernikahan Melayu, khitanan, halal bihalal'],
    K81: ['adat', 'ceria megah', 'adat', 'bugis', 'karakter', 'Kotak sutra Bugis, baju bodo, songkok recca, pinisi, ombak', 'Mappacci dan resepsi, reuni, promosi wisata bahari'],
    K82: ['adat', 'megah', 'adat', 'dayak', 'karakter', 'Sulur ukir, talawang, manik-manik, bulu enggang, betang', 'Pernikahan Dayak, gawai, gathering komunitas'],
    K83: ['adat islami', 'megah hangat', 'adat', 'banjar', 'karakter', 'Sasirangan, bubungan tinggi, jukung pasar terapung, intan', 'Pernikahan Banjar, halal bihalal, bazar kuliner'],
    K84: ['adat', 'hangat tenang', 'adat', 'sasak', 'karakter', 'Subahnala, lumbung, sapuq, gendang beleq, gerabah', 'Nyongkolan, khitanan, promosi wisata Lombok'],
    K85: ['adat', 'ceria hangat', 'adat', 'ntt', 'karakter', 'Tenun ikat, tiilangga, bula molik, sasando, kuda, komodo', 'Pernikahan NTT, pemberkatan, pesta sambut baru'],
    K86: ['adat', 'ceria hangat', 'adat', 'maluku', 'karakter', 'Kain cele, baileo, cengkeh, pala, tifa, kerang', 'Pernikahan Maluku, reuni pela gandong, promo rempah'],
    K87: ['adat', 'megah ceria', 'adat', 'papua', 'karakter', 'Ukir pilin, mahkota bulu, noken, tifa, honai, cenderawasih', 'Pernikahan Papua, bakar batu, acara gereja dan sekolah'],
    K88: ['adat minimalis', 'modern elegan', 'adat', 'padu', 'karakter', 'Mega mendung, kawung, dan tumpal bersama siluet kota', 'Pernikahan beda daerah, wisuda, peresmian, gathering kantor'],
    K89: ['minimalis elegan', 'modern elegan tenang', 'Editorial majalah: bidang warna, garis tipis, tanpa garis tebal', '', '', 'Lingkaran, busur, garis kisi, bunga satu goresan', 'Pernikahan modern, peluncuran produk, portofolio, feed Instagram'],
    K90: ['bunga', 'tenang elegan', 'Ilustrasi botani garis halus di atas kertas herbarium', '', '', 'Krisan, daun berpasangan, kumbang, kaca pembesar, label', 'Pernikahan kebun, ulang tahun ibu, promosi toko bunga'],
    K91: ['catair bunga', 'romantis tenang', 'Watercolor berlapis tanpa garis tepi', '', '', 'Noda cat air, bunga lima kelopak, dedaunan transparan', 'Lamaran, pernikahan, aqiqah, kartu ucapan Hari Ibu'],
    K92: ['retro', 'nostalgia ceria', 'Retro 80-an dan 90-an, garis tebal, titik raster', '', 'karakter', 'Kaset, boombox, disket, kacamata, matahari bergaris', 'Reuni angkatan, ulang tahun ke-30 atau 40, pesta tahun baru, promo vintage'],
    K93: ['pondok bunga', 'hangat tenang', 'Kartun buku cerita bernuansa cottagecore', '', 'karakter', 'Pondok jerami, jamur, roti, mug, kain kotak dijemur', 'Pernikahan kebun, aqiqah, pembukaan toko roti, arisan'],
    K94: ['anime langit', 'romantis ceria', 'Anime cel-shaded: bayangan tegas, mata berbinar', '', 'karakter', 'Awan menjulang, laut, lonceng angin, pesawat kertas, kelopak', 'Lamaran, pernikahan, wisuda, perpisahan sekolah'],
    K95: ['fantasi', 'ajaib hangat', 'Storybook: ilustrasi buku dongeng', '', 'karakter', 'Rumah jamur, kunang-kunang, buku, kunci tua, bulan sabit', 'Ulang tahun bertema dongeng, pernikahan hutan, peluncuran buku'],
    K96: ['langit', 'romantis ajaib modern', 'Kartun antariksa dengan nebula lembut', '', 'karakter', 'Astronaut cilik, planet bercincin, satelit, bintang gantung', 'Pernikahan malam, lamaran, ulang tahun, malam tahun baru'],
    K97: ['pesta', 'ceria', 'krt', '', 'karakter', 'Topi pesta, balon, terompet, kue lilin, hujan konfeti', 'Ulang tahun segala usia, perpisahan, pengumuman pemenang'],
    K98: ['musiman islami', 'ceria hangat', 'krt', '', 'karakter', 'Ketupat dan bedug, lampion dan angpao, bendera dan kembang api', 'Halal bihalal, Imlek, 17 Agustus, malam tahun baru, bukber'],
    S1: ['adat elegan', 'megah elegan', 'sig', 'jawa', 'karakter'], S2: ['elegan bunga', 'elegan romantis', 'sig'], S3: ['langit elegan bunga', 'romantis tenang', 'sig'], S4: ['bunga', 'romantis tenang', 'sig'], S5: ['elegan', 'megah elegan', 'sig'], S6: ['bunga', 'ceria hangat', 'sig'], S7: ['retro elegan', 'romantis nostalgia', 'sig'], S8: ['adat bunga', 'megah', 'sig', 'bali'], S9: ['islami', 'religius tenang', 'sig'], S10: ['musiman', 'hangat religius', 'sig'], S11: ['retro langit', 'modern ceria', 'sig'], S12: ['kartun pesta', 'lucu ceria', 'sig'], S13: ['bunga', 'romantis', 'sig'], S14: ['bunga anime', 'romantis tenang', 'sig'], S15: ['bunga', 'ceria romantis', 'sig'], S16: ['bunga', 'romantis elegan', 'sig'], S17: ['elegan bunga', 'romantis lucu', 'sig'], S18: ['kartun pondok', 'lucu hangat', 'sig'], S19: ['kartun langit', 'lucu ajaib', 'sig'], S20: ['kartun pondok', 'lucu hangat', 'sig'], S21: ['adat elegan', 'megah elegan', 'sig', 'jawa'], S22: ['fantasi kartun langit', 'ajaib ceria', 'sig'], S23: ['bunga', 'tenang romantis', 'sig'], S24: ['islami elegan', 'megah religius', 'sig'],
    K1: ['konsep', 'modern romantis', 'kon', '', 'aplikasi'], K2: ['konsep', 'modern romantis', 'kon', '', 'aplikasi'], K3: ['konsep', 'modern', 'kon', '', 'aplikasi'], K4: ['konsep elegan', 'megah elegan', 'kon', '', 'aplikasi'], K5: ['konsep retro', 'nostalgia', 'kon', '', 'aplikasi'], K6: ['konsep retro', 'ceria modern', 'kon', '', 'aplikasi'],
    K7: ['catair bunga', 'romantis tenang', 'ilu'], K8: ['catair kartun', 'romantis ceria', 'ilu'], K9: ['catair', 'hangat ceria', 'ilu'], K10: ['adat catair', 'tenang hangat', 'ilu', 'jawa'], K11: ['islami langit catair', 'religius tenang', 'ilu'], K12: ['catair pondok', 'hangat tenang', 'ilu', 'jawa'], K13: ['pesta catair', 'ceria', 'ilu'], K14: ['kartun catair pesta', 'lucu ceria', 'ilu'],
    K15: ['catair bunga', 'romantis', 'luk', '', 'karakter'], K16: ['adat catair bunga', 'megah romantis', 'luk', 'jawa', 'karakter'], K17: ['adat catair bunga', 'tenang romantis', 'luk', 'sunda', 'karakter'], K18: ['adat catair bunga', 'megah', 'luk', 'minang', 'karakter'], K19: ['adat catair bunga', 'tenang romantis', 'luk', 'bugis', 'karakter'], K20: ['adat catair bunga', 'ceria', 'luk', 'betawi', 'karakter'], K21: ['adat catair bunga', 'tenang', 'luk', 'bali', 'karakter'], K22: ['adat catair', 'megah hangat', 'luk', 'batak', 'karakter'], K23: ['catair bunga', 'tenang elegan', 'luk', '', 'karakter'], K24: ['catair bunga', 'romantis tenang', 'luk', '', 'karakter'], K25: ['catair kartun', 'lucu tenang', 'luk', '', 'karakter'], K26: ['islami catair', 'religius tenang', 'luk', '', 'karakter'],
    K27: ['adat', 'hangat megah', 'skt', 'minang', 'karakter malam cerita'], K28: ['adat', 'hangat', 'skt', 'jawa', 'karakter malam cerita'], K29: ['adat', 'hangat megah', 'skt', 'bali', 'karakter malam cerita'], K30: ['adat', 'hangat megah', 'skt', 'toraja', 'karakter malam cerita'], K31: ['adat', 'hangat megah', 'skt', 'batak', 'karakter malam cerita'], K32: ['adat', 'hangat ceria', 'skt', 'betawi', 'karakter malam cerita'], K33: ['adat', 'hangat', 'skt', 'palembang', 'karakter malam cerita'], K34: ['islami', 'religius hangat', 'skt', '', 'malam cerita'],
    K35: ['adat elegan', 'elegan romantis', 'kain', 'jawa', 'karakter cerita'], K36: ['adat', 'tenang elegan', 'kain', 'sunda', 'karakter cerita'], K37: ['adat elegan', 'elegan megah', 'kain', 'jawa', 'karakter cerita'], K38: ['adat elegan', 'megah elegan', 'kain', 'palembang', 'karakter cerita'], K39: ['adat', 'megah', 'kain', 'ntt', 'karakter cerita'], K40: ['adat', 'megah', 'kain', 'dayak', 'karakter cerita'], K41: ['adat elegan', 'megah elegan', 'kain', 'lampung', 'karakter cerita'], K42: ['adat', 'megah', 'kain', 'papua', 'karakter cerita'],
    K43: ['acara elegan', 'modern elegan', 'aca', '', 'formulir'], K44: ['acara minimalis', 'modern tenang', 'aca', '', 'formulir'], K45: ['acara elegan', 'megah', 'aca', '', 'formulir'], K46: ['acara', 'modern', 'aca', '', 'formulir'], K47: ['acara', 'ceria', 'aca', '', 'formulir'], K48: ['acara minimalis', 'ceria modern', 'aca', '', 'formulir'],
    K49: ['superhero kartun pesta', 'ceria megah', 'pet', '', 'gim'], K50: ['kartun langit pesta', 'ceria ajaib', 'pet', '', 'gim'], K51: ['kartun pesta', 'ceria', 'pet', '', 'gim'], K52: ['kartun pesta', 'ceria', 'pet', '', 'gim'], K53: ['kartun pesta', 'ceria', 'pet', '', 'gim'], K54: ['fantasi kartun pesta', 'ajaib', 'pet', '', 'gim'], K55: ['kartun pesta', 'ceria', 'pet', '', 'gim'], K56: ['kartun pesta retro', 'ceria nostalgia', 'pet', '', 'gim'],
    K57: ['bunga fantasi', 'romantis', 'pop', '', 'karakter gerak'], K58: ['fantasi langit', 'romantis hangat', 'pop', '', 'karakter gerak'], K59: ['fantasi pondok', 'tenang hangat', 'pop', '', 'karakter gerak'], K60: ['islami fantasi', 'religius tenang', 'pop', '', 'karakter gerak'], K61: ['fantasi', 'romantis tenang', 'pop', '', 'karakter gerak'], K62: ['musiman fantasi', 'hangat religius', 'pop', '', 'karakter gerak'],
    A1: ['main fantasi', 'romantis nostalgia', 'main', '', 'main'], A2: ['main pesta retro', 'ceria', 'main', '', 'main'], A3: ['main musiman', 'hangat tenang', 'main', '', 'main'], A4: ['main langit', 'romantis tenang', 'main', '', 'main'], A5: ['main pesta', 'ceria', 'main', '', 'main'], A6: ['main langit pesta', 'ceria', 'main', '', 'main'], A7: ['main bunga', 'romantis', 'main', '', 'main'], A8: ['main fantasi', 'ceria ajaib', 'main', '', 'main'], A9: ['main pesta', 'ceria lucu', 'main', '', 'main'], A10: ['main', 'romantis ceria', 'main', '', 'main'],
    L1: ['main langit', 'hangat', 'main', '', 'main'], L2: ['main islami musiman', 'tenang hangat', 'main', '', 'main'], L3: ['main pesta kartun', 'ceria', 'main', '', 'main'], L4: ['main langit', 'romantis tenang', 'main', '', 'main'], L5: ['main fantasi pesta', 'ceria ajaib', 'main', '', 'main'], L6: ['main', 'nostalgia hangat', 'main', '', 'main'],
    A11: ['main kartun', 'lucu ceria', 'krt', '', 'main', 'Monster berbulu memeluk kado, balon, donat', 'Kado ulang tahun anak, hadiah kejutan untuk sahabat'],
    A12: ['main superhero', 'ceria megah', 'hero', '', 'main', 'Lampu sorot, siluet kota, pahlawan cilik berjubah', 'Hadiah kelulusan, juara lomba, semangat untuk anak'],
    A13: ['main adat', 'megah hangat', 'adat', 'jawa bali minang sunda', 'main', 'Gong, tirai kain, rumah adat', 'Kado pernikahan, ucapan Lebaran keluarga, terima kasih'],
    A14: ['main retro', 'nostalgia ceria', 'Retro 90-an, garis tebal, warna Memphis', '', 'main', 'Kaset, boombox, pelangi busur', 'Anniversary, ulang tahun ke-30 atau 40, sahabat lama'],
    A15: ['main catair bunga', 'romantis tenang', 'Cat air berlapis tanpa garis tepi', '', 'main', 'Sketsa pensil yang berubah menjadi buket', 'Hari Ibu, permintaan maaf, anniversary'],
    A16: ['main minimalis', 'modern ceria', 'Editorial majalah, huruf besar', '', 'main', 'Sampul majalah dengan nama penerima', 'Ulang tahun teman, wisuda, apresiasi rekan kerja'],
    A17: ['main pondok', 'hangat tenang', 'Cottagecore: kain kotak, anyaman, bunga kebun', '', 'main', 'Kain piknik, roti, teh, keranjang buah', 'Hadiah untuk orang tua, pindah rumah, terima kasih'],
    A18: ['main langit', 'romantis tenang', 'Rasi bintang di langit malam', '', 'main', 'Delapan bintang yang membentuk hati', 'Anniversary, hubungan jarak jauh, permintaan maaf'],
    A19: ['main popart', 'ceria megah', 'Pop-art: titik raster dan ledakan komik', '', 'main', 'Empat panel komik yang meledak', 'Pengumuman kabar gembira, ulang tahun, juara'],
    A20: ['main musiman', 'megah ceria', 'Siluet kota dan kembang api', '', 'main', 'Kembang api, gedung, orang bersorak', 'Tahun baru, Lebaran, kemenangan tim'],
    A21: ['main elegan', 'elegan tenang', 'Hitam dan logam, garis halus', '', 'main', 'Amplop, segel lilin berinisial, surat', 'Apresiasi klien, pensiun, kelulusan'],
    A22: ['main pondok', 'nostalgia hangat', 'Buku tempel dengan foto instan', '', 'main', 'Album kain, foto instan, pita kertas', 'Hari Ibu, anniversary, perpisahan sahabat'],
    A23: ['kartun', 'lucu ceria', 'krt', '', '', 'Tiga monster kecil dan balon kata', 'Ulang tahun anak, ucapan semangat'],
    A24: ['kartun', 'lucu tenang', 'krt', '', '', 'Kapibara membawa papan kayu', 'Semangat ujian, lekas sembuh, sahabat'],
    A25: ['superhero', 'ceria megah', 'hero', '', '', 'Pahlawan cilik terbang di atas kota', 'Untuk ayah hebat, anak pemberani, juara'],
    A26: ['superhero popart', 'ceria', 'hero', '', '', 'Tiga panel komik bercerita', 'Terima kasih untuk penolong, sahabat'],
    A27: ['adat', 'megah hangat', 'adat', 'jawa bali minang sunda', '', 'Pasangan berbusana adat, gapura kain', 'Anniversary orang tua, pernikahan adat, Lebaran'],
    A28: ['adat elegan', 'tenang elegan', 'Motif kain datar beraksen emas', 'jawa', '', 'Kawung dan songket, label tengah', 'Ucapan resmi, terima kasih klien'],
    A29: ['retro', 'nostalgia romantis', 'Retro 70-an dan 90-an, garis tebal', '', '', 'Kaset pita, pelangi busur', 'Lagu kenangan, anniversary'],
    A30: ['retro pesta', 'ceria', 'Memphis: bentuk geometris warna tegas', '', '', 'Zigzag, lingkaran, segitiga', 'Ulang tahun, pesta kantor'],
    A31: ['catair bunga', 'romantis tenang', 'Cat air berlapis tanpa garis tepi', '', '', 'Karangan bunga cat air', 'Hari Ibu, terima kasih, duka yang lembut'],
    A32: ['catair', 'tenang', 'Cat air pemandangan', '', '', 'Danau berkabut, gunung, burung', 'Permintaan maaf, dukungan, renungan'],
    A33: ['minimalis', 'modern elegan', 'Editorial: huruf besar dan bidang warna', '', '', 'Bidang warna dan garis tegas', 'Kelulusan, promosi jabatan'],
    A34: ['minimalis bunga', 'tenang romantis', 'Satu garis tanpa putus', '', '', 'Tulip dan hati dari satu garis', 'Permintaan maaf, anniversary'],
    A35: ['pondok', 'hangat', 'Cottagecore bernuansa dapur', '', '', 'Teko, roti, jendela, tanaman herba', 'Untuk ibu, pulang kampung, terima kasih'],
    A36: ['pondok kartun', 'ceria hangat', 'Kartun kebun', '', '', 'Pagar, jamur, siput, bunga matahari', 'Untuk anak, guru, tetangga'],
    A37: ['langit', 'romantis ajaib', 'Rasi bintang di langit malam', '', '', 'Rasi bintang berbentuk hati', 'Anniversary, lamaran, hubungan jarak jauh'],
    A38: ['langit kartun', 'romantis lucu', 'Kartun antariksa', '', '', 'Astronaut cilik, planet, bulan', 'Rindu, semangat, sahabat jauh'],
    A39: ['popart', 'ceria megah', 'Pop-art: titik raster dan ledakan komik', '', '', 'Ledakan dan tangan mengepal', 'Selamat juara, lulus, naik jabatan'],
    A40: ['popart retro', 'ceria lucu', 'Pop-art dengan telepon kabel', '', '', 'Telepon kabel, bibir, balon kata', 'Rindu sahabat, minta maaf dengan jenaka'],
    A41: ['musiman islami', 'hangat ceria', 'krt', '', '', 'Ketupat, lampion, pohon Natal, kembang api', 'Idulfitri, Imlek, Natal, Tahun Baru'],
    A42: ['musiman pesta', 'ceria', 'krt', '', '', 'Kue raksasa tiga tingkat, lilin, balon', 'Ulang tahun segala usia'],
    A43: ['elegan acara', 'modern megah', 'Bidang diagonal dan medali', '', '', 'Pita, medali, bintang', 'Penghargaan karyawan, tim terbaik'],
    A44: ['elegan', 'elegan tenang', 'Art deco hitam dan emas', '', '', 'Bingkai art deco dan inisial', 'Terima kasih klien, ucapan direksi'],
    L7: ['kartun', 'ceria lucu', 'krt', '', '', 'Dua belas satwa dan makhluk, satu tiap bulan', 'Kalender anak, hitung mundur ulang tahun, jadwal sekolah'],
    L8: ['superhero', 'ceria megah', 'hero', '', '', 'Pahlawan cilik, kota, papan misi', 'Target bulanan ala misi, kebiasaan anak'],
    L9: ['adat', 'hangat ceria', 'adat', 'jawa sunda minang bali batak melayu bugis dayak sasak maluku papua', '', 'Rumah dan busana dari dua belas daerah', 'Kalender keluarga besar, kantor, sekolah'],
    L10: ['adat elegan', 'tenang elegan', 'Motif kain datar beraksen emas', 'jawa sunda minang bali batak dayak bugis sasak ntt maluku papua', '', 'Dua belas kain Nusantara', 'Ibadah dan hari besar, hadiah klien'],
    L11: ['bunga elegan', 'romantis tenang', 'Bunga kertas berlapis', '', '', 'Satu bunga untuk setiap bulan', 'Kalender keluarga, hadiah untuk ibu'],
    L12: ['bunga', 'tenang', 'Botani tropis', '', '', 'Rumah kaca, monstera, anggrek', 'Rencana kerja, jadwal merawat tanaman'],
    L13: ['tipografi minimalis', 'modern', 'Angka bulan raksasa', '', '', 'Nomor bulan besar, garis tegas', 'Target kerja, keuangan'],
    L14: ['tipografi', 'ceria modern', 'Blok warna geometris', '', '', 'Kolom hari berwarna', 'Jadwal tim, kelas, keluarga aktif'],
    L15: ['retro', 'nostalgia', 'Retro 70-an', '', '', 'Piringan hitam berputar, gelombang warna', 'Kalender keluarga, kafe, komunitas musik'],
    L16: ['retro', 'ceria nostalgia', 'Neon arkade 90-an', '', '', 'Kisi neon, matahari bergaris, skor', 'Kebiasaan ala gim, target bersama'],
    L17: ['langit islami', 'tenang religius', 'Langit malam dengan fase bulan', '', '', 'Fase bulan setiap hari, tanggal Hijriah', 'Ibadah, puasa sunah, renungan'],
    L18: ['langit', 'modern ajaib', 'Antariksa kartun', '', '', 'Roket yang maju saat target beres', 'Target pribadi, resolusi, tabungan'],
    L19: ['jelajah', 'ceria hangat', 'Kartun perjalanan', '', '', 'Dua belas tempat di Indonesia, stempel paspor', 'Rencana liburan keluarga, komunitas jalan-jalan'],
    L20: ['jelajah kartun', 'ceria', 'krt', '', '', 'Tanggal di sepanjang jalan setapak hutan', 'Kalender anak, petualangan keluarga'],
    L21: ['fokus minimalis', 'modern tenang', 'Rapi dengan nomor minggu', '', '', 'Bilah kemajuan tahun, nomor minggu', 'Kerja, proyek, skripsi'],
    L22: ['fokus', 'hangat modern', 'Kartun datar', '', '', 'Stoples koin yang terisi sesuai setoran', 'Tabungan liburan, umrah, dana darurat'],
    L23: ['kartun pondok', 'hangat ceria', 'krt', '', '', 'Pintu kulkas, magnet, foto keluarga', 'Jadwal rumah, ulang tahun keluarga'],
    L24: ['islami', 'religius megah', 'Kubah dan lentera emas', '', '', 'Masjid, lentera, tanggal Hijriah', 'Ramadan, pengajian, hari besar'],
    klasik: ['minimalis elegan', 'elegan tenang', 'Ornamen garis klasik di atas latar lembut'], islami: ['islami', 'religius tenang', 'Geometri islami bergaris halus'], nusantara: ['adat', 'hangat', 'Ornamen ukir dan batik bergaris', 'padu'], bunga: ['bunga', 'romantis tenang', 'Bunga dan ranting bergaris halus'], anak: ['pesta kartun', 'ceria lucu', 'Bentuk bulat dan ikon ceria'], modern: ['minimalis', 'modern', 'Bidang geometris dan ruang kosong'], sport: ['acara', 'modern ceria', 'Garis cepat dan ikon olahraga'], kantor: ['acara minimalis', 'modern elegan', 'Tata letak rapi bergaya korporat'], sekolah: ['acara', 'ceria', 'Ikon toga, buku, dan pita'], perayaan: ['musiman', 'hangat ceria', 'Cemara, salju, dan kembang api'],
    // v3.3
    A45: ['main kartun', 'lucu ceria', 'krt', '', 'main', 'Keranjang hampers, monster, permen, pita besar', 'Ulang tahun anak, hadiah ranking kelas'], A46: ['main superhero', 'ceria megah', 'hero', '', 'main', 'Peti markas, pahlawan cilik, perisai, topeng', 'Ulang tahun jagoan kecil, juara lomba'],
    A47: ['main adat', 'hangat', 'adat', 'jawa sunda bali minang', 'main', 'Besek anyaman, kain batik, jajanan pasar', 'Lebaran, terima kasih untuk orang tua, syukuran'], A48: ['main adat elegan', 'megah elegan', 'Songket berkilau, bingkai logam', 'palembang minang melayu', 'main', 'Peti berukir, kain songket, bunga, cahaya', 'Hantaran, anniversary, kado orang tua'],
    A49: ['main bunga elegan', 'romantis tenang', 'Bunga kertas berlapis, pita satin', '', 'main', 'Hat box, mawar, peony, eukaliptus, pita', 'Anniversary, Hari Ibu, permintaan maaf'], A50: ['main retro jelajah', 'nostalgia hangat', 'Retro perjalanan 70-an', '', 'main', 'Koper kulit, stiker kota, kamera, foto instan', 'Perpisahan, anniversary, sahabat perantau'],
    A51: ['main tipografi', 'ceria modern', 'Modern-bold: huruf raksasa dan blok warna', '', 'main', 'Kotak dengan nama penerima, bentuk geometris', 'Ulang tahun teman kantor, juara'], A52: ['main pondok', 'hangat tenang', 'Cottagecore: jendela, kain kotak, teko', '', 'main', 'Teko kaca, bunga mekar, kue bertingkat', 'Hari Ibu, lekas sembuh, terima kasih'],
    A53: ['main bunga elegan', 'romantis elegan', 'Editorial floral berbingkai logam', '', 'main', 'Bingkai lengkung, tirai, mawar, potret pasangan', 'Anniversary, lamaran, Hari Ibu'], A54: ['main adat', 'megah hangat', 'Ukiran kayu bertatah emas', 'jawa bali minang batak', 'main', 'Pintu gebyok, lentera, pasangan busana adat', 'Pernikahan orang tua, Lebaran, syukuran'],
    A55: ['main retro', 'ceria nostalgia', 'Bilik foto 90-an, neon', '', 'main', 'Bilik foto, tirai, strip foto, lampu papan', 'Sahabat, anniversary, wisuda bareng'], A56: ['main superhero', 'ceria megah', 'Kartu koleksi berkilau pelangi', '', 'main', 'Kartu legenda, statistik kebaikan, bintang', 'Ulang tahun, apresiasi tim, semangat'],
    A57: ['main elegan', 'megah romantis', 'Bioskop klasik merah emas', '', 'main', 'Tirai panggung, papan lampu, klaket, popcorn', 'Anniversary, wisuda, apresiasi karyawan'], A58: ['main kartun fantasi', 'lucu ajaib', 'krt', '', 'main', 'Telur berbintik, bayi naga, sarang, jamur', 'Ulang tahun anak, naik kelas'],
    A59: ['main kartun', 'lucu ceria', 'krt', '', 'main', 'Tiga kotak tebakan, satwa bertopeng', 'Undian kado, sahabat, anak'], A60: ['main langit', 'tenang romantis', 'Langit pastel dan balon berpanel', '', 'main', 'Balon udara, kelinci, karung pasir', 'Semangat, hubungan jarak jauh, ulang tahun'],
    A61: ['main musiman langit', 'hangat tenang', 'Malam berlampion', '', 'main', 'Lampion berisi doa, siluet keluarga', 'Lebaran, tahun baru, doa keluarga'], A62: ['main minimalis', 'tenang modern', 'Perabot kayu berwarna lembut', '', 'main', 'Sembilan laci, pita, tanaman', 'Anniversary, terima kasih untuk rekan'],
    A63: ['main kartun', 'ceria hangat', 'krt', '', 'main', 'Gerobak, tenda garis, kapibara, lonceng', 'Kumpul keluarga, ulang tahun, sahabat'], A64: ['main superhero', 'ceria megah', 'hero', '', 'main', 'Figur pahlawan di kemasan blister, perlengkapan', 'Untuk ayah hebat, anak pemberani, wisuda'],
    A65: ['main tipografi', 'modern ceria', 'Kemasan figur bergaya kantor', '', 'main', 'Figur rekan kerja, laptop, kopi, tanda pengenal', 'Perpisahan kantor, apresiasi tim'], A66: ['main adat', 'hangat elegan', 'adat', 'jawa minang batak bugis', 'main', 'Pasangan boneka berbusana adat di kotak kaca', 'Anniversary, pernikahan, kado orang tua'],
    A67: ['main kartun', 'lucu modern', 'krt', '', 'main', 'Robot kurir, tiga tombol, kotak pos', 'Ulang tahun, kado jarak jauh'], A68: ['main adat', 'megah tenang', 'Siluet wayang di kelir bercahaya', 'jawa sunda bali', 'main', 'Blencong, gunungan, tokoh wayang karangan sendiri', 'Hari Ayah, Lebaran keluarga, apresiasi'],
    L25: ['kartun', 'lucu tenang', 'krt', '', '', 'Kapibara bekerja, laptop, jendela kota', 'Kalender meja kantor, target bulanan'], L26: ['adat', 'elegan modern', 'Motif kain dipotong bidang modern', 'jawa sunda minang bali batak dayak bugis sasak ntt maluku papua', '', 'Potongan batik dan tenun, garis logam', 'Kalender meja kantor, hadiah klien'],
    L27: ['retro', 'nostalgia hangat', 'Kedai 70-an', '', '', 'Papan menu, cangkir kopi, piringan hitam', 'Kedai kopi, meja kerja, komunitas'], L28: ['tipografi', 'modern', 'Modern-bold: satu kata raksasa', '', '', 'Kata penyemangat bulanan, blok warna', 'Target pribadi, tim, tabungan'],
    L29: ['bunga pondok', 'tenang', 'Tanaman pot di ambang jendela', '', '', 'Tanaman tumbuh dari tunas sampai berbunga', 'Meja kerja, hadiah ibu'], L30: ['superhero', 'ceria megah', 'hero', '', '', 'Dua belas jagoan orisinal, sinar komik', 'Kamar anak, kelas'],
    L31: ['adat kartun', 'hangat ceria', 'Kartun jajanan pasar beralas tampah', 'padu', '', 'Klepon, onde-onde, kue lapis, es cendol', 'Dapur, warung, toko kue'], L32: ['jelajah kartun', 'ajaib ceria', 'krt', '', '', 'Paus, penyu, lumba-lumba, terumbu karang', 'Kamar anak, sekolah'],
    L33: ['catair fantasi', 'tenang ajaib', 'Cat air lembut', '', '', 'Danau, ladang bunga, kunang-kunang, salju', 'Ruang keluarga, renungan harian'], L34: ['islami elegan', 'religius megah', 'Ubin geometris bertatah emas', '', '', 'Bintang delapan, lengkung, tanggal Hijriah', 'Ruang tamu, masjid, majelis'],
    L35: ['fokus minimalis', 'modern', 'Dasbor rapi dengan cincin kemajuan', '', '', 'Tiga cincin target, kebiasaan, tabungan', 'Kerja, kuliah, resolusi'], L36: ['fokus kartun', 'hangat', 'Kartun datar', '', '', 'Rumah yang terbangun sesuai setoran', 'Tabungan rumah, dana nikah'],
    L37: ['pondok kartun', 'ceria tenang', 'krt', '', '', 'Kebun bunga yang mekar dari kebiasaan', 'Kebiasaan anak, ibadah harian'], L38: ['tipografi', 'megah ceria', 'Modern-bold: angka raksasa', '', '', 'Hitung mundur ke momen terdekat', 'Ulang tahun, lahiran, wisuda, pernikahan'],
    L39: ['main retro', 'nostalgia ceria', 'main', '', 'main', 'Lemari kayu, laci berwarna', 'Hitung mundur ulang tahun, anniversary'], L40: ['main adat', 'hangat ceria', 'adat', 'minang batak melayu jawa sunda bali dayak bugis sasak maluku papua', 'main', 'Rumah adat yang menyala satu per satu', 'Ramadhan keluarga, menuju pulang kampung'],
    L41: ['main superhero', 'ceria megah', 'hero', '', 'main', 'Menara, jagoan memanjat, hadiah di puncak', 'Ulang tahun anak, menuju hari H'], L42: ['main musiman', 'megah ceria', 'Pasar malam berlampu', '', 'main', 'Kios bertenda, bianglala, lampu gantung', 'Ulang tahun, Ramadhan, acara keluarga'],
    L43: ['main islami', 'religius tenang', 'Lentera logam di lengkung masjid', '', 'main', 'Lentera yang menyala setiap hari', 'Ramadhan, i\'tikaf, menunggu Lebaran'], L44: ['main tipografi', 'ceria modern', 'Modern-bold: kado bernomor besar', '', 'main', 'Rak kado aneka bentuk', 'Ulang tahun, kantor, sahabat'],
  };
  // ---------------------------------------------------------------- DAFTAR TEMA
  const katNama = {}; D.kategori.UNDANGAN.forEach(k => { katNama[k.id] = k.nama; }); Object.keys(HARI).forEach(k => { katNama[k] = HARI[k]; }); D.kategori.KADO.concat(D.kategori.KALENDER).forEach(k => { if (!katNama[k.id]) katNama[k.id] = k.nama; });
  const tagHex = { biru: '#2F6FD6', hijau: '#3E9A5B', pink: '#E8709A', emas: '#D4A233', oranye: '#EE8034', ungu: '#8A5FD0', merah: '#D43B45', hitam: '#22222A', tosca: '#17A398', abu: '#8A93A3', coklat: '#8F5A36', kuning: '#F2C230' }, tagNama = { tosca: 'Toska' };
  const U = s => String(s || '').toUpperCase(), kapital = s => s[0].toUpperCase() + s.slice(1);
  /** Palet tampil: dominan, aksen, latar, lalu warna pendukung. */
  function palet(f) {
    const c = f.pal.c, n = window.TSDMewah && (f.sig || f.krt) ? window.TSDMewah.nada(f) : null;
    const l = n ? [n.f[0], n.f[2], c.bg, n.f[1]] : f.pal.n ? [c.pr, c.ac, c.bg, f.pal.n[0]] : [c.pr, c.ac, c.bg];
    return { nama: f.pal.nama, tag: f.pal.tag, hex: l.map(U).filter((x, i, a) => a.indexOf(x) === i), dom: U(l[0]), gelap: E.kontras(c.bg, '#FFFFFF') > 4 };
  }
  const COCOK_DASAR = { klasik: 'pernikahan pertunangan pemberkatan syukuran', islami: 'aqiqah khitanan halalbihalal bukber tahlilan pernikahan syukuran', anak: 'ultah aqiqah khitanan tedaksiten', nusantara: 'pernikahan tujuhbulanan mepandes melaspas tedaksiten syukuran', bunga: 'pernikahan pertunangan tujuhbulanan ultah', modern: 'pernikahan ultah peresmian gala', sport: 'olahraga gathering ultah', kantor: 'seminar rapattahunan peresmian gathering', sekolah: 'wisuda perpisahan reuni seminar', perayaan: 'natal tahunbaru gala' };
  let SEMUA = null;
  function semua() {
    if (SEMUA) return SEMUA;
    const L = [], tambah = (kunci, o) => {
      const m = M[kunci] || ['konsep', 'modern', 'kon'], pal = o.pal || o.kode.map(k => palet(E.parse(k))), gaya = GY[m[2]] || m[2], sp = s => (s || '').split(' ').filter(Boolean);
      const acara = o.cocok.filter((x, i, a) => a.indexOf(x) === i), nmA = acara.map(a => katNama[a] || kapital(a)), lini = o.lini || 'UNDANGAN';
      const it = Object.assign({ kunci, lini, kat: sp(m[0]), sua: sp(m[1]).filter((x, i, a) => a.indexOf(x) === i), gaya, daerah: sp(m[3]), fit: sp(m[4]), pal, acara, produk: lini === 'UNDANGAN' ? ['UNDANGAN', 'UCAPAN', 'MEDSOS'] : o.jenis === 'kartu' ? ['UCAPAN'] : [lini], warna: pal.map(p => p.tag).filter((x, i, a) => a.indexOf(x) === i), nuansa: pal.map(p => p.gelap ? 'gelap' : 'terang').filter((x, i, a) => a.indexOf(x) === i), elemen: m[5] || o.deskripsi, guna: m[6] || (lini === 'UNDANGAN' ? 'Undangan ' : o.jenis === 'kartu' ? 'Kartu ucapan ' : lini === 'KADO' ? 'Kado untuk ' : 'Kalender ') + nmA.slice(0, 3).join(', ').toLowerCase() + (lini === 'UNDANGAN' ? '; kartu ucapan dan Story dari desain yang sama' : '') }, o);
      it.teks = (it.nama + ' ' + it.seri + ' ' + it.kat.map(k => KAT[k] ? KAT[k][1] : k).join(' ') + ' ' + it.sua.join(' ') + ' ' + it.daerah.map(d => DAERAH[d]).join(' ') + ' ' + gaya + ' ' + it.elemen + ' ' + it.guna + ' ' + nmA.join(' ') + ' ' + it.warna.join(' ') + ' ' + pal.map(p => p.nama).join(' ') + ' ' + it.deskripsi).toLowerCase(); L.push(it);
    };
    const v = (t, b) => t.varian.map((_, i) => E.kode(Object.assign({}, b, { V: i + 1 })));
    const NS = { kartun: 'Seri Kartun', ceria: 'Seri Adat Ceria', gaya: 'Seri Aneka Gaya', ilustrasi: 'Seri Ilustrasi', lukis: 'Seri Lukisan', pusaka: 'Seri Pusaka', acara: 'Seri Acara', petualang: 'Seri Petualangan Anak', popup: 'Seri Buku Pop-up' };
    const baru = D.konsep.filter(t => ['kartun', 'ceria', 'gaya'].indexOf(t.seri) > -1), kon = t => tambah('K' + t.id, { nama: t.nama, seri: t.seri === 'kartun' && t.kel === 'superhero' ? 'Seri Superhero' : NS[t.seri] || 'Seri Konsep', kode: v(t, { kon: true, K: t.id }), cocok: t.cocok, deskripsi: t.deskripsi, paket: 'kon' });
    baru.forEach(kon); D.signature.slice().reverse().forEach(t => tambah('S' + t.id, { nama: t.nama, seri: 'Seri Signature', kode: v(t, { sig: true, S: t.id }), cocok: t.cocok, deskripsi: t.deskripsi, paket: 'sig' }));
    D.konsep.filter(t => baru.indexOf(t) < 0).reverse().forEach(kon);
    const gilir = L => L.slice().sort((a, b) => (b.v33 || 0) - (a.v33 || 0) || (a.jenis === 'kartu') - (b.jenis === 'kartu') || a.id - b.id); [['A', gilir(D.kadoSpesial), 'KADO', 'Kado Spesial'], ['L', gilir(D.kalSpesial), 'KALENDER', 'Kalender Kejutan']].forEach(q => q[1].forEach(t => tambah(q[0] + t.id, { nama: t.nama, seri: t.jenis === 'kartu' ? 'Kartu Ucapan' : t.jenis === 'bulan' ? 'Kalender Setahun' : q[3], lini: q[2], untuk: t.untuk || [], jenis: t.jenis || '', kode: v(t, { sp: true, lini: q[2], X: t.id }), cocok: t.cocok, deskripsi: t.deskripsi, paket: '' })));
    D.tema.forEach((t, i) => { const o = D.ornamen.filter(x => x.tema === t.id); tambah(t.id, { nama: 'Tema ' + t.nama, seri: 'Tema dasar', kode: t.palet.slice(0, 3).map((P, j) => E.kode({ lini: 'UNDANGAN', L: [3, 13, 37, 20, 32, 46, 9][(i + j) % 7], P, O: (o[j % o.length] || o[0]).id })), cocok: COCOK_DASAR[t.id].split(' '), deskripsi: 'Ornamen ' + o.map(x => x.nama).join(', ') + '.', paket: 'dasar', semuaKe: '#/katalog/undangan/' + t.id }); });
    return (SEMUA = L);
  }
  // ---------------------------------------------------------------- MESIN FILTER
  let CTX = null, HARGA = {}; // HARGA[kunci] = harga paket termurah yang bisa memakai tema ini
  const BUDGET = [['25', '≤ Rp25 ribu', 25000], ['50', '≤ Rp50 ribu', 50000], ['100', '≤ Rp100 ribu', 100000], ['200', '≤ Rp200 ribu', 200000]];
  const FASET = [
    { id: 'produk', nama: 'Produk', ambil: i => i.produk, label: k => PRODUK[k], urut: Object.keys(PRODUK) },
    { id: 'kat', nama: 'Gaya', ambil: i => i.kat, label: k => KAT[k][0] + ' ' + KAT[k][1], urut: Object.keys(KAT) },
    { id: 'acara', nama: 'Acara', ambil: i => i.acara, label: k => katNama[k] || kapital(k), urut: ['pernikahan', 'ultah', 'aqiqah', 'khitanan', 'pertunangan', 'wisuda', 'syukuran', 'anniversary', 'halalbihalal', 'tujuhbulanan', 'reuni', 'seminar', 'peresmian', 'gathering', 'pemberkatan', 'lebaran', 'ramadhan', 'bukber', 'perpisahan', 'tahunbaru', 'natal', 'gala', 'olahraga', 'tedaksiten', 'mepandes', 'melaspas', 'tigabulanan', 'baptisan', 'komuni', 'tahlilan', 'rapattahunan', 'juara', 'harih', 'umum'] },
    { id: 'penerima', nama: 'Untuk', ambil: i => i.untuk || [], label: k => PENERIMA[k], urut: Object.keys(PENERIMA) },
    { id: 'warna', nama: 'Warna', ambil: i => i.warna, label: k => tagNama[k] || kapital(k), titik: k => tagHex[k], urut: Object.keys(tagHex) },
    { id: 'daerah', nama: 'Daerah', ambil: i => i.daerah, label: k => DAERAH[k], urut: Object.keys(DAERAH) },
    { id: 'suasana', nama: 'Suasana', ambil: i => i.sua, label: k => SUA[k], urut: Object.keys(SUA) },
    { id: 'budget', nama: 'Budget', tunggal: true, ambil: i => { const h = HARGA[i.kunci]; return h ? BUDGET.filter(b => h <= b[2]).map(b => b[0]) : []; }, label: k => BUDGET.find(b => b[0] === k)[1], urut: BUDGET.map(b => b[0]) },
    { id: 'fitur', nama: 'Fitur', ambil: i => i.fit, label: k => FIT[k], urut: Object.keys(FIT) },
    { id: 'nuansa', nama: 'Nuansa', ambil: i => i.nuansa, label: k => POLA[k], urut: ['terang', 'gelap'] }
  ];
  const faset = id => FASET.find(f => f.id === id);
  const SAMA = { nikah: 'pernikahan', kawin: 'pernikahan', wedding: 'pernikahan', resepsi: 'pernikahan', lamaran: 'lamaran', tunangan: 'tunangan', ultah: 'ulang', birthday: 'ulang', sunat: 'khitanan', sunatan: 'khitanan', bayi: 'aqiqah', akikah: 'aqiqah', akikahan: 'aqiqah', pahlawan: 'superhero', hero: 'superhero', jagoan: 'superhero', padang: 'minangkabau', minang: 'minangkabau', makassar: 'bugis', lombok: 'sasak', flores: 'ntt', sumba: 'ntt', timor: 'ntt', ambon: 'maluku', kalimantan: 'dayak|banjar', borneo: 'dayak', sumatra: 'minangkabau|batak|melayu|palembang|lampung', sumatera: 'minangkabau|batak|melayu|palembang|lampung', sulawesi: 'bugis|toraja', luar: 'antariksa|planet', angkasa: 'antariksa|planet', galaksi: 'antariksa|planet', space: 'antariksa|planet', astronot: 'antariksa', putri: 'istana|dongeng', princess: 'istana|dongeng', peri: 'peri|dongeng', hewan: 'kelinci|kucing|beruang|gajah|kapibara|satwa|paus', binatang: 'kelinci|kucing|beruang|gajah|satwa', lucu: 'lucu', cute: 'lucu', imut: 'lucu', bunga: 'bunga|floral|mawar', floral: 'bunga|floral', flower: 'bunga|floral', simple: 'minimalis', sederhana: 'minimalis', simpel: 'minimalis', minimalist: 'minimalis', mewah: 'mewah|elegan|megah', elegant: 'elegan', luxury: 'mewah|elegan', rustic: 'rustic|cottagecore', jadul: 'retro', vintage: 'retro', lawas: 'retro', tradisional: 'adat', daerah: 'adat', batik: 'batik|kawung|mega mendung', tenun: 'tenun|ikat', lebaran: 'lebaran|halal', idulfitri: 'lebaran|halal', imlek: 'imlek', merdeka: 'merdeka|agustus', agustusan: 'agustus', natal: 'natal', christmas: 'natal', kantor: 'kantor|seminar|rapat', usaha: 'pembukaan|peresmian', toko: 'pembukaan|peresmian', komik: 'komik', kartun: 'kartun', animasi: 'kartun|anime', laut: 'laut|samudra|ikan|paus', pantai: 'pantai|kelapa|pesisir', hutan: 'hutan|rimba', dino: 'dino', dinosaurus: 'dino', robot: 'robot', kereta: 'kereta', balon: 'balon', masjid: 'masjid|kubah', muslim: 'islami', islam: 'islami', cewek: 'pink|bunga', perempuan: 'perempuan|pink', cowok: 'laki-laki|biru', toska: 'tosca', turquoise: 'tosca', gold: 'emas', kado: 'kado', hadiah: 'kado', kalender: 'kalender', advent: 'kalender', status: 'story|ucapan', ig: 'instagram|story', instagram: 'instagram|story', tiktok: 'story', story: 'story' };
  const BUANG = /^(yang|untuk|dan|di|ke|dengan|tema|gaya|warna|undangan|desain|template|bertema|bernuansa|saya|mau|cari|buat|model|ala|ada|anak-anak|digital|web|acara)$/;
  const kata = q => String(q || '').toLowerCase().split(/[^a-z0-9#-]+/).filter(w => w.length > 1 && !BUANG.test(w)).slice(0, 8);
  const cocokQ = (it, ks) => ks.every(w => { const s = SAMA[w]; return it.teks.indexOf(w) > -1 || (s && s.split('|').some(x => it.teks.indexOf(x) > -1)); });
  const nilaiQ = (it, ks) => ks.reduce((a, w) => a + (it.nama.toLowerCase().indexOf(w) > -1 ? 5 : 0) + (it.kat.some(k => KAT[k] && KAT[k][1].toLowerCase().indexOf((SAMA[w] || w).split('|')[0]) > -1) ? 3 : 0), 0);
  /** Jarak warna sederhana (rona, kejenuhan, terang) untuk filter "warna paling mirip". */
  const jarak = (a, b) => { const x = E.hsl(a), y = E.hsl(b), dh = Math.min(Math.abs(x[0] - y[0]), 360 - Math.abs(x[0] - y[0])) / 180, ts = Math.min(x[1], y[1]); return Math.sqrt(Math.pow(dh * 2.2 * Math.max(.15, ts), 2) + Math.pow((x[1] - y[1]) * .5, 2) + Math.pow((x[2] - y[2]) * .9, 2)); };
  const mirip = (it, hex) => Math.min.apply(null, it.pal.map(p => jarak(hex, p.dom)));
  const kosong = () => ({ q: '', mirip: '', urut: '', lihat: 'kartu', pilih: {} });
  /** Tema yang lolos semua filter; kecuali = id faset yang diabaikan (untuk menghitung pilihan lain di faset yang sama). */
  function saring(f, kecuali) {
    const ks = kata(f.q), P = Object.keys(f.pilih).filter(k => k !== kecuali && (f.pilih[k] || []).length);
    return semua().filter(it => P.every(k => { const v = faset(k).ambil(it); return f.pilih[k].some(x => v.indexOf(x) > -1); }) && (!ks.length || cocokQ(it, ks)) && (!f.mirip || kecuali === 'mirip' || mirip(it, f.mirip) < .34));
  }
  function hasil(f) {
    const ks = kata(f.q), L = saring(f); let r = L.map((it, i) => ({ it, i, n: (ks.length ? nilaiQ(it, ks) * 10 : 0) - (f.mirip ? mirip(it, f.mirip) * 100 : 0) }));
    if (f.urut === 'nama') r.sort((a, b) => a.it.nama.localeCompare(b.it.nama)); else if (f.urut === 'murah') r.sort((a, b) => (HARGA[a.it.kunci] || 1e9) - (HARGA[b.it.kunci] || 1e9) || a.i - b.i); else r.sort((a, b) => b.n - a.n || a.i - b.i);
    return r.map(x => x.it);
  }
  /** Filter dinamis: jumlah tema untuk setiap pilihan faset, dengan memperhitungkan filter lain yang sedang aktif. */
  function hitung(f, id) { const fs = faset(id), n = {}; saring(f, id).forEach(it => fs.ambil(it).forEach(v => { n[v] = (n[v] || 0) + 1; })); return fs.urut.filter(k => n[k] || (f.pilih[id] || []).indexOf(k) > -1).map(k => [k, n[k] || 0]); }
  const jumlahAktif = f => Object.keys(f.pilih).reduce((a, k) => a + (f.pilih[k] || []).length, 0) + (f.q ? 1 : 0) + (f.mirip ? 1 : 0);
  // alamat halaman ikut berubah supaya hasil filter bisa dibagikan
  function alamat(f) { const p = new URLSearchParams(); Object.keys(f.pilih).forEach(k => { if ((f.pilih[k] || []).length) p.set(k, f.pilih[k].join(',')); }); if (f.q) p.set('q', f.q); if (f.mirip) p.set('mirip', f.mirip.slice(1)); if (f.urut) p.set('urut', f.urut); if (f.lihat !== 'kartu') p.set('lihat', f.lihat); const s = p.toString().replace(/%2C/g, ','); return '#/tema' + (s ? '?' + s : ''); }
  function dariAlamat(p) { const f = kosong(); if (!p) return f; FASET.forEach(x => { const v = p.get(x.id); if (v) f.pilih[x.id] = v.split(',').filter(k => x.urut.indexOf(k) > -1); }); f.q = (p.get('q') || '').slice(0, 80); const m = p.get('mirip'); if (/^[0-9A-Fa-f]{6}$/.test(m || '')) f.mirip = '#' + m.toUpperCase(); f.urut = ['nama', 'murah'].indexOf(p.get('urut')) > -1 ? p.get('urut') : ''; f.lihat = ['tabel', 'ringkas'].indexOf(p.get('lihat')) > -1 ? p.get('lihat') : 'kartu'; return f; }

  // ---------------------------------------------------------------- TAMPILAN
  const $ = (s, r) => (r || document).querySelector(s), rp = n => 'Rp' + Math.round(n).toLocaleString('id-ID');
  const buka = it => { const t = CTX && CTX.tutup ? CTX.tutup() : {}; return it.kode.find(k => !t[k]) || it.kode[0]; };
  const titikWarna = (p, i) => '<span class="jt-hex"><i style="background:' + p + '"></i>' + p + '</span>';
  const chip = (id, k, n, aktif) => { const f = faset(id), w = f.titik && f.titik(k); return '<button type="button" class="jt-chip' + (aktif ? ' aktif' : '') + '" data-fs="' + id + '" data-v="' + k + '" aria-pressed="' + !!aktif + '">' + (w ? '<i class="titik" style="background:' + w + '"></i>' : '') + esc(String(f.label(k)).replace(/^[^A-Za-z0-9]+/, '')) + (n == null ? '' : ' <em>' + n + '</em>') + '</button>'; };
  function kartu(it) {
    const h = HARGA[it.kunci], ke = '#/t/' + buka(it);
    return '<article class="jt-kartu" data-k="' + it.kunci + '"><a class="jt-gbr" href="' + ke + '">' + CTX.thumb(buka(it)) + '</a><div class="jt-isi"><div class="jt-kepala"><h3><a href="' + ke + '">' + esc(it.nama) + '</a></h3><small>' + esc(it.seri) + '</small></div>' +
      '<p class="jt-kat">' + it.kat.slice(0, 2).map(k => '<span>' + KAT[k][1] + '</span>').join('') + '</p><p class="jt-el">' + esc(it.elemen) + '</p>' +
      '<div class="jt-pal" role="group" aria-label="Pilihan warna">' + it.pal.map((p, i) => '<button type="button" data-var="' + it.kode[i] + '" title="' + esc(p.nama) + '" aria-label="' + esc(p.nama) + '"' + (it.kode[i] === buka(it) ? ' class="aktif"' : '') + '>' + p.hex.slice(0, 3).map(x => '<i style="background:' + x + '"></i>').join('') + '</button>').join('') + '<span class="jt-custom">Bisa custom warna</span></div>' +
      '<div class="jt-kaki">' + (h ? '<b><small>Mulai</small> ' + rp(h) + '</b>' : '<b></b>') + '<a class="btn kecil utama" href="' + ke + '">Pilih Tema</a></div></div></article>';
  }
  const tabel = L => '<div class="jt-tabel"><table><thead><tr><th>Nama tema</th><th>Kategori</th><th>Gaya visual</th><th>Palet saran (bisa diganti)</th><th>Elemen dekoratif</th><th>Contoh penggunaan</th></tr></thead><tbody>' + L.map(it => '<tr><td data-l="Nama tema"><a href="#/t/' + buka(it) + '"><b>' + esc(it.nama) + '</b></a><small>' + esc(it.seri) + '</small></td><td data-l="Kategori">' + it.kat.map(k => KAT[k][1]).join(', ') + (it.daerah.length ? '<small>' + it.daerah.map(d => DAERAH[d]).join(', ') + '</small>' : '') + '</td><td data-l="Gaya visual">' + esc(it.gaya) + '</td><td data-l="Palet saran">' + it.pal.map(p => '<div class="jt-varian"><b>' + esc(p.nama) + '</b>' + p.hex.map(titikWarna).join('') + '</div>').join('') + '<span class="jt-custom">Bisa custom warna</span></td><td data-l="Elemen dekoratif">' + esc(it.elemen) + '</td><td data-l="Contoh penggunaan">' + esc(it.guna) + '</td></tr>').join('') + '</tbody></table></div>';
  const ringkas = L => '<div class="jt-ringkas">' + Object.keys(KAT).map(k => [k, L.filter(it => it.kat[0] === k)]).filter(x => x[1].length).map(x => '<section><h3>' + KAT[x[0]][0] + ' ' + KAT[x[0]][1] + ' <small>' + x[1].length + '</small></h3><ul>' + x[1].map(it => '<li><a href="#/t/' + buka(it) + '">' + esc(it.nama) + '</a></li>').join('') + '</ul></section>').join('') + '</div>';
  const H = { f: kosong(), n: 24, spesifik: false, siap: false, luas: {} };
  const UTAMA = ['kat', 'acara', 'warna', 'daerah'], LANJUT = ['produk', 'suasana', 'budget', 'fitur', 'nuansa'];
  function halaman(params, qs) {
    CTX.T.tampil('hal-tema'); E.muatSemuaFont();
    H.f = dariAlamat(qs); H.n = 24; H.spesifik = qs && qs.get('spesifik') === '1' || LANJUT.some(k => (H.f.pilih[k] || []).length) || !!H.f.mirip;
    if (!H.siap) { H.siap = true; rakit(); } $('#jt-cari').value = H.f.q; $('#jt-urut').value = H.f.urut; gambar(true); muatHarga(() => { if (!$('#hal-tema').hidden) gambar(true); });
  }
  function rakit() {
    const box = $('#jt-badan');
    box.innerHTML = '<div class="jt-alat"><label class="cari"><span class="sr">Cari tema</span><span class="ik">' + CTX.T.ikon('search', 18) + '</span><input id="jt-cari" type="search" autocomplete="off" placeholder="Cari: pahlawan, adat Minang, bunga ungu, reuni 90-an…"></label><select class="inp" id="jt-urut" aria-label="Urutkan"><option value="">Rekomendasi</option><option value="murah">Harga terendah</option><option value="nama">Nama A–Z</option></select><button type="button" class="btn garis" id="jt-spes" aria-expanded="false" aria-controls="jt-panel">' + CTX.T.ikon('filter', 16) + ' Filter spesifik</button></div>' +
      '<div class="jt-aktif" id="jt-aktif"></div><div class="jt-panel" id="jt-panel" hidden></div><div id="jt-dinamis"></div>' +
      '<div class="jt-bar"><p id="jt-jumlah" role="status"></p><div class="jt-lihat" role="group" aria-label="Cara melihat"><button type="button" data-lihat="kartu">Kartu</button><button type="button" data-lihat="ringkas">Daftar nama</button><button type="button" data-lihat="tabel">Tabel lengkap</button></div></div>' +
      '<details class="jt-aturan"><summary><b>Semua warna bisa diganti.</b> Palet di setiap tema hanya saran awal.</summary><p>Warna dominan, aksen, dan latar boleh kamu ganti di halaman tema sebelum membeli, dan kapan saja di editor. Gambar, motif, dan susunan tema tetap sama. Sistem menjaga tulisan tetap terbaca.</p><ol>' + window.TSDWarna.ATURAN.map(a => '<li><b>' + a[0] + '.</b> ' + a[1] + '</li>').join('') + '</ol></details><div id="jt-hasil"></div><div class="muat-lagi"><button type="button" class="btn" id="jt-lagi" hidden>Muat lebih banyak</button></div>';
    let tm = 0; $('#jt-cari').addEventListener('input', e => { clearTimeout(tm); tm = setTimeout(() => { H.f.q = e.target.value.trim(); H.n = 24; gambar(); }, 220); });
    $('#jt-urut').onchange = e => { H.f.urut = e.target.value; gambar(); };
    $('#jt-spes').onclick = () => { H.spesifik = !H.spesifik; gambar(); if (H.spesifik) $('#jt-panel').scrollIntoView({ block: 'nearest', behavior: 'smooth' }); };
    $('#jt-lagi').onclick = () => { H.n += 24; gambar(); };
    box.addEventListener('click', e => {
      const c = e.target.closest('[data-fs]'); if (c) { alih(H.f, c.dataset.fs, c.dataset.v); H.n = 24; return gambar(); }
      const g = e.target.closest('[data-luas]'); if (g) { H.luas[g.dataset.luas] = 1; return gambar(true); }
      const l = e.target.closest('[data-lihat]'); if (l) { H.f.lihat = l.dataset.lihat; H.n = 24; return gambar(); }
      const x = e.target.closest('[data-hapus]'); if (x) { const [k, v] = x.dataset.hapus.split(':'); if (k === 'semua') { const li = H.f.lihat; H.f = kosong(); H.f.lihat = li; } else if (k === 'q') H.f.q = ''; else if (k === 'mirip') H.f.mirip = ''; else alih(H.f, k, v); $('#jt-cari').value = H.f.q; H.n = 24; return gambar(); }
      const w = e.target.closest('[data-var]'); if (w) { const k = w.closest('.jt-kartu'); k.querySelectorAll('[data-var]').forEach(b => b.classList.toggle('aktif', b === w)); const ke = '#/t/' + w.dataset.var; k.querySelector('.jt-gbr').innerHTML = CTX.thumb(w.dataset.var); k.querySelectorAll('a').forEach(a => { a.href = ke; }); }
    });
    box.addEventListener('input', e => { if (e.target.id === 'jt-mirip') { clearTimeout(tm); tm = setTimeout(() => { H.f.mirip = e.target.value.toUpperCase(); H.n = 24; gambar(); }, 260); } });
    if ('IntersectionObserver' in window) new IntersectionObserver(es => { if (es[0].isIntersecting && !$('#jt-lagi').hidden && !$('#hal-tema').hidden) { H.n += 24; gambar(true); } }, { rootMargin: '500px' }).observe($('#jt-lagi'));
  }
  /** Nyalakan/matikan satu pilihan. Faset tunggal (budget) hanya menyimpan satu nilai. */
  function alih(f, id, v) { const a = f.pilih[id] || [], ada = a.indexOf(v) > -1; f.pilih[id] = ada ? a.filter(x => x !== v) : faset(id).tunggal ? [v] : a.concat(v); }
  function baris(id, maks) {
    let op = hitung(H.f, id), sisa = 0; const a = H.f.pilih[id] || []; if (op.length < 2 && !a.length) return '';
    if (!H.luas[id] && op.length > maks + 2) { sisa = op.length; op = op.filter((o, i) => i < maks || a.indexOf(o[0]) > -1); sisa -= op.length; }
    return '<div class="jt-baris" data-baris="' + id + '"><span>' + faset(id).nama + '</span><div>' + op.map(o => chip(id, o[0], o[1], a.indexOf(o[0]) > -1)).join('') + (sisa ? '<button type="button" class="jt-chip lagi" data-luas="' + id + '">+ ' + sisa + ' lagi</button>' : '') + '</div></div>';
  }
  function gambar(diam) {
    const f = H.f, L = hasil(f), n = jumlahAktif(f);
    if (!diam || location.hash.indexOf('#/tema') === 0) { const u = alamat(f); if (location.hash !== u) history.replaceState(null, '', u); }
    const gs = {}; document.querySelectorAll('#jt-dinamis .jt-baris>div').forEach(d => { gs[d.parentNode.dataset.baris] = d.scrollLeft; });
    // baris dinamis: daerah baru muncul bila tema adat ada di hasil dan sedang relevan
    $('#jt-dinamis').innerHTML = UTAMA.filter(id => id !== 'daerah' || (f.pilih.kat || []).indexOf('adat') > -1 || (f.pilih.daerah || []).length || /adat|daerah/.test(f.q)).map(id => baris(id, { kat: 10, acara: 9, warna: 12, daerah: 18 }[id])).join('');
    document.querySelectorAll('#jt-dinamis .jt-baris>div').forEach(d => { d.scrollLeft = gs[d.parentNode.dataset.baris] || 0; });
    const pn = $('#jt-panel'); pn.hidden = !H.spesifik; $('#jt-spes').setAttribute('aria-expanded', H.spesifik); $('#jt-spes').classList.toggle('aktif', H.spesifik);
    if (H.spesifik && document.activeElement !== $('#jt-mirip')) pn.innerHTML = '<div class="jt-panel-isi">' + LANJUT.concat((f.pilih.kat || []).indexOf('adat') > -1 ? [] : ['daerah']).map(id => { const op = hitung(f, id), a = f.pilih[id] || []; return op.length ? '<fieldset><legend>' + faset(id).nama + '</legend><div>' + op.map(o => chip(id, o[0], o[1], a.indexOf(o[0]) > -1)).join('') + '</div></fieldset>' : ''; }).join('') + '<fieldset><legend>Warna paling mirip</legend><label class="jt-mirip"><input type="color" id="jt-mirip" value="' + (f.mirip || '#E8709A').toLowerCase() + '"><span>Pilih satu warna, misalnya warna gaun atau logo. Tema dengan warna terdekat tampil lebih dulu.</span></label></fieldset></div>';
    $('#jt-aktif').innerHTML = n ? Object.keys(f.pilih).map(k => (f.pilih[k] || []).map(v => '<button type="button" data-hapus="' + k + ':' + v + '">' + esc(faset(k).label(v)) + ' <i aria-hidden="true">×</i></button>').join('')).join('') + (f.q ? '<button type="button" data-hapus="q:">“' + esc(f.q) + '” <i aria-hidden="true">×</i></button>' : '') + (f.mirip ? '<button type="button" data-hapus="mirip:"><i class="titik" style="background:' + f.mirip + '"></i>mirip ' + f.mirip + ' <i aria-hidden="true">×</i></button>' : '') + '<button type="button" class="semua" data-hapus="semua:">Hapus semua filter</button>' : '';
    $('#jt-jumlah').textContent = L.length + ' tema' + (L.length !== semua().length ? ' dari ' + semua().length : '') + ' · ' + L.reduce((a, it) => a + it.pal.length, 0) + ' pilihan warna';
    document.querySelectorAll('.jt-lihat [data-lihat]').forEach(b => b.classList.toggle('aktif', b.dataset.lihat === f.lihat));
    const tampil = f.lihat === 'ringkas' ? L : L.slice(0, H.n), kos = !L.length;
    $('#jt-hasil').innerHTML = kos ? '<div class="kosong-box"><p><b>Belum ada tema yang pas.</b></p><p>' + (f.q ? 'Kata “' + esc(f.q) + '” belum kami punya. Karakter film dan komik berlisensi memang tidak kami jual, tetapi tokoh kartun dan pahlawan orisinal kami bisa jadi gantinya.' : 'Coba hapus salah satu filter.') + '</p><p><a class="btn kecil" href="#/tema?kat=kartun,superhero">Lihat kartun &amp; superhero orisinal</a> <a class="btn kecil garis" href="#/masukan">Usulkan tema</a></p></div>' : f.lihat === 'tabel' ? tabel(tampil) : f.lihat === 'ringkas' ? ringkas(tampil) : '<div class="jt-grid">' + tampil.map(kartu).join('') + '</div>';
    $('#jt-lagi').hidden = tampil.length >= L.length;
  }
  function muatHarga(lanjut) {
    if (muatHarga.siap) return; CTX.paket(list => {
      const l = list || []; if (!l.length) return; muatHarga.siap = true;
      semua().forEach(it => { const h = l.filter(p => p.lini === it.lini && CTX.paketCocok(p, it.lini, it.kode[0])).map(p => +p.harga || 0).filter(Boolean); if (h.length) HARGA[it.kunci] = Math.min.apply(null, h); }); if (lanjut) lanjut();
    });
  }

  // ---------------------------------------------------------------- BERANDA: TOMBOL MENU + PENCARI CEPAT
  const MENU = [['#/katalog/undangan', '💌', 'Undangan', 'Nikah, ultah, aqiqah, kantor'], ['#/katalog/kado', '🎁', 'Kado Spesial', 'Dibuka sambil bermain'], ['#/katalog/kartu', '💌', 'Kartu Ucapan', 'Kata-kata sudah disiapkan'], ['#/katalog/kalender', '📅', 'Kalender', 'Tanggal penting dan target'], ['#/produk', '🧰', 'Produk digital', 'Template, planner, e-book'], ['#/tema', '🎨', 'Jelajah tema', 'Kartun, adat, retro, anime'], ['#/buat', '✨', 'Buat otomatis', 'Ceritakan, kami isikan'], ['#/harga', '💰', 'Harga paket', 'Bandingkan isinya'], ['#/promo', '🎟️', 'Promo', 'Diskon untuk follower'], ['#/musik', '🎵', 'Musik latar', 'Dengarkan dulu'], ['#/pesanan', '📦', 'Cek pesanan', 'Status dan link editor'], ['#/masukan', '💬', 'Saran & usulan', 'Minta tema baru']];
  const C = { f: kosong(), siap: false };
  const CEPAT = [['acara', 9], ['kat', 8], ['warna', 9]];
  function beranda(el) {
    if (!el) return; if (C.siap) return gambarCepat(); C.siap = true;
    el.innerHTML = '<div class="judul"><div><h2>Cari tema sesuai momenmu</h2><p>Ketuk acaranya, temanya langsung muncul.</p></div></div>' +
      '<div class="cc-kotak"><div class="cc-cari"><label class="cari"><span class="sr">Cari tema atau acara</span><span class="ik">' + CTX.T.ikon('search', 18) + '</span><input id="cc-q" type="search" autocomplete="off" placeholder="Coba: ultah robot, nikah Minang" role="combobox" aria-expanded="false" aria-controls="cc-saran"></label><ul id="cc-saran" class="cc-saran" hidden></ul></div><div id="cc-baris"></div><div class="cc-hasil" id="cc-hasil"></div><div class="cc-kaki"><a class="btn utama" id="cc-lihat" href="#/tema">Lihat semua</a><a class="btn garis" id="cc-spes" href="#/tema?spesifik=1">Filter lengkap</a><button type="button" class="btn garis" id="cc-ulang" hidden>Hapus pilihan</button></div></div>';
    el.addEventListener('click', e => { const c = e.target.closest('[data-fs]'); if (c) { alih(C.f, c.dataset.fs, c.dataset.v); gambarCepat(); } });
    $('#cc-ulang').onclick = () => { C.f = kosong(); $('#cc-q').value = ''; gambarCepat(); };
    let tm = 0; const q = $('#cc-q'), sr = $('#cc-saran'), tutup = () => { sr.hidden = true; q.setAttribute('aria-expanded', 'false'); };
    q.addEventListener('input', () => { clearTimeout(tm); tm = setTimeout(() => { C.f.q = q.value.trim(); saranCari(q.value.trim()); gambarCepat(); }, 180); });
    q.addEventListener('keydown', e => { if (e.key === 'Enter') { tutup(); CTX.T.go(alamat(C.f)); } if (e.key === 'Escape') tutup(); });
    q.addEventListener('blur', () => setTimeout(tutup, 180)); q.addEventListener('focus', () => { if (q.value.trim()) saranCari(q.value.trim()); });
    gambarCepat(); muatHarga(gambarCepat);
  }
  /** Saran saat mengetik: tema, acara, kategori, daerah, dan halaman toko. */
  function saranCari(t) {
    const sr = $('#cc-saran'), k = t.toLowerCase(), o = []; if (k.length < 2) { sr.hidden = true; return; }
    MENU.forEach(m => { if ((m[2] + ' ' + m[3]).toLowerCase().indexOf(k) > -1) o.push([m[0], m[1], m[2], 'Halaman']); });
    [['kat', KAT, x => KAT[x][1], x => KAT[x][0], 'Gaya'], ['acara', katNama, x => katNama[x], () => '📌', 'Acara'], ['daerah', DAERAH, x => DAERAH[x], () => '🏮', 'Daerah']].forEach(q => Object.keys(q[1]).forEach(x => { if (q[2](x).toLowerCase().indexOf(k) > -1) o.push(['#/tema?' + q[0] + '=' + x, q[3](x), q[2](x), q[4]]); }));
    hasil({ q: t, mirip: '', urut: '', pilih: {} }).slice(0, 5).forEach(it => o.push(['#/t/' + buka(it), KAT[it.kat[0]][0], it.nama, it.seri]));
    sr.innerHTML = o.slice(0, 8).map(x => '<li><a href="' + x[0] + '"><span aria-hidden="true">' + x[1] + '</span><b>' + esc(x[2]) + '</b><small>' + esc(x[3]) + '</small></a></li>').join(''); sr.hidden = !o.length; $('#cc-q').setAttribute('aria-expanded', String(!!o.length));
  }
  function gambarCepat() {
    const f = C.f, L = hasil(f), b = $('#cc-baris'); if (!b) return; const gs = {}; b.querySelectorAll('.jt-baris>div').forEach(d => { gs[d.parentNode.dataset.baris] = d.scrollLeft; });
    b.innerHTML = CEPAT.map(([id, maks]) => { let op = hitung(f, id); const a = f.pilih[id] || []; if (!op.length) return ''; op = op.filter((o, i) => i < maks || a.indexOf(o[0]) > -1); return '<div class="jt-baris" data-baris="' + id + '"><span>' + { acara: 'Acara', kat: 'Gaya', warna: 'Warna', budget: 'Budget' }[id] + '</span><div>' + op.map(o => chip(id, o[0], o[1], a.indexOf(o[0]) > -1)).join('') + '</div></div>'; }).join('');
    b.querySelectorAll('.jt-baris>div').forEach(d => { d.scrollLeft = gs[d.parentNode.dataset.baris] || 0; });
    $('#cc-hasil').innerHTML = L.length ? L.slice(0, 8).map(it => '<a href="#/t/' + buka(it) + '">' + CTX.thumb(buka(it)) + '<b>' + esc(it.nama) + '</b></a>').join('') : '<p class="mut">Belum ada yang pas. Kurangi satu pilihan, atau <a href="#/masukan">usulkan tema baru</a>.</p>';
    const u = alamat(f), n = jumlahAktif(f); $('#cc-lihat').href = u; $('#cc-lihat').textContent = n ? 'Lihat ' + L.length + ' tema' : 'Lihat semua ' + L.length + ' tema'; $('#cc-spes').href = u + (u.indexOf('?') > -1 ? '&' : '?') + 'spesifik=1'; $('#cc-ulang').hidden = !n;
  }
  return { pasang: c => { CTX = c; }, halaman, beranda, semua, hasil, hitung, saring, kosong, alamat, dariAlamat, KAT, SUA, DAERAH, FASET, MENU, KAMUS: M, palet, COCOK_DASAR };
})();
