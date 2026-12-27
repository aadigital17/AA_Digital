/**
 * ucapan.js — kumpulan kata-kata Kartu Ucapan & Kado per penerima dan momen. Bahasa sehari-hari, tidak kaku, siap diubah pembeli.
 *   TSDUcapan.ambil(penerima, momen) → [[judul, pesan], …]
 */
window.TSDUcapan = (function () {
  'use strict';
  const PENERIMA = { pasangan: 'Pasangan', sahabat: 'Sahabat', anak: 'Anak', ortu: 'Orang tua', kerja: 'Rekan kerja' };
  const B = {
    pasangan: {
      ultah: [['Selamat Ulang Tahun, Sayang', 'Tahun ini kamu makin sibuk, tapi tetap ingat menanyakan aku sudah makan atau belum.\nTerima kasih sudah jadi rumah yang selalu kutuju. Semoga semua yang kamu doakan pelan-pelan sampai, dan semoga aku ada di sana saat itu terjadi.'], ['Hari Ini Milikmu', 'Hari ini tidak usah mikir cucian, kerjaan, atau siapa yang masak.\nTiup lilinnya, pejamkan mata, minta apa saja. Sisanya biar aku yang usahakan.']],
      anniversary: [['Aku Pilih Kamu Lagi', 'Kalau waktu diputar ulang dan aku harus memilih lagi, jawabannya tetap sama: kamu.\nTerima kasih untuk hari-hari biasa yang jadi istimewa karena dijalani berdua.'], ['Masih Kamu', 'Kita pernah hujan-hujanan, pernah salah paham, pernah makan mi instan di akhir bulan.\nDan dari semua itu, aku tetap ingin melanjutkannya sama kamu.']],
      wisuda: [['Kita Sampai Juga', 'Aku saksi begadangmu, revisimu, dan semua "udah ah, capek" yang ternyata tidak pernah jadi menyerah.\nAku bangga sekali. Ayo rayakan pelan-pelan, kamu pantas istirahat.'], ['Toga Ini Cocok Buatmu', 'Mulai hari ini ada gelar di belakang namamu. Buatku kamu tetap orang yang sama: yang keras kepala mengejar mimpi.\nSelamat, Sayang.']],
      lebaran: [['Selamat Idulfitri, Sayang', 'Maaf untuk nada bicaraku yang kadang tinggi, untuk pesan yang telat kubalas, untuk semua yang tidak sengaja melukai.\nSemoga tahun depan kita masih berebut ketupat di meja yang sama.'], ['Maaf Lahir Batin', 'Orang terdekat biasanya yang paling sering kena salahku. Maafkan aku, ya.\nTerima kasih sudah tetap di sini.']],
      juara: [['Juaranya Aku', 'Semua orang melihat pialamu. Aku melihat latihannya, lelahnya, dan caramu bangun lagi.\nSelamat, ya. Kamu memang sehebat itu.'], ['Sudah Kuduga', 'Dari awal aku yakin kamu bisa. Bukan karena mudah, tapi karena aku tahu kamu tidak setengah-setengah.\nTraktirannya kapan?']],
      umum: [['Cuma Mau Bilang', 'Tidak ada acara apa-apa hari ini. Aku cuma mau bilang: aku senang ada kamu.\nItu saja. Lanjutkan harimu, ya.'], ['Untuk Kamu', 'Aku lihat ini, lalu ingat kamu. Sesederhana itu.\nSemoga harimu ringan.']],
      terimakasih: [['Terima Kasih, Ya', 'Untuk teh hangat yang tidak kuminta, untuk sabar yang tidak kamu umumkan, untuk tetap memilih kita.\nAku lihat semuanya, dan aku berterima kasih.'], ['Kamu Tempat Pulang', 'Hari paling berantakan pun terasa selesai begitu ketemu kamu.\nTerima kasih sudah jadi tenangku.']],
      semangat: [['Pelan-pelan, Aku di Sini', 'Tidak apa-apa kalau hari ini cuma sanggup setengah. Setengah juga maju.\nAku tidak ke mana-mana. Kalau capek, bersandar dulu.'], ['Satu Hari Lagi', 'Kamu tidak harus menyelesaikan semuanya hari ini. Cukup hari ini saja dulu.\nBesok kita hadapi berdua.']],
      maaf: [['Maafkan Aku', 'Aku salah, dan aku tidak mau mencari alasan.\nAku mau belajar mendengarkan sebelum menjawab. Kalau kamu siap bicara, aku menunggu.'], ['Boleh Baikan?', 'Diam-diaman sama kamu ternyata lebih berisik dari yang kukira.\nMaaf, ya. Aku kangen ceritamu.']],
      ortu: [['Selamat Hari Ibu, Sayang', 'Kamu mungkin merasa tidak sempurna. Tapi anak kita selalu mencarimu lebih dulu, dan itu jawabannya.\nTerima kasih sudah jadi ibu yang sehebat ini.'], ['Untuk Ayah di Rumah Ini', 'Terima kasih untuk pulang yang selalu diusahakan, walau badan sudah lelah.\nKami lihat, dan kami sayang.']],
      natal: [['Selamat Natal, Sayang', 'Hadiah terbaikku tahun ini tidak muat di bawah pohon: bisa merayakannya bareng kamu.\nSemoga damai Natal tinggal di rumah kita.'], ['Selamat Tahun Baru', 'Tahun baru, kalender baru, tapi orangnya tetap kamu.\nAyo bikin cerita lagi.']]
    },
    sahabat: {
      ultah: [['Tambah Tua, Tambah Seru', 'Selamat ulang tahun buat manusia yang tahu semua rahasiaku tapi tetap mau berteman.\nSemoga rezekimu lancar, tidurmu cukup, dan traktirannya tidak lupa.'], ['Selamat Ulang Tahun, Bestie', 'Umur boleh nambah, konyolnya jangan hilang.\nTerima kasih sudah jadi orang yang selalu bisa kutelepon jam berapa pun.']],
      anniversary: [['Selamat Hari Jadi Kalian', 'Aku ingat waktu kalian masih malu-malu. Sekarang sudah sejauh ini.\nSemoga makin kompak, makin sabar, dan tetap suka ngajak aku makan.'], ['Dua Orang Favoritku', 'Melihat kalian bareng bikin aku percaya hal baik itu ada.\nBahagia terus, ya.']],
      wisuda: [['Akhirnya Lulus!', 'Skripsi selesai, revisi tamat, grup bimbingan boleh dibisukan.\nSelamat! Aku bangga pernah menemani kamu mengeluh di kantin.'], ['Kita Rayakan!', 'Dari maba nyasar cari gedung sampai pakai toga. Gila, kamu keren.\nPintu berikutnya sudah menunggu, tapi hari ini pesta dulu.']],
      lebaran: [['Kosong-kosong, Ya', 'Maaf kalau bercandaku pernah kelewatan, kalau utang belum lunas, kalau pesanmu cuma kubaca.\nSelamat Idulfitri. Nastarnya sisakan buatku.'], ['Selamat Lebaran', 'Setahun ini kita saling ledek, saling tolong, saling ngaret.\nMaaf lahir batin, ya. Jangan bosan temenan sama aku.']],
      juara: [['Gila, Kamu Menang!', 'Aku teriak lebih keras dari orang tuamu waktu namamu dipanggil.\nSelamat! Kamu kerja keras untuk ini.'], ['Temanku Juara', 'Boleh sombong hari ini. Aku juga ikut sombong punya teman kayak kamu.\nSelamat, ya!']],
      umum: [['Halo, Kamu', 'Lama tidak ketemu. Aku cuma mau memastikan kamu baik-baik saja.\nKalau sempat, kabari. Kopinya aku yang bayar.'], ['Buat Temanku', 'Tidak semua orang punya teman yang bisa diajak diam tanpa canggung.\nAku punya. Kamu orangnya.']],
      terimakasih: [['Makasih Banyak!', 'Waktu yang lain sibuk, kamu datang. Tidak banyak tanya, langsung bantu.\nAku ingat itu, dan akan selalu ingat.'], ['Utang Budi Nih', 'Kalau pertolonganmu bisa dicicil, mungkin baru lunas lima tahun lagi.\nTerima kasih, ya. Sungguh.']],
      semangat: [['Kamu Pasti Bisa', 'Ingat terakhir kali kamu bilang tidak sanggup? Kamu lewat juga.\nYang ini pun begitu. Aku di pinggir lapangan, teriak paling kencang.'], ['Istirahat Dulu', 'Dunia tidak runtuh kalau kamu tidur siang satu jam.\nMakan, minum, tarik napas. Nanti kita lanjut.']],
      maaf: [['Sori, Aku Salah', 'Aku kelewatan, dan aku tahu itu.\nPertemanan kita lebih penting dari gengsiku. Maaf, ya.'], ['Jangan Lama-lama Marahnya', 'Meme lucu numpuk di HP-ku, tidak ada yang bisa kukirimi.\nMaafkan aku. Aku kangen temanku.']],
      ortu: [['Selamat Hari Ibu, Kawan', 'Aku lihat kamu begadang, tersenyum, lalu mengulanginya besok.\nKamu ibu yang hebat. Jangan lupa urus dirimu juga.'], ['Buat Bapak Baru', 'Dari anak tongkrongan sampai hafal merek popok. Salut!\nSelamat Hari Ayah.']],
      natal: [['Selamat Natal, Kawan', 'Semoga rumahmu hangat, mejamu ramai, dan hatimu tenang.\nSisakan kastengel satu toples, ya.'], ['Tahun Baru, Gas Lagi', 'Resolusi tahun lalu belum beres, tidak apa-apa. Kita coba lagi bareng.\nSelamat Tahun Baru!']]
    },
    anak: {
      ultah: [['Selamat Ulang Tahun, Jagoan!', 'Hari ini kamu bertambah satu tahun, bertambah tinggi, dan bertambah hebat.\nAyah dan Ibu sayang kamu. Ayo tiup lilinnya!'], ['Hore, Kamu Ulang Tahun!', 'Hari ini boleh tertawa paling keras dan makan kue paling banyak.\nSemoga kamu sehat, berani, dan baik hati.']],
      anniversary: [['Kamu Hadiah Kami', 'Sejak kamu lahir, rumah ini tidak pernah sepi lagi.\nTerima kasih sudah jadi anak kami.'], ['Untuk Anak Kesayangan', 'Setiap tahun kami makin bersyukur punya kamu.\nPeluk dulu, sini!']],
      wisuda: [['Selamat Naik Tingkat!', 'Kamu sudah belajar banyak hal baru tahun ini, termasuk berani mencoba.\nAyah dan Ibu bangga sekali.'], ['Lulus! Hebat!', 'Ingat hari pertama kamu masuk sekolah sambil pegang tangan Ibu? Sekarang kamu sudah sebesar ini.\nSelamat, Nak.']],
      lebaran: [['Selamat Lebaran, Nak', 'Kamu hebat sudah belajar berpuasa. Baju barunya bagus sekali!\nSalamnya jangan lupa, nanti ada kejutan kecil.'], ['Selamat Hari Raya!', 'Hari ini kita kunjungi Kakek dan Nenek, makan ketupat, dan saling memaafkan.\nKami sayang kamu.']],
      juara: [['Kamu Hebat!', 'Kamu sudah latihan, sempat jatuh, lalu bangun lagi. Itu yang paling hebat.\nPialanya bonus. Selamat, Nak!'], ['Pahlawan Kecil Kami', 'Semua orang tepuk tangan untukmu hari ini. Kami yang paling keras.\nTerus bersenang-senang, ya!']],
      umum: [['Halo, Teman Kecil', 'Kartu ini terbang jauh hanya untuk bilang: kamu istimewa.\nSudah tersenyum hari ini?'], ['Untuk Kamu', 'Ada satu pelukan besar di dalam kartu ini. Ambil kapan saja kamu perlu.']],
      terimakasih: [['Terima Kasih Sudah Membantu', 'Mainannya dirapikan, adiknya ditemani. Ibu lihat semuanya!\nKamu anak yang baik sekali.'], ['Makasih, Ya!', 'Pertolonganmu kecil, tapi rasanya besar.\nTerima kasih, Nak.']],
      semangat: [['Ayo, Kamu Bisa!', 'Tidak apa-apa kalau belum bisa. Hari ini coba lagi, besok coba lagi.\nAyah dan Ibu menunggu di sini.'], ['Tarik Napas, Senyum', 'Deg-degan itu tandanya kamu peduli.\nLakukan yang terbaik, lalu kita makan es krim.']],
      maaf: [['Maafkan Ayah, Ya', 'Tadi Ayah bicara terlalu keras. Itu salah Ayah, bukan salahmu.\nBoleh peluk?'], ['Ibu Minta Maaf', 'Ibu sibuk seharian dan lupa janji kita. Maaf, ya.\nBesok kita main dari pagi.']],
      ortu: [['Dari Aku untuk Ibu', 'Ibu, terima kasih sudah menyuapi, memeluk, dan membacakan cerita.\nAku sayang Ibu sebesar langit.'], ['Ayah, Pahlawanku', 'Ayah kuat, Ayah lucu, Ayah selalu bisa membetulkan mainanku.\nSelamat Hari Ayah!']],
      natal: [['Selamat Natal, Sayang', 'Lampunya sudah menyala, kuenya sudah siap, dan kamu sudah jadi anak baik.\nSemoga hatimu gembira.'], ['Selamat Tahun Baru!', 'Tahun ini kita akan belajar naik sepeda, membaca lebih banyak, dan tertawa lebih sering.\nSiap?']]
    },
    ortu: {
      ultah: [['Selamat Ulang Tahun, Ibu', 'Ibu selalu ingat ulang tahun semua orang, tapi sering lupa ulang tahun sendiri.\nHari ini giliran kami yang memasak. Sehat terus, ya, Bu.'], ['Selamat Ulang Tahun, Ayah', 'Terima kasih untuk setiap pagi yang Ayah mulai lebih dulu dari kami.\nSemoga Ayah panjang umur dan tidak lupa istirahat.']],
      anniversary: [['Untuk Ayah dan Ibu', 'Kami belajar arti setia bukan dari buku, tapi dari cara Ayah dan Ibu saling menunggu di meja makan.\nSelamat ulang tahun pernikahan.'], ['Selamat Hari Jadi', 'Sekian tahun bersama, masih saling mengingatkan minum obat dan berebut remot.\nSemoga selalu sehat dan rukun.']],
      wisuda: [['Gelar Ini untuk Ibu dan Ayah', 'Nama saya yang dipanggil, tapi doa Ibu dan kerja keras Ayah yang mengantar saya ke sana.\nTerima kasih. Ini milik kita.'], ['Bu, Pak, Saya Lulus', 'Untuk setiap uang kuliah yang diusahakan diam-diam, terima kasih.\nSekarang giliran saya.']],
      lebaran: [['Mohon Maaf Lahir Batin', 'Maaf kalau kami jarang menelepon, sering terburu-buru, dan kadang membantah.\nSemoga Ayah dan Ibu selalu sehat. Kami rindu rumah.'], ['Selamat Idulfitri, Bu, Pak', 'Tahun ini kami pulang. Siapkan opor dan pelukan yang lama.\nMohon maaf lahir dan batin.']],
      juara: [['Ini Berkat Ibu', 'Orang bilang saya hebat. Saya tahu dari mana datangnya.\nTerima kasih sudah percaya lebih dulu.'], ['Untuk Ayah', 'Ayah yang mengantar latihan, Ayah yang menunggu di luar pagar.\nPiala ini saya taruh di ruang tamu Ayah.']],
      umum: [['Ibu, Aku Pulang', 'Sejauh apa pun pergi, yang dicari tetap masakan Ibu dan suara Ayah dari teras.\nTunggu kami, ya.'], ['Untuk Ibu dan Ayah', 'Hari ini tidak ada acara apa-apa. Kami hanya ingin bilang: kami sayang Ibu dan Ayah.']],
      terimakasih: [['Terima Kasih, Ibu', 'Dulu saya kira semua rumah hangat dengan sendirinya. Ternyata ada Ibu yang menjaganya.\nTerima kasih untuk semuanya.'], ['Terima Kasih, Ayah', 'Ayah jarang bilang sayang, tapi motor saya selalu sudah penuh bensinnya.\nSaya mengerti sekarang.']],
      semangat: [['Lekas Pulih, Bu', 'Dulu Ibu yang menunggui kami saat demam. Sekarang izinkan kami yang menjaga.\nPelan-pelan saja, Bu.'], ['Ayah Kuat', 'Ayah selalu bilang, semua ada jalannya. Hari ini kami yang mengingatkan.\nKami di sini.']],
      maaf: [['Maafkan Saya, Bu', 'Saya pernah menjawab dengan nada yang tidak pantas. Saya menyesal.\nTerima kasih sudah tetap menyisihkan lauk untuk saya.'], ['Maaf, Ayah', 'Saya baru mengerti alasan Ayah melarang waktu itu.\nMaaf butuh waktu lama untuk mengatakannya.']],
      ortu: [['Selamat Hari Ibu', 'Tidak ada kartu yang cukup untuk semua yang Ibu lakukan. Tapi semoga yang satu ini sampai ke hati.\nKami sayang Ibu.'], ['Selamat Hari Ayah', 'Terima kasih untuk bahu yang kuat dan lelucon yang itu-itu saja.\nKami tidak mau ayah yang lain.']],
      natal: [['Selamat Natal, Ayah dan Ibu', 'Kado terindah kami setiap Natal tetap sama: duduk satu meja dengan Ayah dan Ibu.\nTuhan memberkati.'], ['Selamat Tahun Baru', 'Semoga tahun ini Ayah dan Ibu lebih sering tertawa dan lebih jarang khawatir.\nKami baik-baik saja di sini.']]
    },
    kerja: {
      ultah: [['Selamat Ulang Tahun', 'Selamat bertambah usia. Semoga sehat, lancar pekerjaannya, dan cukup waktunya untuk keluarga.\nSenang bisa satu tim dengan Anda.'], ['Selamat Ulang Tahun dari Kami', 'Rapat boleh ditunda, kuenya jangan.\nTerima kasih sudah membuat hari kerja terasa lebih ringan.']],
      anniversary: [['Selamat atas Masa Bakti Anda', 'Bertahun-tahun memberi yang terbaik bukan hal kecil.\nTerima kasih atas dedikasi Anda. Kami bangga bekerja bersama Anda.'], ['Satu Tahun Lagi Bersama', 'Terima kasih telah tumbuh bersama tim ini.\nSemoga tahun berikutnya membawa lebih banyak pencapaian.']],
      wisuda: [['Selamat atas Kelulusan Anda', 'Bekerja sambil belajar membutuhkan disiplin yang tidak semua orang punya.\nSelamat. Pencapaian ini layak dirayakan.'], ['Selamat, Gelar Baru', 'Kerja keras di luar jam kantor akhirnya terbayar.\nKami ikut bangga.']],
      lebaran: [['Selamat Idulfitri', 'Mohon maaf lahir dan batin atas kekurangan kami selama bekerja sama.\nSelamat berkumpul dengan keluarga. Hati-hati di perjalanan.'], ['Selamat Hari Raya', 'Terima kasih atas kepercayaan Bapak/Ibu sepanjang tahun ini.\nSemoga hari raya membawa ketenangan bagi keluarga.']],
      juara: [['Tim Terbaik Tahun Ini', 'Target tercapai karena setiap orang mengerjakan bagiannya dengan sungguh-sungguh.\nTerima kasih. Penghargaan ini milik kalian semua.'], ['Selamat atas Pencapaian Anda', 'Hasil ini menunjukkan kualitas kerja Anda.\nSelamat, dan terima kasih sudah menjadi contoh.']],
      umum: [['Selamat Bergabung', 'Senang menyambut Anda di tim. Jangan ragu bertanya, semua orang pernah menjadi orang baru.\nMari mulai.'], ['Salam dari Kami', 'Semoga kabar Anda baik.\nKami berharap bisa bekerja sama lagi dalam waktu dekat.']],
      terimakasih: [['Terima Kasih atas Kerja Samanya', 'Proyek ini selesai dengan baik karena komunikasi dan ketelitian Anda.\nKami menantikan kesempatan bekerja sama lagi.'], ['Terima Kasih, Tim', 'Lembur, revisi, lalu tersenyum lagi. Kami melihat usaha itu.\nTerima kasih sudah saling menjaga.']],
      semangat: [['Semangat, Tim', 'Minggu ini berat, tetapi kita sudah melewati yang lebih berat.\nSatu per satu, bersama-sama.'], ['Sukses di Tempat Baru', 'Terima kasih atas kerja sama selama ini. Tempat baru Anda beruntung.\nTetap berkabar, ya.']],
      maaf: [['Mohon Maaf atas Keterlambatan', 'Kami memahami keterlambatan ini mengganggu rencana Anda. Kami bertanggung jawab dan sedang memperbaikinya.\nTerima kasih atas kesabaran Anda.'], ['Permohonan Maaf', 'Kami keliru, dan kami memperbaikinya.\nTerima kasih sudah memberi tahu kami.']],
      ortu: [['Selamat Hari Ibu', 'Untuk para ibu di tim kami yang membagi hati antara rumah dan kantor: terima kasih.\nKalian luar biasa.'], ['Selamat Hari Ayah', 'Untuk para ayah di tim ini: semoga sore ini bisa pulang tepat waktu.\nTerima kasih atas kerja kerasnya.']],
      natal: [['Selamat Natal dan Tahun Baru', 'Terima kasih atas kerja sama sepanjang tahun ini.\nSemoga damai Natal menyertai Anda sekeluarga dan tahun baru membawa kesempatan baik.'], ['Sampai Jumpa Tahun Depan', 'Tutup laptopnya, selamat beristirahat.\nSemoga tahun baru membuka banyak pintu bagi kita semua.']]
    }
  };
  const ambil = (p, m) => { const o = B[p] || B.sahabat; return o[m] || o.umum; };
  /** Isian contoh kartu f: penerima dan momen utama desainnya; judul mengikuti sampul contohnya. */
  function contoh(f, kat, pn) {
    const p = pn && B[pn] ? pn : f.sx.untuk[0], m = kat || f.sx.cocok[0], a = ambil(p, m)[0], nm = { pasangan: ['Rani', 'Dimas'], sahabat: ['Sinta', 'Bayu'], anak: ['Kirana', 'Ayah & Ibu'], ortu: [m === 'anniversary' || m === 'umum' ? 'Ayah & Ibu' : m === 'lebaran' || m === 'natal' ? 'Ibu & Ayah' : 'Ibu', 'Dimas'], kerja: ['Tim Pemasaran', 'Bu Ratna'] }[p];
    return { untuk: p, penerima: nm[0], pengirim: nm[1], judul: a[0], pesan: a[1] };
  }
  // ================================================================ GAMBAR PNG: sampul depan & isi kartu
  const UK = { kartu: ['Kartu 4:5', 1080, 1350], feed: ['Feed 1:1', 1080, 1080], story: ['Story 9:16', 1080, 1920] }, HF = {};
  /** Huruf Google ditanam ke dalam SVG supaya judulnya sama persis saat menjadi PNG. */
  async function tanam(nama) {
    if (HF[nama]) return HF[nama];
    try {
      const css = await (await fetch('https://fonts.googleapis.com/css2?family=' + encodeURIComponent(nama).replace(/%20/g, '+') + ':wght@400;600;700&display=swap')).text().then(t => /@font-face/.test(t) ? t : fetch('https://fonts.googleapis.com/css2?family=' + encodeURIComponent(nama).replace(/%20/g, '+') + '&display=swap').then(r => r.text()));
      const bl = css.split('/* ').filter(x => x.indexOf('latin */') === 0), out = [];
      if (!bl.length) (css.match(/@font-face\s*\{[^}]+\}/g) || []).forEach(b => { if (b.indexOf("'" + nama + "'") > -1 || b.indexOf('"' + nama + '"') > -1) bl.push(b); });
      for (const b of bl) { const u = (b.match(/url\((https:[^)]+)\)/) || [])[1]; if (!u) { if (/url\(['"]?data:/.test(b)) out.push(b.slice(b.indexOf('@font-face'))); continue; } const bf = new Uint8Array(await (await fetch(u)).arrayBuffer()); let s = ''; for (let i = 0; i < bf.length; i += 8192) s += String.fromCharCode.apply(null, bf.subarray(i, i + 8192)); out.push(b.slice(b.indexOf('@font-face')).replace(u, 'data:font/woff2;base64,' + btoa(s))); }
      return (HF[nama] = out.join(''));
    } catch (e) { return ''; }
  }
  const jadiGambar = async (svg, w, h) => { const nm = [...new Set((svg.match(/font-family="[^"]+"/g) || []).map(x => (x.match(/'([^']+)'/) || x.match(/"([^",]+)/) || [])[1]).filter(Boolean))], hf = (await Promise.all(nm.map(tanam))).join(''); const s = svg.replace(/<svg /, '<svg width="' + w + '" height="' + h + '" ').replace(/>/, '><style>' + hf + '</style>'); return new Promise((ok, no) => { const i = new Image(); i.onload = () => setTimeout(() => ok(i), hf ? 90 : 0); i.onerror = () => no(new Error('Gambar gagal dibuat.')); i.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(s); }); };
  const bulat = (x, X, Y, W, H, r) => { x.beginPath(); x.moveTo(X + r, Y); x.arcTo(X + W, Y, X + W, Y + H, r); x.arcTo(X + W, Y + H, X, Y + H, r); x.arcTo(X, Y + H, X, Y, r); x.arcTo(X, Y, X + W, Y, r); x.closePath(); };
  const baris = (x, t, w) => { const o = []; String(t || '').split('\n').forEach(p => { let b = ''; p.split(/\s+/).forEach(k => { const c = b ? b + ' ' + k : k; if (x.measureText(c).width > w && b) { o.push(b); b = k; } else b = c; }); o.push(b); }); return o; };
  /** o = {bagian:'depan'|'isi', ukuran, canvas} */
  async function png(kode, data, o) {
    const E = window.Engine, Z = window.TSDKreasi, f = E.warnai(E.parse(kode), data.warna), c = E.palet(f), h = E.fontOf(f), [, W, H] = UK[o.ukuran || 'kartu'], cv = o.canvas || document.createElement('canvas'); cv.width = W; cv.height = H; const x = cv.getContext('2d'), penuh = o.ukuran === 'kartu';
    const g = x.createLinearGradient(0, 0, W, H); g.addColorStop(0, c.bg); g.addColorStop(1, c.ac); x.fillStyle = g; x.fillRect(0, 0, W, H); if (!penuh) { x.globalAlpha = .55; x.fillStyle = c.bg; x.fillRect(0, 0, W, H); x.globalAlpha = 1; }
    const hk = penuh ? H : o.ukuran === 'feed' ? H * .9 : H * .66, wk = hk * .8, X = (W - wk) / 2, Y = o.ukuran === 'story' ? H * .15 : (H - hk) / 2, r = penuh ? 0 : 34, k = wk / 1080;
    if (!penuh) { x.save(); x.shadowColor = 'rgba(20,16,40,.38)'; x.shadowBlur = 60; x.shadowOffsetY = 26; x.fillStyle = c.sf; bulat(x, X, Y, wk, hk, r); x.fill(); x.restore(); }
    x.save(); if (!penuh) { bulat(x, X, Y, wk, hk, r); x.clip(); }
    if (o.bagian !== 'isi') x.drawImage(await jadiGambar(Z.sampul(f, data), 1080, 1350), X, Y, wk, hk);
    else {
      x.fillStyle = c.sf; x.fillRect(X, Y, wk, hk); x.strokeStyle = c.ac; x.lineWidth = 5 * k; bulat(x, X + 38 * k, Y + 38 * k, wk - 76 * k, hk - 76 * k, 30 * k); x.stroke();
      E.muatFont([h.judul, h.isi]); try { await Promise.race([Promise.all([document.fonts.load("700 60px '" + h.judul + "'"), document.fonts.load("400 60px '" + h.judul + "'"), document.fonts.load("500 40px '" + h.isi + "'"), document.fonts.load("700 40px '" + h.isi + "'")]), new Promise(q => setTimeout(q, 2500))]); } catch (e) { /* huruf cadangan */ }
      const u = Z.untai(f), vb = ((u.match(/viewBox="([^"]+)"/) || [])[1] || '0 0 320 70').split(' ').map(Number), hu = 620 * vb[3] / vb[2], im = await jadiGambar(u, 1240, 1240 * vb[3] / vb[2]); x.drawImage(im, X + (wk - 620 * k) / 2, Y + 92 * k, 620 * k, hu * k);
      x.textAlign = 'center'; x.textBaseline = 'middle'; const cx = X + wk / 2, lb = wk - 200 * k; let sz = 84; const jd = data.judul || 'Untukmu'; let L;
      for (;;) { x.font = "700 " + sz * k + "px '" + h.judul + "', serif"; L = baris(x, jd, lb); if (L.length <= 2 && L.every(l => x.measureText(l).width <= lb) || sz <= 44) break; sz -= 4; }
      const atas = Y + (110 + hu) * k, tj = L.length * sz * 1.18 * k; let sp = 44, P; const bw = Y + hk - 250 * k, ruang = bw - atas - tj - 70 * k;
      for (;;) { x.font = "500 " + sp * k + "px '" + h.isi + "', sans-serif"; P = baris(x, data.pesan, lb); if (P.length * sp * 1.56 * k <= ruang || sp <= 24) break; sp -= 2; }
      const tp = P.length * sp * 1.56 * k; let y = atas + Math.max(24 * k, (bw - atas - tj - tp - 40 * k) / 2);
      x.fillStyle = c.pr; x.font = "700 " + sz * k + "px '" + h.judul + "', serif"; L.forEach(l => { x.fillText(l, cx, y + sz * .59 * k); y += sz * 1.18 * k; }); y += 40 * k;
      x.fillStyle = c.ink; x.font = "500 " + sp * k + "px '" + h.isi + "', sans-serif"; P.forEach(l => { x.fillText(l, cx, y + sp * .78 * k); y += sp * 1.56 * k; });
      if (data.pengirim) { x.fillStyle = c.mut; x.font = "500 " + 34 * k + "px '" + h.isi + "', sans-serif"; x.fillText(data.untuk === 'kerja' ? 'Salam hangat,' : 'Dengan sayang,', cx, Y + hk - 190 * k); x.fillStyle = c.pr; x.font = "700 " + 56 * k + "px '" + h.judul + "', serif"; x.fillText(data.pengirim, cx, Y + hk - 132 * k, lb); }
    }
    x.restore(); return cv;
  }
  /** Jendela unduh gambar kartu. */
  function buka(o) {
    const S = { bagian: 'depan', ukuran: 'kartu' }, T = o.T; let ke = 0;
    return T.modal({ judul: 'Gambar kartu', lebar: 'lebar', isi: '<div class="kp-kotak"><canvas id="kp-cv" aria-label="Pratinjau gambar kartu"></canvas><div><div class="chips wrap" id="kp-b"><button type="button" class="chip" data-b="depan">Bagian depan</button><button type="button" class="chip" data-b="isi">Isi kartu</button></div><div class="chips wrap" id="kp-u">' + Object.keys(UK).map(k => '<button type="button" class="chip" data-u="' + k + '">' + UK[k][0] + '</button>').join('') + '</div><p class="mut kecil" id="kp-s" role="status"></p><button type="button" class="btn utama blok" id="kp-unduh">Unduh PNG</button><button type="button" class="btn blok" id="kp-bagi" style="margin-top:8px" hidden>Bagikan</button></div></div>',
      onBuka: m => {
        const q = s => m.querySelector(s), cv = q('#kp-cv'), nama = () => (o.berkas || 'kartu') + '-' + S.bagian + '-' + S.ukuran + '.png', blob = () => new Promise(r => cv.toBlob(r, 'image/png'));
        const g = async () => { const n = ++ke; m.querySelectorAll('[data-b]').forEach(b => b.classList.toggle('aktif', b.dataset.b === S.bagian)); m.querySelectorAll('[data-u]').forEach(b => b.classList.toggle('aktif', b.dataset.u === S.ukuran)); q('#kp-s').textContent = 'Menyiapkan gambar…'; q('#kp-unduh').disabled = true; try { const t = await png(o.kode, o.data, { bagian: S.bagian, ukuran: S.ukuran }); if (n !== ke) return; cv.width = t.width; cv.height = t.height; cv.getContext('2d').drawImage(t, 0, 0); q('#kp-s').textContent = t.width + ' × ' + t.height + ' piksel'; q('#kp-unduh').disabled = false; } catch (e) { q('#kp-s').textContent = 'Gambar gagal dibuat. Periksa koneksi, lalu coba lagi.'; } };
        q('#kp-b').onclick = e => { const b = e.target.closest('[data-b]'); if (b) { S.bagian = b.dataset.b; g(); } }; q('#kp-u').onclick = e => { const b = e.target.closest('[data-u]'); if (b) { S.ukuran = b.dataset.u; g(); } };
        q('#kp-unduh').onclick = async () => { const a = document.createElement('a'); a.href = URL.createObjectURL(await blob()); a.download = nama(); a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 4000); };
        if (navigator.canShare) { const b = q('#kp-bagi'); try { b.hidden = !navigator.canShare({ files: [new File(['x'], 'a.png', { type: 'image/png' })] }); } catch (e) { b.hidden = true; } b.onclick = async () => { try { await navigator.share({ files: [new File([await blob()], nama(), { type: 'image/png' })] }); } catch (e) { /* dibatalkan */ } }; } g();
      } });
  }
  return { PENERIMA, ambil, contoh, B, png, buka, UK };
})();
