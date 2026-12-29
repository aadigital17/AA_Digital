/* bungsaini.digital — PAKET & HARGA JASA WEBSITE
   ------------------------------------------------------------------
   Mau mengubah harga? Cukup ganti angkanya di berkas ini, tanpa titik dan tanpa "Rp".
   Contoh:  harga: 499000   →   harga: 599000
   Halaman #/jasa, kartu di beranda, dan penghitung biaya ikut berubah sendiri.
   Harga pilihan "akun kami" (per tahun) ada di jasa-gas.js, bagian J.kelola.
   (PDF katalog dan gambar promosi dibuat terpisah: node tools/jasa35.js)
   ------------------------------------------------------------------ */
(function (akar) {
  const J = {
    // ---------- 5 PAKET ----------
    // harga = biaya sekali bayar. hari = lama kerja (hari kerja) sejak DP dan bahan lengkap. dp = bagian yang dibayar di awal.
    paket: [
      { id: 'satu', nama: 'Satu Halaman', harga: 499000, hari: 3, revisi: 2, garansi: 30, dp: .5, untuk: 'Promo, jasa, atau profil singkat.',
        isi: ['1 halaman, sampai 7 bagian', 'Tombol WhatsApp, peta, dan media sosial', 'Rapi di HP dan laptop', 'Judul dan gambar saat link dibagikan', 'Alamat web gratis, bisa diganti domain sendiri'] },
      { id: 'profil', nama: 'Profil Lengkap', harga: 1250000, hari: 7, revisi: 3, garansi: 30, dp: .5, label: 'Saran kami untuk usaha baru', untuk: 'Usaha, sekolah, dan lembaga yang ingin dipercaya.',
        isi: ['Sampai 5 halaman', 'Layanan, galeri, testimoni, formulir kontak', 'Domain .com atau .my.id gratis tahun pertama', 'Didaftarkan ke Google Search', 'Teks dan foto bisa kamu ubah sendiri'] },
      { id: 'jualan', nama: 'Toko & Formulir', harga: 2500000, hari: 14, revisi: 3, garansi: 60, dp: .5, untuk: 'Menerima pesanan, booking, atau pendaftaran.',
        isi: ['Semua isi Profil Lengkap', 'Katalog 100 produk atau formulir online', 'Panel admin untuk mengelola data masuk', 'Bayar lewat link Lynk.id, QRIS, atau transfer', 'Pemberitahuan email dan rekap Excel'] },
      { id: 'aplikasi', nama: 'Aplikasi Web', harga: 4500000, hari: 25, revisi: 4, garansi: 90, dp: .5, untuk: 'Pekerjaan harian yang masih dicatat manual.',
        isi: ['Login sampai 3 peran', 'Sampai 6 menu kerja', 'Ringkasan, grafik, laporan Excel & PDF', 'Bisa dipasang sebagai ikon di HP', 'Latihan memakai lewat panggilan video'] },
      { id: 'sistem', nama: 'Sistem Lengkap', harga: 8500000, mulai: true, hari: 45, revisi: 6, garansi: 90, dp: .4, untuk: 'Lembaga dengan banyak peran dan alur.',
        isi: ['Sampai 5 peran dan 12 menu', 'Notifikasi WhatsApp dan email', 'QR, sertifikat, atau kwitansi otomatis', 'Pindah data lama dari Excel', 'Dikerjakan bertahap, tiap tahap bisa kamu coba'] }
    ],

    // ---------- WEBSITE APA SAJA ----------
    kelompok: [['usaha', 'Usaha & jualan'], ['sekolah', 'Sekolah & kantor'], ['acara', 'Olahraga & acara'], ['layanan', 'Layanan & pengelola'], ['pribadi', 'Pribadi & komunitas']],
    // ringkas: true = lebih kecil dari paketnya, jadi harganya di bawah harga paket.
    jenis: [
      { id: 'toko', kel: 'usaha', paket: 'jualan', harga: 2500000, hari: 14, nama: 'Toko online', untuk: 'Butik, makanan, kerajinan', isi: ['Katalog, keranjang, checkout', 'Ongkir per wilayah', 'Status pesanan'] },
      { id: 'landing', kel: 'usaha', paket: 'satu', harga: 499000, hari: 3, nama: 'Halaman promo', untuk: 'Iklan, peluncuran, satu produk', isi: ['Penawaran dan manfaat', 'Testimoni', 'Tombol pesan WhatsApp'] },
      { id: 'usaha', kel: 'usaha', paket: 'profil', harga: 1250000, hari: 7, nama: 'Profil usaha', untuk: 'Kontraktor, katering, konsultan', isi: ['Tentang dan layanan', 'Portofolio pekerjaan', 'Formulir penawaran'] },
      { id: 'kasir', kel: 'usaha', paket: 'aplikasi', harga: 4500000, hari: 25, nama: 'Kasir & stok', untuk: 'Warung, kafe, toko kelontong', isi: ['Transaksi dan struk Bluetooth', 'Stok berkurang otomatis', 'Laba rugi harian'] },
      { id: 'booking', kel: 'usaha', paket: 'jualan', harga: 3000000, hari: 16, nama: 'Booking jadwal', untuk: 'Salon, lapangan, studio foto', isi: ['Kalender jam kosong', 'Bukti DP', 'Pengingat jadwal'] },
      { id: 'katalog', kel: 'usaha', paket: 'profil', harga: 1750000, hari: 10, nama: 'Katalog + pesan WhatsApp', untuk: 'Mebel, bunga, hampers', isi: ['Sampai 50 produk', 'Kategori dan pencarian', 'Pesanan terkirim ke WhatsApp'] },
      { id: 'menu', kel: 'usaha', paket: 'satu', harga: 750000, hari: 5, nama: 'Menu digital QR', untuk: 'Kafe, resto, booth', isi: ['QR untuk tiap meja', 'Harga diubah sendiri', 'Tanda habis dan favorit'] },
      { id: 'digital', kel: 'usaha', paket: 'jualan', harga: 3500000, hari: 18, nama: 'Toko produk digital', untuk: 'E-book, template, desain', isi: ['Link unduh dikirim otomatis', 'Batas jumlah unduh', 'Kode promo'] },
      { id: 'rental', kel: 'usaha', paket: 'jualan', harga: 3500000, hari: 18, nama: 'Rental & travel', untuk: 'Mobil, alat pesta, paket wisata', isi: ['Cek unit yang tersedia', 'Harga per hari atau paket', 'Formulir sewa'] },
      { id: 'properti', kel: 'usaha', paket: 'jualan', harga: 2500000, hari: 14, nama: 'Listing properti', untuk: 'Agen, pengembang, kontrakan', isi: ['Saring lokasi dan harga', 'Foto, denah, peta', 'Tanya unit ke WhatsApp'] },
      { id: 'linkbio', kel: 'usaha', paket: 'satu', harga: 249000, hari: 2, ringkas: true, nama: 'Kartu nama & link bio', untuk: 'Admin olshop, sales, kreator', isi: ['Semua link di satu halaman', 'Simpan kontak sekali ketuk', 'QR siap cetak'] },

      { id: 'sekolah', kel: 'sekolah', paket: 'profil', harga: 1500000, hari: 9, nama: 'Website sekolah', untuk: 'TK sampai SMA, pesantren, kursus', isi: ['Profil, guru, fasilitas', 'Berita dan agenda', 'Galeri kegiatan'] },
      { id: 'ppdb', kel: 'sekolah', paket: 'jualan', harga: 3500000, hari: 18, nama: 'Pendaftaran siswa baru', untuk: 'PPDB/SPMB, kursus, asrama', isi: ['Unggah berkas dari HP', 'Verifikasi panitia', 'Pengumuman hasil'] },
      { id: 'presensi', kel: 'sekolah', paket: 'aplikasi', harga: 4500000, hari: 25, nama: 'Presensi QR & lokasi', untuk: 'Siswa, guru, karyawan', isi: ['QR atau titik lokasi', 'Izin dan sakit', 'Rekap bulanan'] },
      { id: 'iuran', kel: 'sekolah', paket: 'aplikasi', harga: 5500000, hari: 30, nama: 'SPP, tagihan & kwitansi', untuk: 'Sekolah, kursus, asrama', isi: ['Terbit tagihan sekaligus', 'Unggah bukti bayar', 'Kwitansi PDF ber-QR'] },
      { id: 'nilai', kel: 'sekolah', paket: 'aplikasi', harga: 5500000, hari: 30, nama: 'Nilai & rapor', untuk: 'Sekolah, bimbel, pesantren', isi: ['Guru mengisi dari HP', 'Rapor PDF per siswa', 'Orang tua bisa melihat'] },
      { id: 'surat', kel: 'sekolah', paket: 'aplikasi', harga: 4500000, hari: 25, nama: 'Surat & arsip', untuk: 'Kantor, yayasan, kelurahan', isi: ['Nomor surat otomatis', 'Persetujuan pimpinan', 'Arsip mudah dicari'] },
      { id: 'inventaris', kel: 'sekolah', paket: 'aplikasi', harga: 4500000, hari: 25, nama: 'Inventaris & peminjaman', untuk: 'Lab, gudang, perlengkapan', isi: ['Label QR tiap barang', 'Pinjam dan kembali', 'Barang rusak tercatat'] },
      { id: 'siakad', kel: 'sekolah', paket: 'sistem', harga: 9500000, hari: 50, nama: 'Sistem sekolah terpadu', untuk: 'Sekolah yang ingin satu pintu', isi: ['Siswa, guru, kelas', 'Presensi, nilai, SPP', 'Akses orang tua'] },

      { id: 'lomba', kel: 'acara', paket: 'sistem', harga: 8500000, hari: 45, nama: 'Sistem kejuaraan', untuk: 'Renang, bela diri, atletik, O2SN', isi: ['Daftar dan kelompok umur otomatis', 'Jadwal, hasil, klasemen', 'Sertifikat juara'] },
      { id: 'atlet', kel: 'acara', paket: 'sistem', harga: 8500000, hari: 45, nama: 'Data & pemantauan atlet', untuk: 'Klub, pelatnas daerah, PPLP', isi: ['Tes fisik dan grafik', 'Catatan cedera dan pemulihan', 'Laporan untuk pelatih'] },
      { id: 'latihan', kel: 'acara', paket: 'aplikasi', harga: 5500000, hari: 30, nama: 'Program latihan', untuk: 'Pelatih, klub, sekolah olahraga', isi: ['Rencana mingguan', 'Beban latihan per atlet', 'Kehadiran latihan'] },
      { id: 'daftar', kel: 'acara', paket: 'jualan', harga: 2500000, hari: 14, nama: 'Pendaftaran event', untuk: 'Lomba, seminar, fun run', isi: ['Kategori dan kuota', 'Bukti bayar', 'Daftar peserta Excel'] },
      { id: 'tiket', kel: 'acara', paket: 'jualan', harga: 3500000, hari: 18, nama: 'Tiket & check-in QR', untuk: 'Konser kecil, seminar, wisuda', isi: ['E-tiket ber-QR', 'Pindai di pintu masuk', 'Jumlah hadir langsung'] },
      { id: 'sertifikat', kel: 'acara', paket: 'jualan', harga: 2500000, hari: 14, nama: 'Sertifikat massal', untuk: 'Pelatihan, lomba, webinar', isi: ['Ratusan nama sekali proses', 'QR cek keaslian', 'Peserta unduh sendiri'] },

      { id: 'klinik', kel: 'layanan', paket: 'aplikasi', harga: 6500000, hari: 35, nama: 'Klinik & antrean', untuk: 'Praktik mandiri, fisioterapi', isi: ['Nomor antre online', 'Jadwal tenaga kesehatan', 'Riwayat kunjungan'] },
      { id: 'kos', kel: 'layanan', paket: 'aplikasi', harga: 4500000, hari: 25, nama: 'Kos & kontrakan', untuk: 'Pemilik kos, asrama', isi: ['Peta kamar kosong', 'Tagihan bulanan', 'Laporan kerusakan'] },
      { id: 'laundry', kel: 'layanan', paket: 'aplikasi', harga: 4500000, hari: 25, nama: 'Laundry, servis & bengkel', untuk: 'Usaha dengan nota dan status', isi: ['Nota dan status barang', 'Pelanggan cek sendiri', 'Rekap pendapatan'] },
      { id: 'uang', kel: 'layanan', paket: 'aplikasi', harga: 4500000, hari: 25, nama: 'Keuangan usaha', untuk: 'UMKM, koperasi kecil, komunitas', isi: ['Kas masuk dan keluar', 'Utang piutang', 'Laporan bulanan PDF'] },
      { id: 'proyek', kel: 'layanan', paket: 'aplikasi', harga: 5500000, hari: 30, nama: 'Proyek & tugas tim', untuk: 'Kontraktor, agensi, panitia', isi: ['Pembagian tugas', 'Foto kemajuan', 'Anggaran dan realisasi'] },

      { id: 'porto', kel: 'pribadi', paket: 'satu', harga: 399000, hari: 3, ringkas: true, nama: 'Portofolio & CV online', untuk: 'Pelamar kerja, fotografer, desainer', isi: ['Profil dan karya', 'Unduh CV', 'Tombol hubungi'] },
      { id: 'masjid', kel: 'pribadi', paket: 'profil', harga: 1750000, hari: 10, nama: 'Masjid, gereja & yayasan', untuk: 'Rumah ibadah, panti, komunitas', isi: ['Agenda kegiatan', 'Laporan kas terbuka', 'Info rekening donasi'] },
      { id: 'warga', kel: 'pribadi', paket: 'aplikasi', harga: 4500000, hari: 25, nama: 'Info & iuran warga', untuk: 'RT/RW, perumahan, paguyuban', isi: ['Iuran per rumah', 'Pengumuman dan aduan', 'Kas transparan'] },
      { id: 'kelas', kel: 'pribadi', paket: 'aplikasi', harga: 5500000, hari: 30, nama: 'Kelas online', untuk: 'Mentor, bimbel, komunitas', isi: ['Materi video dan PDF', 'Kuis dan kemajuan belajar', 'Khusus anggota'] },
      { id: 'blog', kel: 'pribadi', paket: 'profil', harga: 1750000, hari: 10, nama: 'Blog & portal berita', untuk: 'Penulis, media komunitas', isi: ['Tulis dari HP', 'Kategori dan pencarian', 'Rapi saat dibagikan'] },
      { id: 'acara', kel: 'pribadi', paket: 'satu', harga: 750000, hari: 5, nama: 'Website acara khusus', untuk: 'Pernikahan, reuni, ulang tahun lembaga', isi: ['Desain khusus, bukan dari katalog', 'Konfirmasi kehadiran', 'Galeri dan peta'] }
    ],

    // ---------- TAMBAHAN (sekali bayar) ----------
    // jml: true = dihitung per buah. untuk = hanya cocok untuk paket ini (kosong = semua).
    tambahan: [
      { id: 'hal', nama: 'Tambah halaman', harga: 150000, satuan: 'halaman', jml: true, untuk: ['satu', 'profil', 'jualan'] },
      { id: 'tulis', nama: 'Kami tuliskan isinya', harga: 100000, satuan: 'halaman', jml: true, untuk: ['satu', 'profil', 'jualan'] },
      { id: 'logo', nama: 'Logo sederhana', ket: '2 pilihan, 2× revisi', harga: 250000 },
      { id: 'bahasa', nama: 'Bahasa kedua', ket: 'Terjemahan dari kamu', harga: 500000, untuk: ['satu', 'profil', 'jualan'] },
      { id: 'wa', nama: 'Notifikasi WhatsApp otomatis', ket: 'Langganan pengirim pesan dibayar terpisah', harga: 500000, untuk: ['jualan', 'aplikasi'], termasuk: ['sistem'] },
      { id: 'bayar', nama: 'Pembayaran terkonfirmasi otomatis', ket: 'Perlu akun Lynk.id Pro atau penyedia pembayaran', harga: 1000000, untuk: ['jualan', 'aplikasi', 'sistem'] },
      { id: 'qr', nama: 'QR, kwitansi, atau sertifikat PDF', harga: 750000, untuk: ['jualan', 'aplikasi'], termasuk: ['sistem'] },
      { id: 'google', nama: 'Masuk dengan akun Google', harga: 300000, untuk: ['jualan', 'aplikasi', 'sistem'] },
      { id: 'data', nama: 'Pindah data lama', ket: 'Sampai 2.000 baris Excel', harga: 500000, untuk: ['jualan', 'aplikasi'], termasuk: ['sistem'] },
      { id: 'menu', nama: 'Tambah menu kerja', harga: 600000, satuan: 'menu', jml: true, untuk: ['aplikasi', 'sistem'] },
      { id: 'video', nama: 'Video cara memakai', ket: 'Khusus website-mu', harga: 150000 }
    ],
    // Pengerjaan kilat: waktu kira-kira setengahnya, hanya untuk tiga paket pertama.
    kilat: { persen: .3, untuk: ['satu', 'profil', 'jualan'] },

    // ---------- PERAWATAN (per bulan, tidak wajib) ----------
    rawat: [
      { id: 'ringan', nama: 'Rawat Ringan', harga: 99000, untuk: ['satu', 'profil'], isi: ['Dicek tiap minggu', 'Cadangan data bulanan', '1× ubah isi per bulan'] },
      { id: 'aktif', nama: 'Rawat Aktif', harga: 249000, untuk: ['profil', 'jualan'], isi: ['Semua isi Rawat Ringan', '4× ubah isi per bulan', 'Dibalas paling lama 1 hari kerja'] },
      { id: 'aplikasi', nama: 'Rawat Aplikasi', harga: 499000, untuk: ['aplikasi', 'sistem'], isi: ['Cadangan data mingguan', 'Perbaikan dan penyesuaian sampai 3 jam per bulan', 'Laporan kondisi bulanan'] }
    ],

    // Biaya di luar jasa, dua pilihan akun, dan alur lengkap ada di jasa-gas.js.
    tanya: [
      ['Kapan saya membayar?', 'DP 50% di awal, sisanya sebelum website diserahkan. Sistem Lengkap dibagi tiga: 40%, 30%, 30%. Link pembayaran dikirim setelah penawaran kamu setujui.'],
      ['Apakah harganya bisa berubah?', 'Tidak, setelah tertulis di penawaran. Harga baru berubah kalau kamu menambah fitur, dan itu pun kami tanyakan dulu.'],
      ['Apa yang perlu saya siapkan?', 'Logo, foto, teks singkat, dan nomor WhatsApp. Belum punya teks? Kami bisa menuliskannya. Lama kerja dihitung sejak DP dan bahan lengkap.'],
      ['Apa bedanya revisi dan garansi?', 'Revisi mengubah tampilan atau isi sebelum diserahkan. Garansi memperbaiki yang rusak setelah diserahkan, selama 30 sampai 90 hari sesuai paket.'],
      ['Kalau saya batal?', 'Sebelum rancangan dibuat, DP kembali penuh, dikurangi biaya domain bila sudah dibeli. Setelah itu, yang dihitung hanya tahap yang sudah selesai.'],
      ['Website-nya milik siapa?', 'Milikmu. Domain, hosting, dan data memakai akunmu, jadi kamu bebas pindah ke pengembang lain.'],
      ['Seberapa banyak data yang sanggup ditampung?', 'Aplikasi Web memakai Google Sheets, cocok untuk ribuan sampai puluhan ribu baris. Data lebih besar kami pasang di Supabase, dan itu dibahas saat konsultasi.'],
      ['Apa yang belum kami kerjakan?', 'Aplikasi Play Store dan App Store, marketplace banyak penjual, serta situs judi atau pinjaman online.']
    ]
  };

  const cari = (d, id) => d.find(x => x.id === id);
  J.getPaket = id => cari(J.paket, id);
  J.getJenis = id => cari(J.jenis, id);
  /** Pilihan tambahan untuk satu paket: [{…, gratis}] */
  J.tambahanUntuk = p => J.tambahan.filter(t => !t.untuk || t.untuk.includes(p) || (t.termasuk || []).includes(p)).map(t => Object.assign({ gratis: (t.termasuk || []).includes(p) }, t));
  J.termurah = () => Math.min.apply(null, J.jenis.map(x => x.harga));
  /** Hitung biaya. o = { jenis | paket, tambahan: {id: jumlah}, kilat, rawat } */
  J.hitung = function (o) {
    const j = o.jenis && J.getJenis(o.jenis), p = J.getPaket(j ? j.paket : o.paket), dasar = j ? j.harga : p.harga, hari0 = j ? j.hari : p.hari, baris = [[j ? j.nama : 'Paket ' + p.nama, dasar]];
    J.tambahanUntuk(p.id).forEach(t => { const n = Math.min(20, Math.max(0, Math.floor(Number((o.tambahan || {})[t.id]) || 0))); if (n && !t.gratis) baris.push([t.nama + (t.jml ? ' ×' + n : ''), t.harga * (t.jml ? n : 1)]); });
    let total = baris.reduce((a, x) => a + x[1], 0), hari = hari0;
    const kilat = !!o.kilat && J.kilat.untuk.includes(p.id); if (kilat) { const b = Math.round(total * J.kilat.persen / 1000) * 1000; baris.push(['Pengerjaan kilat', b]); total += b; hari = Math.max(1, Math.ceil(hari0 / 2)); }
    const r = o.rawat && cari(J.rawat, o.rawat), dp = Math.round(total * p.dp / 1000) * 1000;
    return { jenis: j || null, paket: p, baris, total, dp, sisa: total - dp, hari, kilat, rawat: r && r.untuk.includes(p.id) ? r : null, mulai: !!p.mulai };
  };
  akar.TSDJasa = J; if (typeof module !== 'undefined') module.exports = J;
})(typeof window !== 'undefined' ? window : globalThis);
