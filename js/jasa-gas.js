/* bungsaini.digital — KEJUJURAN JASA WEBSITE: mesin yang dipakai, batasnya, biaya pihak ketiga, dan dua pilihan akun
   ------------------------------------------------------------------
   Harga pengelolaan (pilihan "akun kami") cukup diganti di J.kelola.harga. Angka = rupiah per TAHUN.
   Angka penyedia lain (Google, Supabase, Vercel) dicek pada J.dicek. Cek lagi setiap beberapa bulan, lalu ganti di sini.
   ------------------------------------------------------------------ */
(function (akar) {
  const J = akar.TSDJasa || (typeof require !== 'undefined' ? require('./jasa-data.js') : null);
  J.dicek = '29 Desember 2026';
  J.kurs = 18400;   // rupiah per dolar AS, dibulatkan, untuk perkiraan saja

  // ---------- DUA PILIHAN AKUN ----------
  J.kelola = {
    harga: { satu: 240000, profil: 480000, jualan: 900000, aplikasi: 1800000, sistem: 3000000 },   // per tahun
    pindah: 300000,      // sekali bayar, bila nanti mau dipindah ke akun pembeli
    tenggang: 30,        // hari
    isi: ['Akun Google, hosting, dan domain kami yang siapkan', 'Perpanjangan domain sudah termasuk mulai paket Profil Lengkap', 'Salinan data dikirim ke emailmu tiap bulan', 'Dicek berkala, kami kabari kalau ada gangguan']
  };
  J.akun = [
    { id: 'sendiri', nama: 'Akun kamu sendiri', singkat: 'Kamu yang memegang semuanya', cocok: 'Sekolah, klinik, lembaga, dan usaha yang ingin bebas pindah kapan saja.',
      isi: ['Tidak ada biaya tahunan ke kami', 'Google, hosting, dan domain atas namamu', 'Layanan berbayar kamu bayar langsung ke penyedianya', 'Kamu menyiapkan akun Google, kami pandu lewat panggilan video sekitar 30 menit', 'Kalau tidak lagi memakai jasa kami, website tetap jalan'] },
    { id: 'kami', nama: 'Akun kami', singkat: 'Terima beres, kamu tinggal pakai', cocok: 'Usaha kecil yang tidak mau mengurus akun dan perpanjangan.',
      isi: J.kelola.isi.concat(['Datanya tetap milikmu. Salinannya bisa diminta kapan saja']) }
  ];
  J.bandingAkun = [
    ['Harga', 'Harga paket saja', 'Harga paket + biaya tahunan'],
    ['Pemegang akun', 'Kamu', 'bungsaini.digital'],
    ['Yang kamu siapkan', 'Satu akun Google dan waktu 30 menit', 'Tidak ada'],
    ['Domain & hosting', 'Kamu perpanjang sendiri, kami ingatkan di tahun pertama', 'Kami perpanjang selama pengelolaan aktif'],
    ['Layanan berbayar', 'Kamu bayar langsung ke penyedia', 'Tetap di luar biaya tahunan, ditagih sesuai harga penyedia'],
    ['Kode & data', 'Langsung di akunmu', 'Salinannya bisa diminta kapan saja'],
    ['Kalau berhenti', 'Website tetap jalan', 'Ada tenggang 30 hari dan data dikirim, lalu website dimatikan'],
    ['Mau pindah', 'Bebas, akunnya milikmu', 'Dipindah ke akunmu, sekali bayar Rp' + J.kelola.pindah.toLocaleString('id-ID')]
  ];
  J.hargaKelola = p => J.kelola.harga[p] || 0;

  // ---------- DIBUAT DENGAN APA ----------
  J.mesin = {
    satu: 'Halaman web biasa di hosting. Formulirnya, bila ada, masuk ke Google Sheets lewat Google Apps Script.',
    profil: 'Halaman web biasa di hosting. Isi yang bisa kamu ubah dan formulir kontak tersimpan di Google Sheets lewat Google Apps Script.',
    jualan: 'Google Apps Script sebagai server, Google Sheets sebagai tempat data, Google Drive untuk berkas.',
    aplikasi: 'Google Apps Script sebagai server, Google Sheets sebagai tempat data, Google Drive untuk berkas. Data besar bisa memakai Supabase.',
    sistem: 'Google Apps Script sebagai server, Google Drive untuk berkas, dan Google Sheets atau Supabase sebagai tempat data, sesuai jumlah pemakainya.'
  };
  J.cocok = ['Usaha kecil, sekolah, klub, panitia, dan kantor', 'Puluhan orang bekerja bersamaan', 'Ribuan sampai puluhan ribu baris data', 'Formulir, kasir, tagihan, presensi, laporan, dan surat'];
  J.kurangCocok = ['Ribuan orang membuka di detik yang sama, misalnya rebutan tiket konser', 'Marketplace banyak penjual atau obrolan langsung', 'Harus tetap jalan tanpa internet', 'Aplikasi Play Store dan App Store'];
  J.batasGoogle = [
    ['Permintaan yang diproses bersamaan', '30 per akun', '30 per akun'],
    ['Lama satu proses', 'paling lama 6 menit', 'paling lama 6 menit'],
    ['Penerima email otomatis', '100 per hari', '1.500 per hari'],
    ['Tugas terjadwal', '90 menit per hari', '6 jam per hari']
  ];
  // [nama, dipakai untuk, biaya, penjelasan, wajib?, sumber]
  J.pihak3 = [
    ['Google Apps Script, Sheets, Drive', 'Server, data, berkas', 'Rp0', 'Memakai jatah akun Google: 15 GB, dibagi dengan Gmail dan Foto. Kalau penuh, tambahan 100 GB US$1,99 per bulan, sekitar Rp37 ribu.', 'Semua', 'https://one.google.com/about/plans'],
    ['Hosting', 'Tempat tampilan website', 'Rp0', 'Kami memakai paket gratis Cloudflare Pages. Paket gratis tidak punya jaminan selalu hidup dari penyedianya. Paket gratis Vercel hanya untuk nonkomersial, jadi tidak kami pakai untuk situs usaha.', 'Semua', 'https://pages.cloudflare.com'],
    ['Domain', 'Alamat seperti namausaha.com', 'Sekitar Rp200 ribuan per tahun', 'Tahun pertama gratis mulai paket Profil Lengkap. Harus diperpanjang tiap tahun. Kalau telat, alamatnya bisa diambil orang lain.', 'Kalau mau alamat sendiri', ''],
    ['Supabase', 'Tempat data yang lebih besar dan cepat', 'Rp0 atau mulai US$25 per bulan', 'Paket gratis memuat 500 MB, tanpa cadangan otomatis, dan berhenti sementara bila seminggu tidak dipakai. Untuk pekerjaan harian yang penting kami sarankan paket Pro, sekitar Rp460 ribu per bulan.', 'Hanya bila datanya besar', 'https://supabase.com/pricing'],
    ['WhatsApp otomatis', 'Pemberitahuan ke pembeli atau petugas', 'Mengikuti penyedia', 'Harganya kami tulis di penawaran. Pengirim yang bukan resmi dari WhatsApp lebih murah, tetapi nomornya bisa diblokir. Pakai nomor khusus, bukan nomor utama.', 'Hanya bila dipakai', ''],
    ['Pembayaran otomatis', 'QRIS dan transfer yang terkonfirmasi sendiri', 'Mengikuti penyedia', 'Biasanya potongan per transaksi atau langganan. Tanpa ini, bukti bayar dicek manual dan tidak ada biaya tambahan.', 'Hanya bila dipakai', '']
  ];
  J.sumber = [['Batas Google Apps Script', 'https://developers.google.com/apps-script/guides/services/quotas'], ['Harga Google One', 'https://one.google.com/about/plans'], ['Harga Supabase', 'https://supabase.com/pricing'], ['Aturan paket gratis Vercel', 'https://vercel.com/docs/limits/fair-use-guidelines']];

  // ---------- YANG PERLU DIKETAHUI, PER JENIS ----------
  J.catatan = {
    toko: 'Ongkir dihitung dari daftar wilayah yang kamu isi, bukan tarif kurir langsung.', landing: 'Jumlah pembeli dan hasil iklan tidak bisa kami jamin.', usaha: 'Kami mendaftarkan ke Google. Muncul di urutan berapa, Google yang menentukan.',
    kasir: 'Struk Bluetooth dicetak dari Chrome di Android atau laptop, belum bisa dari iPhone. Perlu internet saat menyimpan.', booking: 'Kalau dua orang memesan jam yang sama hampir bersamaan, yang tersimpan lebih dulu yang dapat.', katalog: 'Pembayaran dan pengiriman tetap kamu urus lewat WhatsApp.',
    menu: 'QR menampilkan daftar menu. Pesanan belum masuk otomatis ke dapur.', digital: 'Jumlah unduhan dibatasi, tetapi berkas yang sudah diunduh tetap bisa disebarkan pembeli.', rental: 'Pelacakan posisi kendaraan (GPS) tidak termasuk.', properti: 'Harga dan ketersediaan unit perlu kamu perbarui sendiri.', linkbio: 'Tanpa domain sendiri, alamatnya memakai alamat gratis.',
    sekolah: 'Berita dan foto setelah serah terima diisi pihak sekolah.', ppdb: 'Kalau ribuan orang mendaftar di jam yang sama, perlu Supabase. Kabari perkiraan jumlahnya.', presensi: 'Titik lokasi HP bisa diakali aplikasi tertentu. Kalau harus ketat, pakai QR yang dipindai petugas.', iuran: 'Bukti transfer dicek bendahara, tidak terbaca otomatis dari bank.', nilai: 'Bukan pengganti Dapodik atau e-Rapor resmi.',
    surat: 'QR membuktikan surat tercatat di sistemmu. Ini bukan tanda tangan elektronik tersertifikasi.', inventaris: 'Label QR dicetak dari printer biasa, dan stikernya kamu siapkan.', siakad: 'Tidak tersambung otomatis ke Dapodik.',
    lomba: 'Hasil diketik petugas. Sambungan ke alat pencatat waktu tidak termasuk.', atlet: 'Mencatat, bukan mendiagnosis. Keputusan tetap di dokter, fisioterapis, dan pelatih.', latihan: 'Tidak tersambung ke jam tangan pintar.', daftar: 'Pembayaran dicek panitia, kecuali kamu menambah pembayaran otomatis.', tiket: 'Cocok untuk acara kecil sampai sedang. Rebutan tiket ribuan orang serentak tidak cocok. Pemindaian perlu internet.', sertifikat: 'Pengiriman lewat email mengikuti batas harian Google, jadi ratusan penerima bisa terkirim bertahap.',
    klinik: 'Bukan rekam medis elektronik yang tersambung ke SATUSEHAT.', kos: 'Uang sewa langsung ke rekeningmu. Sistem hanya mencatat tagihannya.', laundry: 'Struk Bluetooth dicetak dari Chrome di Android atau laptop, belum bisa dari iPhone.', uang: 'Membantu pencatatan, bukan pengganti akuntan atau konsultan pajak.', proyek: 'Foto kemajuan memakai jatah Google Drive. Proyek panjang mungkin perlu tambahan ruang.',
    porto: 'Tanpa domain sendiri, alamatnya memakai alamat gratis.', masjid: 'Donasi langsung ke rekening lembaga. Kami tidak menampung uang.', warga: 'Data warga hanya untuk pengurus yang kamu tunjuk.', kelas: 'Video disimpan di YouTube atau Drive. Peserta masih mungkin merekam layarnya.', blog: 'Pendapatan iklan tergantung persetujuan penyedia iklannya.', acara: 'Tetap tayang selama hosting dan alamatnya aktif.'
  };

  // ---------- ALUR DARI PESAN SAMPAI SETELAH JADI ----------
  J.alur = [
    ['Cerita dulu', 'Lewat WhatsApp, gratis. Kami bilang kalau kebutuhanmu tidak cocok memakai cara kami.', 'Kamu & kami'],
    ['Penawaran tertulis', 'Isi, harga, tanggal selesai, akun siapa yang dipakai, dan semua biaya di luar jasa.', 'Kami'],
    ['Bayar DP', 'Lewat Lynk.id: QRIS, e-wallet, atau transfer. Sisanya nanti, setelah kamu mencoba.', 'Kamu'],
    ['Isi formulir bahan', 'Pertanyaannya mengikuti jenis website yang kamu pilih. Bisa dicicil dan tersimpan otomatis.', 'Kamu'],
    ['Siapkan akun', 'Akunmu sendiri: kami pandu lewat panggilan video. Akun kami: tidak ada yang perlu kamu lakukan.', 'Kamu atau kami'],
    ['Kami kerjakan', 'Kamu bisa melihat tahapnya di link yang sama.', 'Kami'],
    ['Coba dan revisi', 'Kamu mencobanya di HP dan laptop, lalu mengirim catatan perbaikan.', 'Kamu'],
    ['Pelunasan', 'Dibayar setelah kamu setuju. Biaya akun kami, bila dipilih, dibayar di sini.', 'Kamu'],
    ['Serah terima', 'Alamat website, akun admin, panduan, salinan kode, dan daftar layanan beserta tanggal perpanjangannya.', 'Kami'],
    ['Setelah jadi', 'Garansi perbaikan sesuai paket. Kami kabari 30 hari sebelum domain tahun pertama atau pengelolaan akun habis.', 'Kami']
  ];

  // ---------- TANYA JAWAB (menggantikan yang lama) ----------
  const ganti = { 'Website-nya milik siapa?': 'Kode, isi, dan datanya milikmu. Kalau memakai akunmu sendiri, semuanya langsung kamu pegang. Kalau memakai akun kami, salinannya bisa diminta kapan saja.',
    'Seberapa banyak data yang sanggup ditampung?': 'Google Sheets nyaman untuk ribuan sampai puluhan ribu baris. Lebih dari itu, atau bila banyak orang bekerja bersamaan, kami sarankan Supabase. Biayanya dijelaskan di halaman ini, dan kamu yang memutuskan.',
    'Apa yang belum kami kerjakan?': 'Aplikasi Play Store dan App Store, marketplace banyak penjual, aplikasi tanpa internet, serta situs judi atau pinjaman online.' };
  J.tanya = [
    ['Dibuat memakai apa?', 'Toko, formulir, dan aplikasi memakai Google Apps Script sebagai server. Datanya di Google Sheets, berkasnya di Google Drive. Halaman profil dan promo adalah halaman web biasa.'],
    ['Apakah benar sekali bayar?', 'Biaya pembuatan sekali bayar. Yang bisa rutin: domain tiap tahun, biaya akun kami bila kamu memilihnya, dan layanan berbayar seperti Supabase atau WhatsApp bila kamu memakainya. Semuanya ditulis di penawaran.'],
    ['Seberapa cepat aplikasinya?', 'Membuka menu yang pernah dibuka biasanya langsung. Menyimpan data umumnya perlu 1 sampai 3 detik, karena prosesnya berjalan di server Google.'],
    ['Kalau Google mengubah aturan atau layanannya terganggu?', 'Itu bisa terjadi dan di luar kendali kami. Selama masa garansi atau perawatan, kami bantu menyesuaikan. Datamu tetap bisa diunduh dari Google Sheets.'],
    ['Pasti muncul di halaman pertama Google?', 'Tidak bisa dijanjikan. Kami mendaftarkan dan merapikan halamannya, tetapi urutannya ditentukan Google.']
  ].concat(J.tanya.map(x => ganti[x[0]] ? [x[0], ganti[x[0]]] : x));

  // ---------- CONTOH RANCANGAN PER JENIS (bagian "Rancangan data" di formulir) ----------
  // biasa: yang umumnya dicatat · tabel: contoh baris · status · hitung · kabar: contoh baris · nomor · tanpa: pertanyaan yang sudah ada di bagian lain
  const R = (biasa, tabel, status, hitung, kabar, nomor, tanpa) => ({ biasa, tabel, status, hitung, kabar, nomor, tanpa: tanpa || [] });
  J.rancang = {
    toko: R('Produk, Pesanan, Pembeli, Ongkir, Kode promo', ['Pesanan', 'Nama, WA, alamat, produk, jumlah, ongkir, bukti bayar', 'Pembeli'], 'Menunggu bayar → Dikemas → Dikirim → Selesai. Bisa batal sebelum dikemas', 'Total = harga × jumlah + ongkir − potongan promo', ['Pesanan masuk', 'Admin', 'Email'], 'TK-2701-0001'),
    booking: R('Layanan, Petugas, Jadwal, Pemesan', ['Pemesanan', 'Nama, WA, layanan, petugas, tanggal, jam', 'Pelanggan'], 'Menunggu DP → Terjadwal → Selesai. Atau batal', 'Sisa bayar = harga − DP', ['H-1 jadwal', 'Pelanggan', 'Email'], 'BK-2701-0001'),
    digital: R('Produk, Pesanan, Link unduh, Kode promo', ['Pesanan', 'Nama, email, produk, bukti bayar', 'Pembeli'], 'Menunggu bayar → Lunas → Link terkirim', 'Total = harga − potongan promo', ['Lunas', 'Pembeli', 'Email berisi link unduh'], 'DG-2701-0001'),
    rental: R('Unit, Penyewa, Sewa, Denda', ['Sewa', 'Nama, unit, tanggal ambil, tanggal kembali, jaminan', 'Admin'], 'Dipesan → Berjalan → Kembali → Selesai', 'Biaya = harga × lama sewa + denda telat', ['Sewa hampir habis', 'Admin', 'Email'], 'RT-2701-0001'),
    properti: R('Unit, Peminat, Agen', ['Peminat', 'Nama, WA, unit yang ditanyakan, rencana bayar', 'Pengunjung'], 'Baru → Dihubungi → Survei → Jadi atau batal', '', ['Ada peminat baru', 'Agen', 'Email'], '', ['hitung', 'nomor']),
    ppdb: R('Pendaftar, Berkas, Pembayaran, Hasil', [], '', 'Nilai akhir = tes 60% + rapor 40%', ['Berkas kurang', 'Orang tua', 'Email'], 'PSB-27-0001', ['tabel', 'status']),
    daftar: R('Peserta, Kategori, Pembayaran', [], 'Terdaftar → Bayar dicek → Lunas → Hadir', 'Sisa kuota = kuota − peserta lunas', ['Pembayaran diterima', 'Peserta', 'Email'], 'EV-27-0001', ['tabel']),
    tiket: R('Tiket, Pembeli, Kehadiran', [], 'Menunggu bayar → Tiket terkirim → Dipakai', 'Sisa kuota = kuota − tiket terjual', ['Lunas', 'Pembeli', 'Email berisi tiket QR'], 'TX-0001', ['tabel']),
    sertifikat: R('', [], '', '', [], '', ['tabel', 'status', 'hitung', 'kabar', 'nomor']),
    kasir: R('Barang, Penjualan, Pembelian, Pengeluaran, Pelanggan', ['Penjualan', 'Tanggal, barang, jumlah, harga, cara bayar', 'Kasir'], 'Transaksi: Selesai atau Dibatalkan (harus disetujui pemilik)', 'Laba = harga jual − harga beli − pengeluaran', ['Stok hampir habis', 'Pemilik', 'Tampil di layar'], 'INV-270115-001'),
    presensi: R('Orang, Jadwal, Kehadiran, Izin', ['Kehadiran', 'Nama, tanggal, jam masuk, jam pulang, cara absen', 'Otomatis saat memindai'], 'Hadir, Telat, Izin, Sakit, Alpa. Izin: Diajukan → Disetujui', 'Persen hadir = hari hadir ÷ hari sekolah', ['Tidak hadir tanpa kabar', 'Wali kelas', 'Email'], '', ['nomor']),
    iuran: R('Siswa, Tagihan, Pembayaran, Potongan', ['Tagihan', 'Siswa, jenis, bulan, jumlah, jatuh tempo', 'Bendahara, sekaligus satu kelas'], 'Belum bayar → Menunggu dicek → Lunas. Telat bila lewat jatuh tempo', '', ['3 hari sebelum jatuh tempo', 'Orang tua', 'Email atau WhatsApp'], 'KW-2027-000001', ['hitung']),
    nilai: R('Siswa, Mata pelajaran, Nilai, Kehadiran, Catatan', ['Nilai', 'Siswa, mapel, jenis nilai, angka, tanggal', 'Guru mapel'], 'Diisi guru → Dikunci wali kelas → Rapor terbit', '', ['Rapor terbit', 'Orang tua', 'Email'], '', ['hitung', 'nomor']),
    surat: R('Surat masuk, Surat keluar, Disposisi, Arsip', ['Surat masuk', 'Nomor, tanggal, pengirim, perihal, berkas', 'Staf'], '', '', ['Surat menunggu persetujuan', 'Pimpinan', 'Email'], '', ['status', 'hitung', 'nomor']),
    inventaris: R('Barang, Lokasi, Peminjaman, Kerusakan', ['Peminjaman', 'Barang, peminjam, tanggal pinjam, rencana kembali', 'Penjaga'], 'Diajukan → Dipinjam → Kembali. Atau rusak, hilang', 'Sisa barang = jumlah − dipinjam − rusak', ['Lewat batas kembali', 'Penjaga', 'Email'], 'BRG-0001'),
    siakad: R('Siswa, Guru, Kelas, Kehadiran, Nilai, Tagihan', ['Siswa', 'NIS, nama, kelas, nama dan WA orang tua', 'Tata usaha'], 'Siswa: Aktif, Pindah, Lulus. Tagihan: Belum bayar → Dicek → Lunas', 'Nilai akhir, persen hadir, dan total tunggakan', ['Tagihan hampir jatuh tempo', 'Orang tua', 'WhatsApp'], 'KW-2027-000001'),
    lomba: R('Kontingen, Peserta, Nomor lomba, Jadwal, Hasil', ['Peserta', 'Nama, tanggal lahir, kontingen, nomor yang diikuti', 'Pengurus kontingen'], 'Terdaftar → Berkas dicek → Sah → Bertanding → Hasil disahkan', '', ['Berkas ditolak', 'Pengurus kontingen', 'WhatsApp'], 'No. dada 001', ['hitung']),
    atlet: R('Atlet, Tes fisik, Cedera, Kehadiran, Prestasi', ['Tes fisik', 'Atlet, tanggal, nama tes, hasil, petugas', 'Tim fisik'], 'Kondisi atlet: Siap, Terbatas, Istirahat', 'Peringkat dan persen kenaikan dari tes sebelumnya', ['Ada cedera baru', 'Fisioterapis', 'Email'], '', ['nomor']),
    latihan: R('Atlet, Rencana, Sesi latihan, Beban, Kehadiran', ['Sesi latihan', 'Tanggal, menu, lama, tingkat lelah 1–10', 'Pelatih atau atlet'], 'Rencana → Berjalan → Selesai', 'Beban sesi = lama latihan × tingkat lelah', ['Atlet lelah tinggi 3 hari berturut-turut', 'Pelatih', 'Tampil di layar'], '', ['nomor']),
    klinik: R('Pasien, Antrean, Kunjungan, Tagihan', ['Kunjungan', 'Pasien, tanggal, keluhan, tindakan, tenaga kesehatan', 'Tenaga kesehatan'], 'Antre → Dilayani → Bayar → Selesai', 'Total = biaya layanan + obat', ['Antrean tinggal 2 nomor', 'Pasien', 'Tampil di layar'], 'RM-00001'),
    kos: R('Kamar, Penghuni, Tagihan, Kerusakan, Pengeluaran', ['Penghuni', 'Nama, WA, kamar, tanggal masuk, kontak darurat', 'Pengelola'], 'Tagihan: Belum bayar → Dicek → Lunas. Kerusakan: Masuk → Dikerjakan → Beres', 'Tagihan = sewa + listrik + denda telat', ['3 hari sebelum jatuh tempo', 'Penghuni', 'WhatsApp'], 'KOS-2701-01'),
    laundry: R('Nota, Pelanggan, Layanan, Pengeluaran', ['Nota', 'Pelanggan, layanan, berat atau jumlah, tanggal selesai', 'Kasir'], '', 'Total = harga × berat + biaya antar', ['Barang siap diambil', 'Pelanggan', 'WhatsApp'], 'NT-2701-0001', ['status']),
    uang: R('Kas masuk, Kas keluar, Utang, Piutang, Rekening', ['Kas keluar', 'Tanggal, jenis, jumlah, dari kas mana, foto nota', 'Staf keuangan'], 'Pengajuan → Disetujui → Dibayar', 'Saldo = saldo awal + masuk − keluar', ['Piutang jatuh tempo', 'Pemilik', 'Email'], 'KK-2701-0001'),
    proyek: R('Proyek, Tugas, Kemajuan, Anggaran, Bahan', ['Kemajuan harian', 'Proyek, tanggal, pekerjaan, persen, 3 foto', 'Mandor'], '', 'Sisa anggaran = anggaran − pengeluaran', ['Tugas lewat batas waktu', 'Ketua tim', 'Email'], 'PRJ-27-01', ['status']),
    warga: R('Rumah, Warga, Iuran, Kas, Aduan', ['Iuran', 'Rumah, bulan, jumlah, tanggal bayar', 'Bendahara'], 'Iuran: Belum → Lunas. Aduan: Masuk → Ditangani → Selesai', 'Saldo kas = iuran masuk − pengeluaran', ['Ada aduan baru', 'Pengurus', 'Email'], '', ['nomor']),
    kelas: R('Kelas, Materi, Peserta, Kemajuan, Nilai kuis', ['Peserta', 'Nama, email, kelas, tanggal masuk, masa akses', 'Admin setelah pembayaran'], 'Terdaftar → Aktif → Selesai', 'Kemajuan = materi selesai ÷ jumlah materi', ['Akses hampir habis', 'Peserta', 'Email'], '', ['nomor']),
    lain: R('Data utama, Data harian, Pengguna', ['Data harian', 'Tanggal, nama, jumlah, keterangan', 'Petugas'], 'Baru → Diproses → Selesai', 'Total per hari dan per bulan', ['Ada data baru', 'Pemilik', 'Email'], 'NO-2701-0001')
  };

  // ---------- UNTUK PEMBUATNYA: skill yang cocok, dipakai di ringkasan siap kerja ----------
  J.skillUntuk = function (r, p) {
    const j = r.jenis, t = r.tambahan || {}, isi = r.isi || {}, L = [], tb = x => { if (!L.includes(x)) L.push(x); };
    if (['jualan', 'aplikasi', 'sistem'].includes(p)) ['gas-pro-api', 'gas-scale-turbo2', 'gas-rahasia-script-properties'].forEach(tb);
    if (['aplikasi', 'sistem'].includes(p)) tb('gas-pwa-github'); if (['kasir', 'laundry'].includes(j)) tb('gas-struk-resi-printer'); if (['iuran', 'kos', 'warga', 'siakad'].includes(j)) tb('gas-tagihan-pembayaran');
    if (['surat', 'sertifikat', 'nilai'].includes(j) || +t.qr || p === 'sistem') tb('gas-doc-engine'); if (+t.wa || p === 'sistem') tb('gas-notifikasi-wa-crm'); if (+t.data || p === 'sistem') tb('gas-migrasi-database');
    if (J.perluSupabase(r).length) tb('migrasi-to-supabase'); if (isi.akun_siapa !== J.PILIH_AKUN[1]) tb('panduan-instalasi-artifact');
    return L;
  };
  J.PILIH_AKUN = ['Akun saya sendiri', 'Akun bungsaini.digital', 'Belum tahu, tolong sarankan'];
  /** Angka terbesar di dalam jawaban bebas ("sekitar 1.500 orang" → 1500). */
  const angka = s => Math.max.apply(null, [0].concat((String(s || '').replace(/(\d)[.](?=\d{3})/g, '$1').match(/\d+/g) || []).map(Number)));
  /** Alasan mempertimbangkan Supabase dari jawaban pembeli (kosong = Google Sheets cukup). */
  J.perluSupabase = function (r) {
    const i = r.isi || {}, A = [];
    if (angka(i.bersamaan) > 25) A.push('sekitar ' + angka(i.bersamaan) + ' orang membukanya bersamaan (batas Google 30 permintaan bersamaan per akun)');
    if (i.cepat === 'Harus lebih cepat') A.push('pembeli butuh simpan data lebih cepat dari 1–3 detik');
    if (/per hari|sehari|\/hari/i.test(i.jumlah || '') && angka(i.jumlah) >= 300) A.push('data bertambah ' + angka(i.jumlah) + ' per hari, lewat 100 ribu baris dalam setahun');
    return A;
  };

  // ---------- PENGHITUNG BIAYA: tambah pilihan akun ----------
  const lama = J.hitung;
  J.hitung = function (o) {
    const h = lama(o), n = o.kelola || (o.tambahan || {}).kelola ? J.hargaKelola(h.paket.id) : 0;
    h.jasa = h.total; h.kelola = n; if (n) { h.total += n; h.sisa = h.total - h.dp; }   // DP hanya dihitung dari harga jasa
    return h;
  };
  if (typeof module !== 'undefined') module.exports = J;
})(typeof window !== 'undefined' ? window : globalThis);
