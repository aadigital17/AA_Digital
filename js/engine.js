/* ============================================================
 * AA_Digital — engine.js
 * Mesin template: 1 mesin merender belasan ribu template dari kode.
 * UND-Lxx-Pyy-Ozz (48 layout × 30 palet × 27 ornamen/10 tema) · SIG-xx-Vy (Signature) · KON-xx-Vy (Konsep)
 * KAD-Wx-Ayy-Pzz (8 wadah × 20 animasi × 30 palet)
 * KAL-Wx-Ayy-Pzz (8 wadah × 15 tema × 30 palet)
 * Semua jumlah dihitung dari data bersama (shared/data.js).
 * Dirender di Shadow DOM agar gaya template tidak bentrok dengan toko.
 * ============================================================ */
(function () {
  'use strict';
  const D = {
  versi: 3,
  palet: [
    { id: 'P01', nama: 'Biru Samudra', a: 'Samudra', tag: 'biru', c: { bg: '#F4F8FF', sf: '#FFFFFF', pr: '#1E3A8A', ac: '#60A5FA', ink: '#0F172A', mut: '#475569', onpr: '#FFFFFF' } },
    { id: 'P02', nama: 'Sage Teduh', a: 'Sage', tag: 'hijau', c: { bg: '#F3F6F1', sf: '#FFFFFF', pr: '#4B6B4F', ac: '#A3B899', ink: '#1F2A20', mut: '#55624F', onpr: '#FFFFFF' } },
    { id: 'P03', nama: 'Mawar Lembut', a: 'Rosé', tag: 'pink', c: { bg: '#FFF5F6', sf: '#FFFFFF', pr: '#9F3A56', ac: '#F2A7B8', ink: '#3B1C25', mut: '#7A5260', onpr: '#FFFFFF' } },
    { id: 'P04', nama: 'Emas Krem', a: 'Champagne', tag: 'emas', c: { bg: '#FBF7EE', sf: '#FFFFFF', pr: '#7A5A1E', ac: '#D4B26A', ink: '#2B2214', mut: '#6B5B3E', onpr: '#FFFFFF' } },
    { id: 'P05', nama: 'Terakota', a: 'Terracotta', tag: 'oranye', c: { bg: '#FBF3EE', sf: '#FFFFFF', pr: '#9A3F22', ac: '#E39A74', ink: '#2E1A12', mut: '#6E4E40', onpr: '#FFFFFF' } },
    { id: 'P06', nama: 'Lavender', a: 'Lilac', tag: 'ungu', c: { bg: '#F7F5FF', sf: '#FFFFFF', pr: '#5B47A6', ac: '#B9ACEB', ink: '#221B3D', mut: '#5E5878', onpr: '#FFFFFF' } },
    { id: 'P07', nama: 'Zamrud', a: 'Emerald', tag: 'hijau', c: { bg: '#F1F8F5', sf: '#FFFFFF', pr: '#0F6B4F', ac: '#6CC4A1', ink: '#0E2A21', mut: '#4B6A5F', onpr: '#FFFFFF' } },
    { id: 'P08', nama: 'Marun', a: 'Burgundy', tag: 'merah', c: { bg: '#FBF2F3', sf: '#FFFFFF', pr: '#7B1E2E', ac: '#D88A97', ink: '#2E0F15', mut: '#6E4A50', onpr: '#FFFFFF' } },
    { id: 'P09', nama: 'Malam Emas', a: 'Noir', tag: 'hitam', c: { bg: '#14141C', sf: '#1F1F2B', pr: '#D4AF37', ac: '#8C7A3C', ink: '#F5F1E6', mut: '#B8B1A0', onpr: '#14141C' } },
    { id: 'P10', nama: 'Persik', a: 'Peach', tag: 'oranye', c: { bg: '#FFF6F0', sf: '#FFFFFF', pr: '#A84A22', ac: '#F7B48F', ink: '#3A2014', mut: '#7A584A', onpr: '#FFFFFF' } },
    { id: 'P11', nama: 'Mint Segar', a: 'Mint', tag: 'tosca', c: { bg: '#F0FBF8', sf: '#FFFFFF', pr: '#0E7470', ac: '#7DD3C8', ink: '#0B2B2A', mut: '#496B68', onpr: '#FFFFFF' } },
    { id: 'P12', nama: 'Abu Modern', a: 'Slate', tag: 'abu', c: { bg: '#F5F6F8', sf: '#FFFFFF', pr: '#334155', ac: '#94A3B8', ink: '#0F172A', mut: '#4B5563', onpr: '#FFFFFF' } },
    { id: 'P13', nama: 'Kopi Susu', a: 'Mocha', tag: 'coklat', c: { bg: '#F7F1EA', sf: '#FFFFFF', pr: '#5C3D2E', ac: '#C8A27E', ink: '#2A1C14', mut: '#6B5546', onpr: '#FFFFFF' } },
    { id: 'P14', nama: 'Ungu Kerajaan', a: 'Royal', tag: 'ungu', c: { bg: '#1E1033', sf: '#2A1846', pr: '#E9C46A', ac: '#9D7BD8', ink: '#F6F0FF', mut: '#C9BBE3', onpr: '#1E1033' } },
    { id: 'P15', nama: 'Biru Langit', a: 'Sky', tag: 'biru', c: { bg: '#F0F9FF', sf: '#FFFFFF', pr: '#0369A1', ac: '#7DD3FC', ink: '#0C2A3F', mut: '#3F5F75', onpr: '#FFFFFF' } },
    { id: 'P16', nama: 'Hijau Madinah', a: 'Madinah', tag: 'hijau', c: { bg: '#F2F7F3', sf: '#FFFFFF', pr: '#0B5D3B', ac: '#C9A54C', ink: '#0D2418', mut: '#4A6355', onpr: '#FFFFFF' } },
    { id: 'P17', nama: 'Malam Ramadhan', a: 'Ramadhan', tag: 'biru', c: { bg: '#0E1A33', sf: '#16264A', pr: '#E3C06B', ac: '#4F86C6', ink: '#F3EFE3', mut: '#B9C2D3', onpr: '#0E1A33' } },
    { id: 'P18', nama: 'Sogan Batik', a: 'Sogan', tag: 'coklat', c: { bg: '#F6EFE4', sf: '#FFFCF6', pr: '#6B3F1D', ac: '#B9884F', ink: '#2A1A0E', mut: '#6B5440', onpr: '#FFFFFF' } },
    { id: 'P19', nama: 'Merah Songket', a: 'Songket', tag: 'merah', c: { bg: '#FBF1EE', sf: '#FFFFFF', pr: '#8E1B1B', ac: '#D9A441', ink: '#2C0E0E', mut: '#6D4747', onpr: '#FFFFFF' } },
    { id: 'P20', nama: 'Laut Bali', a: 'Dewata', tag: 'tosca', c: { bg: '#F2FAF9', sf: '#FFFFFF', pr: '#0F6E74', ac: '#F2C14E', ink: '#0B2A2C', mut: '#476A6C', onpr: '#FFFFFF' } },
    { id: 'P21', nama: 'Indigo Mega', a: 'Indigo', tag: 'biru', c: { bg: '#F2F4FB', sf: '#FFFFFF', pr: '#2B3A8C', ac: '#F28C6A', ink: '#111A3A', mut: '#4A5578', onpr: '#FFFFFF' } },
    { id: 'P22', nama: 'Peony Cat Air', a: 'Peony', tag: 'pink', c: { bg: '#FFF7F5', sf: '#FFFFFF', pr: '#A8476A', ac: '#F4B6C2', ink: '#3A1F26', mut: '#7A5961', onpr: '#FFFFFF' } },
    { id: 'P23', nama: 'Rustic Kraft', a: 'Rustic', tag: 'hijau', c: { bg: '#F5F1E8', sf: '#FFFDF8', pr: '#56653F', ac: '#C8A97E', ink: '#2B2A22', mut: '#5F5B4D', onpr: '#FFFFFF' } },
    { id: 'P24', nama: 'Boho Pampas', a: 'Boho', tag: 'oranye', c: { bg: '#F8EFE6', sf: '#FFFAF5', pr: '#9C4A26', ac: '#D9B99B', ink: '#33221A', mut: '#6E5647', onpr: '#FFFFFF' } },
    { id: 'P25', nama: 'Pelangi Ceria', a: 'Pelangi', tag: 'biru', c: { bg: '#F0F7FF', sf: '#FFFFFF', pr: '#2259D6', ac: '#FFC83D', ink: '#13224A', mut: '#4B5B7E', onpr: '#FFFFFF' } },
    { id: 'P26', nama: 'Permen Kapas', a: 'Candy', tag: 'pink', c: { bg: '#FFF4FA', sf: '#FFFFFF', pr: '#B32D6E', ac: '#8EDDD0', ink: '#3A1430', mut: '#7A4F6A', onpr: '#FFFFFF' } },
    { id: 'P27', nama: 'Kuning Mentari', a: 'Mentari', tag: 'kuning', c: { bg: '#FFFBEA', sf: '#FFFFFF', pr: '#875800', ac: '#FFD54F', ink: '#2B2100', mut: '#665627', onpr: '#FFFFFF' } },
    { id: 'P28', nama: 'Monokrom', a: 'Mono', tag: 'abu', c: { bg: '#FFFFFF', sf: '#F4F4F5', pr: '#111111', ac: '#A1A1AA', ink: '#111111', mut: '#52525B', onpr: '#FFFFFF' } },
    { id: 'P29', nama: 'Neon Arena', a: 'Arena', tag: 'hitam', c: { bg: '#0F1115', sf: '#1A1D24', pr: '#C6F432', ac: '#2BD9FE', ink: '#F2F5F7', mut: '#A9B1BC', onpr: '#0F1115' } },
    { id: 'P30', nama: 'Merah Juara', a: 'Juara', tag: 'merah', c: { bg: '#F7F8FB', sf: '#FFFFFF', pr: '#C2102C', ac: '#1D3C78', ink: '#101828', mut: '#475467', onpr: '#FFFFFF' } }
  ],
  font: [
    { id: 'F1', judul: 'Playfair Display', isi: 'Lato' },
    { id: 'F2', judul: 'Cormorant Garamond', isi: 'Montserrat' },
    { id: 'F3', judul: 'Great Vibes', isi: 'Poppins' },
    { id: 'F4', judul: 'Fredoka', isi: 'Nunito' },
    { id: 'F5', judul: 'DM Serif Display', isi: 'DM Sans' },
    { id: 'F6', judul: 'Sacramento', isi: 'Quicksand' },
    { id: 'F7', judul: 'Cinzel', isi: 'Lato' },
    { id: 'F8', judul: 'Bebas Neue', isi: 'Montserrat' },
    { id: 'F9', judul: 'Amiri', isi: 'Lato' },
    { id: 'F10', judul: 'Parisienne', isi: 'Quicksand' },
    { id: 'F11', judul: 'Alex Brush', isi: 'Montserrat' },
    { id: 'F12', judul: 'Pinyon Script', isi: 'Lato' },
    { id: 'F13', judul: 'Marcellus', isi: 'Lato' },
    { id: 'F14', judul: 'Allura', isi: 'Poppins' }/*P27*/,
    { id: 'F15', judul: 'La Belle Aurore', isi: 'Nunito' }, { id: 'F16', judul: 'Yeseva One', isi: 'Lato' }, { id: 'F17', judul: 'Cormorant Upright', isi: 'Montserrat' }/*/P27*//*P28*/,
    { id: 'F18', judul: 'Baloo 2', isi: 'Nunito' }/*/P28*/,
    { id: 'F19', judul: 'Bangers', isi: 'Nunito' },
    { id: 'F20', judul: 'Righteous', isi: 'Poppins' },
    { id: 'F21', judul: 'Archivo Black', isi: 'DM Sans' }
  ],
  cover: [
    { id: 1, nama: 'Bingkai', gaya: 'klasik' },
    { id: 2, nama: 'Foto Bulat', gaya: 'romantis' },
    { id: 3, nama: 'Lengkung', gaya: 'elegan' },
    { id: 4, nama: 'Foto Penuh', gaya: 'modern' },
    { id: 5, nama: 'Terbelah', gaya: 'modern' },
    { id: 6, nama: 'Tipografi', gaya: 'minimalis' },
    { id: 7, nama: 'Gapura', gaya: 'tradisional' },
    { id: 8, nama: 'Poster', gaya: 'berani' }
  ],
  seksi: [
    { id: 1, nama: 'Klasik' },
    { id: 2, nama: 'Kartu' },
    { id: 3, nama: 'Linimasa' },
    { id: 4, nama: 'Selang-seling' },
    { id: 5, nama: 'Berbingkai' },
    { id: 6, nama: 'Ceria' }
  ],
  tema: [
    { id: 'klasik', nama: 'Klasik', palet: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14, 15] },
    { id: 'islami', nama: 'Islami', font: 9, palet: [16, 17, 7, 4, 2, 9, 11, 13, 23, 12] },
    { id: 'nusantara', nama: 'Adat Nusantara', font: 7, palet: [18, 19, 20, 21, 4, 8, 13, 5, 9, 14] },
    { id: 'bunga', nama: 'Bunga & Rustic', palet: [22, 23, 24, 3, 2, 10, 6, 5, 13, 4] },
    { id: 'anak', nama: 'Anak & Ceria', font: 4, palet: [25, 26, 27, 15, 11, 6, 10, 3, 1, 7] },
    { id: 'modern', nama: 'Modern', palet: [28, 12, 9, 1, 15, 29, 30, 6, 21, 14] },
    { id: 'sport', nama: 'Sport', font: 8, palet: [29, 30, 25, 1, 7, 12, 28, 27, 17, 11] },
    { id: 'kantor', nama: 'Kantor & Formal', font: 2, palet: [1, 12, 21, 28, 9, 15, 11, 7, 8, 17] },
    { id: 'sekolah', nama: 'Sekolah & Wisuda', font: 5, palet: [21, 8, 1, 9, 7, 30, 25, 27, 12, 14] },
    { id: 'perayaan', nama: 'Natal & Tahun Baru', font: 1, palet: [8, 7, 16, 9, 14, 17, 30, 4, 28, 19] }
  ],
  // Seri Signature: tema premium buatan tangan dengan pembuka sinematik (kode SIG-xx-Vy)
  signature: [
    { id: 1, nama: 'Keraton Noir', kel: 'budaya', b: 'Keraton', tema: 'nusantara', cover: 7, seksi: 5, orn: 9, font: 7, pembuka: 'gerbang', ambien: 'emas', foil: true, gerak: 'geser',
      deskripsi: 'Pintu keraton terbuka ke bingkai gunungan emas, mawar merah, anggrek ungu, dan ronce melati.', cocok: ['pernikahan', 'pertunangan', 'tujuhbulanan', 'tedaksiten', 'syukuran'],
      varian: [
        { nama: 'Emas', a: 'Noir Emas', tag: 'hitam', c: { bg: '#0E0B08', sf: '#1A1510', pr: '#D4AF37', ac: '#8C6A2A', ink: '#F3EAD7', mut: '#BFAF8F', onpr: '#14100A' } },
        { nama: 'Perak', a: 'Noir Perak', tag: 'hitam', c: { bg: '#0F1114', sf: '#1A1D22', pr: '#C9CED6', ac: '#6E7681', ink: '#EEF1F5', mut: '#AEB6C2', onpr: '#111317' } },
        { nama: 'Sogan', a: 'Noir Sogan', tag: 'coklat', c: { bg: '#1C120B', sf: '#2A1B10', pr: '#E0B566', ac: '#8A5A2B', ink: '#F6E9D6', mut: '#C9AF8E', onpr: '#1C120B' } }] },
    { id: 2, nama: 'Aurum', kel: 'mewah', b: 'Aurum', tema: 'klasik', cover: 1, seksi: 2, orn: 2, font: 3, pembuka: 'segel', ambien: 'emas', foil: true, gerak: 'pudar',
      deskripsi: 'Segel lilin retak, lalu muncul bingkai oval emas dengan peony, pita satin, dan untaian mutiara.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'peresmian'],
      varian: [
        { nama: 'Gading Emas', a: 'Aurum Gading', tag: 'emas', c: { bg: '#FBF7EF', sf: '#FFFFFF', pr: '#85661C', ac: '#D9BC74', ink: '#2A2216', mut: '#6B5B40', onpr: '#FFFFFF' } },
        { nama: 'Rose Champagne', a: 'Aurum Rose', tag: 'pink', c: { bg: '#FBF3F1', sf: '#FFFFFF', pr: '#8E4A55', ac: '#E3B7A9', ink: '#2F1C1F', mut: '#6F5257', onpr: '#FFFFFF' } },
        { nama: 'Putih Perak', a: 'Aurum Perak', tag: 'abu', c: { bg: '#F6F7F9', sf: '#FFFFFF', pr: '#4B5563', ac: '#C2C7D0', ink: '#111827', mut: '#4B5563', onpr: '#FFFFFF' } }] },
    { id: 3, nama: 'Silver Moonlight', kel: 'hias', b: 'Moonlight', tema: 'modern', cover: 2, seksi: 3, orn: 4, font: 2, pembuka: 'rasi', ambien: 'bintang', foil: false, gerak: 'pudar',
      deskripsi: 'Rasi bintang membentuk hati, lalu terbuka langit bulan purnama berhias anemon dan bintang gantung.', cocok: ['pernikahan', 'pertunangan', 'ultah', 'wisuda', 'reuni'],
      varian: [
        { nama: 'Perak Malam', a: 'Moon Perak', tag: 'biru', c: { bg: '#0B1226', sf: '#121B35', pr: '#DCE3F0', ac: '#7C8DB5', ink: '#EEF2FA', mut: '#AEB9D2', onpr: '#0B1226' } },
        { nama: 'Abu Elegan', a: 'Moon Abu', tag: 'abu', c: { bg: '#F3F4F6', sf: '#FFFFFF', pr: '#374151', ac: '#9CA3AF', ink: '#111827', mut: '#4B5563', onpr: '#FFFFFF' } },
        { nama: 'Ungu Senja', a: 'Moon Ungu', tag: 'ungu', c: { bg: '#17112B', sf: '#211940', pr: '#E7D8FF', ac: '#9B7FD6', ink: '#F4EEFF', mut: '#C3B5E3', onpr: '#17112B' } }] },
    { id: 4, nama: 'Biru Hydrangea', kel: 'bunga', b: 'Hydrangea', tema: 'bunga', cover: 3, seksi: 2, orn: 13, font: 1, pembuka: 'mekar', ambien: 'kelopak', foil: false, gerak: 'pudar',
      deskripsi: 'Kelopak mekar dari tengah layar, disusul gugusan hortensia, kupu-kupu, dan gazebo taman.', cocok: ['pernikahan', 'pertunangan', 'tujuhbulanan', 'ultah', 'syukuran'],
      varian: [
        { nama: 'Biru', a: 'Hydrangea Biru', tag: 'biru', c: { bg: '#F2F6FC', sf: '#FFFFFF', pr: '#2F4F86', ac: '#9DB8E3', ink: '#14223D', mut: '#4A5B78', onpr: '#FFFFFF' } },
        { nama: 'Lilac', a: 'Hydrangea Lilac', tag: 'ungu', c: { bg: '#F7F3FC', sf: '#FFFFFF', pr: '#5E4691', ac: '#C7B5EA', ink: '#241A3A', mut: '#5F5378', onpr: '#FFFFFF' } },
        { nama: 'Peach', a: 'Hydrangea Peach', tag: 'oranye', c: { bg: '#FFF5F0', sf: '#FFFFFF', pr: '#9A4A2E', ac: '#F5BFA4', ink: '#3A2117', mut: '#74584B', onpr: '#FFFFFF' } }] },
    { id: 5, nama: 'Klasik Royale', kel: 'mewah', b: 'Royale', tema: 'klasik', cover: 1, seksi: 5, orn: 2, font: 5, pembuka: 'buku', ambien: 'emas', foil: true, gerak: 'geser',
      deskripsi: 'Buku bertinta emas terbuka ke istana bermahkota dengan mawar, dahlia, dan tirai beludru.', cocok: ['pernikahan', 'pemberkatan', 'wisuda', 'peresmian', 'perpisahan'],
      varian: [
        { nama: 'Marun', a: 'Royale Marun', tag: 'merah', c: { bg: '#F8F1EA', sf: '#FFFDF9', pr: '#6E1A2A', ac: '#C9A15B', ink: '#2A1215', mut: '#66494C', onpr: '#FFFFFF' } },
        { nama: 'Hijau Botol', a: 'Royale Hijau', tag: 'hijau', c: { bg: '#F2F4EE', sf: '#FFFFFF', pr: '#1F4A36', ac: '#C2A45C', ink: '#12241B', mut: '#4C5D52', onpr: '#FFFFFF' } },
        { nama: 'Navy', a: 'Royale Navy', tag: 'biru', c: { bg: '#F3F4F8', sf: '#FFFFFF', pr: '#1B2A4E', ac: '#C5A55A', ink: '#0F1730', mut: '#4A5370', onpr: '#FFFFFF' } }] },
    { id: 6, nama: 'Hutan Tropis', kel: 'bunga', b: 'Tropis', tema: 'bunga', cover: 3, seksi: 4, orn: 5, font: 2, pembuka: 'daun', ambien: 'daun', foil: false, gerak: 'geser',
      deskripsi: 'Daun monstera dan palem tersibak, kembang sepatu merekah, burung nuri menyapa tamu.', cocok: ['pernikahan', 'pertunangan', 'syukuran', 'reuni', 'ultah'],
      varian: [
        { nama: 'Hijau Hutan', a: 'Tropis Hutan', tag: 'hijau', c: { bg: '#F1F5EF', sf: '#FFFFFF', pr: '#1E4D2B', ac: '#8DB580', ink: '#13261A', mut: '#4B5E50', onpr: '#FFFFFF' } },
        { nama: 'Sage', a: 'Tropis Sage', tag: 'hijau', c: { bg: '#F4F6F1', sf: '#FFFFFF', pr: '#4A6250', ac: '#B9C9AE', ink: '#1F2A20', mut: '#56634F', onpr: '#FFFFFF' } },
        { nama: 'Zaitun Malam', a: 'Tropis Malam', tag: 'hijau', c: { bg: '#10170F', sf: '#182317', pr: '#C8D9A3', ac: '#6E8B4E', ink: '#EDF3E2', mut: '#B4C3A0', onpr: '#10170F' } }] },
    { id: 7, nama: 'Senja Romansa', kel: 'mewah', b: 'Senja', tema: 'modern', cover: 5, seksi: 3, orn: 18, font: 6, pembuka: 'film', ambien: 'hati', foil: false, gerak: 'pudar',
      deskripsi: 'Hitung mundur film 3-2-1, lalu matahari terbenam di laut dalam bingkai rol film berbunga.', cocok: ['pernikahan', 'pertunangan', 'ultah', 'reuni', 'perpisahan'],
      varian: [
        { nama: 'Senja', a: 'Senja Jingga', tag: 'oranye', c: { bg: '#FFF4EE', sf: '#FFFFFF', pr: '#A33B3E', ac: '#F6A57A', ink: '#3A1A1A', mut: '#74514A', onpr: '#FFFFFF' } },
        { nama: 'Rose Gold', a: 'Senja Rose', tag: 'pink', c: { bg: '#FCF2F2', sf: '#FFFFFF', pr: '#8C4A52', ac: '#E8B4AE', ink: '#33191D', mut: '#6E5054', onpr: '#FFFFFF' } },
        { nama: 'Lavender', a: 'Senja Lavender', tag: 'ungu', c: { bg: '#F6F2FB', sf: '#FFFFFF', pr: '#5B3F87', ac: '#C4A9E8', ink: '#26193A', mut: '#5E5274', onpr: '#FFFFFF' } }] },
    { id: 8, nama: 'Bali Dewata', kel: 'budaya', b: 'Dewata', tema: 'nusantara', agama: 'hindu', cover: 7, seksi: 5, orn: 11, font: 7, pembuka: 'candi', ambien: 'kelopak', foil: true, gerak: 'geser',
      deskripsi: 'Candi bentar terbelah, janur penjor melengkung, bunga kamboja dan kembang sepatu bermekaran.', cocok: ['pernikahan', 'mepandes', 'melaspas', 'tigabulanan', 'syukuran'],
      varian: [
        { nama: 'Poleng Kuning', a: 'Dewata Poleng', tag: 'kuning', c: { bg: '#FFFBEF', sf: '#FFFFFF', pr: '#2B2418', ac: '#E5B93B', ink: '#211B10', mut: '#605640', onpr: '#FFFFFF' } },
        { nama: 'Merah Emas', a: 'Dewata Merah', tag: 'merah', c: { bg: '#FBF2EC', sf: '#FFFFFF', pr: '#8A1E15', ac: '#D9A441', ink: '#2C100C', mut: '#6D4A43', onpr: '#FFFFFF' } },
        { nama: 'Tosca Laut', a: 'Dewata Tosca', tag: 'tosca', c: { bg: '#F0F8F7', sf: '#FFFFFF', pr: '#0E5F63', ac: '#E9C46A', ink: '#0B2627', mut: '#476567', onpr: '#FFFFFF' } }] },
    { id: 9, nama: 'Nur Madinah', kel: 'budaya', b: 'Nur', tema: 'islami', cover: 3, seksi: 2, orn: 7, font: 9, pembuka: 'lentera', ambien: 'bintang', foil: true, gerak: 'pudar',
      deskripsi: 'Lentera kaca berayun di atas bingkai mihrab, masjid, bulan sabit, dan mawar putih.', cocok: ['pernikahan', 'aqiqah', 'khitanan', 'syukuran', 'halalbihalal', 'bukber', 'tahlilan'],
      varian: [
        { nama: 'Hijau Emas', a: 'Nur Hijau', tag: 'hijau', c: { bg: '#F2F7F3', sf: '#FFFFFF', pr: '#0B5D3B', ac: '#C9A54C', ink: '#0D2418', mut: '#4A6355', onpr: '#FFFFFF' } },
        { nama: 'Navy Emas', a: 'Nur Navy', tag: 'biru', c: { bg: '#0D1A33', sf: '#142444', pr: '#E3C06B', ac: '#4F86C6', ink: '#F3EFE3', mut: '#B9C2D3', onpr: '#0D1A33' } },
        { nama: 'Gading', a: 'Nur Gading', tag: 'emas', c: { bg: '#FBF8F1', sf: '#FFFFFF', pr: '#6B4F1D', ac: '#CDB27A', ink: '#2A2113', mut: '#66583F', onpr: '#FFFFFF' } }] },
    { id: 10, nama: 'Bintang Natal', kel: 'hias', b: 'Noel', tema: 'klasik', agama: 'kristiani', cover: 2, seksi: 2, orn: 4, font: 1, pembuka: 'salju', ambien: 'salju', foil: true, gerak: 'pudar',
      deskripsi: 'Masuk ke bola salju menuju desa bersalju, karangan cemara, kastuba, dan bola hias.', cocok: ['natal', 'pemberkatan', 'baptisan', 'komuni', 'pernikahan'],
      varian: [
        { nama: 'Malam Biru', a: 'Noel Biru', tag: 'biru', c: { bg: '#0C1A35', sf: '#13254A', pr: '#F2D27A', ac: '#7FA7E0', ink: '#F1F4FA', mut: '#B7C3DA', onpr: '#0C1A35' } },
        { nama: 'Merah Hijau', a: 'Noel Merah', tag: 'merah', c: { bg: '#FBF4EF', sf: '#FFFFFF', pr: '#9B1C24', ac: '#2F6B45', ink: '#2A1212', mut: '#6A4A45', onpr: '#FFFFFF' } },
        { nama: 'Putih Emas', a: 'Noel Emas', tag: 'emas', c: { bg: '#FAF8F3', sf: '#FFFFFF', pr: '#765710', ac: '#D7BE7C', ink: '#2A2112', mut: '#665A41', onpr: '#FFFFFF' } }] },
    { id: 11, nama: 'Neon Night', kel: 'hias', b: 'Neon', tema: 'modern', cover: 8, seksi: 2, orn: 18, font: 8, pembuka: 'neon', ambien: 'konfeti', foil: false, gerak: 'zoom', story: true,
      deskripsi: 'Papan neon menyala di atas kota malam, bola disko berputar di antara bunga tropis menyala.', cocok: ['ultah', 'reuni', 'perpisahan', 'peresmian', 'wisuda', 'olahraga'],
      varian: [
        { nama: 'Neon Biru', a: 'Neon Biru', tag: 'biru', c: { bg: '#070B1A', sf: '#10172E', pr: '#39C5FF', ac: '#FF3DAE', ink: '#EEF3FF', mut: '#A6B3D6', onpr: '#070B1A' } },
        { nama: 'Neon Pink', a: 'Neon Pink', tag: 'pink', c: { bg: '#12061A', sf: '#1E0C2B', pr: '#FF4FB8', ac: '#7C5CFF', ink: '#FBEFFF', mut: '#CDB2DD', onpr: '#12061A' } },
        { nama: 'Neon Lime', a: 'Neon Lime', tag: 'hijau', c: { bg: '#0A0F0A', sf: '#141C14', pr: '#B8FF3D', ac: '#2BD9FE', ink: '#F1F8EC', mut: '#AFC2A8', onpr: '#0A0F0A' } }] },
    { id: 12, nama: 'Pastel Playground', kel: 'karakter', b: 'Playground', tema: 'anak', cover: 2, seksi: 6, orn: 15, font: 4, pembuka: 'balon', ambien: 'konfeti', foil: false, gerak: 'zoom',
      deskripsi: 'Balon membawa tirai ke langit, lalu gajah, beruang, dan kelinci melambai di bawah pelangi.', cocok: ['ultah', 'aqiqah', 'tedaksiten', 'khitanan', 'baptisan', 'tigabulanan'],
      varian: [
        { nama: 'Pastel Biru', a: 'Playground Biru', tag: 'biru', c: { bg: '#EEF6FF', sf: '#FFFFFF', pr: '#2C5BB8', ac: '#FFC6D9', ink: '#142346', mut: '#4A5A7E', onpr: '#FFFFFF' } },
        { nama: 'Pastel Pink', a: 'Playground Pink', tag: 'pink', c: { bg: '#FFF1F6', sf: '#FFFFFF', pr: '#B4296A', ac: '#A9E5D6', ink: '#3A1428', mut: '#78506A', onpr: '#FFFFFF' } },
        { nama: 'Pastel Mint', a: 'Playground Mint', tag: 'tosca', c: { bg: '#EDFBF5', sf: '#FFFFFF', pr: '#0E6B56', ac: '#FFD27A', ink: '#0B2C24', mut: '#47695F', onpr: '#FFFFFF' } }] }/*P30*/,
    { id: 13, nama: 'Taman Mawar', kel: 'bunga', b: 'Mawar', tema: 'bunga', cover: 3, seksi: 2, orn: 13, font: 12, pembuka: 'taman', ambien: 'kelopak', foil: false, gerak: 'pudar',
      deskripsi: 'Buket mawar tersibak ke empat penjuru, kelopaknya menari menyambut tamu.', cocok: ['pernikahan', 'pertunangan', 'ultah', 'tujuhbulanan', 'syukuran'],
      varian: [
        { nama: 'Blush', a: 'Mawar Blush', tag: 'pink', c: { bg: '#FFF3F4', sf: '#FFFFFF', pr: '#A3324F', ac: '#E9A3B4', ink: '#3B1622', mut: '#74505B', onpr: '#FFFFFF' } },
        { nama: 'Merah Cinta', a: 'Mawar Merah', tag: 'merah', c: { bg: '#FFF4F1', sf: '#FFFFFF', pr: '#9A1B2E', ac: '#F0A09A', ink: '#3A1216', mut: '#734A4C', onpr: '#FFFFFF' } },
        { nama: 'Peach Karamel', a: 'Mawar Peach', tag: 'oranye', c: { bg: '#FFF7EF', sf: '#FFFFFF', pr: '#8F4720', ac: '#F2B78A', ink: '#3B2113', mut: '#6F5443', onpr: '#FFFFFF' } }] },
    { id: 14, nama: 'Sakura Haru', kel: 'bunga', b: 'Sakura', tema: 'bunga', cover: 3, seksi: 2, orn: 13, font: 2, pembuka: 'bulan', ambien: 'kelopak', foil: false, gerak: 'pudar',
      deskripsi: 'Gerbang bulan terbuka di antara dahan sakura dan lampion merah muda.', cocok: ['pernikahan', 'pertunangan', 'ultah', 'wisuda', 'reuni'],
      varian: [
        { nama: 'Pink Pagi', a: 'Sakura Pink', tag: 'pink', c: { bg: '#FFF4F8', sf: '#FFFFFF', pr: '#A63A66', ac: '#F4B2CB', ink: '#3E1830', mut: '#75506A', onpr: '#FFFFFF' } },
        { nama: 'Malam Sakura', a: 'Sakura Malam', tag: 'ungu', c: { bg: '#14142E', sf: '#1E1E42', pr: '#FFC4DA', ac: '#8E7CC9', ink: '#F7F0FA', mut: '#C9BEDC', onpr: '#2A1430' } },
        { nama: 'Lilac Senja', a: 'Sakura Lilac', tag: 'ungu', c: { bg: '#F9F4FE', sf: '#FFFFFF', pr: '#6B3F94', ac: '#D3B4EE', ink: '#2A1A3E', mut: '#62507A', onpr: '#FFFFFF' } }] },
    { id: 15, nama: 'Ladang Tulip', kel: 'bunga', b: 'Tulip', tema: 'bunga', cover: 3, seksi: 2, orn: 13, font: 18, pembuka: 'barisan', ambien: 'kelopak', foil: false, gerak: 'pudar',
      deskripsi: 'Barisan tulip warna-warni membuka jalan menuju kincir angin.', cocok: ['pernikahan', 'pertunangan', 'ultah', 'aqiqah', 'syukuran'],
      varian: [
        { nama: 'Pelangi', a: 'Tulip Pelangi', tag: 'merah', c: { bg: '#FFF8F2', sf: '#FFFFFF', pr: '#B02F52', ac: '#F7B45C', ink: '#38182A', mut: '#6E5260', onpr: '#FFFFFF' } },
        { nama: 'Ungu Pastel', a: 'Tulip Ungu', tag: 'ungu', c: { bg: '#F8F6FF', sf: '#FFFFFF', pr: '#6A3E9C', ac: '#F3AFCF', ink: '#28193E', mut: '#5E5078', onpr: '#FFFFFF' } },
        { nama: 'Jingga Madu', a: 'Tulip Jingga', tag: 'oranye', c: { bg: '#FFFBF0', sf: '#FFFFFF', pr: '#A24412', ac: '#F7C24C', ink: '#3A1F0E', mut: '#6E5438', onpr: '#FFFFFF' } }] },
    { id: 16, nama: 'Peony Pastel', kel: 'bunga', b: 'Peony', tema: 'bunga', cover: 3, seksi: 2, orn: 13, font: 14, pembuka: 'pita', ambien: 'kelopak', foil: false, gerak: 'pudar',
      deskripsi: 'Pita satin terurai, buket peony lembut muncul di baliknya.', cocok: ['pernikahan', 'pertunangan', 'tujuhbulanan', 'ultah', 'aqiqah'],
      varian: [
        { nama: 'Pink Mint', a: 'Peony Pink', tag: 'pink', c: { bg: '#FFF5F7', sf: '#FFFFFF', pr: '#A8375F', ac: '#A9DCC8', ink: '#3C1826', mut: '#735060', onpr: '#FFFFFF' } },
        { nama: 'Koral Lilac', a: 'Peony Koral', tag: 'oranye', c: { bg: '#FFF7F4', sf: '#FFFFFF', pr: '#9C3F44', ac: '#D9BDF2', ink: '#3A191C', mut: '#71524F', onpr: '#FFFFFF' } },
        { nama: 'Burgundy Blush', a: 'Peony Burgundy', tag: 'merah', c: { bg: '#FFF6F5', sf: '#FFFFFF', pr: '#7A1E3E', ac: '#E9A9B6', ink: '#34101E', mut: '#6E4A56', onpr: '#FFFFFF' } }] },
    { id: 17, nama: 'Pita & Mutiara', kel: 'hias', b: 'Coquette', tema: 'bunga', cover: 3, seksi: 2, orn: 13, font: 10, pembuka: 'pita', ambien: 'hati', foil: false, gerak: 'pudar',
      deskripsi: 'Pita, renda, dan untaian mutiara dalam bingkai hati yang manis.', cocok: ['ultah', 'pernikahan', 'pertunangan', 'aqiqah', 'reuni'],
      varian: [
        { nama: 'Pink Susu', a: 'Coquette Pink', tag: 'pink', c: { bg: '#FFF5F8', sf: '#FFFFFF', pr: '#B23A68', ac: '#F7B6CD', ink: '#40182B', mut: '#785264', onpr: '#FFFFFF' } },
        { nama: 'Biru Bayi', a: 'Coquette Biru', tag: 'biru', c: { bg: '#F5F9FF', sf: '#FFFFFF', pr: '#33609E', ac: '#B4D3F7', ink: '#15263F', mut: '#4F627E', onpr: '#FFFFFF' } },
        { nama: 'Merah Ceri', a: 'Coquette Merah', tag: 'merah', c: { bg: '#FFF8F6', sf: '#FFFFFF', pr: '#A81C34', ac: '#F9B4BC', ink: '#3C1016', mut: '#754A4E', onpr: '#FFFFFF' } }] },
    { id: 18, nama: 'Kebun Kelinci', kel: 'karakter', b: 'Kelinci', tema: 'anak', cover: 2, seksi: 2, orn: 15, font: 4, pembuka: 'tirai', ambien: 'kelopak', foil: false, gerak: 'pudar',
      deskripsi: 'Tirai panggung terbuka, sepasang kelinci melambai dari kebun stroberi.', cocok: ['ultah', 'aqiqah', 'pernikahan', 'tedaksiten', 'tujuhbulanan'],
      varian: [
        { nama: 'Stroberi', a: 'Kelinci Stroberi', tag: 'merah', c: { bg: '#FFF7F7', sf: '#FFFFFF', pr: '#B12F55', ac: '#A9D596', ink: '#3D1625', mut: '#75505C', onpr: '#FFFFFF' } },
        { nama: 'Lemon', a: 'Kelinci Lemon', tag: 'kuning', c: { bg: '#FFFCEB', sf: '#FFFFFF', pr: '#7A5406', ac: '#F7CF4A', ink: '#33260A', mut: '#665431', onpr: '#FFFFFF' } },
        { nama: 'Sage', a: 'Kelinci Sage', tag: 'hijau', c: { bg: '#F7FAF3', sf: '#FFFFFF', pr: '#3F6B4A', ac: '#F4BFA6', ink: '#1B2C20', mut: '#51645A', onpr: '#FFFFFF' } }] },
    { id: 19, nama: 'Kucing Bulan', kel: 'karakter', b: 'Kucing', tema: 'anak', cover: 2, seksi: 2, orn: 15, font: 18, pembuka: 'awan', ambien: 'bintang', foil: false, gerak: 'pudar',
      deskripsi: 'Menembus awan menuju dua kucing yang duduk di bulan sabit.', cocok: ['ultah', 'aqiqah', 'pernikahan', 'tigabulanan', 'reuni'],
      varian: [
        { nama: 'Malam Lavender', a: 'Kucing Malam', tag: 'ungu', c: { bg: '#1B1740', sf: '#272255', pr: '#FFD98A', ac: '#8F7FE0', ink: '#F5F0FF', mut: '#C9C1EA', onpr: '#2A1F4A' } },
        { nama: 'Biru Langit', a: 'Kucing Biru', tag: 'biru', c: { bg: '#F3F9FF', sf: '#FFFFFF', pr: '#2B5AA8', ac: '#F9B8D0', ink: '#142441', mut: '#4B5E7E', onpr: '#FFFFFF' } },
        { nama: 'Krem Susu', a: 'Kucing Krem', tag: 'coklat', c: { bg: '#FFF9F1', sf: '#FFFFFF', pr: '#8A4B2E', ac: '#F7C59B', ink: '#382116', mut: '#6E5547', onpr: '#FFFFFF' } }] },
    { id: 20, nama: 'Beruang Madu', kel: 'karakter', b: 'Beruang', tema: 'anak', cover: 2, seksi: 2, orn: 15, font: 4, pembuka: 'sarang', ambien: 'kelopak', foil: false, gerak: 'pudar',
      deskripsi: 'Sarang madu terbuka satu per satu, lebah kecil menuntun ke keluarga beruang.', cocok: ['aqiqah', 'ultah', 'tedaksiten', 'khitanan', 'pernikahan'],
      varian: [
        { nama: 'Madu', a: 'Beruang Madu', tag: 'kuning', c: { bg: '#FFFBEE', sf: '#FFFFFF', pr: '#8A4B08', ac: '#F9C846', ink: '#37230C', mut: '#6B5436', onpr: '#FFFFFF' } },
        { nama: 'Blueberry', a: 'Beruang Blueberry', tag: 'biru', c: { bg: '#F6F9FF', sf: '#FFFFFF', pr: '#34509E', ac: '#FFCF6B', ink: '#17223F', mut: '#505F80', onpr: '#FFFFFF' } },
        { nama: 'Persik', a: 'Beruang Persik', tag: 'oranye', c: { bg: '#FFF8F3', sf: '#FFFFFF', pr: '#A8412F', ac: '#FFC879', ink: '#3B1B14', mut: '#73534A', onpr: '#FFFFFF' } }] },
    { id: 21, nama: 'Merak Nusantara', kel: 'budaya', b: 'Merak', tema: 'nusantara', cover: 7, seksi: 2, orn: 9, font: 7, pembuka: 'merak', ambien: 'bulu', foil: false, gerak: 'pudar',
      deskripsi: 'Merak membuka ekornya lebar-lebar di atas motif mega mendung.', cocok: ['pernikahan', 'pertunangan', 'tujuhbulanan', 'syukuran', 'peresmian'],
      varian: [
        { nama: 'Zamrud', a: 'Merak Zamrud', tag: 'hijau', c: { bg: '#06302E', sf: '#0C403C', pr: '#F2C96B', ac: '#2FA08E', ink: '#F2F7EE', mut: '#B9D6CB', onpr: '#06302E' } },
        { nama: 'Ungu Ratu', a: 'Merak Ungu', tag: 'ungu', c: { bg: '#F9F5FF', sf: '#FFFFFF', pr: '#5A2C8A', ac: '#E9B84C', ink: '#25143A', mut: '#5B4C76', onpr: '#FFFFFF' } },
        { nama: 'Marun Emas', a: 'Merak Marun', tag: 'merah', c: { bg: '#FFF7F2', sf: '#FFFFFF', pr: '#8A1F3A', ac: '#E9B04A', ink: '#341018', mut: '#6E4A4C', onpr: '#FFFFFF' } }] },
    { id: 22, nama: 'Langit Dongeng', kel: 'karakter', b: 'Dongeng', tema: 'anak', cover: 2, seksi: 2, orn: 15, font: 18, pembuka: 'awan', ambien: 'bintang', foil: false, gerak: 'pudar',
      deskripsi: 'Istana di atas awan, pelangi, dan balon udara seperti buku cerita.', cocok: ['ultah', 'aqiqah', 'baptisan', 'tedaksiten', 'pernikahan'],
      varian: [
        { nama: 'Permen Kapas', a: 'Dongeng Permen', tag: 'pink', c: { bg: '#FFF6FB', sf: '#FFFFFF', pr: '#9A3A86', ac: '#B9D2FF', ink: '#381632', mut: '#6F5070', onpr: '#FFFFFF' } },
        { nama: 'Mint Vanila', a: 'Dongeng Mint', tag: 'tosca', c: { bg: '#F4FCF8', sf: '#FFFFFF', pr: '#1F6B5C', ac: '#FFDC90', ink: '#10302A', mut: '#4B685F', onpr: '#FFFFFF' } },
        { nama: 'Malam Ajaib', a: 'Dongeng Malam', tag: 'ungu', c: { bg: '#241546', sf: '#33205F', pr: '#FFD1EC', ac: '#9A7BE6', ink: '#FBF3FF', mut: '#D3C3EC', onpr: '#331247' } }] },
    { id: 23, nama: 'Telaga Teratai', kel: 'bunga', b: 'Teratai', tema: 'bunga', cover: 3, seksi: 2, orn: 13, font: 17, pembuka: 'riak', ambien: 'kelopak', foil: false, gerak: 'pudar',
      deskripsi: 'Riak air melebar, teratai mekar, dan ikan koi berenang di bawahnya.', cocok: ['pernikahan', 'pertunangan', 'syukuran', 'tujuhbulanan'],
      varian: [
        { nama: 'Tosca Pagi', a: 'Teratai Tosca', tag: 'tosca', c: { bg: '#F2FBF9', sf: '#FFFFFF', pr: '#0F5F66', ac: '#F3A9C6', ink: '#0D2C30', mut: '#48666A', onpr: '#FFFFFF' } },
        { nama: 'Merah Muda', a: 'Teratai Merah', tag: 'pink', c: { bg: '#FFF6F9', sf: '#FFFFFF', pr: '#9A2F5E', ac: '#8FD3C2', ink: '#38142A', mut: '#71505F', onpr: '#FFFFFF' } },
        { nama: 'Malam Zamrud', a: 'Teratai Malam', tag: 'hijau', c: { bg: '#08262B', sf: '#0E363C', pr: '#FFD0DF', ac: '#3FA79A', ink: '#EFF9F7', mut: '#B5D4D0', onpr: '#0A2A30' } }] },
    { id: 24, nama: 'Andalusia', kel: 'budaya', b: 'Andalusia', tema: 'islami', cover: 3, seksi: 2, orn: 7, font: 9, pembuka: 'pintu', ambien: 'kelopak', foil: false, gerak: 'pudar',
      deskripsi: 'Pintu istana bermozaik terbuka, lampu kaca warna-warni berayun pelan.', cocok: ['pernikahan', 'aqiqah', 'khitanan', 'halalbihalal', 'bukber', 'syukuran'],
      varian: [
        { nama: 'Zamrud', a: 'Andalusia Zamrud', tag: 'hijau', c: { bg: '#F3FAF6', sf: '#FFFFFF', pr: '#0B5A48', ac: '#EDB84A', ink: '#0C2A22', mut: '#47645A', onpr: '#FFFFFF' } },
        { nama: 'Safir', a: 'Andalusia Safir', tag: 'biru', c: { bg: '#F5F8FF', sf: '#FFFFFF', pr: '#1D3F8A', ac: '#F0BE52', ink: '#101F40', mut: '#4A5A7A', onpr: '#FFFFFF' } },
        { nama: 'Delima', a: 'Andalusia Delima', tag: 'merah', c: { bg: '#FFF7F2', sf: '#FFFFFF', pr: '#8E1F33', ac: '#EFB04A', ink: '#361015', mut: '#704B4A', onpr: '#FFFFFF' } }] }/*/P30*/
  ],
  // Seri Konsep: undangan bercerita lewat benda sehari-hari (kode KON-xx-Vy), gambar & nama orisinal/*P28*/
  kadoSpesial: [
    {"id":1,"nama":"Kotak Musik","b":"Kotak Musik","kunci":"kotakmusik","font":17,"efek":"bintang","hint":"Putar engkolnya sampai penuh","deskripsi":"Engkol diputar, tutup terbuka, lalu kelinci dan beruang kecil berdansa diiringi nada kotak musik.","cocok":["anniversary","ultah","umum"],"varian":[{"nama":"Pink Peoni","a":"Peoni","tag":"pink","c":{"bg":"#FFF2F6","sf":"#FFFFFF","pr":"#AA3466","ac":"#D99A3C","ink":"#411B30","mut":"#7D606E","onpr":"#FFFFFF"},"i":["#AA3466","#D99A3C","#F4D8BE","#7C8F5C","#9BA77E"],"k":["#AA3466","#D99A3C"],"n":["#EF7DA6","#F3C06C","#FFDCE8"]},{"nama":"Emas Madu","a":"Madu","tag":"emas","c":{"bg":"#FFF8E8","sf":"#FFFFFF","pr":"#86561A","ac":"#C9503A","ink":"#3A2814","mut":"#736655","onpr":"#FFFFFF"},"i":["#86561A","#C9503A","#EFC6B4","#7C8F5C","#9BA77E"],"k":["#86561A","#C9503A"],"n":["#E7AE45","#E5745C","#FBE7BD"]},{"nama":"Ungu Mimpi","a":"Mimpi","tag":"ungu","c":{"bg":"#F7F2FF","sf":"#FFFFFF","pr":"#6340A8","ac":"#EE8FB4","ink":"#2D1F4C","mut":"#6D6384","onpr":"#FFFFFF"},"i":["#6340A8","#EE8FB4","#F4D4E8","#7C8F5C","#9BA77E"],"k":["#6340A8","#EE8FB4"],"n":["#9874E0","#F7A8C6","#E7DBFB"]}]},
    {"id":2,"nama":"Mesin Capit","b":"Mesin Capit","kunci":"capit","font":4,"efek":"confetti","hint":"Geser ke bola hadiah, lalu tekan Capit","deskripsi":"Penerima menggerakkan capit sendiri untuk mengambil bola hadiah.","cocok":["ultah","umum","juara"],"varian":[{"nama":"Biru Langit","a":"Langit","tag":"biru","c":{"bg":"#EEF7FF","sf":"#FFFFFF","pr":"#1F5AA6","ac":"#F2A33C","ink":"#17304E","mut":"#586B7F","onpr":"#FFFFFF"},"i":["#1F5AA6","#F2A33C","#EFDEC4","#7C8F5C","#9BA77E"],"k":["#1F5AA6","#F2A33C"],"n":["#4C94E8","#FFC26A","#D3E8FC"]},{"nama":"Merah Beri","a":"Beri","tag":"merah","c":{"bg":"#FFF3F1","sf":"#FFFFFF","pr":"#B02A3A","ac":"#E9A23B","ink":"#421A1C","mut":"#7D6060","onpr":"#FFFFFF"},"i":["#B02A3A","#E9A23B","#F8DBBA","#7C8F5C","#9BA77E"],"k":["#B02A3A","#E9A23B"],"n":["#D9485A","#F6B35C","#FFDCD6"]},{"nama":"Ungu Mimpi","a":"Mimpi","tag":"ungu","c":{"bg":"#F7F2FF","sf":"#FFFFFF","pr":"#6340A8","ac":"#EE8FB4","ink":"#2D1F4C","mut":"#6D6384","onpr":"#FFFFFF"},"i":["#6340A8","#EE8FB4","#F4D4E8","#7C8F5C","#9BA77E"],"k":["#6340A8","#EE8FB4"],"n":["#9874E0","#F7A8C6","#E7DBFB"]}]},
    {"id":3,"nama":"Bola Salju","b":"Bola Salju","kunci":"bolasalju","font":6,"efek":"bintang","hint":"Kocok atau ketuk bola kaca 3 kali","deskripsi":"Bola kaca dikocok sampai salju berputar, lalu pesannya muncul dari dalam.","cocok":["anniversary","umum","ultah"],"varian":[{"nama":"Biru Langit","a":"Langit","tag":"biru","c":{"bg":"#EEF7FF","sf":"#FFFFFF","pr":"#1F5AA6","ac":"#F2A33C","ink":"#17304E","mut":"#586B7F","onpr":"#FFFFFF"},"i":["#1F5AA6","#F2A33C","#EFDEC4","#7C8F5C","#9BA77E"],"k":["#1F5AA6","#F2A33C"],"n":["#4C94E8","#FFC26A","#D3E8FC"]},{"nama":"Hijau Mint","a":"Mint","tag":"hijau","c":{"bg":"#F0FAF4","sf":"#FFFFFF","pr":"#226B4B","ac":"#EE8F4A","ink":"#19352A","mut":"#5A6E66","onpr":"#FFFFFF"},"i":["#226B4B","#EE8F4A","#EFDAC1","#7C8F5C","#9BA77E"],"k":["#226B4B","#EE8F4A"],"n":["#52B788","#FFB47A","#D3F0E0"]},{"nama":"Malam Biru","a":"Malam","tag":"biru","c":{"bg":"#0F1A38","sf":"#252F4A","pr":"#FFD071","ac":"#7FC4FF","ink":"#F1F5FF","mut":"#A4ABBB","onpr":"#17130F"},"i":["#FFD071","#7FC4FF","#314D74","#7C8F5C","#9BA77E"],"k":["#FFD071","#7FC4FF"],"n":["#28407F","#FFD071","#7FC4FF"]}]},
    {"id":4,"nama":"Toples Bintang","b":"Toples","kunci":"toples","font":10,"efek":"bintang","hint":"Ketuk 5 bintang untuk membaca harapan","deskripsi":"Setiap bintang yang keluar dari toples membawa satu harapan pendek.","cocok":["anniversary","ultah","wisuda","umum"],"varian":[{"nama":"Malam Biru","a":"Malam","tag":"biru","c":{"bg":"#0F1A38","sf":"#252F4A","pr":"#FFD071","ac":"#7FC4FF","ink":"#F1F5FF","mut":"#A4ABBB","onpr":"#17130F"},"i":["#FFD071","#7FC4FF","#314D74","#7C8F5C","#9BA77E"],"k":["#FFD071","#7FC4FF"],"n":["#28407F","#FFD071","#7FC4FF"]},{"nama":"Ungu Mimpi","a":"Mimpi","tag":"ungu","c":{"bg":"#F7F2FF","sf":"#FFFFFF","pr":"#6340A8","ac":"#EE8FB4","ink":"#2D1F4C","mut":"#6D6384","onpr":"#FFFFFF"},"i":["#6340A8","#EE8FB4","#F4D4E8","#7C8F5C","#9BA77E"],"k":["#6340A8","#EE8FB4"],"n":["#9874E0","#F7A8C6","#E7DBFB"]},{"nama":"Emas Madu","a":"Madu","tag":"emas","c":{"bg":"#FFF8E8","sf":"#FFFFFF","pr":"#86561A","ac":"#C9503A","ink":"#3A2814","mut":"#736655","onpr":"#FFFFFF"},"i":["#86561A","#C9503A","#EFC6B4","#7C8F5C","#9BA77E"],"k":["#86561A","#C9503A"],"n":["#E7AE45","#E5745C","#FBE7BD"]}]},
    {"id":5,"nama":"Kue Tiup Lilin","b":"Kue Lilin","kunci":"kue","font":4,"efek":"confetti","hint":"Tiup ke mikrofon atau ketuk setiap lilin","deskripsi":"Lilin bisa benar-benar ditiup lewat mikrofon HP, atau diketuk satu per satu.","cocok":["ultah","umum"],"varian":[{"nama":"Pink Peoni","a":"Peoni","tag":"pink","c":{"bg":"#FFF2F6","sf":"#FFFFFF","pr":"#AA3466","ac":"#D99A3C","ink":"#411B30","mut":"#7D606E","onpr":"#FFFFFF"},"i":["#AA3466","#D99A3C","#F4D8BE","#7C8F5C","#9BA77E"],"k":["#AA3466","#D99A3C"],"n":["#EF7DA6","#F3C06C","#FFDCE8"]},{"nama":"Biru Langit","a":"Langit","tag":"biru","c":{"bg":"#EEF7FF","sf":"#FFFFFF","pr":"#1F5AA6","ac":"#F2A33C","ink":"#17304E","mut":"#586B7F","onpr":"#FFFFFF"},"i":["#1F5AA6","#F2A33C","#EFDEC4","#7C8F5C","#9BA77E"],"k":["#1F5AA6","#F2A33C"],"n":["#4C94E8","#FFC26A","#D3E8FC"]},{"nama":"Emas Madu","a":"Madu","tag":"emas","c":{"bg":"#FFF8E8","sf":"#FFFFFF","pr":"#86561A","ac":"#C9503A","ink":"#3A2814","mut":"#736655","onpr":"#FFFFFF"},"i":["#86561A","#C9503A","#EFC6B4","#7C8F5C","#9BA77E"],"k":["#86561A","#C9503A"],"n":["#E7AE45","#E5745C","#FBE7BD"]}]},
    {"id":6,"nama":"Roket Kejutan","b":"Roket","kunci":"roket","font":4,"efek":"kembangapi","hint":"Tahan tombol untuk mengisi bahan bakar","deskripsi":"Tahan tombol sampai penuh, hitung mundur, lalu roket meledak menjadi kembang api.","cocok":["ultah","wisuda","juara","umum"],"varian":[{"nama":"Malam Biru","a":"Malam","tag":"biru","c":{"bg":"#0F1A38","sf":"#252F4A","pr":"#FFD071","ac":"#7FC4FF","ink":"#F1F5FF","mut":"#A4ABBB","onpr":"#17130F"},"i":["#FFD071","#7FC4FF","#314D74","#7C8F5C","#9BA77E"],"k":["#FFD071","#7FC4FF"],"n":["#28407F","#FFD071","#7FC4FF"]},{"nama":"Merah Beri","a":"Beri","tag":"merah","c":{"bg":"#FFF3F1","sf":"#FFFFFF","pr":"#B02A3A","ac":"#E9A23B","ink":"#421A1C","mut":"#7D6060","onpr":"#FFFFFF"},"i":["#B02A3A","#E9A23B","#F8DBBA","#7C8F5C","#9BA77E"],"k":["#B02A3A","#E9A23B"],"n":["#D9485A","#F6B35C","#FFDCD6"]},{"nama":"Tosca Laut","a":"Laut","tag":"tosca","c":{"bg":"#EDFAF8","sf":"#FFFFFF","pr":"#0F6B66","ac":"#FF8E6B","ink":"#123835","mut":"#55706D","onpr":"#FFFFFF"},"i":["#0F6B66","#FF8E6B","#F2DACE","#7C8F5C","#9BA77E"],"k":["#0F6B66","#FF8E6B"],"n":["#36B5AC","#FFA98C","#CDF0EC"]}]},
    {"id":7,"nama":"Buket Mekar","b":"Buket","kunci":"buket","font":2,"efek":"kelopak","hint":"Ketuk kuncupnya satu per satu","deskripsi":"Lima kuncup mekar satu per satu menjadi buket untuk orang tersayang.","cocok":["anniversary","wisuda","ultah","umum"],"varian":[{"nama":"Pink Peoni","a":"Peoni","tag":"pink","c":{"bg":"#FFF2F6","sf":"#FFFFFF","pr":"#AA3466","ac":"#D99A3C","ink":"#411B30","mut":"#7D606E","onpr":"#FFFFFF"},"i":["#AA3466","#D99A3C","#F4D8BE","#7C8F5C","#9BA77E"],"k":["#AA3466","#D99A3C"],"n":["#EF7DA6","#F3C06C","#FFDCE8"]},{"nama":"Hijau Mint","a":"Mint","tag":"hijau","c":{"bg":"#F0FAF4","sf":"#FFFFFF","pr":"#226B4B","ac":"#EE8F4A","ink":"#19352A","mut":"#5A6E66","onpr":"#FFFFFF"},"i":["#226B4B","#EE8F4A","#EFDAC1","#7C8F5C","#9BA77E"],"k":["#226B4B","#EE8F4A"],"n":["#52B788","#FFB47A","#D3F0E0"]},{"nama":"Merah Beri","a":"Beri","tag":"merah","c":{"bg":"#FFF3F1","sf":"#FFFFFF","pr":"#B02A3A","ac":"#E9A23B","ink":"#421A1C","mut":"#7D6060","onpr":"#FFFFFF"},"i":["#B02A3A","#E9A23B","#F8DBBA","#7C8F5C","#9BA77E"],"k":["#B02A3A","#E9A23B"],"n":["#D9485A","#F6B35C","#FFDCD6"]}]},
    {"id":8,"nama":"Peta Harta Karun","b":"Peta Harta","kunci":"harta","font":16,"efek":"bintang","hint":"Gali tanda X sampai peti ditemukan","deskripsi":"Penerima mengikuti peta dan menggali sampai peti harta terbuka.","cocok":["ultah","lebaran","umum"],"varian":[{"nama":"Emas Madu","a":"Madu","tag":"emas","c":{"bg":"#FFF8E8","sf":"#FFFFFF","pr":"#86561A","ac":"#C9503A","ink":"#3A2814","mut":"#736655","onpr":"#FFFFFF"},"i":["#86561A","#C9503A","#EFC6B4","#7C8F5C","#9BA77E"],"k":["#86561A","#C9503A"],"n":["#E7AE45","#E5745C","#FBE7BD"]},{"nama":"Hijau Mint","a":"Mint","tag":"hijau","c":{"bg":"#F0FAF4","sf":"#FFFFFF","pr":"#226B4B","ac":"#EE8F4A","ink":"#19352A","mut":"#5A6E66","onpr":"#FFFFFF"},"i":["#226B4B","#EE8F4A","#EFDAC1","#7C8F5C","#9BA77E"],"k":["#226B4B","#EE8F4A"],"n":["#52B788","#FFB47A","#D3F0E0"]},{"nama":"Tosca Laut","a":"Laut","tag":"tosca","c":{"bg":"#EDFAF8","sf":"#FFFFFF","pr":"#0F6B66","ac":"#FF8E6B","ink":"#123835","mut":"#55706D","onpr":"#FFFFFF"},"i":["#0F6B66","#FF8E6B","#F2DACE","#7C8F5C","#9BA77E"],"k":["#0F6B66","#FF8E6B"],"n":["#36B5AC","#FFA98C","#CDF0EC"]}]},
    {"id":9,"nama":"Mesin Kapsul","b":"Kapsul","kunci":"kapsul","font":4,"efek":"confetti","hint":"Putar kenopnya","deskripsi":"Kenop diputar, kapsul warna-warni menggelinding keluar, lalu terbelah.","cocok":["ultah","lebaran","juara","umum"],"varian":[{"nama":"Merah Beri","a":"Beri","tag":"merah","c":{"bg":"#FFF3F1","sf":"#FFFFFF","pr":"#B02A3A","ac":"#E9A23B","ink":"#421A1C","mut":"#7D6060","onpr":"#FFFFFF"},"i":["#B02A3A","#E9A23B","#F8DBBA","#7C8F5C","#9BA77E"],"k":["#B02A3A","#E9A23B"],"n":["#D9485A","#F6B35C","#FFDCD6"]},{"nama":"Tosca Laut","a":"Laut","tag":"tosca","c":{"bg":"#EDFAF8","sf":"#FFFFFF","pr":"#0F6B66","ac":"#FF8E6B","ink":"#123835","mut":"#55706D","onpr":"#FFFFFF"},"i":["#0F6B66","#FF8E6B","#F2DACE","#7C8F5C","#9BA77E"],"k":["#0F6B66","#FF8E6B"],"n":["#36B5AC","#FFA98C","#CDF0EC"]},{"nama":"Ungu Mimpi","a":"Mimpi","tag":"ungu","c":{"bg":"#F7F2FF","sf":"#FFFFFF","pr":"#6340A8","ac":"#EE8FB4","ink":"#2D1F4C","mut":"#6D6384","onpr":"#FFFFFF"},"i":["#6340A8","#EE8FB4","#F4D4E8","#7C8F5C","#9BA77E"],"k":["#6340A8","#EE8FB4"],"n":["#9874E0","#F7A8C6","#E7DBFB"]}]},
    {"id":10,"nama":"Kotak Berlapis","b":"Kotak Lapis","kunci":"lapis","font":5,"efek":"hati","hint":"Buka kotaknya. Di dalamnya masih ada kotak…","deskripsi":"Tiga kotak di dalam kotak. Setiap lapis menampilkan satu kalimat sebelum hadiah aslinya.","cocok":["anniversary","ultah","lebaran","umum"],"varian":[{"nama":"Merah Beri","a":"Beri","tag":"merah","c":{"bg":"#FFF3F1","sf":"#FFFFFF","pr":"#B02A3A","ac":"#E9A23B","ink":"#421A1C","mut":"#7D6060","onpr":"#FFFFFF"},"i":["#B02A3A","#E9A23B","#F8DBBA","#7C8F5C","#9BA77E"],"k":["#B02A3A","#E9A23B"],"n":["#D9485A","#F6B35C","#FFDCD6"]},{"nama":"Hitam Emas","a":"Noir","tag":"hitam","c":{"bg":"#171412","sf":"#2C2927","pr":"#EBC26B","ac":"#C85F4A","ink":"#FBF5EA","mut":"#ADA8A1","onpr":"#17130F"},"i":["#EBC26B","#C85F4A","#4C2A23","#7C8F5C","#9BA77E"],"k":["#EBC26B","#C85F4A"],"n":["#3A322B","#EBC26B","#C85F4A"]},{"nama":"Biru Langit","a":"Langit","tag":"biru","c":{"bg":"#EEF7FF","sf":"#FFFFFF","pr":"#1F5AA6","ac":"#F2A33C","ink":"#17304E","mut":"#586B7F","onpr":"#FFFFFF"},"i":["#1F5AA6","#F2A33C","#EFDEC4","#7C8F5C","#9BA77E"],"k":["#1F5AA6","#F2A33C"],"n":["#4C94E8","#FFC26A","#D3E8FC"]}]},
    /*P32K*/
    {id:11,nama:'Monster Penjaga Kado',b:'Monster',kunci:'penjaga',jenis:'main',gaya:'kartun',font:18,efek:'konfeti',hint:'Gelitik monsternya sampai kadonya lepas',deskripsi:'Monster gemas memeluk kadomu erat-erat. Gelitik lima kali sampai ia tertawa dan menyerahkannya.',cocok:['ultah','juara','umum'],untuk:['anak','sahabat'],varian:[{nama:'Permen Kapas',a:'Permen Kapas',tag:'pink',c:{bg:'#FEF4F7',sf:'#FFFFFF',pr:'#BA1555',ac:'#EBCC65',ink:'#401C30',mut:'#705262',onpr:'#FFFFFF'},k:['#F0699F','#63ACF5'],n:['#F0699F','#63ACF5','#FFDF70'],w:'F0699F 63ACF5 FFDF70 86D3B0|3FA88A 8EDDB4|F0B23C|FBDBE8 FFF2C3 FEF8FA'},{nama:'Mint & Persik',a:'Mint & Persik',tag:'tosca',c:{bg:'#EFFAF7',sf:'#FFFFFF',pr:'#1F6F5F',ac:'#EBCD6F',ink:'#183031',mut:'#4E6363',onpr:'#FFFFFF'},k:['#2FBF9F','#FF9270'],n:['#2FBF9F','#FF9270','#FFE07A'],w:'2FBF9F FF9270 FFE07A 9580F0|3FA88A 8EDDB4|F0B23C|CDF0E8 FFF2C7 F5FCFA'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Jingga Elektrik',a:'Jingga Elektrik',tag:'oranye',c:{bg:'#FEF2EC',sf:'#FFFFFF',pr:'#99440E',ac:'#EBBE29',ink:'#401A14',mut:'#70504A',onpr:'#FFFFFF'},k:['#F2600F','#1E57D8'],n:['#F2600F','#1E57D8','#FFD02E'],w:'F2600F 1E57D8 FFD02E 10B5A4|3F9A78 93D6A8|F2A900|FCD9C5 FFEBA7 FEF7F3'}]},
    {id:12,nama:'Sinyal Pahlawan',b:'Sinyal',kunci:'sinyal',jenis:'main',gaya:'superhero',font:18,efek:'bintang',hint:'Nyalakan lampu sorotnya tiga kali',deskripsi:'Lampu sorot menembus langit kota, lalu pahlawan cilik terbang membawa kadomu.',cocok:['ultah','juara','wisuda','semangat','umum'],untuk:['anak','sahabat'],varian:[{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Tomat & Langit',a:'Tomat & Langit',tag:'merah',c:{bg:'#FDEFEF',sf:'#FFFFFF',pr:'#AC2315',ac:'#EBB824',ink:'#3D131A',mut:'#6D4A4F',onpr:'#FFFFFF'},k:['#E23B2E','#2B7BE4'],n:['#E23B2E','#2B7BE4','#FFC928'],w:'E23B2E 2B7BE4 FFC928 FFF1E0|4F9E58 A3D27A|F2A900|F8D0CD FFE8A5 FEF5F5'},{nama:'Neon Kota',a:'Neon Kota',tag:'pink',c:{bg:'#1B0B3D',sf:'#392363',pr:'#FF69B1',ac:'#FFE14D',ink:'#FFEDF6',mut:'#C6B5C8',onpr:'#1B1222'},k:['#FF4FA3','#22D3EE'],n:['#FF4FA3','#22D3EE','#FFE14D'],w:'FF4FA3 22D3EE FFE14D A06BFF|3CC08E 8DE0B0|FFE14D|0F0726 2A1257 1B0B3D'},{nama:'Nebula',a:'Nebula',tag:'biru',c:{bg:'#121A48',sf:'#2C346B',pr:'#A0B0FF',ac:'#FFE08A',ink:'#F4F6FF',mut:'#BCBFD1',onpr:'#1B1222'},k:['#8FA2FF','#FF86C8'],n:['#8FA2FF','#FF86C8','#FFE08A'],w:'8FA2FF FF86C8 FFE08A 57E0C8|5FBF9A A0E2C0|FFE08A|090E2C 1C2560 121A48'}]},
    {id:13,nama:'Gong Nusantara',b:'Gong',kunci:'gong',jenis:'main',gaya:'adat',font:16,efek:'kelopak',hint:'Pukul gongnya tiga kali',deskripsi:'Tiga pukulan gong menyibak tirai kain Nusantara dan membuka persembahan di baliknya.',cocok:['anniversary','wisuda','lebaran','terimakasih','ortu','umum'],untuk:['ortu','pasangan','kerja'],varian:[{nama:'Pasar Sore',a:'Pasar Sore',tag:'merah',c:{bg:'#FDF4EA',sf:'#FFFFFF',pr:'#B93228',ac:'#F2C14E',ink:'#381219',mut:'#694B4D',onpr:'#FFFFFF'},k:['#C8352B','#22577A'],n:['#C8352B','#22577A','#F2C14E'],w:'C8352B 22577A F2C14E 57A773|4F9E58 A3D27A|D9951E|F8E6CE FDF1DA FFFAF0'},{nama:'Terakota & Zaitun',a:'Terakota & Zaitun',tag:'oranye',c:{bg:'#FAF1EE',sf:'#FFFFFF',pr:'#973C20',ac:'#E9A83B',ink:'#361618',mut:'#674D4E',onpr:'#FFFFFF'},k:['#BF4C28','#6E7F3A'],n:['#BF4C28','#6E7F3A','#E9A83B'],w:'BF4C28 6E7F3A E9A83B F1DFC0|6E7F3A A9B26A|C98A2C|F0D4CB F6DAAD FCF6F4'},{nama:'Zamrud & Emas',a:'Zamrud & Emas',tag:'hijau',c:{bg:'#072C24',sf:'#1C4C40',pr:'#EECB73',ac:'#F9E5A8',ink:'#FDF9EF',mut:'#C0C6BC',onpr:'#1B1222'},k:['#EBC25A','#4FC59A'],n:['#EBC25A','#4FC59A','#F9E5A8'],w:'EBC25A 4FC59A F9E5A8 F09A6A|49A67C 93D8B2|EBC25A|04201A 0B3E32 072C24'},{nama:'Marun & Emas',a:'Marun & Emas',tag:'merah',c:{bg:'#340B18',sf:'#552331',pr:'#F1C978',ac:'#F9E2A6',ink:'#FDF9EF',mut:'#CBBEB9',onpr:'#1B1222'},k:['#EFC060','#F0788A'],n:['#EFC060','#F0788A','#F9E2A6'],w:'EFC060 F0788A F9E2A6 F5A86A|7FA36A B7CF9A|EFC060|25070F 481222 340B18'}]},
    {id:14,nama:'Kaset Kenangan',b:'Kaset',kunci:'kaset',jenis:'main',gaya:'retro',font:20,efek:'konfeti',hint:'Masukkan kasetnya, lalu tekan putar',deskripsi:'Mixtape 90-an lengkap dengan boombox. Pelantangnya berdentum, lalu pesanmu keluar.',cocok:['anniversary','ultah','terimakasih','umum'],untuk:['pasangan','sahabat'],varian:[{nama:'Memphis 90-an',a:'Memphis 90-an',tag:'pink',c:{bg:'#FFF1F6',sf:'#FFFFFF',pr:'#B8124F',ac:'#EBC200',ink:'#43172A',mut:'#724E5D',onpr:'#FFFFFF'},k:['#FF4F87','#2B6BFF'],n:['#FF4F87','#2B6BFF','#FFD400'],w:'FF4F87 2B6BFF FFD400 12B9A6|3FA88A 8EDDB4|FFC400|FFD5E2 FFED94 FFF6F9'},{nama:'Vinil 70-an',a:'Vinil 70-an',tag:'oranye',c:{bg:'#FEF3E2',sf:'#FFFFFF',pr:'#A73F14',ac:'#F4B41A',ink:'#3C1817',mut:'#6D4F4A',onpr:'#FFFFFF'},k:['#D9531E','#1F8A84'],n:['#D9531E','#1F8A84','#F4B41A'],w:'D9531E 1F8A84 F4B41A 8C2F39|6E7F3A A9B26A|D9951E|F7E3BF FBEFD2 FFF8E8'},{nama:'Neon Kota',a:'Neon Kota',tag:'pink',c:{bg:'#1B0B3D',sf:'#392363',pr:'#FF69B1',ac:'#FFE14D',ink:'#FFEDF6',mut:'#C6B5C8',onpr:'#1B1222'},k:['#FF4FA3','#22D3EE'],n:['#FF4FA3','#22D3EE','#FFE14D'],w:'FF4FA3 22D3EE FFE14D A06BFF|3CC08E 8DE0B0|FFE14D|0F0726 2A1257 1B0B3D'},{nama:'Jingga Elektrik',a:'Jingga Elektrik',tag:'oranye',c:{bg:'#FEF2EC',sf:'#FFFFFF',pr:'#99440E',ac:'#EBBE29',ink:'#401A14',mut:'#70504A',onpr:'#FFFFFF'},k:['#F2600F','#1E57D8'],n:['#F2600F','#1E57D8','#FFD02E'],w:'F2600F 1E57D8 FFD02E 10B5A4|3F9A78 93D6A8|F2A900|FCD9C5 FFEBA7 FEF7F3'}]},
    {id:15,nama:'Lukisan Tersembunyi',b:'Lukisan',kunci:'lukisan',jenis:'main',gaya:'catair',font:10,efek:'kelopak',hint:'Sapukan jari untuk melukis',deskripsi:'Kertas kosong berubah menjadi buket cat air setiap kali jari penerima menyapunya.',cocok:['anniversary','ultah','terimakasih','maaf','ortu','umum'],untuk:['pasangan','ortu'],varian:[{nama:'Sakura & Pinus',a:'Sakura & Pinus',tag:'pink',c:{bg:'#FCF1F4',sf:'#FFFFFF',pr:'#AD2051',ac:'#E3B561',ink:'#3C1629',mut:'#6C4D5C',onpr:'#FFFFFF'},k:['#DD4A7C','#4E9F6E'],n:['#DD4A7C','#4E9F6E','#F7C66B'],w:'DD4A7C 4E9F6E F7C66B F9B5CF|4F9E58 A3D27A|E3A93B|F7D4E0 FCE7C1 FDF6F8'},{nama:'Biru Bayi & Ceri',a:'Biru Bayi & Ceri',tag:'biru',c:{bg:'#F1F7FE',sf:'#FFFFFF',pr:'#105EB6',ac:'#EBC361',ink:'#1D2542',mut:'#525A71',onpr:'#FFFFFF'},k:['#4C97F0','#F0526A'],n:['#4C97F0','#F0526A','#FFD56B'],w:'4C97F0 F0526A FFD56B 8A77E6|3FA88A 8EDDB4|F0B23C|D4E6FB FFEDC1 F6FAFE'},{nama:'Lavender & Lemon',a:'Lavender & Lemon',tag:'ungu',c:{bg:'#F6F4FD',sf:'#FFFFFF',pr:'#663BE1',ac:'#EBD374',ink:'#2A1D41',mut:'#5D5370',onpr:'#FFFFFF'},k:['#8E6DEB','#FFAF47'],n:['#8E6DEB','#FFAF47','#FFE680'],w:'8E6DEB FFAF47 FFE680 63C9D1|3FA88A 8EDDB4|F0B23C|E4DCFA FFF5CA F9F8FE'},{nama:'Teh Hijau',a:'Teh Hijau',tag:'hijau',c:{bg:'#F1F6EF',sf:'#FFFFFF',pr:'#3A6728',ac:'#E0C155',ink:'#1E261C',mut:'#535A51',onpr:'#FFFFFF'},k:['#4E8F3C','#E98B3A'],n:['#4E8F3C','#E98B3A','#F4D35E'],w:'4E8F3C E98B3A F4D35E 9CC78A|4F9E58 A3D27A|C98A2C|D5E4D0 FAEDBB F6F9F5'}]},
    {id:16,nama:'Edisi Spesial Kamu',b:'Majalah',kunci:'majalah',jenis:'main',gaya:'minimalis',font:1,efek:'konfeti',hint:'Balik halaman majalahnya',deskripsi:'Penerima menjadi bintang sampul majalah. Tiga halaman berisi kata-katamu, lalu hadiahnya.',cocok:['ultah','wisuda','juara','anniversary','terimakasih','umum'],untuk:['sahabat','pasangan','kerja'],varian:[{nama:'Hitam & Merah',a:'Hitam & Merah',tag:'hitam',c:{bg:'#FEF9F9',sf:'#FFFFFF',pr:'#CD1D23',ac:'#F5C518',ink:'#3D101A',mut:'#6D4A52',onpr:'#FFFFFF'},k:['#E0282E','#1D1D1F'],n:['#E0282E','#1D1D1F','#F5C518'],w:'E0282E 1D1D1F F5C518 D5D5D5|55665A A3AFA6|8A8A8A|EFEFEC F7F7F5 FFFFFF'},{nama:'Tinta Biru',a:'Tinta Biru',tag:'biru',c:{bg:'#F8FAFC',sf:'#FFFFFF',pr:'#1F4AA8',ac:'#F2B33D',ink:'#151634',mut:'#4E4F66',onpr:'#FFFFFF'},k:['#1F4AA8','#14305E'],n:['#1F4AA8','#14305E','#F2B33D'],w:'1F4AA8 14305E F2B33D C9D9F2|55776A A3BDB2|7F8AA0|E7EEFA F2F6FD FFFFFF'},{nama:'Koral & Krim',a:'Koral & Krim',tag:'oranye',c:{bg:'#FFF4F2',sf:'#FFFFFF',pr:'#B23011',ac:'#EBC77D',ink:'#421E22',mut:'#715456',onpr:'#FFFFFF'},k:['#F9735B','#4DB6AC'],n:['#F9735B','#4DB6AC','#FFD98A'],w:'F9735B 4DB6AC FFD98A F7B2C4|3FA88A 8EDDB4|E9A83B|FEDDD8 FFEFCE FFF8F7'},{nama:'Terakota & Zaitun',a:'Terakota & Zaitun',tag:'oranye',c:{bg:'#FAF1EE',sf:'#FFFFFF',pr:'#973C20',ac:'#E9A83B',ink:'#361618',mut:'#674D4E',onpr:'#FFFFFF'},k:['#BF4C28','#6E7F3A'],n:['#BF4C28','#6E7F3A','#E9A83B'],w:'BF4C28 6E7F3A E9A83B F1DFC0|6E7F3A A9B26A|C98A2C|F0D4CB F6DAAD FCF6F4'}]},
    {id:17,nama:'Keranjang Piknik',b:'Piknik',kunci:'piknik',jenis:'main',gaya:'pondok',font:15,efek:'kelopak',hint:'Buka lipatan kainnya satu per satu',deskripsi:'Kain kotak-kotak dibuka selembar demi selembar: roti hangat, teh, bunga, lalu kadonya.',cocok:['anniversary','terimakasih','ortu','ultah','umum'],untuk:['pasangan','ortu','sahabat'],varian:[{nama:'Terakota & Zaitun',a:'Terakota & Zaitun',tag:'oranye',c:{bg:'#FAF1EE',sf:'#FFFFFF',pr:'#973C20',ac:'#E9A83B',ink:'#361618',mut:'#674D4E',onpr:'#FFFFFF'},k:['#BF4C28','#6E7F3A'],n:['#BF4C28','#6E7F3A','#E9A83B'],w:'BF4C28 6E7F3A E9A83B F1DFC0|6E7F3A A9B26A|C98A2C|F0D4CB F6DAAD FCF6F4'},{nama:'Teh Hijau',a:'Teh Hijau',tag:'hijau',c:{bg:'#F1F6EF',sf:'#FFFFFF',pr:'#3A6728',ac:'#E0C155',ink:'#1E261C',mut:'#535A51',onpr:'#FFFFFF'},k:['#4E8F3C','#E98B3A'],n:['#4E8F3C','#E98B3A','#F4D35E'],w:'4E8F3C E98B3A F4D35E 9CC78A|4F9E58 A3D27A|C98A2C|D5E4D0 FAEDBB F6F9F5'},{nama:'Koral & Krim',a:'Koral & Krim',tag:'oranye',c:{bg:'#FFF4F2',sf:'#FFFFFF',pr:'#B23011',ac:'#EBC77D',ink:'#421E22',mut:'#715456',onpr:'#FFFFFF'},k:['#F9735B','#4DB6AC'],n:['#F9735B','#4DB6AC','#FFD98A'],w:'F9735B 4DB6AC FFD98A F7B2C4|3FA88A 8EDDB4|E9A83B|FEDDD8 FFEFCE FFF8F7'},{nama:'Kunyit & Marun',a:'Kunyit & Marun',tag:'kuning',c:{bg:'#FCF5EB',sf:'#FFFFFF',pr:'#83570C',ac:'#F6C445',ink:'#392212',mut:'#6A5748',onpr:'#FFFFFF'},k:['#CF8300','#8C1F3B'],n:['#CF8300','#8C1F3B','#F6C445'],w:'CF8300 8C1F3B F6C445 2F7A6B|6E7F3A A9B26A|B87A1E|F3E1C2 FBE6B1 FDF9F2'}]},
    {id:18,nama:'Sambung Bintang',b:'Bintang',kunci:'sambung',jenis:'main',gaya:'langit',font:13,efek:'bintang',hint:'Sambungkan bintangnya sesuai urutan',deskripsi:'Tujuh bintang disambung menjadi hati di langit malam, lalu pesanmu bersinar.',cocok:['anniversary','maaf','semangat','ultah','umum'],untuk:['pasangan','sahabat'],varian:[{nama:'Nebula',a:'Nebula',tag:'biru',c:{bg:'#121A48',sf:'#2C346B',pr:'#A0B0FF',ac:'#FFE08A',ink:'#F4F6FF',mut:'#BCBFD1',onpr:'#1B1222'},k:['#8FA2FF','#FF86C8'],n:['#8FA2FF','#FF86C8','#FFE08A'],w:'8FA2FF FF86C8 FFE08A 57E0C8|5FBF9A A0E2C0|FFE08A|090E2C 1C2560 121A48'},{nama:'Ungu & Emas',a:'Ungu & Emas',tag:'ungu',c:{bg:'#220F48',sf:'#402A6E',pr:'#F2CF7D',ac:'#FBE7AE',ink:'#FEF9F0',mut:'#C7BFC6',onpr:'#1B1222'},k:['#F0C766','#B98BFF'],n:['#F0C766','#B98BFF','#FBE7AE'],w:'F0C766 B98BFF FBE7AE FF9AB8|6FA88A ABD8BC|F0C766|170A33 321A63 220F48'},{nama:'Navy & Emas',a:'Navy & Emas',tag:'biru',c:{bg:'#0D1A44',sf:'#243266',pr:'#ECC97A',ac:'#F8E2A4',ink:'#FDF9EF',mut:'#C1C1C4',onpr:'#1B1222'},k:['#E9C062','#6FA0EE'],n:['#E9C062','#6FA0EE','#F8E2A4'],w:'E9C062 6FA0EE F8E2A4 F08A7A|5E9E8A A2D0BC|E9C062|081230 14235A 0D1A44'},{nama:'Aurora',a:'Aurora',tag:'tosca',c:{bg:'#07242F',sf:'#1C4151',pr:'#5CE5B3',ac:'#FFD86B',ink:'#ECFCF6',mut:'#B3C6C4',onpr:'#1B1222'},k:['#3FE0A5','#7C8CFF'],n:['#3FE0A5','#7C8CFF','#FFD86B'],w:'3FE0A5 7C8CFF FFD86B FF7EB6|3FBF8A 97E8BE|FFD86B|04161F 0B3344 07242F'}]},
    {id:19,nama:'Ledakan Pop',b:'Pop',kunci:'popart',jenis:'main',gaya:'popart',font:19,efek:'kembangapi',hint:'Ketuk panelnya sampai meledak',deskripsi:'Panel komik penuh titik raster meledak berurutan: DOR, WOW, lalu HORE.',cocok:['ultah','juara','wisuda','semangat','umum'],untuk:['sahabat','anak'],varian:[{nama:'Tomat & Langit',a:'Tomat & Langit',tag:'merah',c:{bg:'#FDEFEF',sf:'#FFFFFF',pr:'#AC2315',ac:'#EBB824',ink:'#3D131A',mut:'#6D4A4F',onpr:'#FFFFFF'},k:['#E23B2E','#2B7BE4'],n:['#E23B2E','#2B7BE4','#FFC928'],w:'E23B2E 2B7BE4 FFC928 FFF1E0|4F9E58 A3D27A|F2A900|F8D0CD FFE8A5 FEF5F5'},{nama:'Memphis 90-an',a:'Memphis 90-an',tag:'pink',c:{bg:'#FFF1F6',sf:'#FFFFFF',pr:'#B8124F',ac:'#EBC200',ink:'#43172A',mut:'#724E5D',onpr:'#FFFFFF'},k:['#FF4F87','#2B6BFF'],n:['#FF4F87','#2B6BFF','#FFD400'],w:'FF4F87 2B6BFF FFD400 12B9A6|3FA88A 8EDDB4|FFC400|FFD5E2 FFED94 FFF6F9'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Matahari & Biru',a:'Matahari & Biru',tag:'kuning',c:{bg:'#FEF7EC',sf:'#FFFFFF',pr:'#845B0C',ac:'#EBCD5C',ink:'#402713',mut:'#705B49',onpr:'#FFFFFF'},k:['#F29F05','#2A63D6'],n:['#F29F05','#2A63D6','#FFE066'],w:'F29F05 2A63D6 FFE066 E94F37|4F9E58 A3D27A|E59400|FCE8C3 FFF2BF FEFAF3'}]},
    {id:20,nama:'Malam Kembang Api',b:'Kembang Api',kunci:'pestalangit',jenis:'main',gaya:'musiman',font:16,efek:'kembangapi',hint:'Ketuk langit untuk menyalakan kembang api',deskripsi:'Lima ketukan, lima kembang api, lalu tulisan cahaya muncul di atas kota.',cocok:['natal','lebaran','ultah','juara','anniversary','umum'],untuk:['pasangan','sahabat','ortu','kerja'],varian:[{nama:'Navy & Emas',a:'Navy & Emas',tag:'biru',c:{bg:'#0D1A44',sf:'#243266',pr:'#ECC97A',ac:'#F8E2A4',ink:'#FDF9EF',mut:'#C1C1C4',onpr:'#1B1222'},k:['#E9C062','#6FA0EE'],n:['#E9C062','#6FA0EE','#F8E2A4'],w:'E9C062 6FA0EE F8E2A4 F08A7A|5E9E8A A2D0BC|E9C062|081230 14235A 0D1A44'},{nama:'Bara Malam',a:'Bara Malam',tag:'oranye',c:{bg:'#2C0E12',sf:'#52262A',pr:'#FF9C67',ac:'#FFD66B',ink:'#FFF3ED',mut:'#CABAB6',onpr:'#1B1222'},k:['#FF8A4C','#FF4F6D'],n:['#FF8A4C','#FF4F6D','#FFD66B'],w:'FF8A4C FF4F6D FFD66B 7AD0E8|6FB07A B0DCA6|FFD66B|1C0A0C 45161A 2C0E12'},{nama:'Neon Kota',a:'Neon Kota',tag:'pink',c:{bg:'#1B0B3D',sf:'#392363',pr:'#FF69B1',ac:'#FFE14D',ink:'#FFEDF6',mut:'#C6B5C8',onpr:'#1B1222'},k:['#FF4FA3','#22D3EE'],n:['#FF4FA3','#22D3EE','#FFE14D'],w:'FF4FA3 22D3EE FFE14D A06BFF|3CC08E 8DE0B0|FFE14D|0F0726 2A1257 1B0B3D'},{nama:'Zamrud & Emas',a:'Zamrud & Emas',tag:'hijau',c:{bg:'#072C24',sf:'#1C4C40',pr:'#EECB73',ac:'#F9E5A8',ink:'#FDF9EF',mut:'#C0C6BC',onpr:'#1B1222'},k:['#EBC25A','#4FC59A'],n:['#EBC25A','#4FC59A','#F9E5A8'],w:'EBC25A 4FC59A F9E5A8 F09A6A|49A67C 93D8B2|EBC25A|04201A 0B3E32 072C24'}]},
    {id:21,nama:'Surat Bersegel',b:'Segel',kunci:'segel',jenis:'main',gaya:'elegan',font:7,efek:'bintang',hint:'Tahan segelnya sampai terbuka',deskripsi:'Amplop mewah bersegel lilin dengan inisialmu. Cocok untuk ucapan resmi yang tetap hangat.',cocok:['terimakasih','wisuda','juara','anniversary','ortu','umum'],untuk:['kerja','ortu','pasangan'],varian:[{nama:'Hitam & Emas',a:'Hitam & Emas',tag:'hitam',c:{bg:'#151210',sf:'#312B24',pr:'#EBC66C',ac:'#F6DE9A',ink:'#FDF8EE',mut:'#C3BFB7',onpr:'#1B1222'},k:['#E8BC52','#C98A2C'],n:['#E8BC52','#C98A2C','#F6DE9A'],w:'E8BC52 C98A2C F6DE9A A58BE0|6E9A6A A9C79A|E8BC52|0E0C0B 211B14 151210'},{nama:'Marun & Emas',a:'Marun & Emas',tag:'merah',c:{bg:'#340B18',sf:'#552331',pr:'#F1C978',ac:'#F9E2A6',ink:'#FDF9EF',mut:'#CBBEB9',onpr:'#1B1222'},k:['#EFC060','#F0788A'],n:['#EFC060','#F0788A','#F9E2A6'],w:'EFC060 F0788A F9E2A6 F5A86A|7FA36A B7CF9A|EFC060|25070F 481222 340B18'},{nama:'Navy & Emas',a:'Navy & Emas',tag:'biru',c:{bg:'#0D1A44',sf:'#243266',pr:'#ECC97A',ac:'#F8E2A4',ink:'#FDF9EF',mut:'#C1C1C4',onpr:'#1B1222'},k:['#E9C062','#6FA0EE'],n:['#E9C062','#6FA0EE','#F8E2A4'],w:'E9C062 6FA0EE F8E2A4 F08A7A|5E9E8A A2D0BC|E9C062|081230 14235A 0D1A44'},{nama:'Terakota & Zaitun',a:'Terakota & Zaitun',tag:'oranye',c:{bg:'#FAF1EE',sf:'#FFFFFF',pr:'#973C20',ac:'#E9A83B',ink:'#361618',mut:'#674D4E',onpr:'#FFFFFF'},k:['#BF4C28','#6E7F3A'],n:['#BF4C28','#6E7F3A','#E9A83B'],w:'BF4C28 6E7F3A E9A83B F1DFC0|6E7F3A A9B26A|C98A2C|F0D4CB F6DAAD FCF6F4'}]},
    {id:22,nama:'Album Kenangan',b:'Album',kunci:'album',jenis:'main',gaya:'pondok',font:15,efek:'hati',hint:'Buka tiga halaman albumnya',deskripsi:'Album foto keluarga bergambar tangan. Setiap halaman memuat satu kalimat darimu.',cocok:['ortu','anniversary','terimakasih','ultah','umum'],untuk:['ortu','pasangan','sahabat'],varian:[{nama:'Kopi & Krem',a:'Kopi & Krem',tag:'coklat',c:{bg:'#F4F1EF',sf:'#FFFFFF',pr:'#7A4B2E',ac:'#EBC27A',ink:'#28171A',mut:'#5B4E4F',onpr:'#FFFFFF'},k:['#7A4B2E','#C9803F'],n:['#7A4B2E','#C9803F','#EBC27A'],w:'7A4B2E C9803F EBC27A 9BA57A|6E7F3A A9B26A|C08A3A|DFD4CD F7E5C7 F8F6F5'},{nama:'Sakura & Pinus',a:'Sakura & Pinus',tag:'pink',c:{bg:'#FCF1F4',sf:'#FFFFFF',pr:'#AD2051',ac:'#E3B561',ink:'#3C1629',mut:'#6C4D5C',onpr:'#FFFFFF'},k:['#DD4A7C','#4E9F6E'],n:['#DD4A7C','#4E9F6E','#F7C66B'],w:'DD4A7C 4E9F6E F7C66B F9B5CF|4F9E58 A3D27A|E3A93B|F7D4E0 FCE7C1 FDF6F8'},{nama:'Hutan & Tembaga',a:'Hutan & Tembaga',tag:'hijau',c:{bg:'#EEF3F1',sf:'#FFFFFF',pr:'#2A6345',ac:'#E6B450',ink:'#181E20',mut:'#4E5354',onpr:'#FFFFFF'},k:['#2C6748','#C7702F'],n:['#2C6748','#C7702F','#E6B450'],w:'2C6748 C7702F E6B450 D9CBA3|4C8A52 9DB97A|C98A2C|CCDBD3 F5E0B6 F4F7F6'},{nama:'Biru Bayi & Ceri',a:'Biru Bayi & Ceri',tag:'biru',c:{bg:'#F1F7FE',sf:'#FFFFFF',pr:'#105EB6',ac:'#EBC361',ink:'#1D2542',mut:'#525A71',onpr:'#FFFFFF'},k:['#4C97F0','#F0526A'],n:['#4C97F0','#F0526A','#FFD56B'],w:'4C97F0 F0526A FFD56B 8A77E6|3FA88A 8EDDB4|F0B23C|D4E6FB FFEDC1 F6FAFE'}]},
    {id:23,nama:'Halo, Monster!',b:'Halo',kunci:'halo',jenis:'kartu',gaya:'kartun',font:18,efek:'konfeti',hint:'Ketuk kartu untuk membukanya',deskripsi:'Tiga monster berebut menyampaikan pesanmu lewat balon kata raksasa.',cocok:['ultah','terimakasih','semangat','umum'],untuk:['anak','sahabat'],varian:[{nama:'Permen Kapas',a:'Permen Kapas',tag:'pink',c:{bg:'#FEF4F7',sf:'#FFFFFF',pr:'#BA1555',ac:'#EBCC65',ink:'#401C30',mut:'#705262',onpr:'#FFFFFF'},k:['#F0699F','#63ACF5'],n:['#F0699F','#63ACF5','#FFDF70'],w:'F0699F 63ACF5 FFDF70 86D3B0|3FA88A 8EDDB4|F0B23C|FBDBE8 FFF2C3 FEF8FA'},{nama:'Mint & Persik',a:'Mint & Persik',tag:'tosca',c:{bg:'#EFFAF7',sf:'#FFFFFF',pr:'#1F6F5F',ac:'#EBCD6F',ink:'#183031',mut:'#4E6363',onpr:'#FFFFFF'},k:['#2FBF9F','#FF9270'],n:['#2FBF9F','#FF9270','#FFE07A'],w:'2FBF9F FF9270 FFE07A 9580F0|3FA88A 8EDDB4|F0B23C|CDF0E8 FFF2C7 F5FCFA'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Lavender & Lemon',a:'Lavender & Lemon',tag:'ungu',c:{bg:'#F6F4FD',sf:'#FFFFFF',pr:'#663BE1',ac:'#EBD374',ink:'#2A1D41',mut:'#5D5370',onpr:'#FFFFFF'},k:['#8E6DEB','#FFAF47'],n:['#8E6DEB','#FFAF47','#FFE680'],w:'8E6DEB FFAF47 FFE680 63C9D1|3FA88A 8EDDB4|F0B23C|E4DCFA FFF5CA F9F8FE'}]},
    {id:24,nama:'Papan Kapibara',b:'Kapibara',kunci:'papan',jenis:'kartu',gaya:'kartun',font:4,efek:'hati',hint:'Ketuk kartu untuk membukanya',deskripsi:'Kapibara dan teman-temannya mengangkat papan bertuliskan ucapanmu.',cocok:['ultah','semangat','maaf','terimakasih','umum'],untuk:['sahabat','pasangan','anak'],varian:[{nama:'Teh Hijau',a:'Teh Hijau',tag:'hijau',c:{bg:'#F1F6EF',sf:'#FFFFFF',pr:'#3A6728',ac:'#E0C155',ink:'#1E261C',mut:'#535A51',onpr:'#FFFFFF'},k:['#4E8F3C','#E98B3A'],n:['#4E8F3C','#E98B3A','#F4D35E'],w:'4E8F3C E98B3A F4D35E 9CC78A|4F9E58 A3D27A|C98A2C|D5E4D0 FAEDBB F6F9F5'},{nama:'Koral & Krim',a:'Koral & Krim',tag:'oranye',c:{bg:'#FFF4F2',sf:'#FFFFFF',pr:'#B23011',ac:'#EBC77D',ink:'#421E22',mut:'#715456',onpr:'#FFFFFF'},k:['#F9735B','#4DB6AC'],n:['#F9735B','#4DB6AC','#FFD98A'],w:'F9735B 4DB6AC FFD98A F7B2C4|3FA88A 8EDDB4|E9A83B|FEDDD8 FFEFCE FFF8F7'},{nama:'Biru Bayi & Ceri',a:'Biru Bayi & Ceri',tag:'biru',c:{bg:'#F1F7FE',sf:'#FFFFFF',pr:'#105EB6',ac:'#EBC361',ink:'#1D2542',mut:'#525A71',onpr:'#FFFFFF'},k:['#4C97F0','#F0526A'],n:['#4C97F0','#F0526A','#FFD56B'],w:'4C97F0 F0526A FFD56B 8A77E6|3FA88A 8EDDB4|F0B23C|D4E6FB FFEDC1 F6FAFE'},{nama:'Kopi & Krem',a:'Kopi & Krem',tag:'coklat',c:{bg:'#F4F1EF',sf:'#FFFFFF',pr:'#7A4B2E',ac:'#EBC27A',ink:'#28171A',mut:'#5B4E4F',onpr:'#FFFFFF'},k:['#7A4B2E','#C9803F'],n:['#7A4B2E','#C9803F','#EBC27A'],w:'7A4B2E C9803F EBC27A 9BA57A|6E7F3A A9B26A|C08A3A|DFD4CD F7E5C7 F8F6F5'}]},
    {id:25,nama:'Kapten Kamu',b:'Kapten',kunci:'kapten',jenis:'kartu',gaya:'superhero',font:18,efek:'bintang',hint:'Ketuk kartu untuk membukanya',deskripsi:'Pahlawan cilik terbang membawa spanduk ucapan di depan pancaran cahaya.',cocok:['ultah','juara','semangat','ortu','umum'],untuk:['anak','ortu','sahabat'],varian:[{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Tomat & Langit',a:'Tomat & Langit',tag:'merah',c:{bg:'#FDEFEF',sf:'#FFFFFF',pr:'#AC2315',ac:'#EBB824',ink:'#3D131A',mut:'#6D4A4F',onpr:'#FFFFFF'},k:['#E23B2E','#2B7BE4'],n:['#E23B2E','#2B7BE4','#FFC928'],w:'E23B2E 2B7BE4 FFC928 FFF1E0|4F9E58 A3D27A|F2A900|F8D0CD FFE8A5 FEF5F5'},{nama:'Ungu & Mangga',a:'Ungu & Mangga',tag:'ungu',c:{bg:'#F4EFFC',sf:'#FFFFFF',pr:'#6E22DB',ac:'#EBC751',ink:'#26123F',mut:'#5A496E',onpr:'#FFFFFF'},k:['#7A35E0','#FF9A1F'],n:['#7A35E0','#FF9A1F','#FFD95A'],w:'7A35E0 FF9A1F FFD95A 18B6A4|3F9A78 93D6A8|F2B21C|DFCFF8 FFEFBA F8F5FD'},{nama:'Matahari & Biru',a:'Matahari & Biru',tag:'kuning',c:{bg:'#FEF7EC',sf:'#FFFFFF',pr:'#845B0C',ac:'#EBCD5C',ink:'#402713',mut:'#705B49',onpr:'#FFFFFF'},k:['#F29F05','#2A63D6'],n:['#F29F05','#2A63D6','#FFE066'],w:'F29F05 2A63D6 FFE066 E94F37|4F9E58 A3D27A|E59400|FCE8C3 FFF2BF FEFAF3'}]},
    {id:26,nama:'Komik Tiga Panel',b:'Komik',kunci:'panel',jenis:'kartu',gaya:'superhero',font:19,efek:'konfeti',hint:'Ketuk kartu untuk membukanya',deskripsi:'Cerita pendek tiga panel: masalah datang, pahlawan datang, lalu ucapanmu.',cocok:['terimakasih','semangat','juara','ultah','umum'],untuk:['sahabat','kerja','anak'],varian:[{nama:'Tomat & Langit',a:'Tomat & Langit',tag:'merah',c:{bg:'#FDEFEF',sf:'#FFFFFF',pr:'#AC2315',ac:'#EBB824',ink:'#3D131A',mut:'#6D4A4F',onpr:'#FFFFFF'},k:['#E23B2E','#2B7BE4'],n:['#E23B2E','#2B7BE4','#FFC928'],w:'E23B2E 2B7BE4 FFC928 FFF1E0|4F9E58 A3D27A|F2A900|F8D0CD FFE8A5 FEF5F5'},{nama:'Jingga Elektrik',a:'Jingga Elektrik',tag:'oranye',c:{bg:'#FEF2EC',sf:'#FFFFFF',pr:'#99440E',ac:'#EBBE29',ink:'#401A14',mut:'#70504A',onpr:'#FFFFFF'},k:['#F2600F','#1E57D8'],n:['#F2600F','#1E57D8','#FFD02E'],w:'F2600F 1E57D8 FFD02E 10B5A4|3F9A78 93D6A8|F2A900|FCD9C5 FFEBA7 FEF7F3'},{nama:'Memphis 90-an',a:'Memphis 90-an',tag:'pink',c:{bg:'#FFF1F6',sf:'#FFFFFF',pr:'#B8124F',ac:'#EBC200',ink:'#43172A',mut:'#724E5D',onpr:'#FFFFFF'},k:['#FF4F87','#2B6BFF'],n:['#FF4F87','#2B6BFF','#FFD400'],w:'FF4F87 2B6BFF FFD400 12B9A6|3FA88A 8EDDB4|FFC400|FFD5E2 FFED94 FFF6F9'},{nama:'Toska & Fuchsia',a:'Toska & Fuchsia',tag:'tosca',c:{bg:'#EBF7F6',sf:'#FFFFFF',pr:'#096562',ac:'#EBB737',ink:'#0F272E',mut:'#465B60',onpr:'#FFFFFF'},k:['#00958C','#F0357F'],n:['#00958C','#F0357F','#FFC83D'],w:'00958C F0357F FFC83D 5A55E0|3F9A78 93D6A8|F2B21C|C2E6E3 FFE8AE F2FAF9'}]},
    {id:27,nama:'Salam Nusantara',b:'Salam',kunci:'salam',jenis:'kartu',gaya:'adat',font:16,efek:'kelopak',hint:'Ketuk kartu untuk membukanya',deskripsi:'Pasangan berbusana adat menyambut dengan salam. Daerahnya berganti mengikuti pilihan warna.',cocok:['anniversary','terimakasih','lebaran','wisuda','ortu','umum'],untuk:['ortu','pasangan','kerja'],varian:[{nama:'Pasar Sore',a:'Pasar Sore',tag:'merah',c:{bg:'#FDF4EA',sf:'#FFFFFF',pr:'#B93228',ac:'#F2C14E',ink:'#381219',mut:'#694B4D',onpr:'#FFFFFF'},k:['#C8352B','#22577A'],n:['#C8352B','#22577A','#F2C14E'],w:'C8352B 22577A F2C14E 57A773|4F9E58 A3D27A|D9951E|F8E6CE FDF1DA FFFAF0'},{nama:'Hijau & Pink',a:'Hijau & Pink',tag:'hijau',c:{bg:'#EDF7F1',sf:'#FFFFFF',pr:'#116B35',ac:'#EBC039',ink:'#142720',mut:'#4A5B54',onpr:'#FFFFFF'},k:['#1A9850','#FF5FA2'],n:['#1A9850','#FF5FA2','#FFD23F'],w:'1A9850 FF5FA2 FFD23F 2D6CDF|4F9E58 A3D27A|F2B21C|C8E6D5 FFECAE F4FAF6'},{nama:'Bata & Nila',a:'Bata & Nila',tag:'merah',c:{bg:'#F9EFEE',sf:'#FFFFFF',pr:'#9E3428',ac:'#E7A93C',ink:'#321319',mut:'#644A4E',onpr:'#FFFFFF'},k:['#A8382A','#2C4F86'],n:['#A8382A','#2C4F86','#E7A93C'],w:'A8382A 2C4F86 E7A93C E9D3B0|6E7F3A A9B26A|C98A2C|EACFCC F5DBAD FBF5F4'},{nama:'Ungu & Mangga',a:'Ungu & Mangga',tag:'ungu',c:{bg:'#F4EFFC',sf:'#FFFFFF',pr:'#6E22DB',ac:'#EBC751',ink:'#26123F',mut:'#5A496E',onpr:'#FFFFFF'},k:['#7A35E0','#FF9A1F'],n:['#7A35E0','#FF9A1F','#FFD95A'],w:'7A35E0 FF9A1F FFD95A 18B6A4|3F9A78 93D6A8|F2B21C|DFCFF8 FFEFBA F8F5FD'}]},
    {id:28,nama:'Kain Cerita',b:'Kain',kunci:'kainkartu',jenis:'kartu',gaya:'adat',font:16,efek:'kelopak',hint:'Ketuk kartu untuk membukanya',deskripsi:'Sembilan motif kain Nusantara dijahit menjadi satu, ucapanmu di tengahnya.',cocok:['lebaran','terimakasih','anniversary','wisuda','umum'],untuk:['ortu','kerja','pasangan'],varian:[{nama:'Bata & Nila',a:'Bata & Nila',tag:'merah',c:{bg:'#F9EFEE',sf:'#FFFFFF',pr:'#9E3428',ac:'#E7A93C',ink:'#321319',mut:'#644A4E',onpr:'#FFFFFF'},k:['#A8382A','#2C4F86'],n:['#A8382A','#2C4F86','#E7A93C'],w:'A8382A 2C4F86 E7A93C E9D3B0|6E7F3A A9B26A|C98A2C|EACFCC F5DBAD FBF5F4'},{nama:'Zamrud & Emas',a:'Zamrud & Emas',tag:'hijau',c:{bg:'#072C24',sf:'#1C4C40',pr:'#EECB73',ac:'#F9E5A8',ink:'#FDF9EF',mut:'#C0C6BC',onpr:'#1B1222'},k:['#EBC25A','#4FC59A'],n:['#EBC25A','#4FC59A','#F9E5A8'],w:'EBC25A 4FC59A F9E5A8 F09A6A|49A67C 93D8B2|EBC25A|04201A 0B3E32 072C24'},{nama:'Marun & Emas',a:'Marun & Emas',tag:'merah',c:{bg:'#340B18',sf:'#552331',pr:'#F1C978',ac:'#F9E2A6',ink:'#FDF9EF',mut:'#CBBEB9',onpr:'#1B1222'},k:['#EFC060','#F0788A'],n:['#EFC060','#F0788A','#F9E2A6'],w:'EFC060 F0788A F9E2A6 F5A86A|7FA36A B7CF9A|EFC060|25070F 481222 340B18'},{nama:'Laut Tropis',a:'Laut Tropis',tag:'biru',c:{bg:'#EBF4F9',sf:'#FFFFFF',pr:'#0C5F8A',ac:'#EBBF5C',ink:'#0F1F37',mut:'#465468',onpr:'#FFFFFF'},k:['#0077B6','#FF8C42'],n:['#0077B6','#FF8C42','#FFD166'],w:'0077B6 FF8C42 FFD166 06B6A0|3F9A78 93D6A8|F0B23C|C2DEED FFECBF F2F8FB'}]},
    {id:29,nama:'Mixtape 90',b:'Mixtape',kunci:'mixtape',jenis:'kartu',gaya:'retro',font:20,efek:'konfeti',hint:'Ketuk kartu untuk membukanya',deskripsi:'Label kaset ditulis tangan dengan judul ucapanmu, lengkap dengan garis matahari.',cocok:['anniversary','ultah','terimakasih','umum'],untuk:['pasangan','sahabat'],varian:[{nama:'Vinil 70-an',a:'Vinil 70-an',tag:'oranye',c:{bg:'#FEF3E2',sf:'#FFFFFF',pr:'#A73F14',ac:'#F4B41A',ink:'#3C1817',mut:'#6D4F4A',onpr:'#FFFFFF'},k:['#D9531E','#1F8A84'],n:['#D9531E','#1F8A84','#F4B41A'],w:'D9531E 1F8A84 F4B41A 8C2F39|6E7F3A A9B26A|D9951E|F7E3BF FBEFD2 FFF8E8'},{nama:'Memphis 90-an',a:'Memphis 90-an',tag:'pink',c:{bg:'#FFF1F6',sf:'#FFFFFF',pr:'#B8124F',ac:'#EBC200',ink:'#43172A',mut:'#724E5D',onpr:'#FFFFFF'},k:['#FF4F87','#2B6BFF'],n:['#FF4F87','#2B6BFF','#FFD400'],w:'FF4F87 2B6BFF FFD400 12B9A6|3FA88A 8EDDB4|FFC400|FFD5E2 FFED94 FFF6F9'},{nama:'Neon Kota',a:'Neon Kota',tag:'pink',c:{bg:'#1B0B3D',sf:'#392363',pr:'#FF69B1',ac:'#FFE14D',ink:'#FFEDF6',mut:'#C6B5C8',onpr:'#1B1222'},k:['#FF4FA3','#22D3EE'],n:['#FF4FA3','#22D3EE','#FFE14D'],w:'FF4FA3 22D3EE FFE14D A06BFF|3CC08E 8DE0B0|FFE14D|0F0726 2A1257 1B0B3D'},{nama:'Pasar Sore',a:'Pasar Sore',tag:'merah',c:{bg:'#FDF4EA',sf:'#FFFFFF',pr:'#B93228',ac:'#F2C14E',ink:'#381219',mut:'#694B4D',onpr:'#FFFFFF'},k:['#C8352B','#22577A'],n:['#C8352B','#22577A','#F2C14E'],w:'C8352B 22577A F2C14E 57A773|4F9E58 A3D27A|D9951E|F8E6CE FDF1DA FFFAF0'}]},
    {id:30,nama:'Pesta Memphis',b:'Memphis',kunci:'memphis',jenis:'kartu',gaya:'retro',font:21,efek:'konfeti',hint:'Ketuk kartu untuk membukanya',deskripsi:'Bentuk geometris 90-an yang ramai di tepi, tulisannya tetap lega di tengah.',cocok:['ultah','juara','semangat','umum'],untuk:['sahabat','kerja','anak'],varian:[{nama:'Memphis 90-an',a:'Memphis 90-an',tag:'pink',c:{bg:'#FFF1F6',sf:'#FFFFFF',pr:'#B8124F',ac:'#EBC200',ink:'#43172A',mut:'#724E5D',onpr:'#FFFFFF'},k:['#FF4F87','#2B6BFF'],n:['#FF4F87','#2B6BFF','#FFD400'],w:'FF4F87 2B6BFF FFD400 12B9A6|3FA88A 8EDDB4|FFC400|FFD5E2 FFED94 FFF6F9'},{nama:'Toska & Fuchsia',a:'Toska & Fuchsia',tag:'tosca',c:{bg:'#EBF7F6',sf:'#FFFFFF',pr:'#096562',ac:'#EBB737',ink:'#0F272E',mut:'#465B60',onpr:'#FFFFFF'},k:['#00958C','#F0357F'],n:['#00958C','#F0357F','#FFC83D'],w:'00958C F0357F FFC83D 5A55E0|3F9A78 93D6A8|F2B21C|C2E6E3 FFE8AE F2FAF9'},{nama:'Ungu & Mangga',a:'Ungu & Mangga',tag:'ungu',c:{bg:'#F4EFFC',sf:'#FFFFFF',pr:'#6E22DB',ac:'#EBC751',ink:'#26123F',mut:'#5A496E',onpr:'#FFFFFF'},k:['#7A35E0','#FF9A1F'],n:['#7A35E0','#FF9A1F','#FFD95A'],w:'7A35E0 FF9A1F FFD95A 18B6A4|3F9A78 93D6A8|F2B21C|DFCFF8 FFEFBA F8F5FD'},{nama:'Matahari & Biru',a:'Matahari & Biru',tag:'kuning',c:{bg:'#FEF7EC',sf:'#FFFFFF',pr:'#845B0C',ac:'#EBCD5C',ink:'#402713',mut:'#705B49',onpr:'#FFFFFF'},k:['#F29F05','#2A63D6'],n:['#F29F05','#2A63D6','#FFE066'],w:'F29F05 2A63D6 FFE066 E94F37|4F9E58 A3D27A|E59400|FCE8C3 FFF2BF FEFAF3'}]},
    {id:31,nama:'Buket Cat Air',b:'Buket',kunci:'buketair',jenis:'kartu',gaya:'catair',font:10,efek:'kelopak',hint:'Ketuk kartu untuk membukanya',deskripsi:'Rangkaian bunga cat air melingkari ucapan yang lembut.',cocok:['anniversary','terimakasih','maaf','ortu','wisuda','umum'],untuk:['pasangan','ortu'],varian:[{nama:'Sakura & Pinus',a:'Sakura & Pinus',tag:'pink',c:{bg:'#FCF1F4',sf:'#FFFFFF',pr:'#AD2051',ac:'#E3B561',ink:'#3C1629',mut:'#6C4D5C',onpr:'#FFFFFF'},k:['#DD4A7C','#4E9F6E'],n:['#DD4A7C','#4E9F6E','#F7C66B'],w:'DD4A7C 4E9F6E F7C66B F9B5CF|4F9E58 A3D27A|E3A93B|F7D4E0 FCE7C1 FDF6F8'},{nama:'Lavender & Lemon',a:'Lavender & Lemon',tag:'ungu',c:{bg:'#F6F4FD',sf:'#FFFFFF',pr:'#663BE1',ac:'#EBD374',ink:'#2A1D41',mut:'#5D5370',onpr:'#FFFFFF'},k:['#8E6DEB','#FFAF47'],n:['#8E6DEB','#FFAF47','#FFE680'],w:'8E6DEB FFAF47 FFE680 63C9D1|3FA88A 8EDDB4|F0B23C|E4DCFA FFF5CA F9F8FE'},{nama:'Biru Bayi & Ceri',a:'Biru Bayi & Ceri',tag:'biru',c:{bg:'#F1F7FE',sf:'#FFFFFF',pr:'#105EB6',ac:'#EBC361',ink:'#1D2542',mut:'#525A71',onpr:'#FFFFFF'},k:['#4C97F0','#F0526A'],n:['#4C97F0','#F0526A','#FFD56B'],w:'4C97F0 F0526A FFD56B 8A77E6|3FA88A 8EDDB4|F0B23C|D4E6FB FFEDC1 F6FAFE'},{nama:'Koral & Krim',a:'Koral & Krim',tag:'oranye',c:{bg:'#FFF4F2',sf:'#FFFFFF',pr:'#B23011',ac:'#EBC77D',ink:'#421E22',mut:'#715456',onpr:'#FFFFFF'},k:['#F9735B','#4DB6AC'],n:['#F9735B','#4DB6AC','#FFD98A'],w:'F9735B 4DB6AC FFD98A F7B2C4|3FA88A 8EDDB4|E9A83B|FEDDD8 FFEFCE FFF8F7'}]},
    {id:32,nama:'Danau Pagi',b:'Danau',kunci:'danau',jenis:'kartu',gaya:'catair',font:14,efek:'kelopak',hint:'Ketuk kartu untuk membukanya',deskripsi:'Sapuan langit pagi di atas danau tenang. Untuk kata-kata yang sulit diucapkan.',cocok:['maaf','semangat','terimakasih','umum'],untuk:['sahabat','pasangan','ortu'],varian:[{nama:'Biru Bayi & Ceri',a:'Biru Bayi & Ceri',tag:'biru',c:{bg:'#F1F7FE',sf:'#FFFFFF',pr:'#105EB6',ac:'#EBC361',ink:'#1D2542',mut:'#525A71',onpr:'#FFFFFF'},k:['#4C97F0','#F0526A'],n:['#4C97F0','#F0526A','#FFD56B'],w:'4C97F0 F0526A FFD56B 8A77E6|3FA88A 8EDDB4|F0B23C|D4E6FB FFEDC1 F6FAFE'},{nama:'Mint & Persik',a:'Mint & Persik',tag:'tosca',c:{bg:'#EFFAF7',sf:'#FFFFFF',pr:'#1F6F5F',ac:'#EBCD6F',ink:'#183031',mut:'#4E6363',onpr:'#FFFFFF'},k:['#2FBF9F','#FF9270'],n:['#2FBF9F','#FF9270','#FFE07A'],w:'2FBF9F FF9270 FFE07A 9580F0|3FA88A 8EDDB4|F0B23C|CDF0E8 FFF2C7 F5FCFA'},{nama:'Sakura & Pinus',a:'Sakura & Pinus',tag:'pink',c:{bg:'#FCF1F4',sf:'#FFFFFF',pr:'#AD2051',ac:'#E3B561',ink:'#3C1629',mut:'#6C4D5C',onpr:'#FFFFFF'},k:['#DD4A7C','#4E9F6E'],n:['#DD4A7C','#4E9F6E','#F7C66B'],w:'DD4A7C 4E9F6E F7C66B F9B5CF|4F9E58 A3D27A|E3A93B|F7D4E0 FCE7C1 FDF6F8'},{nama:'Laut Tropis',a:'Laut Tropis',tag:'biru',c:{bg:'#EBF4F9',sf:'#FFFFFF',pr:'#0C5F8A',ac:'#EBBF5C',ink:'#0F1F37',mut:'#465468',onpr:'#FFFFFF'},k:['#0077B6','#FF8C42'],n:['#0077B6','#FF8C42','#FFD166'],w:'0077B6 FF8C42 FFD166 06B6A0|3F9A78 93D6A8|F0B23C|C2DEED FFECBF F2F8FB'}]},
    {id:33,nama:'Halaman Depan',b:'Depan',kunci:'depan',jenis:'kartu',gaya:'minimalis',font:21,efek:'bintang',hint:'Ketuk kartu untuk membukanya',deskripsi:'Huruf raksasa, satu lingkaran, dan ruang kosong yang percaya diri.',cocok:['juara','wisuda','terimakasih','ultah','umum'],untuk:['kerja','sahabat','pasangan'],varian:[{nama:'Hitam & Merah',a:'Hitam & Merah',tag:'hitam',c:{bg:'#FEF9F9',sf:'#FFFFFF',pr:'#CD1D23',ac:'#F5C518',ink:'#3D101A',mut:'#6D4A52',onpr:'#FFFFFF'},k:['#E0282E','#1D1D1F'],n:['#E0282E','#1D1D1F','#F5C518'],w:'E0282E 1D1D1F F5C518 D5D5D5|55665A A3AFA6|8A8A8A|EFEFEC F7F7F5 FFFFFF'},{nama:'Tinta Biru',a:'Tinta Biru',tag:'biru',c:{bg:'#F8FAFC',sf:'#FFFFFF',pr:'#1F4AA8',ac:'#F2B33D',ink:'#151634',mut:'#4E4F66',onpr:'#FFFFFF'},k:['#1F4AA8','#14305E'],n:['#1F4AA8','#14305E','#F2B33D'],w:'1F4AA8 14305E F2B33D C9D9F2|55776A A3BDB2|7F8AA0|E7EEFA F2F6FD FFFFFF'},{nama:'Jingga Elektrik',a:'Jingga Elektrik',tag:'oranye',c:{bg:'#FEF2EC',sf:'#FFFFFF',pr:'#99440E',ac:'#EBBE29',ink:'#401A14',mut:'#70504A',onpr:'#FFFFFF'},k:['#F2600F','#1E57D8'],n:['#F2600F','#1E57D8','#FFD02E'],w:'F2600F 1E57D8 FFD02E 10B5A4|3F9A78 93D6A8|F2A900|FCD9C5 FFEBA7 FEF7F3'},{nama:'Terakota & Zaitun',a:'Terakota & Zaitun',tag:'oranye',c:{bg:'#FAF1EE',sf:'#FFFFFF',pr:'#973C20',ac:'#E9A83B',ink:'#361618',mut:'#674D4E',onpr:'#FFFFFF'},k:['#BF4C28','#6E7F3A'],n:['#BF4C28','#6E7F3A','#E9A83B'],w:'BF4C28 6E7F3A E9A83B F1DFC0|6E7F3A A9B26A|C98A2C|F0D4CB F6DAAD FCF6F4'}]},
    {id:34,nama:'Satu Garis',b:'Garis',kunci:'garis',jenis:'kartu',gaya:'minimalis',font:2,efek:'hati',hint:'Ketuk kartu untuk membukanya',deskripsi:'Setangkai tulip dan hati digambar dengan satu garis yang tidak terputus.',cocok:['anniversary','maaf','terimakasih','umum'],untuk:['pasangan','ortu','sahabat'],varian:[{nama:'Terakota & Zaitun',a:'Terakota & Zaitun',tag:'oranye',c:{bg:'#FAF1EE',sf:'#FFFFFF',pr:'#973C20',ac:'#E9A83B',ink:'#361618',mut:'#674D4E',onpr:'#FFFFFF'},k:['#BF4C28','#6E7F3A'],n:['#BF4C28','#6E7F3A','#E9A83B'],w:'BF4C28 6E7F3A E9A83B F1DFC0|6E7F3A A9B26A|C98A2C|F0D4CB F6DAAD FCF6F4'},{nama:'Tinta Biru',a:'Tinta Biru',tag:'biru',c:{bg:'#F8FAFC',sf:'#FFFFFF',pr:'#1F4AA8',ac:'#F2B33D',ink:'#151634',mut:'#4E4F66',onpr:'#FFFFFF'},k:['#1F4AA8','#14305E'],n:['#1F4AA8','#14305E','#F2B33D'],w:'1F4AA8 14305E F2B33D C9D9F2|55776A A3BDB2|7F8AA0|E7EEFA F2F6FD FFFFFF'},{nama:'Sakura & Pinus',a:'Sakura & Pinus',tag:'pink',c:{bg:'#FCF1F4',sf:'#FFFFFF',pr:'#AD2051',ac:'#E3B561',ink:'#3C1629',mut:'#6C4D5C',onpr:'#FFFFFF'},k:['#DD4A7C','#4E9F6E'],n:['#DD4A7C','#4E9F6E','#F7C66B'],w:'DD4A7C 4E9F6E F7C66B F9B5CF|4F9E58 A3D27A|E3A93B|F7D4E0 FCE7C1 FDF6F8'},{nama:'Hutan & Tembaga',a:'Hutan & Tembaga',tag:'hijau',c:{bg:'#EEF3F1',sf:'#FFFFFF',pr:'#2A6345',ac:'#E6B450',ink:'#181E20',mut:'#4E5354',onpr:'#FFFFFF'},k:['#2C6748','#C7702F'],n:['#2C6748','#C7702F','#E6B450'],w:'2C6748 C7702F E6B450 D9CBA3|4C8A52 9DB97A|C98A2C|CCDBD3 F5E0B6 F4F7F6'}]},
    {id:35,nama:'Dapur Hangat',b:'Dapur',kunci:'dapur',jenis:'kartu',gaya:'pondok',font:15,efek:'hati',hint:'Ketuk kartu untuk membukanya',deskripsi:'Jendela dapur, teh mengepul, dan roti hangat. Rasanya seperti pulang.',cocok:['ortu','terimakasih','maaf','semangat','umum'],untuk:['ortu','sahabat','pasangan'],varian:[{nama:'Terakota & Zaitun',a:'Terakota & Zaitun',tag:'oranye',c:{bg:'#FAF1EE',sf:'#FFFFFF',pr:'#973C20',ac:'#E9A83B',ink:'#361618',mut:'#674D4E',onpr:'#FFFFFF'},k:['#BF4C28','#6E7F3A'],n:['#BF4C28','#6E7F3A','#E9A83B'],w:'BF4C28 6E7F3A E9A83B F1DFC0|6E7F3A A9B26A|C98A2C|F0D4CB F6DAAD FCF6F4'},{nama:'Kopi & Krem',a:'Kopi & Krem',tag:'coklat',c:{bg:'#F4F1EF',sf:'#FFFFFF',pr:'#7A4B2E',ac:'#EBC27A',ink:'#28171A',mut:'#5B4E4F',onpr:'#FFFFFF'},k:['#7A4B2E','#C9803F'],n:['#7A4B2E','#C9803F','#EBC27A'],w:'7A4B2E C9803F EBC27A 9BA57A|6E7F3A A9B26A|C08A3A|DFD4CD F7E5C7 F8F6F5'},{nama:'Teh Hijau',a:'Teh Hijau',tag:'hijau',c:{bg:'#F1F6EF',sf:'#FFFFFF',pr:'#3A6728',ac:'#E0C155',ink:'#1E261C',mut:'#535A51',onpr:'#FFFFFF'},k:['#4E8F3C','#E98B3A'],n:['#4E8F3C','#E98B3A','#F4D35E'],w:'4E8F3C E98B3A F4D35E 9CC78A|4F9E58 A3D27A|C98A2C|D5E4D0 FAEDBB F6F9F5'},{nama:'Koral & Krim',a:'Koral & Krim',tag:'oranye',c:{bg:'#FFF4F2',sf:'#FFFFFF',pr:'#B23011',ac:'#EBC77D',ink:'#421E22',mut:'#715456',onpr:'#FFFFFF'},k:['#F9735B','#4DB6AC'],n:['#F9735B','#4DB6AC','#FFD98A'],w:'F9735B 4DB6AC FFD98A F7B2C4|3FA88A 8EDDB4|E9A83B|FEDDD8 FFEFCE FFF8F7'}]},
    {id:36,nama:'Kebun Kecil',b:'Kebun',kunci:'kebunk',jenis:'kartu',gaya:'pondok',font:4,efek:'kelopak',hint:'Ketuk kartu untuk membukanya',deskripsi:'Jamur, bunga liar, dan kelinci di bawah spanduk kain.',cocok:['ultah','terimakasih','semangat','umum'],untuk:['anak','sahabat','ortu'],varian:[{nama:'Teh Hijau',a:'Teh Hijau',tag:'hijau',c:{bg:'#F1F6EF',sf:'#FFFFFF',pr:'#3A6728',ac:'#E0C155',ink:'#1E261C',mut:'#535A51',onpr:'#FFFFFF'},k:['#4E8F3C','#E98B3A'],n:['#4E8F3C','#E98B3A','#F4D35E'],w:'4E8F3C E98B3A F4D35E 9CC78A|4F9E58 A3D27A|C98A2C|D5E4D0 FAEDBB F6F9F5'},{nama:'Sakura & Pinus',a:'Sakura & Pinus',tag:'pink',c:{bg:'#FCF1F4',sf:'#FFFFFF',pr:'#AD2051',ac:'#E3B561',ink:'#3C1629',mut:'#6C4D5C',onpr:'#FFFFFF'},k:['#DD4A7C','#4E9F6E'],n:['#DD4A7C','#4E9F6E','#F7C66B'],w:'DD4A7C 4E9F6E F7C66B F9B5CF|4F9E58 A3D27A|E3A93B|F7D4E0 FCE7C1 FDF6F8'},{nama:'Mint & Persik',a:'Mint & Persik',tag:'tosca',c:{bg:'#EFFAF7',sf:'#FFFFFF',pr:'#1F6F5F',ac:'#EBCD6F',ink:'#183031',mut:'#4E6363',onpr:'#FFFFFF'},k:['#2FBF9F','#FF9270'],n:['#2FBF9F','#FF9270','#FFE07A'],w:'2FBF9F FF9270 FFE07A 9580F0|3FA88A 8EDDB4|F0B23C|CDF0E8 FFF2C7 F5FCFA'},{nama:'Kunyit & Marun',a:'Kunyit & Marun',tag:'kuning',c:{bg:'#FCF5EB',sf:'#FFFFFF',pr:'#83570C',ac:'#F6C445',ink:'#392212',mut:'#6A5748',onpr:'#FFFFFF'},k:['#CF8300','#8C1F3B'],n:['#CF8300','#8C1F3B','#F6C445'],w:'CF8300 8C1F3B F6C445 2F7A6B|6E7F3A A9B26A|B87A1E|F3E1C2 FBE6B1 FDF9F2'}]},
    {id:37,nama:'Rasi Cinta',b:'Rasi',kunci:'rasicinta',jenis:'kartu',gaya:'langit',font:13,efek:'bintang',hint:'Ketuk kartu untuk membukanya',deskripsi:'Bulan sabit, rasi bintang, dan garis emas di langit malam.',cocok:['anniversary','maaf','ultah','umum'],untuk:['pasangan'],varian:[{nama:'Navy & Emas',a:'Navy & Emas',tag:'biru',c:{bg:'#0D1A44',sf:'#243266',pr:'#ECC97A',ac:'#F8E2A4',ink:'#FDF9EF',mut:'#C1C1C4',onpr:'#1B1222'},k:['#E9C062','#6FA0EE'],n:['#E9C062','#6FA0EE','#F8E2A4'],w:'E9C062 6FA0EE F8E2A4 F08A7A|5E9E8A A2D0BC|E9C062|081230 14235A 0D1A44'},{nama:'Ungu & Emas',a:'Ungu & Emas',tag:'ungu',c:{bg:'#220F48',sf:'#402A6E',pr:'#F2CF7D',ac:'#FBE7AE',ink:'#FEF9F0',mut:'#C7BFC6',onpr:'#1B1222'},k:['#F0C766','#B98BFF'],n:['#F0C766','#B98BFF','#FBE7AE'],w:'F0C766 B98BFF FBE7AE FF9AB8|6FA88A ABD8BC|F0C766|170A33 321A63 220F48'},{nama:'Nebula',a:'Nebula',tag:'biru',c:{bg:'#121A48',sf:'#2C346B',pr:'#A0B0FF',ac:'#FFE08A',ink:'#F4F6FF',mut:'#BCBFD1',onpr:'#1B1222'},k:['#8FA2FF','#FF86C8'],n:['#8FA2FF','#FF86C8','#FFE08A'],w:'8FA2FF FF86C8 FFE08A 57E0C8|5FBF9A A0E2C0|FFE08A|090E2C 1C2560 121A48'},{nama:'Marun & Emas',a:'Marun & Emas',tag:'merah',c:{bg:'#340B18',sf:'#552331',pr:'#F1C978',ac:'#F9E2A6',ink:'#FDF9EF',mut:'#CBBEB9',onpr:'#1B1222'},k:['#EFC060','#F0788A'],n:['#EFC060','#F0788A','#F9E2A6'],w:'EFC060 F0788A F9E2A6 F5A86A|7FA36A B7CF9A|EFC060|25070F 481222 340B18'}]},
    {id:38,nama:'Astronaut Rindu',b:'Astronaut',kunci:'rindu',jenis:'kartu',gaya:'langit',font:4,efek:'bintang',hint:'Ketuk kartu untuk membukanya',deskripsi:'Astronaut kecil menggenggam balon hati, jauh tetapi tetap ingat pulang.',cocok:['anniversary','semangat','maaf','ultah','umum'],untuk:['pasangan','sahabat','anak'],varian:[{nama:'Nebula',a:'Nebula',tag:'biru',c:{bg:'#121A48',sf:'#2C346B',pr:'#A0B0FF',ac:'#FFE08A',ink:'#F4F6FF',mut:'#BCBFD1',onpr:'#1B1222'},k:['#8FA2FF','#FF86C8'],n:['#8FA2FF','#FF86C8','#FFE08A'],w:'8FA2FF FF86C8 FFE08A 57E0C8|5FBF9A A0E2C0|FFE08A|090E2C 1C2560 121A48'},{nama:'Aurora',a:'Aurora',tag:'tosca',c:{bg:'#07242F',sf:'#1C4151',pr:'#5CE5B3',ac:'#FFD86B',ink:'#ECFCF6',mut:'#B3C6C4',onpr:'#1B1222'},k:['#3FE0A5','#7C8CFF'],n:['#3FE0A5','#7C8CFF','#FFD86B'],w:'3FE0A5 7C8CFF FFD86B FF7EB6|3FBF8A 97E8BE|FFD86B|04161F 0B3344 07242F'},{nama:'Lavender & Lemon',a:'Lavender & Lemon',tag:'ungu',c:{bg:'#F6F4FD',sf:'#FFFFFF',pr:'#663BE1',ac:'#EBD374',ink:'#2A1D41',mut:'#5D5370',onpr:'#FFFFFF'},k:['#8E6DEB','#FFAF47'],n:['#8E6DEB','#FFAF47','#FFE680'],w:'8E6DEB FFAF47 FFE680 63C9D1|3FA88A 8EDDB4|F0B23C|E4DCFA FFF5CA F9F8FE'},{nama:'Neon Kota',a:'Neon Kota',tag:'pink',c:{bg:'#1B0B3D',sf:'#392363',pr:'#FF69B1',ac:'#FFE14D',ink:'#FFEDF6',mut:'#C6B5C8',onpr:'#1B1222'},k:['#FF4FA3','#22D3EE'],n:['#FF4FA3','#22D3EE','#FFE14D'],w:'FF4FA3 22D3EE FFE14D A06BFF|3CC08E 8DE0B0|FFE14D|0F0726 2A1257 1B0B3D'}]},
    {id:39,nama:'Kartu POW!',b:'Pow',kunci:'pow',jenis:'kartu',gaya:'popart',font:19,efek:'kembangapi',hint:'Ketuk kartu untuk membukanya',deskripsi:'Ledakan komik dengan titik raster dan tulisan yang nyaris melompat keluar.',cocok:['ultah','juara','wisuda','semangat','umum'],untuk:['sahabat','anak','kerja'],varian:[{nama:'Tomat & Langit',a:'Tomat & Langit',tag:'merah',c:{bg:'#FDEFEF',sf:'#FFFFFF',pr:'#AC2315',ac:'#EBB824',ink:'#3D131A',mut:'#6D4A4F',onpr:'#FFFFFF'},k:['#E23B2E','#2B7BE4'],n:['#E23B2E','#2B7BE4','#FFC928'],w:'E23B2E 2B7BE4 FFC928 FFF1E0|4F9E58 A3D27A|F2A900|F8D0CD FFE8A5 FEF5F5'},{nama:'Matahari & Biru',a:'Matahari & Biru',tag:'kuning',c:{bg:'#FEF7EC',sf:'#FFFFFF',pr:'#845B0C',ac:'#EBCD5C',ink:'#402713',mut:'#705B49',onpr:'#FFFFFF'},k:['#F29F05','#2A63D6'],n:['#F29F05','#2A63D6','#FFE066'],w:'F29F05 2A63D6 FFE066 E94F37|4F9E58 A3D27A|E59400|FCE8C3 FFF2BF FEFAF3'},{nama:'Memphis 90-an',a:'Memphis 90-an',tag:'pink',c:{bg:'#FFF1F6',sf:'#FFFFFF',pr:'#B8124F',ac:'#EBC200',ink:'#43172A',mut:'#724E5D',onpr:'#FFFFFF'},k:['#FF4F87','#2B6BFF'],n:['#FF4F87','#2B6BFF','#FFD400'],w:'FF4F87 2B6BFF FFD400 12B9A6|3FA88A 8EDDB4|FFC400|FFD5E2 FFED94 FFF6F9'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'}]},
    {id:40,nama:'Telepon Pop',b:'Telepon',kunci:'telepon',jenis:'kartu',gaya:'popart',font:19,efek:'konfeti',hint:'Ketuk kartu untuk membukanya',deskripsi:'Gagang telepon klasik berdering, balon katanya berisi pesanmu.',cocok:['maaf','terimakasih','ultah','semangat','umum'],untuk:['sahabat','pasangan'],varian:[{nama:'Toska & Fuchsia',a:'Toska & Fuchsia',tag:'tosca',c:{bg:'#EBF7F6',sf:'#FFFFFF',pr:'#096562',ac:'#EBB737',ink:'#0F272E',mut:'#465B60',onpr:'#FFFFFF'},k:['#00958C','#F0357F'],n:['#00958C','#F0357F','#FFC83D'],w:'00958C F0357F FFC83D 5A55E0|3F9A78 93D6A8|F2B21C|C2E6E3 FFE8AE F2FAF9'},{nama:'Tomat & Langit',a:'Tomat & Langit',tag:'merah',c:{bg:'#FDEFEF',sf:'#FFFFFF',pr:'#AC2315',ac:'#EBB824',ink:'#3D131A',mut:'#6D4A4F',onpr:'#FFFFFF'},k:['#E23B2E','#2B7BE4'],n:['#E23B2E','#2B7BE4','#FFC928'],w:'E23B2E 2B7BE4 FFC928 FFF1E0|4F9E58 A3D27A|F2A900|F8D0CD FFE8A5 FEF5F5'},{nama:'Matahari & Biru',a:'Matahari & Biru',tag:'kuning',c:{bg:'#FEF7EC',sf:'#FFFFFF',pr:'#845B0C',ac:'#EBCD5C',ink:'#402713',mut:'#705B49',onpr:'#FFFFFF'},k:['#F29F05','#2A63D6'],n:['#F29F05','#2A63D6','#FFE066'],w:'F29F05 2A63D6 FFE066 E94F37|4F9E58 A3D27A|E59400|FCE8C3 FFF2BF FEFAF3'},{nama:'Magenta & Limau',a:'Magenta & Limau',tag:'pink',c:{bg:'#FCEEF4',sf:'#FFFFFF',pr:'#AC154F',ac:'#EBC234',ink:'#3D0F26',mut:'#6D475A',onpr:'#FFFFFF'},k:['#E0246F','#6FB52A'],n:['#E0246F','#6FB52A','#FFD43A'],w:'E0246F 6FB52A FFD43A 5B3FD6|4F9E58 A3D27A|F2B21C|F8CADC FFEDAC FDF4F8'}]},
    {id:41,nama:'Hari Raya',b:'Raya',kunci:'raya',jenis:'kartu',gaya:'musiman',font:16,efek:'kembangapi',hint:'Ketuk kartu untuk membukanya',deskripsi:'Empat perayaan dalam satu desain: Lebaran, Imlek, Natal, dan Tahun Baru.',cocok:['lebaran','natal','terimakasih','umum'],untuk:['ortu','kerja','sahabat','pasangan'],varian:[{nama:'Zamrud & Emas',a:'Zamrud & Emas',tag:'hijau',c:{bg:'#072C24',sf:'#1C4C40',pr:'#EECB73',ac:'#F9E5A8',ink:'#FDF9EF',mut:'#C0C6BC',onpr:'#1B1222'},k:['#EBC25A','#4FC59A'],n:['#EBC25A','#4FC59A','#F9E5A8'],w:'EBC25A 4FC59A F9E5A8 F09A6A|49A67C 93D8B2|EBC25A|04201A 0B3E32 072C24'},{nama:'Tomat & Langit',a:'Tomat & Langit',tag:'merah',c:{bg:'#FDEFEF',sf:'#FFFFFF',pr:'#AC2315',ac:'#EBB824',ink:'#3D131A',mut:'#6D4A4F',onpr:'#FFFFFF'},k:['#E23B2E','#2B7BE4'],n:['#E23B2E','#2B7BE4','#FFC928'],w:'E23B2E 2B7BE4 FFC928 FFF1E0|4F9E58 A3D27A|F2A900|F8D0CD FFE8A5 FEF5F5'},{nama:'Hijau & Pink',a:'Hijau & Pink',tag:'hijau',c:{bg:'#EDF7F1',sf:'#FFFFFF',pr:'#116B35',ac:'#EBC039',ink:'#142720',mut:'#4A5B54',onpr:'#FFFFFF'},k:['#1A9850','#FF5FA2'],n:['#1A9850','#FF5FA2','#FFD23F'],w:'1A9850 FF5FA2 FFD23F 2D6CDF|4F9E58 A3D27A|F2B21C|C8E6D5 FFECAE F4FAF6'},{nama:'Navy & Emas',a:'Navy & Emas',tag:'biru',c:{bg:'#0D1A44',sf:'#243266',pr:'#ECC97A',ac:'#F8E2A4',ink:'#FDF9EF',mut:'#C1C1C4',onpr:'#1B1222'},k:['#E9C062','#6FA0EE'],n:['#E9C062','#6FA0EE','#F8E2A4'],w:'E9C062 6FA0EE F8E2A4 F08A7A|5E9E8A A2D0BC|E9C062|081230 14235A 0D1A44'}]},
    {id:42,nama:'Kue Raksasa',b:'Kue',kunci:'kueraksasa',jenis:'kartu',gaya:'musiman',font:18,efek:'konfeti',hint:'Ketuk kartu untuk membukanya',deskripsi:'Kue lima tingkat setinggi kartu, umurnya bisa ditulis di puncaknya.',cocok:['ultah','juara','umum'],untuk:['anak','sahabat','pasangan','ortu'],varian:[{nama:'Permen Kapas',a:'Permen Kapas',tag:'pink',c:{bg:'#FEF4F7',sf:'#FFFFFF',pr:'#BA1555',ac:'#EBCC65',ink:'#401C30',mut:'#705262',onpr:'#FFFFFF'},k:['#F0699F','#63ACF5'],n:['#F0699F','#63ACF5','#FFDF70'],w:'F0699F 63ACF5 FFDF70 86D3B0|3FA88A 8EDDB4|F0B23C|FBDBE8 FFF2C3 FEF8FA'},{nama:'Ungu & Mangga',a:'Ungu & Mangga',tag:'ungu',c:{bg:'#F4EFFC',sf:'#FFFFFF',pr:'#6E22DB',ac:'#EBC751',ink:'#26123F',mut:'#5A496E',onpr:'#FFFFFF'},k:['#7A35E0','#FF9A1F'],n:['#7A35E0','#FF9A1F','#FFD95A'],w:'7A35E0 FF9A1F FFD95A 18B6A4|3F9A78 93D6A8|F2B21C|DFCFF8 FFEFBA F8F5FD'},{nama:'Jingga Elektrik',a:'Jingga Elektrik',tag:'oranye',c:{bg:'#FEF2EC',sf:'#FFFFFF',pr:'#99440E',ac:'#EBBE29',ink:'#401A14',mut:'#70504A',onpr:'#FFFFFF'},k:['#F2600F','#1E57D8'],n:['#F2600F','#1E57D8','#FFD02E'],w:'F2600F 1E57D8 FFD02E 10B5A4|3F9A78 93D6A8|F2A900|FCD9C5 FFEBA7 FEF7F3'},{nama:'Biru Bayi & Ceri',a:'Biru Bayi & Ceri',tag:'biru',c:{bg:'#F1F7FE',sf:'#FFFFFF',pr:'#105EB6',ac:'#EBC361',ink:'#1D2542',mut:'#525A71',onpr:'#FFFFFF'},k:['#4C97F0','#F0526A'],n:['#4C97F0','#F0526A','#FFD56B'],w:'4C97F0 F0526A FFD56B 8A77E6|3FA88A 8EDDB4|F0B23C|D4E6FB FFEDC1 F6FAFE'}]},
    {id:43,nama:'Medali Tim',b:'Medali',kunci:'medalitim',jenis:'kartu',gaya:'elegan',font:5,efek:'konfeti',hint:'Ketuk kartu untuk membukanya',deskripsi:'Medali dan pita geometris untuk menghargai kerja keras rekan dan tim.',cocok:['juara','wisuda','terimakasih','umum'],untuk:['kerja','sahabat'],varian:[{nama:'Tinta Biru',a:'Tinta Biru',tag:'biru',c:{bg:'#F8FAFC',sf:'#FFFFFF',pr:'#1F4AA8',ac:'#F2B33D',ink:'#151634',mut:'#4E4F66',onpr:'#FFFFFF'},k:['#1F4AA8','#14305E'],n:['#1F4AA8','#14305E','#F2B33D'],w:'1F4AA8 14305E F2B33D C9D9F2|55776A A3BDB2|7F8AA0|E7EEFA F2F6FD FFFFFF'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Hutan & Tembaga',a:'Hutan & Tembaga',tag:'hijau',c:{bg:'#EEF3F1',sf:'#FFFFFF',pr:'#2A6345',ac:'#E6B450',ink:'#181E20',mut:'#4E5354',onpr:'#FFFFFF'},k:['#2C6748','#C7702F'],n:['#2C6748','#C7702F','#E6B450'],w:'2C6748 C7702F E6B450 D9CBA3|4C8A52 9DB97A|C98A2C|CCDBD3 F5E0B6 F4F7F6'},{nama:'Hitam & Emas',a:'Hitam & Emas',tag:'hitam',c:{bg:'#151210',sf:'#312B24',pr:'#EBC66C',ac:'#F6DE9A',ink:'#FDF8EE',mut:'#C3BFB7',onpr:'#1B1222'},k:['#E8BC52','#C98A2C'],n:['#E8BC52','#C98A2C','#F6DE9A'],w:'E8BC52 C98A2C F6DE9A A58BE0|6E9A6A A9C79A|E8BC52|0E0C0B 211B14 151210'}]},
    {id:44,nama:'Surat Resmi',b:'Resmi',kunci:'resmi',jenis:'kartu',gaya:'elegan',font:7,efek:'bintang',hint:'Ketuk kartu untuk membukanya',deskripsi:'Bingkai emas tipis dan monogram. Rapi untuk klien, atasan, dan mitra.',cocok:['terimakasih','wisuda','lebaran','natal','umum'],untuk:['kerja','ortu'],varian:[{nama:'Hitam & Emas',a:'Hitam & Emas',tag:'hitam',c:{bg:'#151210',sf:'#312B24',pr:'#EBC66C',ac:'#F6DE9A',ink:'#FDF8EE',mut:'#C3BFB7',onpr:'#1B1222'},k:['#E8BC52','#C98A2C'],n:['#E8BC52','#C98A2C','#F6DE9A'],w:'E8BC52 C98A2C F6DE9A A58BE0|6E9A6A A9C79A|E8BC52|0E0C0B 211B14 151210'},{nama:'Zamrud & Emas',a:'Zamrud & Emas',tag:'hijau',c:{bg:'#072C24',sf:'#1C4C40',pr:'#EECB73',ac:'#F9E5A8',ink:'#FDF9EF',mut:'#C0C6BC',onpr:'#1B1222'},k:['#EBC25A','#4FC59A'],n:['#EBC25A','#4FC59A','#F9E5A8'],w:'EBC25A 4FC59A F9E5A8 F09A6A|49A67C 93D8B2|EBC25A|04201A 0B3E32 072C24'},{nama:'Navy & Emas',a:'Navy & Emas',tag:'biru',c:{bg:'#0D1A44',sf:'#243266',pr:'#ECC97A',ac:'#F8E2A4',ink:'#FDF9EF',mut:'#C1C1C4',onpr:'#1B1222'},k:['#E9C062','#6FA0EE'],n:['#E9C062','#6FA0EE','#F8E2A4'],w:'E9C062 6FA0EE F8E2A4 F08A7A|5E9E8A A2D0BC|E9C062|081230 14235A 0D1A44'},{nama:'Marun & Emas',a:'Marun & Emas',tag:'merah',c:{bg:'#340B18',sf:'#552331',pr:'#F1C978',ac:'#F9E2A6',ink:'#FDF9EF',mut:'#CBBEB9',onpr:'#1B1222'},k:['#EFC060','#F0788A'],n:['#EFC060','#F0788A','#F9E2A6'],w:'EFC060 F0788A F9E2A6 F5A86A|7FA36A B7CF9A|EFC060|25070F 481222 340B18'}]}
    /*P32K-akhir*/
  ],
  kalSpesial: [
    {"id":1,"nama":"Kota Kecil","b":"Kota Kecil","kunci":"kota","font":5,"efek":"bintang","hint":"Ketuk jendela yang menyala","deskripsi":"Setiap hari satu rumah menyalakan lampunya. Di hari terakhir, seluruh kota bercahaya.","cocok":["ultah","anniversary","harih","umum"],"varian":[{"nama":"Malam Biru","a":"Malam","tag":"biru","c":{"bg":"#0F1A38","sf":"#252F4A","pr":"#FFD071","ac":"#7FC4FF","ink":"#F1F5FF","mut":"#A4ABBB","onpr":"#17130F"},"i":["#FFD071","#7FC4FF","#314D74","#7C8F5C","#9BA77E"],"k":["#FFD071","#7FC4FF"],"n":["#28407F","#FFD071","#7FC4FF"]},{"nama":"Emas Madu","a":"Madu","tag":"emas","c":{"bg":"#FFF8E8","sf":"#FFFFFF","pr":"#86561A","ac":"#C9503A","ink":"#3A2814","mut":"#736655","onpr":"#FFFFFF"},"i":["#86561A","#C9503A","#EFC6B4","#7C8F5C","#9BA77E"],"k":["#86561A","#C9503A"],"n":["#E7AE45","#E5745C","#FBE7BD"]},{"nama":"Pink Peoni","a":"Peoni","tag":"pink","c":{"bg":"#FFF2F6","sf":"#FFFFFF","pr":"#AA3466","ac":"#D99A3C","ink":"#411B30","mut":"#7D606E","onpr":"#FFFFFF"},"i":["#AA3466","#D99A3C","#F4D8BE","#7C8F5C","#9BA77E"],"k":["#AA3466","#D99A3C"],"n":["#EF7DA6","#F3C06C","#FFDCE8"]}]},
    {"id":2,"nama":"Pohon Harapan","b":"Pohon Harapan","kunci":"pohon","font":17,"efek":"kelopak","hint":"Ketuk amplop di ranting","deskripsi":"Amplop bergantung di pohon. Setiap yang dibuka berubah menjadi bunga.","cocok":["ramadhan","anniversary","umum"],"varian":[{"nama":"Hijau Mint","a":"Mint","tag":"hijau","c":{"bg":"#F0FAF4","sf":"#FFFFFF","pr":"#226B4B","ac":"#EE8F4A","ink":"#19352A","mut":"#5A6E66","onpr":"#FFFFFF"},"i":["#226B4B","#EE8F4A","#EFDAC1","#7C8F5C","#9BA77E"],"k":["#226B4B","#EE8F4A"],"n":["#52B788","#FFB47A","#D3F0E0"]},{"nama":"Pink Peoni","a":"Peoni","tag":"pink","c":{"bg":"#FFF2F6","sf":"#FFFFFF","pr":"#AA3466","ac":"#D99A3C","ink":"#411B30","mut":"#7D606E","onpr":"#FFFFFF"},"i":["#AA3466","#D99A3C","#F4D8BE","#7C8F5C","#9BA77E"],"k":["#AA3466","#D99A3C"],"n":["#EF7DA6","#F3C06C","#FFDCE8"]},{"nama":"Hitam Emas","a":"Noir","tag":"hitam","c":{"bg":"#171412","sf":"#2C2927","pr":"#EBC26B","ac":"#C85F4A","ink":"#FBF5EA","mut":"#ADA8A1","onpr":"#17130F"},"i":["#EBC26B","#C85F4A","#4C2A23","#7C8F5C","#9BA77E"],"k":["#EBC26B","#C85F4A"],"n":["#3A322B","#EBC26B","#C85F4A"]}]},
    {"id":3,"nama":"Kereta Hari","b":"Kereta Hari","kunci":"kereta","font":4,"efek":"confetti","hint":"Ketuk gerbong hari ini","deskripsi":"Kereta panjang dengan satu gerbong untuk setiap hari, berjalan menuju hari istimewa.","cocok":["ultah","harih","umum"],"varian":[{"nama":"Merah Beri","a":"Beri","tag":"merah","c":{"bg":"#FFF3F1","sf":"#FFFFFF","pr":"#B02A3A","ac":"#E9A23B","ink":"#421A1C","mut":"#7D6060","onpr":"#FFFFFF"},"i":["#B02A3A","#E9A23B","#F8DBBA","#7C8F5C","#9BA77E"],"k":["#B02A3A","#E9A23B"],"n":["#D9485A","#F6B35C","#FFDCD6"]},{"nama":"Biru Langit","a":"Langit","tag":"biru","c":{"bg":"#EEF7FF","sf":"#FFFFFF","pr":"#1F5AA6","ac":"#F2A33C","ink":"#17304E","mut":"#586B7F","onpr":"#FFFFFF"},"i":["#1F5AA6","#F2A33C","#EFDEC4","#7C8F5C","#9BA77E"],"k":["#1F5AA6","#F2A33C"],"n":["#4C94E8","#FFC26A","#D3E8FC"]},{"nama":"Hijau Mint","a":"Mint","tag":"hijau","c":{"bg":"#F0FAF4","sf":"#FFFFFF","pr":"#226B4B","ac":"#EE8F4A","ink":"#19352A","mut":"#5A6E66","onpr":"#FFFFFF"},"i":["#226B4B","#EE8F4A","#EFDAC1","#7C8F5C","#9BA77E"],"k":["#226B4B","#EE8F4A"],"n":["#52B788","#FFB47A","#D3F0E0"]}]},
    {"id":4,"nama":"Langit Rasi","b":"Langit Rasi","kunci":"rasi","font":7,"efek":"bintang","hint":"Ketuk bintang yang bersinar","deskripsi":"Setiap hadiah menyambungkan satu bintang. Setelah lengkap, terbentuk gambar hati.","cocok":["anniversary","ramadhan","umum"],"varian":[{"nama":"Malam Biru","a":"Malam","tag":"biru","c":{"bg":"#0F1A38","sf":"#252F4A","pr":"#FFD071","ac":"#7FC4FF","ink":"#F1F5FF","mut":"#A4ABBB","onpr":"#17130F"},"i":["#FFD071","#7FC4FF","#314D74","#7C8F5C","#9BA77E"],"k":["#FFD071","#7FC4FF"],"n":["#28407F","#FFD071","#7FC4FF"]},{"nama":"Hitam Emas","a":"Noir","tag":"hitam","c":{"bg":"#171412","sf":"#2C2927","pr":"#EBC26B","ac":"#C85F4A","ink":"#FBF5EA","mut":"#ADA8A1","onpr":"#17130F"},"i":["#EBC26B","#C85F4A","#4C2A23","#7C8F5C","#9BA77E"],"k":["#EBC26B","#C85F4A"],"n":["#3A322B","#EBC26B","#C85F4A"]},{"nama":"Senja Ungu","a":"Senja","tag":"ungu","c":{"bg":"#21143F","sf":"#352950","pr":"#F5B7D8","ac":"#FFD071","ink":"#F8F1FF","mut":"#AFA6BE","onpr":"#17130F"},"i":["#F5B7D8","#FFD071","#644C4E","#7C8F5C","#9BA77E"],"k":["#F5B7D8","#FFD071"],"n":["#4A2E86","#F5B7D8","#FFD071"]}]},
    {"id":5,"nama":"Peta Petualangan","b":"Peta Petualangan","kunci":"peta","font":18,"efek":"confetti","hint":"Ketuk pulau berikutnya","deskripsi":"Jalur dari pulau ke pulau seperti peta permainan, berakhir di istana hadiah.","cocok":["ultah","harih","umum"],"varian":[{"nama":"Tosca Laut","a":"Laut","tag":"tosca","c":{"bg":"#EDFAF8","sf":"#FFFFFF","pr":"#0F6B66","ac":"#FF8E6B","ink":"#123835","mut":"#55706D","onpr":"#FFFFFF"},"i":["#0F6B66","#FF8E6B","#F2DACE","#7C8F5C","#9BA77E"],"k":["#0F6B66","#FF8E6B"],"n":["#36B5AC","#FFA98C","#CDF0EC"]},{"nama":"Hijau Mint","a":"Mint","tag":"hijau","c":{"bg":"#F0FAF4","sf":"#FFFFFF","pr":"#226B4B","ac":"#EE8F4A","ink":"#19352A","mut":"#5A6E66","onpr":"#FFFFFF"},"i":["#226B4B","#EE8F4A","#EFDAC1","#7C8F5C","#9BA77E"],"k":["#226B4B","#EE8F4A"],"n":["#52B788","#FFB47A","#D3F0E0"]},{"nama":"Ungu Mimpi","a":"Mimpi","tag":"ungu","c":{"bg":"#F7F2FF","sf":"#FFFFFF","pr":"#6340A8","ac":"#EE8FB4","ink":"#2D1F4C","mut":"#6D6384","onpr":"#FFFFFF"},"i":["#6340A8","#EE8FB4","#F4D4E8","#7C8F5C","#9BA77E"],"k":["#6340A8","#EE8FB4"],"n":["#9874E0","#F7A8C6","#E7DBFB"]}]},
    {"id":6,"nama":"Rak Kenangan","b":"Rak Kenangan","kunci":"rak","font":1,"efek":"hati","hint":"Ketuk toples di rak","deskripsi":"Rak kayu berisi toples kaca. Setiap hari satu toples menyala dan membuka isinya.","cocok":["anniversary","umum","ultah"],"varian":[{"nama":"Emas Madu","a":"Madu","tag":"emas","c":{"bg":"#FFF8E8","sf":"#FFFFFF","pr":"#86561A","ac":"#C9503A","ink":"#3A2814","mut":"#736655","onpr":"#FFFFFF"},"i":["#86561A","#C9503A","#EFC6B4","#7C8F5C","#9BA77E"],"k":["#86561A","#C9503A"],"n":["#E7AE45","#E5745C","#FBE7BD"]},{"nama":"Pink Peoni","a":"Peoni","tag":"pink","c":{"bg":"#FFF2F6","sf":"#FFFFFF","pr":"#AA3466","ac":"#D99A3C","ink":"#411B30","mut":"#7D606E","onpr":"#FFFFFF"},"i":["#AA3466","#D99A3C","#F4D8BE","#7C8F5C","#9BA77E"],"k":["#AA3466","#D99A3C"],"n":["#EF7DA6","#F3C06C","#FFDCE8"]},{"nama":"Hijau Mint","a":"Mint","tag":"hijau","c":{"bg":"#F0FAF4","sf":"#FFFFFF","pr":"#226B4B","ac":"#EE8F4A","ink":"#19352A","mut":"#5A6E66","onpr":"#FFFFFF"},"i":["#226B4B","#EE8F4A","#EFDAC1","#7C8F5C","#9BA77E"],"k":["#226B4B","#EE8F4A"],"n":["#52B788","#FFB47A","#D3F0E0"]}]},
    /*P32L*/
    {id:7,nama:'Kebun Satwa',b:'Satwa',kunci:'kebun',jenis:'bulan',gaya:'kartun',font:18,efek:'konfeti',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Setiap bulan satu tokoh kartun menjaga kalender. Tanggal penting menjadi balon bintang.',cocok:['anak','keluarga'],varian:[{nama:'Permen Kapas',a:'Permen Kapas',tag:'pink',c:{bg:'#FEF4F7',sf:'#FFFFFF',pr:'#BA1555',ac:'#EBCC65',ink:'#401C30',mut:'#705262',onpr:'#FFFFFF'},k:['#F0699F','#63ACF5'],n:['#F0699F','#63ACF5','#FFDF70'],w:'F0699F 63ACF5 FFDF70 86D3B0|3FA88A 8EDDB4|F0B23C|FBDBE8 FFF2C3 FEF8FA'},{nama:'Mint & Persik',a:'Mint & Persik',tag:'tosca',c:{bg:'#EFFAF7',sf:'#FFFFFF',pr:'#1F6F5F',ac:'#EBCD6F',ink:'#183031',mut:'#4E6363',onpr:'#FFFFFF'},k:['#2FBF9F','#FF9270'],n:['#2FBF9F','#FF9270','#FFE07A'],w:'2FBF9F FF9270 FFE07A 9580F0|3FA88A 8EDDB4|F0B23C|CDF0E8 FFF2C7 F5FCFA'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Matahari & Biru',a:'Matahari & Biru',tag:'kuning',c:{bg:'#FEF7EC',sf:'#FFFFFF',pr:'#845B0C',ac:'#EBCD5C',ink:'#402713',mut:'#705B49',onpr:'#FFFFFF'},k:['#F29F05','#2A63D6'],n:['#F29F05','#2A63D6','#FFE066'],w:'F29F05 2A63D6 FFE066 E94F37|4F9E58 A3D27A|E59400|FCE8C3 FFF2BF FEFAF3'}]},
    {id:8,nama:'Markas Misi',b:'Misi',kunci:'markas',jenis:'bulan',gaya:'superhero',font:18,efek:'bintang',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Papan misi pahlawan: tanggal segi enam, daftar misi bulanan, dan stempel \'beres\'.',cocok:['target','anak'],varian:[{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Tomat & Langit',a:'Tomat & Langit',tag:'merah',c:{bg:'#FDEFEF',sf:'#FFFFFF',pr:'#AC2315',ac:'#EBB824',ink:'#3D131A',mut:'#6D4A4F',onpr:'#FFFFFF'},k:['#E23B2E','#2B7BE4'],n:['#E23B2E','#2B7BE4','#FFC928'],w:'E23B2E 2B7BE4 FFC928 FFF1E0|4F9E58 A3D27A|F2A900|F8D0CD FFE8A5 FEF5F5'},{nama:'Neon Kota',a:'Neon Kota',tag:'pink',c:{bg:'#1B0B3D',sf:'#392363',pr:'#FF69B1',ac:'#FFE14D',ink:'#FFEDF6',mut:'#C6B5C8',onpr:'#1B1222'},k:['#FF4FA3','#22D3EE'],n:['#FF4FA3','#22D3EE','#FFE14D'],w:'FF4FA3 22D3EE FFE14D A06BFF|3CC08E 8DE0B0|FFE14D|0F0726 2A1257 1B0B3D'},{nama:'Ungu & Mangga',a:'Ungu & Mangga',tag:'ungu',c:{bg:'#F4EFFC',sf:'#FFFFFF',pr:'#6E22DB',ac:'#EBC751',ink:'#26123F',mut:'#5A496E',onpr:'#FFFFFF'},k:['#7A35E0','#FF9A1F'],n:['#7A35E0','#FF9A1F','#FFD95A'],w:'7A35E0 FF9A1F FFD95A 18B6A4|3F9A78 93D6A8|F2B21C|DFCFF8 FFEFBA F8F5FD'}]},
    {id:9,nama:'Dua Belas Daerah',b:'Daerah',kunci:'daerah',jenis:'bulan',gaya:'adat',font:16,efek:'kelopak',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Setiap bulan satu daerah: rumah, busana, dan motif kainnya. Dari Jawa sampai Papua.',cocok:['keluarga','ibadah'],varian:[{nama:'Pasar Sore',a:'Pasar Sore',tag:'merah',c:{bg:'#FDF4EA',sf:'#FFFFFF',pr:'#B93228',ac:'#F2C14E',ink:'#381219',mut:'#694B4D',onpr:'#FFFFFF'},k:['#C8352B','#22577A'],n:['#C8352B','#22577A','#F2C14E'],w:'C8352B 22577A F2C14E 57A773|4F9E58 A3D27A|D9951E|F8E6CE FDF1DA FFFAF0'},{nama:'Hijau & Pink',a:'Hijau & Pink',tag:'hijau',c:{bg:'#EDF7F1',sf:'#FFFFFF',pr:'#116B35',ac:'#EBC039',ink:'#142720',mut:'#4A5B54',onpr:'#FFFFFF'},k:['#1A9850','#FF5FA2'],n:['#1A9850','#FF5FA2','#FFD23F'],w:'1A9850 FF5FA2 FFD23F 2D6CDF|4F9E58 A3D27A|F2B21C|C8E6D5 FFECAE F4FAF6'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Ungu & Mangga',a:'Ungu & Mangga',tag:'ungu',c:{bg:'#F4EFFC',sf:'#FFFFFF',pr:'#6E22DB',ac:'#EBC751',ink:'#26123F',mut:'#5A496E',onpr:'#FFFFFF'},k:['#7A35E0','#FF9A1F'],n:['#7A35E0','#FF9A1F','#FFD95A'],w:'7A35E0 FF9A1F FFD95A 18B6A4|3F9A78 93D6A8|F2B21C|DFCFF8 FFEFBA F8F5FD'}]},
    {id:10,nama:'Kain Bulanan',b:'Kain',kunci:'kain',jenis:'bulan',gaya:'adat',font:16,efek:'kelopak',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Motif kain memenuhi separuh halaman, tanggal pentingnya ditandai emas.',cocok:['ibadah','keluarga','target'],varian:[{nama:'Bata & Nila',a:'Bata & Nila',tag:'merah',c:{bg:'#F9EFEE',sf:'#FFFFFF',pr:'#9E3428',ac:'#E7A93C',ink:'#321319',mut:'#644A4E',onpr:'#FFFFFF'},k:['#A8382A','#2C4F86'],n:['#A8382A','#2C4F86','#E7A93C'],w:'A8382A 2C4F86 E7A93C E9D3B0|6E7F3A A9B26A|C98A2C|EACFCC F5DBAD FBF5F4'},{nama:'Zamrud & Emas',a:'Zamrud & Emas',tag:'hijau',c:{bg:'#072C24',sf:'#1C4C40',pr:'#EECB73',ac:'#F9E5A8',ink:'#FDF9EF',mut:'#C0C6BC',onpr:'#1B1222'},k:['#EBC25A','#4FC59A'],n:['#EBC25A','#4FC59A','#F9E5A8'],w:'EBC25A 4FC59A F9E5A8 F09A6A|49A67C 93D8B2|EBC25A|04201A 0B3E32 072C24'},{nama:'Marun & Emas',a:'Marun & Emas',tag:'merah',c:{bg:'#340B18',sf:'#552331',pr:'#F1C978',ac:'#F9E2A6',ink:'#FDF9EF',mut:'#CBBEB9',onpr:'#1B1222'},k:['#EFC060','#F0788A'],n:['#EFC060','#F0788A','#F9E2A6'],w:'EFC060 F0788A F9E2A6 F5A86A|7FA36A B7CF9A|EFC060|25070F 481222 340B18'},{nama:'Kunyit & Marun',a:'Kunyit & Marun',tag:'kuning',c:{bg:'#FCF5EB',sf:'#FFFFFF',pr:'#83570C',ac:'#F6C445',ink:'#392212',mut:'#6A5748',onpr:'#FFFFFF'},k:['#CF8300','#8C1F3B'],n:['#CF8300','#8C1F3B','#F6C445'],w:'CF8300 8C1F3B F6C445 2F7A6B|6E7F3A A9B26A|B87A1E|F3E1C2 FBE6B1 FDF9F2'}]},
    {id:11,nama:'Bunga Bulan Ini',b:'Bunga',kunci:'bulanbunga',jenis:'bulan',gaya:'bunga',font:2,efek:'kelopak',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Dua belas bunga untuk dua belas bulan, mekar di belakang tanggal pentingmu.',cocok:['keluarga','target'],varian:[{nama:'Sakura & Pinus',a:'Sakura & Pinus',tag:'pink',c:{bg:'#FCF1F4',sf:'#FFFFFF',pr:'#AD2051',ac:'#E3B561',ink:'#3C1629',mut:'#6C4D5C',onpr:'#FFFFFF'},k:['#DD4A7C','#4E9F6E'],n:['#DD4A7C','#4E9F6E','#F7C66B'],w:'DD4A7C 4E9F6E F7C66B F9B5CF|4F9E58 A3D27A|E3A93B|F7D4E0 FCE7C1 FDF6F8'},{nama:'Lavender & Lemon',a:'Lavender & Lemon',tag:'ungu',c:{bg:'#F6F4FD',sf:'#FFFFFF',pr:'#663BE1',ac:'#EBD374',ink:'#2A1D41',mut:'#5D5370',onpr:'#FFFFFF'},k:['#8E6DEB','#FFAF47'],n:['#8E6DEB','#FFAF47','#FFE680'],w:'8E6DEB FFAF47 FFE680 63C9D1|3FA88A 8EDDB4|F0B23C|E4DCFA FFF5CA F9F8FE'},{nama:'Teh Hijau',a:'Teh Hijau',tag:'hijau',c:{bg:'#F1F6EF',sf:'#FFFFFF',pr:'#3A6728',ac:'#E0C155',ink:'#1E261C',mut:'#535A51',onpr:'#FFFFFF'},k:['#4E8F3C','#E98B3A'],n:['#4E8F3C','#E98B3A','#F4D35E'],w:'4E8F3C E98B3A F4D35E 9CC78A|4F9E58 A3D27A|C98A2C|D5E4D0 FAEDBB F6F9F5'},{nama:'Koral & Krim',a:'Koral & Krim',tag:'oranye',c:{bg:'#FFF4F2',sf:'#FFFFFF',pr:'#B23011',ac:'#EBC77D',ink:'#421E22',mut:'#715456',onpr:'#FFFFFF'},k:['#F9735B','#4DB6AC'],n:['#F9735B','#4DB6AC','#FFD98A'],w:'F9735B 4DB6AC FFD98A F7B2C4|3FA88A 8EDDB4|E9A83B|FEDDD8 FFEFCE FFF8F7'}]},
    {id:12,nama:'Rumah Kaca',b:'Rumah Kaca',kunci:'rumahkaca',jenis:'bulan',gaya:'bunga',font:5,efek:'daun',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Lengkung daun tropis dan baris kebiasaan baik yang bisa dicentang tiap hari.',cocok:['target','keluarga'],varian:[{nama:'Hutan & Tembaga',a:'Hutan & Tembaga',tag:'hijau',c:{bg:'#EEF3F1',sf:'#FFFFFF',pr:'#2A6345',ac:'#E6B450',ink:'#181E20',mut:'#4E5354',onpr:'#FFFFFF'},k:['#2C6748','#C7702F'],n:['#2C6748','#C7702F','#E6B450'],w:'2C6748 C7702F E6B450 D9CBA3|4C8A52 9DB97A|C98A2C|CCDBD3 F5E0B6 F4F7F6'},{nama:'Aurora',a:'Aurora',tag:'tosca',c:{bg:'#07242F',sf:'#1C4151',pr:'#5CE5B3',ac:'#FFD86B',ink:'#ECFCF6',mut:'#B3C6C4',onpr:'#1B1222'},k:['#3FE0A5','#7C8CFF'],n:['#3FE0A5','#7C8CFF','#FFD86B'],w:'3FE0A5 7C8CFF FFD86B FF7EB6|3FBF8A 97E8BE|FFD86B|04161F 0B3344 07242F'},{nama:'Teh Hijau',a:'Teh Hijau',tag:'hijau',c:{bg:'#F1F6EF',sf:'#FFFFFF',pr:'#3A6728',ac:'#E0C155',ink:'#1E261C',mut:'#535A51',onpr:'#FFFFFF'},k:['#4E8F3C','#E98B3A'],n:['#4E8F3C','#E98B3A','#F4D35E'],w:'4E8F3C E98B3A F4D35E 9CC78A|4F9E58 A3D27A|C98A2C|D5E4D0 FAEDBB F6F9F5'},{nama:'Terakota & Zaitun',a:'Terakota & Zaitun',tag:'oranye',c:{bg:'#FAF1EE',sf:'#FFFFFF',pr:'#973C20',ac:'#E9A83B',ink:'#361618',mut:'#674D4E',onpr:'#FFFFFF'},k:['#BF4C28','#6E7F3A'],n:['#BF4C28','#6E7F3A','#E9A83B'],w:'BF4C28 6E7F3A E9A83B F1DFC0|6E7F3A A9B26A|C98A2C|F0D4CB F6DAAD FCF6F4'}]},
    {id:13,nama:'Angka Raksasa',b:'Angka',kunci:'angka',jenis:'bulan',gaya:'tipografi',font:21,efek:'bintang',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Nomor bulan sebesar layar. Tegas, kontras, dan terbaca dari jauh.',cocok:['target','tabungan','keluarga'],varian:[{nama:'Hitam & Merah',a:'Hitam & Merah',tag:'hitam',c:{bg:'#FEF9F9',sf:'#FFFFFF',pr:'#CD1D23',ac:'#F5C518',ink:'#3D101A',mut:'#6D4A52',onpr:'#FFFFFF'},k:['#E0282E','#1D1D1F'],n:['#E0282E','#1D1D1F','#F5C518'],w:'E0282E 1D1D1F F5C518 D5D5D5|55665A A3AFA6|8A8A8A|EFEFEC F7F7F5 FFFFFF'},{nama:'Tinta Biru',a:'Tinta Biru',tag:'biru',c:{bg:'#F8FAFC',sf:'#FFFFFF',pr:'#1F4AA8',ac:'#F2B33D',ink:'#151634',mut:'#4E4F66',onpr:'#FFFFFF'},k:['#1F4AA8','#14305E'],n:['#1F4AA8','#14305E','#F2B33D'],w:'1F4AA8 14305E F2B33D C9D9F2|55776A A3BDB2|7F8AA0|E7EEFA F2F6FD FFFFFF'},{nama:'Jingga Elektrik',a:'Jingga Elektrik',tag:'oranye',c:{bg:'#FEF2EC',sf:'#FFFFFF',pr:'#99440E',ac:'#EBBE29',ink:'#401A14',mut:'#70504A',onpr:'#FFFFFF'},k:['#F2600F','#1E57D8'],n:['#F2600F','#1E57D8','#FFD02E'],w:'F2600F 1E57D8 FFD02E 10B5A4|3F9A78 93D6A8|F2A900|FCD9C5 FFEBA7 FEF7F3'},{nama:'Hitam & Emas',a:'Hitam & Emas',tag:'hitam',c:{bg:'#151210',sf:'#312B24',pr:'#EBC66C',ac:'#F6DE9A',ink:'#FDF8EE',mut:'#C3BFB7',onpr:'#1B1222'},k:['#E8BC52','#C98A2C'],n:['#E8BC52','#C98A2C','#F6DE9A'],w:'E8BC52 C98A2C F6DE9A A58BE0|6E9A6A A9C79A|E8BC52|0E0C0B 211B14 151210'}]},
    {id:14,nama:'Blok Warna',b:'Blok',kunci:'blok',jenis:'bulan',gaya:'tipografi',font:21,efek:'konfeti',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Tujuh kolom, tujuh warna. Harinya langsung ketemu tanpa membaca.',cocok:['target','anak','keluarga'],varian:[{nama:'Memphis 90-an',a:'Memphis 90-an',tag:'pink',c:{bg:'#FFF1F6',sf:'#FFFFFF',pr:'#B8124F',ac:'#EBC200',ink:'#43172A',mut:'#724E5D',onpr:'#FFFFFF'},k:['#FF4F87','#2B6BFF'],n:['#FF4F87','#2B6BFF','#FFD400'],w:'FF4F87 2B6BFF FFD400 12B9A6|3FA88A 8EDDB4|FFC400|FFD5E2 FFED94 FFF6F9'},{nama:'Toska & Fuchsia',a:'Toska & Fuchsia',tag:'tosca',c:{bg:'#EBF7F6',sf:'#FFFFFF',pr:'#096562',ac:'#EBB737',ink:'#0F272E',mut:'#465B60',onpr:'#FFFFFF'},k:['#00958C','#F0357F'],n:['#00958C','#F0357F','#FFC83D'],w:'00958C F0357F FFC83D 5A55E0|3F9A78 93D6A8|F2B21C|C2E6E3 FFE8AE F2FAF9'},{nama:'Laut Tropis',a:'Laut Tropis',tag:'biru',c:{bg:'#EBF4F9',sf:'#FFFFFF',pr:'#0C5F8A',ac:'#EBBF5C',ink:'#0F1F37',mut:'#465468',onpr:'#FFFFFF'},k:['#0077B6','#FF8C42'],n:['#0077B6','#FF8C42','#FFD166'],w:'0077B6 FF8C42 FFD166 06B6A0|3F9A78 93D6A8|F0B23C|C2DEED FFECBF F2F8FB'},{nama:'Matahari & Biru',a:'Matahari & Biru',tag:'kuning',c:{bg:'#FEF7EC',sf:'#FFFFFF',pr:'#845B0C',ac:'#EBCD5C',ink:'#402713',mut:'#705B49',onpr:'#FFFFFF'},k:['#F29F05','#2A63D6'],n:['#F29F05','#2A63D6','#FFE066'],w:'F29F05 2A63D6 FFE066 E94F37|4F9E58 A3D27A|E59400|FCE8C3 FFF2BF FEFAF3'}]},
    {id:15,nama:'Vinil 70',b:'Vinil',kunci:'vinil70',jenis:'bulan',gaya:'retro',font:20,efek:'konfeti',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Matahari bergaris dan piringan hitam yang berputar mengikuti hari berjalan.',cocok:['keluarga','target'],varian:[{nama:'Vinil 70-an',a:'Vinil 70-an',tag:'oranye',c:{bg:'#FEF3E2',sf:'#FFFFFF',pr:'#A73F14',ac:'#F4B41A',ink:'#3C1817',mut:'#6D4F4A',onpr:'#FFFFFF'},k:['#D9531E','#1F8A84'],n:['#D9531E','#1F8A84','#F4B41A'],w:'D9531E 1F8A84 F4B41A 8C2F39|6E7F3A A9B26A|D9951E|F7E3BF FBEFD2 FFF8E8'},{nama:'Pasar Sore',a:'Pasar Sore',tag:'merah',c:{bg:'#FDF4EA',sf:'#FFFFFF',pr:'#B93228',ac:'#F2C14E',ink:'#381219',mut:'#694B4D',onpr:'#FFFFFF'},k:['#C8352B','#22577A'],n:['#C8352B','#22577A','#F2C14E'],w:'C8352B 22577A F2C14E 57A773|4F9E58 A3D27A|D9951E|F8E6CE FDF1DA FFFAF0'},{nama:'Kunyit & Marun',a:'Kunyit & Marun',tag:'kuning',c:{bg:'#FCF5EB',sf:'#FFFFFF',pr:'#83570C',ac:'#F6C445',ink:'#392212',mut:'#6A5748',onpr:'#FFFFFF'},k:['#CF8300','#8C1F3B'],n:['#CF8300','#8C1F3B','#F6C445'],w:'CF8300 8C1F3B F6C445 2F7A6B|6E7F3A A9B26A|B87A1E|F3E1C2 FBE6B1 FDF9F2'},{nama:'Bara Malam',a:'Bara Malam',tag:'oranye',c:{bg:'#2C0E12',sf:'#52262A',pr:'#FF9C67',ac:'#FFD66B',ink:'#FFF3ED',mut:'#CABAB6',onpr:'#1B1222'},k:['#FF8A4C','#FF4F6D'],n:['#FF8A4C','#FF4F6D','#FFD66B'],w:'FF8A4C FF4F6D FFD66B 7AD0E8|6FB07A B0DCA6|FFD66B|1C0A0C 45161A 2C0E12'}]},
    {id:16,nama:'Arkade 90',b:'Arkade',kunci:'arkade',jenis:'bulan',gaya:'retro',font:20,efek:'kembangapi',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Tanggal menjadi tombol arkade. Target yang selesai menambah skor.',cocok:['anak','target','tabungan'],varian:[{nama:'Neon Kota',a:'Neon Kota',tag:'pink',c:{bg:'#1B0B3D',sf:'#392363',pr:'#FF69B1',ac:'#FFE14D',ink:'#FFEDF6',mut:'#C6B5C8',onpr:'#1B1222'},k:['#FF4FA3','#22D3EE'],n:['#FF4FA3','#22D3EE','#FFE14D'],w:'FF4FA3 22D3EE FFE14D A06BFF|3CC08E 8DE0B0|FFE14D|0F0726 2A1257 1B0B3D'},{nama:'Memphis 90-an',a:'Memphis 90-an',tag:'pink',c:{bg:'#FFF1F6',sf:'#FFFFFF',pr:'#B8124F',ac:'#EBC200',ink:'#43172A',mut:'#724E5D',onpr:'#FFFFFF'},k:['#FF4F87','#2B6BFF'],n:['#FF4F87','#2B6BFF','#FFD400'],w:'FF4F87 2B6BFF FFD400 12B9A6|3FA88A 8EDDB4|FFC400|FFD5E2 FFED94 FFF6F9'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Ungu & Mangga',a:'Ungu & Mangga',tag:'ungu',c:{bg:'#F4EFFC',sf:'#FFFFFF',pr:'#6E22DB',ac:'#EBC751',ink:'#26123F',mut:'#5A496E',onpr:'#FFFFFF'},k:['#7A35E0','#FF9A1F'],n:['#7A35E0','#FF9A1F','#FFD95A'],w:'7A35E0 FF9A1F FFD95A 18B6A4|3F9A78 93D6A8|F2B21C|DFCFF8 FFEFBA F8F5FD'}]},
    {id:17,nama:'Fase Bulan',b:'Fase',kunci:'fase',jenis:'bulan',gaya:'langit',font:13,efek:'bintang',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Setiap tanggal menampilkan bentuk bulan malam itu, dihitung dari peredarannya.',cocok:['ibadah','keluarga','target'],varian:[{nama:'Navy & Emas',a:'Navy & Emas',tag:'biru',c:{bg:'#0D1A44',sf:'#243266',pr:'#ECC97A',ac:'#F8E2A4',ink:'#FDF9EF',mut:'#C1C1C4',onpr:'#1B1222'},k:['#E9C062','#6FA0EE'],n:['#E9C062','#6FA0EE','#F8E2A4'],w:'E9C062 6FA0EE F8E2A4 F08A7A|5E9E8A A2D0BC|E9C062|081230 14235A 0D1A44'},{nama:'Nebula',a:'Nebula',tag:'biru',c:{bg:'#121A48',sf:'#2C346B',pr:'#A0B0FF',ac:'#FFE08A',ink:'#F4F6FF',mut:'#BCBFD1',onpr:'#1B1222'},k:['#8FA2FF','#FF86C8'],n:['#8FA2FF','#FF86C8','#FFE08A'],w:'8FA2FF FF86C8 FFE08A 57E0C8|5FBF9A A0E2C0|FFE08A|090E2C 1C2560 121A48'},{nama:'Ungu & Emas',a:'Ungu & Emas',tag:'ungu',c:{bg:'#220F48',sf:'#402A6E',pr:'#F2CF7D',ac:'#FBE7AE',ink:'#FEF9F0',mut:'#C7BFC6',onpr:'#1B1222'},k:['#F0C766','#B98BFF'],n:['#F0C766','#B98BFF','#FBE7AE'],w:'F0C766 B98BFF FBE7AE FF9AB8|6FA88A ABD8BC|F0C766|170A33 321A63 220F48'},{nama:'Aurora',a:'Aurora',tag:'tosca',c:{bg:'#07242F',sf:'#1C4151',pr:'#5CE5B3',ac:'#FFD86B',ink:'#ECFCF6',mut:'#B3C6C4',onpr:'#1B1222'},k:['#3FE0A5','#7C8CFF'],n:['#3FE0A5','#7C8CFF','#FFD86B'],w:'3FE0A5 7C8CFF FFD86B FF7EB6|3FBF8A 97E8BE|FFD86B|04161F 0B3344 07242F'}]},
    {id:18,nama:'Roket Target',b:'Roket',kunci:'rokettarget',jenis:'bulan',gaya:'langit',font:4,efek:'kembangapi',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Roket naik setiap target selesai, sampai mendarat di planet impian.',cocok:['target','tabungan','anak'],varian:[{nama:'Nebula',a:'Nebula',tag:'biru',c:{bg:'#121A48',sf:'#2C346B',pr:'#A0B0FF',ac:'#FFE08A',ink:'#F4F6FF',mut:'#BCBFD1',onpr:'#1B1222'},k:['#8FA2FF','#FF86C8'],n:['#8FA2FF','#FF86C8','#FFE08A'],w:'8FA2FF FF86C8 FFE08A 57E0C8|5FBF9A A0E2C0|FFE08A|090E2C 1C2560 121A48'},{nama:'Lavender & Lemon',a:'Lavender & Lemon',tag:'ungu',c:{bg:'#F6F4FD',sf:'#FFFFFF',pr:'#663BE1',ac:'#EBD374',ink:'#2A1D41',mut:'#5D5370',onpr:'#FFFFFF'},k:['#8E6DEB','#FFAF47'],n:['#8E6DEB','#FFAF47','#FFE680'],w:'8E6DEB FFAF47 FFE680 63C9D1|3FA88A 8EDDB4|F0B23C|E4DCFA FFF5CA F9F8FE'},{nama:'Jingga Elektrik',a:'Jingga Elektrik',tag:'oranye',c:{bg:'#FEF2EC',sf:'#FFFFFF',pr:'#99440E',ac:'#EBBE29',ink:'#401A14',mut:'#70504A',onpr:'#FFFFFF'},k:['#F2600F','#1E57D8'],n:['#F2600F','#1E57D8','#FFD02E'],w:'F2600F 1E57D8 FFD02E 10B5A4|3F9A78 93D6A8|F2A900|FCD9C5 FFEBA7 FEF7F3'},{nama:'Aurora',a:'Aurora',tag:'tosca',c:{bg:'#07242F',sf:'#1C4151',pr:'#5CE5B3',ac:'#FFD86B',ink:'#ECFCF6',mut:'#B3C6C4',onpr:'#1B1222'},k:['#3FE0A5','#7C8CFF'],n:['#3FE0A5','#7C8CFF','#FFD86B'],w:'3FE0A5 7C8CFF FFD86B FF7EB6|3FBF8A 97E8BE|FFD86B|04161F 0B3344 07242F'}]},
    {id:19,nama:'Paspor Nusantara',b:'Paspor',kunci:'paspor',jenis:'bulan',gaya:'jelajah',font:5,efek:'konfeti',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Dua belas tujuan wisata Indonesia, tanggal penting diberi stempel perjalanan.',cocok:['keluarga','target'],varian:[{nama:'Laut Tropis',a:'Laut Tropis',tag:'biru',c:{bg:'#EBF4F9',sf:'#FFFFFF',pr:'#0C5F8A',ac:'#EBBF5C',ink:'#0F1F37',mut:'#465468',onpr:'#FFFFFF'},k:['#0077B6','#FF8C42'],n:['#0077B6','#FF8C42','#FFD166'],w:'0077B6 FF8C42 FFD166 06B6A0|3F9A78 93D6A8|F0B23C|C2DEED FFECBF F2F8FB'},{nama:'Terakota & Zaitun',a:'Terakota & Zaitun',tag:'oranye',c:{bg:'#FAF1EE',sf:'#FFFFFF',pr:'#973C20',ac:'#E9A83B',ink:'#361618',mut:'#674D4E',onpr:'#FFFFFF'},k:['#BF4C28','#6E7F3A'],n:['#BF4C28','#6E7F3A','#E9A83B'],w:'BF4C28 6E7F3A E9A83B F1DFC0|6E7F3A A9B26A|C98A2C|F0D4CB F6DAAD FCF6F4'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'},{nama:'Hutan & Tembaga',a:'Hutan & Tembaga',tag:'hijau',c:{bg:'#EEF3F1',sf:'#FFFFFF',pr:'#2A6345',ac:'#E6B450',ink:'#181E20',mut:'#4E5354',onpr:'#FFFFFF'},k:['#2C6748','#C7702F'],n:['#2C6748','#C7702F','#E6B450'],w:'2C6748 C7702F E6B450 D9CBA3|4C8A52 9DB97A|C98A2C|CCDBD3 F5E0B6 F4F7F6'}]},
    {id:20,nama:'Jalur Petualang',b:'Jalur',kunci:'jalur',jenis:'bulan',gaya:'jelajah',font:4,efek:'konfeti',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Tanggal berjajar di jalan setapak yang berkelok, bukan di dalam kotak.',cocok:['anak','keluarga','target'],varian:[{nama:'Teh Hijau',a:'Teh Hijau',tag:'hijau',c:{bg:'#F1F6EF',sf:'#FFFFFF',pr:'#3A6728',ac:'#E0C155',ink:'#1E261C',mut:'#535A51',onpr:'#FFFFFF'},k:['#4E8F3C','#E98B3A'],n:['#4E8F3C','#E98B3A','#F4D35E'],w:'4E8F3C E98B3A F4D35E 9CC78A|4F9E58 A3D27A|C98A2C|D5E4D0 FAEDBB F6F9F5'},{nama:'Jingga Elektrik',a:'Jingga Elektrik',tag:'oranye',c:{bg:'#FEF2EC',sf:'#FFFFFF',pr:'#99440E',ac:'#EBBE29',ink:'#401A14',mut:'#70504A',onpr:'#FFFFFF'},k:['#F2600F','#1E57D8'],n:['#F2600F','#1E57D8','#FFD02E'],w:'F2600F 1E57D8 FFD02E 10B5A4|3F9A78 93D6A8|F2A900|FCD9C5 FFEBA7 FEF7F3'},{nama:'Biru Bayi & Ceri',a:'Biru Bayi & Ceri',tag:'biru',c:{bg:'#F1F7FE',sf:'#FFFFFF',pr:'#105EB6',ac:'#EBC361',ink:'#1D2542',mut:'#525A71',onpr:'#FFFFFF'},k:['#4C97F0','#F0526A'],n:['#4C97F0','#F0526A','#FFD56B'],w:'4C97F0 F0526A FFD56B 8A77E6|3FA88A 8EDDB4|F0B23C|D4E6FB FFEDC1 F6FAFE'},{nama:'Kunyit & Marun',a:'Kunyit & Marun',tag:'kuning',c:{bg:'#FCF5EB',sf:'#FFFFFF',pr:'#83570C',ac:'#F6C445',ink:'#392212',mut:'#6A5748',onpr:'#FFFFFF'},k:['#CF8300','#8C1F3B'],n:['#CF8300','#8C1F3B','#F6C445'],w:'CF8300 8C1F3B F6C445 2F7A6B|6E7F3A A9B26A|B87A1E|F3E1C2 FBE6B1 FDF9F2'}]},
    {id:21,nama:'Fokus Kerja',b:'Fokus',kunci:'fokus',jenis:'bulan',gaya:'fokus',font:21,efek:'bintang',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Rapi untuk bekerja: nomor minggu, tiga prioritas, dan tenggat yang menonjol.',cocok:['target','tabungan'],varian:[{nama:'Tinta Biru',a:'Tinta Biru',tag:'biru',c:{bg:'#F8FAFC',sf:'#FFFFFF',pr:'#1F4AA8',ac:'#F2B33D',ink:'#151634',mut:'#4E4F66',onpr:'#FFFFFF'},k:['#1F4AA8','#14305E'],n:['#1F4AA8','#14305E','#F2B33D'],w:'1F4AA8 14305E F2B33D C9D9F2|55776A A3BDB2|7F8AA0|E7EEFA F2F6FD FFFFFF'},{nama:'Hitam & Merah',a:'Hitam & Merah',tag:'hitam',c:{bg:'#FEF9F9',sf:'#FFFFFF',pr:'#CD1D23',ac:'#F5C518',ink:'#3D101A',mut:'#6D4A52',onpr:'#FFFFFF'},k:['#E0282E','#1D1D1F'],n:['#E0282E','#1D1D1F','#F5C518'],w:'E0282E 1D1D1F F5C518 D5D5D5|55665A A3AFA6|8A8A8A|EFEFEC F7F7F5 FFFFFF'},{nama:'Hutan & Tembaga',a:'Hutan & Tembaga',tag:'hijau',c:{bg:'#EEF3F1',sf:'#FFFFFF',pr:'#2A6345',ac:'#E6B450',ink:'#181E20',mut:'#4E5354',onpr:'#FFFFFF'},k:['#2C6748','#C7702F'],n:['#2C6748','#C7702F','#E6B450'],w:'2C6748 C7702F E6B450 D9CBA3|4C8A52 9DB97A|C98A2C|CCDBD3 F5E0B6 F4F7F6'},{nama:'Kobalt & Kuning',a:'Kobalt & Kuning',tag:'biru',c:{bg:'#EEF1FC',sf:'#FFFFFF',pr:'#1C49D1',ac:'#FFC21A',ink:'#15173F',mut:'#4B4E6E',onpr:'#FFFFFF'},k:['#1F4FE0','#FF5A5F'],n:['#1F4FE0','#FF5A5F','#FFC21A'],w:'1F4FE0 FF5A5F FFC21A 19B8C9|3F9A78 93D6A8|F2B21C|C9D5F8 FFE59F F4F6FD'}]},
    {id:22,nama:'Celengan Impian',b:'Celengan',kunci:'celengan',jenis:'bulan',gaya:'fokus',font:4,efek:'konfeti',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Toples tabungan terisi setiap setoran dicentang, sisa targetnya dihitungkan.',cocok:['tabungan','keluarga'],varian:[{nama:'Mint & Persik',a:'Mint & Persik',tag:'tosca',c:{bg:'#EFFAF7',sf:'#FFFFFF',pr:'#1F6F5F',ac:'#EBCD6F',ink:'#183031',mut:'#4E6363',onpr:'#FFFFFF'},k:['#2FBF9F','#FF9270'],n:['#2FBF9F','#FF9270','#FFE07A'],w:'2FBF9F FF9270 FFE07A 9580F0|3FA88A 8EDDB4|F0B23C|CDF0E8 FFF2C7 F5FCFA'},{nama:'Matahari & Biru',a:'Matahari & Biru',tag:'kuning',c:{bg:'#FEF7EC',sf:'#FFFFFF',pr:'#845B0C',ac:'#EBCD5C',ink:'#402713',mut:'#705B49',onpr:'#FFFFFF'},k:['#F29F05','#2A63D6'],n:['#F29F05','#2A63D6','#FFE066'],w:'F29F05 2A63D6 FFE066 E94F37|4F9E58 A3D27A|E59400|FCE8C3 FFF2BF FEFAF3'},{nama:'Koral & Krim',a:'Koral & Krim',tag:'oranye',c:{bg:'#FFF4F2',sf:'#FFFFFF',pr:'#B23011',ac:'#EBC77D',ink:'#421E22',mut:'#715456',onpr:'#FFFFFF'},k:['#F9735B','#4DB6AC'],n:['#F9735B','#4DB6AC','#FFD98A'],w:'F9735B 4DB6AC FFD98A F7B2C4|3FA88A 8EDDB4|E9A83B|FEDDD8 FFEFCE FFF8F7'},{nama:'Zamrud & Emas',a:'Zamrud & Emas',tag:'hijau',c:{bg:'#072C24',sf:'#1C4C40',pr:'#EECB73',ac:'#F9E5A8',ink:'#FDF9EF',mut:'#C0C6BC',onpr:'#1B1222'},k:['#EBC25A','#4FC59A'],n:['#EBC25A','#4FC59A','#F9E5A8'],w:'EBC25A 4FC59A F9E5A8 F09A6A|49A67C 93D8B2|EBC25A|04201A 0B3E32 072C24'}]},
    {id:23,nama:'Kulkas Keluarga',b:'Kulkas',kunci:'kulkas',jenis:'bulan',gaya:'kartun',font:4,efek:'hati',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Pintu kulkas penuh magnet. Setiap anggota keluarga punya warna sendiri.',cocok:['keluarga','anak'],varian:[{nama:'Biru Bayi & Ceri',a:'Biru Bayi & Ceri',tag:'biru',c:{bg:'#F1F7FE',sf:'#FFFFFF',pr:'#105EB6',ac:'#EBC361',ink:'#1D2542',mut:'#525A71',onpr:'#FFFFFF'},k:['#4C97F0','#F0526A'],n:['#4C97F0','#F0526A','#FFD56B'],w:'4C97F0 F0526A FFD56B 8A77E6|3FA88A 8EDDB4|F0B23C|D4E6FB FFEDC1 F6FAFE'},{nama:'Koral & Krim',a:'Koral & Krim',tag:'oranye',c:{bg:'#FFF4F2',sf:'#FFFFFF',pr:'#B23011',ac:'#EBC77D',ink:'#421E22',mut:'#715456',onpr:'#FFFFFF'},k:['#F9735B','#4DB6AC'],n:['#F9735B','#4DB6AC','#FFD98A'],w:'F9735B 4DB6AC FFD98A F7B2C4|3FA88A 8EDDB4|E9A83B|FEDDD8 FFEFCE FFF8F7'},{nama:'Mint & Persik',a:'Mint & Persik',tag:'tosca',c:{bg:'#EFFAF7',sf:'#FFFFFF',pr:'#1F6F5F',ac:'#EBCD6F',ink:'#183031',mut:'#4E6363',onpr:'#FFFFFF'},k:['#2FBF9F','#FF9270'],n:['#2FBF9F','#FF9270','#FFE07A'],w:'2FBF9F FF9270 FFE07A 9580F0|3FA88A 8EDDB4|F0B23C|CDF0E8 FFF2C7 F5FCFA'},{nama:'Tomat & Langit',a:'Tomat & Langit',tag:'merah',c:{bg:'#FDEFEF',sf:'#FFFFFF',pr:'#AC2315',ac:'#EBB824',ink:'#3D131A',mut:'#6D4A4F',onpr:'#FFFFFF'},k:['#E23B2E','#2B7BE4'],n:['#E23B2E','#2B7BE4','#FFC928'],w:'E23B2E 2B7BE4 FFC928 FFF1E0|4F9E58 A3D27A|F2A900|F8D0CD FFE8A5 FEF5F5'}]},
    {id:24,nama:'Cahaya Ibadah',b:'Cahaya',kunci:'cahaya',jenis:'bulan',gaya:'islami',font:16,efek:'bintang',hint:'Ketuk tanggal untuk melihat catatannya',deskripsi:'Lentera dan kubah di malam teduh, dengan hari besar keagamaan dan tanggal Hijriah perkiraan.',cocok:['ibadah','keluarga'],varian:[{nama:'Zamrud & Emas',a:'Zamrud & Emas',tag:'hijau',c:{bg:'#072C24',sf:'#1C4C40',pr:'#EECB73',ac:'#F9E5A8',ink:'#FDF9EF',mut:'#C0C6BC',onpr:'#1B1222'},k:['#EBC25A','#4FC59A'],n:['#EBC25A','#4FC59A','#F9E5A8'],w:'EBC25A 4FC59A F9E5A8 F09A6A|49A67C 93D8B2|EBC25A|04201A 0B3E32 072C24'},{nama:'Navy & Emas',a:'Navy & Emas',tag:'biru',c:{bg:'#0D1A44',sf:'#243266',pr:'#ECC97A',ac:'#F8E2A4',ink:'#FDF9EF',mut:'#C1C1C4',onpr:'#1B1222'},k:['#E9C062','#6FA0EE'],n:['#E9C062','#6FA0EE','#F8E2A4'],w:'E9C062 6FA0EE F8E2A4 F08A7A|5E9E8A A2D0BC|E9C062|081230 14235A 0D1A44'},{nama:'Teh Hijau',a:'Teh Hijau',tag:'hijau',c:{bg:'#F1F6EF',sf:'#FFFFFF',pr:'#3A6728',ac:'#E0C155',ink:'#1E261C',mut:'#535A51',onpr:'#FFFFFF'},k:['#4E8F3C','#E98B3A'],n:['#4E8F3C','#E98B3A','#F4D35E'],w:'4E8F3C E98B3A F4D35E 9CC78A|4F9E58 A3D27A|C98A2C|D5E4D0 FAEDBB F6F9F5'},{nama:'Ungu & Emas',a:'Ungu & Emas',tag:'ungu',c:{bg:'#220F48',sf:'#402A6E',pr:'#F2CF7D',ac:'#FBE7AE',ink:'#FEF9F0',mut:'#C7BFC6',onpr:'#1B1222'},k:['#F0C766','#B98BFF'],n:['#F0C766','#B98BFF','#FBE7AE'],w:'F0C766 B98BFF FBE7AE FF9AB8|6FA88A ABD8BC|F0C766|170A33 321A63 220F48'}]}
    /*P32L-akhir*/
  ],/*/P28*/
  konsep: [
    { id: 1, nama: 'Paspor Cinta', b: 'Paspor', kunci: 'paspor', tema: 'modern', cover: 6, seksi: 2, orn: 6, font: 2, format: 'aplikasi',
      deskripsi: 'Undangan berbentuk paspor: sampul bercap emas, halaman data, cap "disetujui", dan garis kode di setiap halaman.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'ultah', 'reuni'],
      varian: [
        { nama: 'Merah Muda', a: 'Paspor Mawar', tag: 'pink', c: { bg: '#FFF6F7', sf: '#FFFFFF', pr: '#B8405F', ac: '#E7A9BA', ink: '#3B1A24', mut: '#8C5E6C', onpr: '#FFFFFF' } },
        { nama: 'Biru Navy', a: 'Paspor Navy', tag: 'biru', c: { bg: '#F2F5FB', sf: '#FFFFFF', pr: '#1F3A6E', ac: '#C7A25A', ink: '#142240', mut: '#5D6B86', onpr: '#FFFFFF' } },
        { nama: 'Hijau Zaitun', a: 'Paspor Zaitun', tag: 'hijau', c: { bg: '#F5F6EF', sf: '#FFFFFF', pr: '#4F5D2F', ac: '#C9A15A', ink: '#262B17', mut: '#6B7253', onpr: '#FFFFFF' } }] },
    { id: 2, nama: 'Boarding Pass', b: 'Boarding', kunci: 'boarding', tema: 'modern', cover: 6, seksi: 2, orn: 6, font: 8, format: 'aplikasi',
      deskripsi: 'Tiket pesawat menuju hari bahagia: rute, kursi, gerbang, dan kode batang untuk setiap tamu.', cocok: ['pernikahan', 'pertunangan', 'perpisahan', 'gathering', 'ultah', 'reuni'],
      varian: [
        { nama: 'Biru Langit', a: 'Boarding Langit', tag: 'biru', c: { bg: '#EEF5FC', sf: '#FFFFFF', pr: '#1565C0', ac: '#FFB300', ink: '#0D2440', mut: '#5B7088', onpr: '#FFFFFF' } },
        { nama: 'Oranye Senja', a: 'Boarding Senja', tag: 'oranye', c: { bg: '#FFF4EC', sf: '#FFFFFF', pr: '#C9481A', ac: '#2B3A67', ink: '#331A10', mut: '#8A6655', onpr: '#FFFFFF' } },
        { nama: 'Hitam Malam', a: 'Boarding Malam', tag: 'hitam', c: { bg: '#101317', sf: '#1A1F26', pr: '#F2C14E', ac: '#5AA2FF', ink: '#F1F3F6', mut: '#9AA3AE', onpr: '#101317' } }] },
    { id: 3, nama: 'Playlist Kita', b: 'Playlist', kunci: 'playlist', tema: 'modern', cover: 6, seksi: 2, orn: 4, font: 5, format: 'aplikasi',
      deskripsi: 'Pemutar musik pribadi: sampul album, lagu yang sedang diputar, dan setiap bagian undangan menjadi trek.', cocok: ['pernikahan', 'pertunangan', 'ultah', 'reuni', 'gala'],
      varian: [
        { nama: 'Ungu Malam', a: 'Playlist Ungu', tag: 'ungu', c: { bg: '#140F1F', sf: '#211934', pr: '#B983FF', ac: '#FF6FB5', ink: '#F4EEFF', mut: '#A89BC2', onpr: '#140F1F' } },
        { nama: 'Merah Anggur', a: 'Playlist Anggur', tag: 'merah', c: { bg: '#1A0D10', sf: '#2A151A', pr: '#FF5A6E', ac: '#FFC46B', ink: '#FCEDEF', mut: '#C49AA1', onpr: '#1A0D10' } },
        { nama: 'Biru Tengah Malam', a: 'Playlist Biru', tag: 'biru', c: { bg: '#0C1424', sf: '#16223A', pr: '#4FD1C5', ac: '#7AA2FF', ink: '#EAF2FF', mut: '#8EA2C2', onpr: '#0C1424' } }] },
    { id: 4, nama: 'Malam Penghargaan', b: 'Gala', kunci: 'award', tema: 'modern', cover: 6, seksi: 2, orn: 4, font: 7, format: 'aplikasi',
      deskripsi: 'Panggung malam penghargaan: sorot lampu, piala emas, karpet merah, dan daftar pengisi acara.', cocok: ['gala', 'rapattahunan', 'peresmian', 'wisuda', 'perpisahan', 'reuni', 'ultah'],
      varian: [
        { nama: 'Emas Hitam', a: 'Gala Emas', tag: 'emas', c: { bg: '#0B0A0F', sf: '#17151E', pr: '#E6C068', ac: '#8A6A2C', ink: '#F6EFDC', mut: '#B9AD8E', onpr: '#0B0A0F' } },
        { nama: 'Merah Marun', a: 'Gala Marun', tag: 'merah', c: { bg: '#1A070B', sf: '#2A0E14', pr: '#F0C27B', ac: '#C0283C', ink: '#FBEFE6', mut: '#C7A39B', onpr: '#1A070B' } },
        { nama: 'Biru Elektrik', a: 'Gala Elektrik', tag: 'biru', c: { bg: '#070B1F', sf: '#10173A', pr: '#7CC4FF', ac: '#C77DFF', ink: '#EAF4FF', mut: '#94A7CC', onpr: '#070B1F' } }] },
    { id: 5, nama: 'Kabar Bahagia', b: 'Koran', kunci: 'koran', tema: 'modern', cover: 6, seksi: 1, orn: 6, font: 1, format: 'gulir',
      deskripsi: 'Halaman depan surat kabar edisi khusus: kepala koran, judul berita besar, foto utama, dan kolom berita.', cocok: ['pernikahan', 'pertunangan', 'ultah', 'peresmian', 'wisuda', 'syukuran'],
      varian: [
        { nama: 'Kertas Koran', a: 'Koran Klasik', tag: 'putih', c: { bg: '#F4F0E6', sf: '#FBF8F1', pr: '#1C1C1C', ac: '#8B1E1E', ink: '#1C1C1C', mut: '#5E594E', onpr: '#F4F0E6' } },
        { nama: 'Sepia', a: 'Koran Sepia', tag: 'coklat', c: { bg: '#EFE3CF', sf: '#F7EEDF', pr: '#4A2E1A', ac: '#9C5B2E', ink: '#3A2414', mut: '#6E5643', onpr: '#F7EEDF' } },
        { nama: 'Tinta Biru', a: 'Koran Biru', tag: 'biru', c: { bg: '#EEF1F5', sf: '#F8F9FB', pr: '#1B2B4B', ac: '#B23A3A', ink: '#1B2B4B', mut: '#5A6578', onpr: '#F8F9FB' } }] },
    { id: 6, nama: 'Tiket Konser', b: 'Konser', kunci: 'konser', tema: 'modern', cover: 6, seksi: 2, orn: 4, font: 8, format: 'aplikasi',
      deskripsi: 'Tiket konser bercahaya neon: jadwal tampil, venue, daftar acara, dan sobekan tiket atas nama tamu.', cocok: ['ultah', 'reuni', 'gala', 'tahunbaru', 'perpisahan', 'pernikahan'],
      varian: [
        { nama: 'Neon Magenta', a: 'Konser Magenta', tag: 'pink', c: { bg: '#12061F', sf: '#1E0C33', pr: '#FF3EA5', ac: '#7C4DFF', ink: '#FBEFFF', mut: '#B79BD0', onpr: '#12061F' } },
        { nama: 'Hijau Limau', a: 'Konser Limau', tag: 'hijau', c: { bg: '#0A1410', sf: '#12221B', pr: '#B6F23C', ac: '#2FD3A1', ink: '#EFFBEF', mut: '#93B3A0', onpr: '#0A1410' } },
        { nama: 'Oranye Panggung', a: 'Konser Oranye', tag: 'oranye', c: { bg: '#160B04', sf: '#26150A', pr: '#FF8A2B', ac: '#FFD23F', ink: '#FFF3E8', mut: '#C4A68C', onpr: '#160B04' } }] }
,
    // Seri Ilustrasi (v2.3): tema berwarna & bergambar, ilustrasi SVG orisinal (kode KON-07 s.d. KON-14)
    { id: 7, nama: 'Taman Cat Air', b: 'Taman', kunci: 'taman', seri: 'ilustrasi', partikel: 'kelopak', tema: 'bunga', cover: 6, seksi: 1, orn: 1, font: 6, format: 'gulir',
      deskripsi: 'Lengkung bunga cat air: mawar, peoni, dan dedaunan yang membingkai nama, dengan kelopak yang berguguran pelan.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'ultah', 'tujuhbulanan', 'syukuran'],
      varian: [
        { nama: 'Merah Muda', a: 'Taman Mawar', tag: 'pink', c: { bg: '#FFF7F5', sf: '#FFFFFF', pr: '#B24C63', ac: '#F4B6C2', ink: '#3D1F27', mut: '#7D5A63', onpr: '#FFFFFF' }, i: ['#F29BB0', '#E06A88', '#FBD3DC', '#8DB48E', '#5E8C61'] },
        { nama: 'Peach', a: 'Taman Peach', tag: 'oranye', c: { bg: '#FFF8F1', sf: '#FFFFFF', pr: '#A85A31', ac: '#F7C59F', ink: '#3B2416', mut: '#7C5E4C', onpr: '#FFFFFF' }, i: ['#F7A072', '#DD7448', '#FBD7BC', '#9BB78F', '#6B8F5E'] },
        { nama: 'Lavender', a: 'Taman Lavender', tag: 'ungu', c: { bg: '#F8F5FF', sf: '#FFFFFF', pr: '#6A4C9C', ac: '#CDB8F0', ink: '#2A1F3D', mut: '#6C6180', onpr: '#FFFFFF' }, i: ['#B79CED', '#8A68CC', '#E3D7FA', '#94B49F', '#5F8A6E'] }] },
    { id: 8, nama: 'Kartun Pasangan', b: 'Kartun', kunci: 'pasangan', seri: 'ilustrasi', partikel: 'hati', tema: 'bunga', cover: 6, seksi: 1, orn: 1, font: 4, format: 'gulir',
      deskripsi: 'Ilustrasi kartun pasangan di bawah gapura bunga, lengkap dengan hati melayang dan warna yang ceria.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan'],
      varian: [
        { nama: 'Pink Biru', a: 'Kartun Pink', tag: 'pink', c: { bg: '#FFF6F8', sf: '#FFFFFF', pr: '#C84874', ac: '#8EC5FF', ink: '#3A1F2B', mut: '#7B5A66', onpr: '#FFFFFF' }, i: ['#FFFFFF', '#2F3E5C', '#F6C9A8', '#FF8FAB', '#8BD3A8'] },
        { nama: 'Sage', a: 'Kartun Sage', tag: 'hijau', c: { bg: '#F4F8F2', sf: '#FFFFFF', pr: '#4F7A5A', ac: '#E7B9A6', ink: '#1F2B22', mut: '#59685C', onpr: '#FFFFFF' }, i: ['#FFFFFF', '#3F5D4A', '#E9BE9C', '#F19CA3', '#9CC9A5'] },
        { nama: 'Navy Emas', a: 'Kartun Navy', tag: 'biru', c: { bg: '#F3F5FA', sf: '#FFFFFF', pr: '#24365E', ac: '#D8B26E', ink: '#151F36', mut: '#5B6680', onpr: '#FFFFFF' }, i: ['#FFFFFF', '#24365E', '#D9A88A', '#E7C27D', '#A8C3A0'] }] },
    { id: 9, nama: 'Tropis Senja', b: 'Tropis', kunci: 'tropis', seri: 'ilustrasi', partikel: 'daun', tema: 'modern', cover: 6, seksi: 1, orn: 1, font: 5, format: 'gulir',
      deskripsi: 'Daun monstera dan pohon kelapa berlatar matahari senja dan ombak, segar untuk acara santai.', cocok: ['pernikahan', 'ultah', 'reuni', 'gathering', 'perpisahan', 'pertunangan'],
      varian: [
        { nama: 'Senja Jingga', a: 'Tropis Senja', tag: 'oranye', c: { bg: '#FFF7EE', sf: '#FFFFFF', pr: '#B54E28', ac: '#F6B26B', ink: '#35190D', mut: '#7A5B4B', onpr: '#FFFFFF' }, i: ['#FF9E5E', '#FFD08A', '#2E8B6E', '#1F6B53', '#58B6C0'] },
        { nama: 'Hijau Toska', a: 'Tropis Toska', tag: 'hijau', c: { bg: '#F0FAF7', sf: '#FFFFFF', pr: '#137064', ac: '#7FD1C3', ink: '#0F2C28', mut: '#4F6E69', onpr: '#FFFFFF' }, i: ['#FFC878', '#FFE7B8', '#2F9E7E', '#19735A', '#3FA9C9'] },
        { nama: 'Pink Flamingo', a: 'Tropis Flamingo', tag: 'pink', c: { bg: '#FFF4F6', sf: '#FFFFFF', pr: '#B53D70', ac: '#F7A8C4', ink: '#3A1626', mut: '#7B5767', onpr: '#FFFFFF' }, i: ['#FF9AB8', '#FFD3E0', '#3E9B78', '#246E55', '#6CC3D5'] }] },
    { id: 10, nama: 'Batik Pastel', b: 'Batik', kunci: 'batik', seri: 'ilustrasi', partikel: 'kelopak', tema: 'nusantara', cover: 6, seksi: 1, orn: 1, font: 7, format: 'gulir',
      deskripsi: 'Motif kawung dan untaian melati dengan sentuhan gunungan dalam warna pastel yang lembut.', cocok: ['pernikahan', 'syukuran', 'khitanan', 'aqiqah', 'tujuhbulanan', 'tedaksiten', 'mepandes'],
      varian: [
        { nama: 'Sogan Pastel', a: 'Batik Sogan', tag: 'coklat', c: { bg: '#FBF6EE', sf: '#FFFFFF', pr: '#7E5130', ac: '#D9B88F', ink: '#2E1F14', mut: '#6E5A48', onpr: '#FFFFFF' }, i: ['#C99B6D', '#EBD7BC', '#8A5A32', '#FFFFFF', '#7FA27A'] },
        { nama: 'Biru Indigo', a: 'Batik Indigo', tag: 'biru', c: { bg: '#F3F6FB', sf: '#FFFFFF', pr: '#2E4A7A', ac: '#9DB4D8', ink: '#16233B', mut: '#5A6680', onpr: '#FFFFFF' }, i: ['#6E8FC2', '#D3DEF0', '#2E4A7A', '#FFFFFF', '#7FA88F'] },
        { nama: 'Hijau Pupus', a: 'Batik Pupus', tag: 'hijau', c: { bg: '#F4F7EF', sf: '#FFFFFF', pr: '#4A6637', ac: '#B9CC98', ink: '#1E2A16', mut: '#5D6B52', onpr: '#FFFFFF' }, i: ['#8FAE6B', '#DDE8C9', '#4E6B3A', '#FFFFFF', '#C7A46A'] }] },
    { id: 11, nama: 'Lentera Malam', b: 'Lentera', kunci: 'lentera', seri: 'ilustrasi', partikel: 'bintang', tema: 'islami', cover: 6, seksi: 1, orn: 1, font: 9, format: 'gulir',
      deskripsi: 'Langit malam berbulan sabit, lentera bergantungan, dan siluet kubah. Cocok untuk acara bernuansa Islami.', cocok: ['pernikahan', 'aqiqah', 'khitanan', 'syukuran', 'halalbihalal', 'bukber', 'tahlilan'],
      varian: [
        { nama: 'Malam Biru', a: 'Lentera Biru', tag: 'biru', c: { bg: '#10213F', sf: '#182D52', pr: '#E9C46A', ac: '#F4A261', ink: '#F5F1E6', mut: '#B8C2D6', onpr: '#10213F' }, i: ['#E9C46A', '#F4A261', '#24406E', '#FFF6D6', '#2F5A8F'] },
        { nama: 'Hijau Zamrud', a: 'Lentera Zamrud', tag: 'hijau', c: { bg: '#0E2E2A', sf: '#15403A', pr: '#E6C27A', ac: '#9DD9B0', ink: '#F3F1E7', mut: '#B5C9C2', onpr: '#0E2E2A' }, i: ['#E6C27A', '#F2A65A', '#1E5149', '#FFF6D6', '#24685D'] },
        { nama: 'Ungu Senja', a: 'Lentera Ungu', tag: 'ungu', c: { bg: '#2A1B3D', sf: '#3A2753', pr: '#F2C14E', ac: '#F78FB3', ink: '#F7F1F8', mut: '#CBB8D9', onpr: '#2A1B3D' }, i: ['#F2C14E', '#F78FB3', '#4A3470', '#FFF3D1', '#5C4287'] }] },
    { id: 12, nama: 'Desa Hijau', b: 'Desa', kunci: 'sawah', seri: 'ilustrasi', partikel: 'daun', tema: 'nusantara', cover: 6, seksi: 1, orn: 1, font: 2, format: 'gulir',
      deskripsi: 'Hamparan sawah berundak, gunung, dan rumah joglo di bawah matahari pagi. Hangat dan membumi.', cocok: ['syukuran', 'pernikahan', 'reuni', 'gathering', 'khitanan', 'tujuhbulanan', 'halalbihalal'],
      varian: [
        { nama: 'Hijau Pagi', a: 'Desa Pagi', tag: 'hijau', c: { bg: '#F4F9EE', sf: '#FFFFFF', pr: '#356B31', ac: '#F2C14E', ink: '#1A2B17', mut: '#56684F', onpr: '#FFFFFF' }, i: ['#7CC26B', '#4E9A4A', '#9CC7E8', '#F2C14E', '#8B5E3C'] },
        { nama: 'Emas Panen', a: 'Desa Panen', tag: 'emas', c: { bg: '#FBF7EA', sf: '#FFFFFF', pr: '#7A5C17', ac: '#E3B448', ink: '#2E2410', mut: '#6E6247', onpr: '#FFFFFF' }, i: ['#D9B44A', '#B8902C', '#A9CBE0', '#F28C38', '#7A4E2D'] },
        { nama: 'Biru Pegunungan', a: 'Desa Gunung', tag: 'biru', c: { bg: '#F1F6FA', sf: '#FFFFFF', pr: '#2A566F', ac: '#8CC5A1', ink: '#14242E', mut: '#55687A', onpr: '#FFFFFF' }, i: ['#86C49A', '#5A9E73', '#7FA9C9', '#FFD27A', '#6B4A35'] }] },
    { id: 13, nama: 'Pesta Balon', b: 'Balon', kunci: 'balon', seri: 'ilustrasi', partikel: 'konfeti', tema: 'anak', cover: 6, seksi: 1, orn: 1, font: 4, format: 'gulir',
      deskripsi: 'Balon warna-warni, bendera segitiga, dan kue ulang tahun dengan konfeti yang berjatuhan.', cocok: ['ultah', 'aqiqah', 'syukuran', 'perpisahan', 'wisuda', 'gathering'],
      varian: [
        { nama: 'Pelangi', a: 'Balon Pelangi', tag: 'merah', c: { bg: '#FFFBF2', sf: '#FFFFFF', pr: '#C9435C', ac: '#4CC3D9', ink: '#33202A', mut: '#76626B', onpr: '#FFFFFF' }, i: ['#FF6B81', '#FFC048', '#4CC3D9', '#7BD389', '#A685E2'] },
        { nama: 'Pastel', a: 'Balon Pastel', tag: 'pink', c: { bg: '#FFF8FB', sf: '#FFFFFF', pr: '#B4527F', ac: '#9AD0EC', ink: '#33202B', mut: '#78626E', onpr: '#FFFFFF' }, i: ['#F7A8C8', '#FFE29A', '#A8DADC', '#B8E0B5', '#CDB4F0'] },
        { nama: 'Biru Bintang', a: 'Balon Biru', tag: 'biru', c: { bg: '#F2F7FF', sf: '#FFFFFF', pr: '#2563C4', ac: '#FFC94D', ink: '#14223D', mut: '#55627D', onpr: '#FFFFFF' }, i: ['#5B9BF5', '#FFC94D', '#7FD8E8', '#FF8A80', '#9FA8F5'] }] },
    { id: 14, nama: 'Dunia Laut', b: 'Laut', kunci: 'laut', seri: 'ilustrasi', partikel: 'gelembung', tema: 'anak', cover: 6, seksi: 1, orn: 1, font: 4, format: 'gulir',
      deskripsi: 'Paus ramah, ikan kecil, terumbu karang, dan gelembung yang naik perlahan. Lucu untuk acara anak.', cocok: ['ultah', 'aqiqah', 'khitanan', 'tedaksiten', 'syukuran', 'tigabulanan'],
      varian: [
        { nama: 'Biru Laut', a: 'Laut Biru', tag: 'biru', c: { bg: '#EEF8FC', sf: '#FFFFFF', pr: '#1A628D', ac: '#FFB86B', ink: '#10273A', mut: '#536B7C', onpr: '#FFFFFF' }, i: ['#5BC0EB', '#2A86BF', '#FFB86B', '#FF7B9C', '#7ED6A5'] },
        { nama: 'Toska', a: 'Laut Toska', tag: 'hijau', c: { bg: '#EEFAF8', sf: '#FFFFFF', pr: '#0F7262', ac: '#FFD166', ink: '#0E2A26', mut: '#4F6C67', onpr: '#FFFFFF' }, i: ['#6ED3C5', '#2A9D8F', '#FFD166', '#F28482', '#90BE6D'] },
        { nama: 'Ungu Laut', a: 'Laut Ungu', tag: 'ungu', c: { bg: '#F4F2FD', sf: '#FFFFFF', pr: '#4545A0', ac: '#FF9F9F', ink: '#1C1C3D', mut: '#5F5F80', onpr: '#FFFFFF' }, i: ['#9AA8F2', '#5A5FC7', '#FFCF70', '#FF8FAB', '#8ED1B0'] }] },
    // Seri Lukisan (v2.6): bunga cat air + karakter kartun orisinal yang bisa diganti busananya (kode KON-15 s.d. KON-26)
    { id: 15, nama: 'Mawar Cat Air', b: 'Mawar', kunci: 'mawarcat', seri: 'lukis', partikel: 'kelopak', tema: 'bunga', cover: 6, seksi: 1, orn: 13, font: 11, format: 'aplikasi', bingkai: 'lengkung', busana: 'modern',
      deskripsi: 'Mawar dan anemon cat air di setiap halaman, dengan gapura lengkung dan karakter pasangan yang bisa diganti busananya.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'tujuhbulanan', 'syukuran'],
      varian: [
        { nama: 'Anggur & Biru', a: 'Mawar Anggur', tag: 'merah', c: { bg: '#FBF7F1', sf: '#FFFFFF', pr: '#7A2438', ac: '#C9A45C', ink: '#33202A', mut: '#75616A', onpr: '#FFFFFF' }, i: ['#8E2F45', '#5F7FA8', '#C9D8E6', '#6F8C7A', '#8FA39A'], k: ['#7A2A3E', '#5F7FA8'] },
        { nama: 'Pink Pudar', a: 'Mawar Pudar', tag: 'pink', c: { bg: '#FDF7F5', sf: '#FFFFFF', pr: '#A24A62', ac: '#D9A98F', ink: '#3B232C', mut: '#7D626B', onpr: '#FFFFFF' }, i: ['#D9899A', '#F3E3DC', '#F3D3D6', '#8FA58B', '#A9B8A0'], k: ['#B0596F', '#E3B7B4'] },
        { nama: 'Terakota', a: 'Mawar Terakota', tag: 'oranye', c: { bg: '#FCF6EE', sf: '#FFFFFF', pr: '#9A4526', ac: '#D2A35B', ink: '#38211A', mut: '#7A6052', onpr: '#FFFFFF' }, i: ['#C5623F', '#EBC9A6', '#F2D3BC', '#7F8B5E', '#A3A678'], k: ['#A34E2E', '#C79A62'] }] },
    { id: 16, nama: 'Sekar Melati Jawa', b: 'Sekar', kunci: 'sekarjawa', seri: 'lukis', partikel: 'kelopak', tema: 'nusantara', adat: true, cover: 6, seksi: 1, orn: 13, font: 12, format: 'aplikasi', bingkai: 'gunungan', busana: 'jawa',
      deskripsi: 'Melati, mawar sogan, dan bingkai gunungan dengan karakter pasangan berbusana Jawa.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'tujuhbulanan', 'syukuran', 'tedaksiten'],
      varian: [
        { nama: 'Sogan', a: 'Sekar Sogan', tag: 'coklat', c: { bg: '#FBF5EA', sf: '#FFFFFF', pr: '#70411F', ac: '#C79A3E', ink: '#2F1F14', mut: '#6F5B49', onpr: '#FFFFFF' }, i: ['#A8562F', '#A8562F', '#EAD6B4', '#6E7F4E', '#8E9A66'], k: ['#54301F', '#A8562F'] },
        { nama: 'Hijau Keraton', a: 'Sekar Keraton', tag: 'hijau', c: { bg: '#F5F8F1', sf: '#FFFFFF', pr: '#2A5B42', ac: '#C79A3E', ink: '#1A2B22', mut: '#56695E', onpr: '#FFFFFF' }, i: ['#D3A94C', '#D3A94C', '#CFE0CF', '#2F6B4C', '#6B9A78'], k: ['#23523B', '#C9A24A'] },
        { nama: 'Biru Dongker', a: 'Sekar Dongker', tag: 'biru', c: { bg: '#F4F6FB', sf: '#FFFFFF', pr: '#2C3F73', ac: '#C2A05A', ink: '#18213A', mut: '#5A6581', onpr: '#FFFFFF' }, i: ['#3A4F86', '#3A4F86', '#CBD5EA', '#5F7F7A', '#8BA39A'], k: ['#2B3C6E', '#8AA0D2'] }] },
    { id: 17, nama: 'Priangan Asri', b: 'Priangan', kunci: 'priangan', seri: 'lukis', partikel: 'kelopak', tema: 'bunga', adat: true, cover: 6, seksi: 1, orn: 13, font: 10, format: 'gulir', bingkai: 'lengkung', busana: 'sunda', mega: true,
      deskripsi: 'Anggrek, pakis, dan awan mega mendung, dengan karakter pasangan berbusana Sunda bermahkota siger.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'tujuhbulanan', 'syukuran'],
      varian: [
        { nama: 'Ungu Anggrek', a: 'Priangan Anggrek', tag: 'ungu', c: { bg: '#FAF7FD', sf: '#FFFFFF', pr: '#6A3E8E', ac: '#C9A24A', ink: '#2B1D38', mut: '#6D6079', onpr: '#FFFFFF' }, i: ['#A66BC2', '#D8A6DA', '#E3D3F0', '#6B8E6B', '#8FAE86'], k: ['#7A4A9E', '#C79ADB'] },
        { nama: 'Hijau Teh', a: 'Priangan Teh', tag: 'hijau', c: { bg: '#F5F9F4', sf: '#FFFFFF', pr: '#2F6A48', ac: '#C9A24A', ink: '#1B2C22', mut: '#586C5F', onpr: '#FFFFFF' }, i: ['#E9A7C1', '#8DBF92', '#CDE6D2', '#4F8560', '#83AE86'], k: ['#2F6A48', '#E09AB7'] },
        { nama: 'Kuning Gading', a: 'Priangan Gading', tag: 'kuning', c: { bg: '#FDF9EE', sf: '#FFFFFF', pr: '#8A5F16', ac: '#CF9A2F', ink: '#33260F', mut: '#73633F', onpr: '#FFFFFF' }, i: ['#F0C04C', '#F7E3A8', '#F8E8BE', '#6F8F55', '#9AB07A'], k: ['#A87A1E', '#F0C04C'] }] },
    { id: 18, nama: 'Rangkayo Minang', b: 'Rangkayo', kunci: 'gonjong', seri: 'lukis', partikel: 'bintang', tema: 'bunga', adat: true, cover: 6, seksi: 1, orn: 13, font: 13, format: 'aplikasi', bingkai: 'gonjong', busana: 'minang',
      deskripsi: 'Bingkai atap bagonjong, mawar merah dan padi emas, dengan karakter pasangan bersuntiang.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'syukuran'],
      varian: [
        { nama: 'Merah Marawa', a: 'Rangkayo Marawa', tag: 'merah', c: { bg: '#FDF7F0', sf: '#FFFFFF', pr: '#9C1C27', ac: '#D39A26', ink: '#331814', mut: '#775B50', onpr: '#FFFFFF' }, i: ['#B3202C', '#E2A62B', '#F3CDB8', '#5F7A48', '#8C9A5E'], k: ['#AE1F2B', '#E2A62B'] },
        { nama: 'Emas Kunyit', a: 'Rangkayo Kunyit', tag: 'emas', c: { bg: '#FDF9EC', sf: '#FFFFFF', pr: '#80560F', ac: '#D39A26', ink: '#33250C', mut: '#73613D', onpr: '#FFFFFF' }, i: ['#D9992B', '#A32A2F', '#F7E1B0', '#6E7B3F', '#98A062'], k: ['#8F2027', '#D9992B'] },
        { nama: 'Hijau Lumut', a: 'Rangkayo Lumut', tag: 'hijau', c: { bg: '#F7F9F0', sf: '#FFFFFF', pr: '#3F5F2E', ac: '#CF9A2F', ink: '#1F2B17', mut: '#5D6B50', onpr: '#FFFFFF' }, i: ['#F3E3BC', '#D9A02A', '#D3DFB8', '#3F6B3C', '#7C9A5A'], k: ['#3F6B3C', '#D9A02A'] }] },
    { id: 19, nama: 'Teratai Bugis', b: 'Teratai', kunci: 'walasuji', seri: 'lukis', partikel: 'kelopak', tema: 'bunga', adat: true, cover: 6, seksi: 1, orn: 13, font: 13, format: 'gulir', bingkai: 'walasuji', busana: 'bugis',
      deskripsi: 'Teratai cat air dan gerbang walasuji anyaman, dengan karakter pasangan berbaju bodo.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'syukuran'],
      varian: [
        { nama: 'Magenta', a: 'Teratai Magenta', tag: 'pink', c: { bg: '#FDF6FA', sf: '#FFFFFF', pr: '#A32266', ac: '#CF9A2F', ink: '#361526', mut: '#7C5A6C', onpr: '#FFFFFF' }, i: ['#D13C86', '#F09AC0', '#F6CFE0', '#4F8A72', '#86B09A'], k: ['#C42F7C', '#7B4FB5'] },
        { nama: 'Toska', a: 'Teratai Toska', tag: 'hijau', c: { bg: '#F2FAF9', sf: '#FFFFFF', pr: '#17695F', ac: '#CF9A2F', ink: '#10292A', mut: '#4F6C6A', onpr: '#FFFFFF' }, i: ['#2F9C95', '#F3A6B8', '#C6E8E4', '#3E7F6D', '#7FB3A2'], k: ['#1F8A80', '#E58CA3'] },
        { nama: 'Ungu', a: 'Teratai Ungu', tag: 'ungu', c: { bg: '#F8F5FD', sf: '#FFFFFF', pr: '#5B3496', ac: '#CF9A2F', ink: '#24183B', mut: '#685C7F', onpr: '#FFFFFF' }, i: ['#7B4FB5', '#C49BE0', '#DFD0F2', '#5C8A6C', '#90B094'], k: ['#6E42AB', '#D8A2DE'] }] },
    { id: 20, nama: 'Kembang Betawi', b: 'Betawi', kunci: 'betawi', seri: 'lukis', partikel: 'konfeti', tema: 'bunga', adat: true, cover: 6, seksi: 1, orn: 13, font: 5, format: 'gulir', bingkai: 'gigi', busana: 'betawi',
      deskripsi: 'Bugenvil ceria, daun kelapa, dan bingkai gigi balang, dengan karakter pasangan berbusana Betawi.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'syukuran', 'khitanan'],
      varian: [
        { nama: 'Merah Hijau', a: 'Betawi Ceria', tag: 'merah', c: { bg: '#FEF8F2', sf: '#FFFFFF', pr: '#B0283A', ac: '#D79A22', ink: '#341A18', mut: '#775D55', onpr: '#FFFFFF' }, i: ['#D93A4A', '#F2A62B', '#FBD9C6', '#4B8B4F', '#7FB06A'], k: ['#C8313F', '#3F9A63'] },
        { nama: 'Kuning Jingga', a: 'Betawi Jingga', tag: 'oranye', c: { bg: '#FEF9EC', sf: '#FFFFFF', pr: '#9C5410', ac: '#DE9A20', ink: '#35220E', mut: '#776040', onpr: '#FFFFFF' }, i: ['#F2A62B', '#E0526A', '#FBE7B4', '#5C8F3E', '#93B45E'], k: ['#D27A18', '#D9485F'] },
        { nama: 'Pink Toska', a: 'Betawi Toska', tag: 'pink', c: { bg: '#FEF6FA', sf: '#FFFFFF', pr: '#AE2C6D', ac: '#DE9A20', ink: '#351829', mut: '#7A5A6B', onpr: '#FFFFFF' }, i: ['#E85A9B', '#5AB3B0', '#FAD0E0', '#4C8F66', '#86B585'], k: ['#D0407F', '#3E9F9B'] }] },
    { id: 21, nama: 'Kamboja Dewata', b: 'Dewata', kunci: 'dewata', seri: 'lukis', partikel: 'kelopak', tema: 'bunga', adat: true, cover: 6, seksi: 1, orn: 13, font: 12, format: 'aplikasi', bingkai: 'candi', busana: 'bali',
      deskripsi: 'Bunga kamboja dan pakis tropis dalam bingkai candi, dengan karakter pasangan berbusana Bali.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'mepandes', 'melaspas', 'tigabulanan'],
      varian: [
        { nama: 'Putih Emas', a: 'Dewata Emas', tag: 'emas', c: { bg: '#FCF8EE', sf: '#FFFFFF', pr: '#80500F', ac: '#CF9A2F', ink: '#30220F', mut: '#70603F', onpr: '#FFFFFF' }, i: ['#FFFBF0', '#FFF3DC', '#F7E7C4', '#4F7F56', '#82A877'], k: ['#B23A2B', '#E0A03A'] },
        { nama: 'Pink Senja', a: 'Dewata Senja', tag: 'pink', c: { bg: '#FDF6F5', sf: '#FFFFFF', pr: '#A83A5C', ac: '#CF9A2F', ink: '#361A23', mut: '#7A5C65', onpr: '#FFFFFF' }, i: ['#F7C4CF', '#FCE4E2', '#F9D2D2', '#5B8463', '#90AE86'], k: ['#B0355C', '#E9A25B'] },
        { nama: 'Hijau Pandan', a: 'Dewata Pandan', tag: 'hijau', c: { bg: '#F5F9F2', sf: '#FFFFFF', pr: '#2C6540', ac: '#CF9A2F', ink: '#182A1E', mut: '#566A5C', onpr: '#FFFFFF' }, i: ['#F8F6DF', '#FFFDF0', '#D6E6C2', '#3F7A4C', '#76A668'], k: ['#2C6E45', '#E0B04A'] }] },
    { id: 22, nama: 'Ulos Danau', b: 'Ulos', kunci: 'ulos', seri: 'lukis', partikel: 'daun', tema: 'bunga', adat: true, cover: 6, seksi: 1, orn: 13, font: 13, format: 'gulir', bingkai: 'gorga', busana: 'batak',
      deskripsi: 'Tenun ulos, danau, dan bunga aster, dengan karakter pasangan berbusana Batak.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'syukuran'],
      varian: [
        { nama: 'Merah Hati', a: 'Ulos Hati', tag: 'merah', c: { bg: '#FBF6F1', sf: '#FFFFFF', pr: '#8E1C27', ac: '#C2913A', ink: '#301718', mut: '#725A54', onpr: '#FFFFFF' }, i: ['#A8232E', '#D8B08C', '#EBCFC6', '#5B6B52', '#87937A'], k: ['#97202B', '#C9A27A'] },
        { nama: 'Biru Danau', a: 'Ulos Danau', tag: 'biru', c: { bg: '#F3F7FB', sf: '#FFFFFF', pr: '#24507A', ac: '#C2913A', ink: '#142536', mut: '#56697C', onpr: '#FFFFFF' }, i: ['#2F5E8C', '#C9D6E3', '#C9DAE8', '#5C7B78', '#8CA6A0'], k: ['#28587F', '#A9BFD6'] },
        { nama: 'Hijau Pinus', a: 'Ulos Pinus', tag: 'hijau', c: { bg: '#F4F8F4', sf: '#FFFFFF', pr: '#2C5A45', ac: '#C2913A', ink: '#182A22', mut: '#566A60', onpr: '#FFFFFF' }, i: ['#3F6B54', '#D9C08E', '#CEDFD0', '#4B6A50', '#7E977C'], k: ['#2F6450', '#D6BC84'] }] },
    { id: 23, nama: 'Taman Sage', b: 'Sage', kunci: 'sage', seri: 'lukis', partikel: 'daun', tema: 'bunga', cover: 6, seksi: 1, orn: 13, font: 14, format: 'aplikasi', bingkai: 'oval', busana: 'gaun',
      deskripsi: 'Anemon putih dan eukaliptus dalam bingkai oval yang lembut, dengan karakter pasangan bergaun putih dan berjas.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan'],
      varian: [
        { nama: 'Sage', a: 'Sage Lembut', tag: 'hijau', c: { bg: '#F8F9F4', sf: '#FFFFFF', pr: '#4F6B55', ac: '#C0A26A', ink: '#26302A', mut: '#626F66', onpr: '#FFFFFF' }, i: ['#FBF7F1', '#EFD9CB', '#DDE6DA', '#86A08A', '#A9BBA6'], k: ['#5F7F68', '#DDB9A8'] },
        { nama: 'Biru Eukaliptus', a: 'Sage Biru', tag: 'biru', c: { bg: '#F4F8F9', sf: '#FFFFFF', pr: '#3F6674', ac: '#BDA47A', ink: '#1D2E35', mut: '#5B6E76', onpr: '#FFFFFF' }, i: ['#F6FAFC', '#C9DCE6', '#D3E3E8', '#7C9CA0', '#A5BFC0'], k: ['#4F7886', '#C6D7DF'] },
        { nama: 'Sampanye', a: 'Sage Sampanye', tag: 'putih', c: { bg: '#FCF9F1', sf: '#FFFFFF', pr: '#7E6134', ac: '#C4A05C', ink: '#332A1B', mut: '#746852', onpr: '#FFFFFF' }, i: ['#FFF8EC', '#EBCFA4', '#F1E3C8', '#A39B78', '#C2BA9A'], k: ['#93743F', '#E3C38C'] }] },
    { id: 24, nama: 'Bukit Hortensia', b: 'Hortensia', kunci: 'hortensia', seri: 'lukis', partikel: 'kelopak', tema: 'bunga', cover: 6, seksi: 1, orn: 13, font: 11, format: 'gulir', bingkai: 'lengkung', busana: 'modern',
      deskripsi: 'Hortensia lebat dan perbukitan lembut, romantis untuk pernikahan taman.', cocok: ['pernikahan', 'pertunangan', 'pemberkatan', 'ultah', 'syukuran', 'wisuda'],
      varian: [
        { nama: 'Biru Langit', a: 'Hortensia Langit', tag: 'biru', c: { bg: '#F5F8FD', sf: '#FFFFFF', pr: '#33548F', ac: '#C3A469', ink: '#192742', mut: '#5A6A86', onpr: '#FFFFFF' }, i: ['#7E9FD6', '#F6E6E8', '#D3E1F5', '#6F9382', '#97B3A2'], k: ['#3E5F9E', '#A9C0EA'] },
        { nama: 'Lilac', a: 'Hortensia Lilac', tag: 'ungu', c: { bg: '#F9F6FD', sf: '#FFFFFF', pr: '#624394', ac: '#C3A469', ink: '#281C3D', mut: '#6A5F80', onpr: '#FFFFFF' }, i: ['#A98CD0', '#F4DDEB', '#E6DBF3', '#7C9680', '#A3B79F'], k: ['#6F4EA3', '#C9B3EA'] },
        { nama: 'Merah Jambu', a: 'Hortensia Jambu', tag: 'pink', c: { bg: '#FEF6F9', sf: '#FFFFFF', pr: '#A93E67', ac: '#C9A469', ink: '#371A27', mut: '#7B5C69', onpr: '#FFFFFF' }, i: ['#E891B2', '#FBE9DD', '#F9DCE6', '#7F9C7B', '#A8BC9B'], k: ['#B84A74', '#F2B4C9'] }] },
    { id: 25, nama: 'Awan Kecil', b: 'Awan', kunci: 'awankecil', seri: 'lukis', partikel: 'gelembung', tema: 'anak', cover: 6, seksi: 1, orn: 13, font: 4, format: 'gulir', bingkai: 'awan', busana: 'modern',
      deskripsi: 'Awan, pelangi, dan bunga pastel dengan karakter bayi atau anak. Manis untuk aqiqah, tujuh bulanan, dan ulang tahun.', cocok: ['aqiqah', 'ultah', 'tujuhbulanan', 'tedaksiten', 'baptisan', 'tigabulanan', 'komuni', 'syukuran'],
      varian: [
        { nama: 'Biru Muda', a: 'Awan Biru', tag: 'biru', c: { bg: '#F4FAFE', sf: '#FFFFFF', pr: '#2C6A99', ac: '#E8A93F', ink: '#17303F', mut: '#566F80', onpr: '#FFFFFF' }, i: ['#8FC1E8', '#F9D88C', '#CFE6F7', '#8DB79A', '#B1D0B4'], k: ['#5EA3D8', '#F4C95C'] },
        { nama: 'Merah Muda', a: 'Awan Pink', tag: 'pink', c: { bg: '#FFF7F9', sf: '#FFFFFF', pr: '#B34468', ac: '#E8A93F', ink: '#3A1D28', mut: '#7C5D69', onpr: '#FFFFFF' }, i: ['#F6B2C4', '#F9D88C', '#FBDCE5', '#9DBC95', '#BDD2B0'], k: ['#E888A3', '#F4C95C'] },
        { nama: 'Kuning Pastel', a: 'Awan Kuning', tag: 'kuning', c: { bg: '#FFFBF0', sf: '#FFFFFF', pr: '#8A6210', ac: '#E8A93F', ink: '#33280F', mut: '#746743', onpr: '#FFFFFF' }, i: ['#F9CE6A', '#A9D6C8', '#FCEBC2', '#93B887', '#B8D1A4'], k: ['#E3AC36', '#7CC2B0'] }] },
    { id: 26, nama: 'Sabit Melati', b: 'Sabit', kunci: 'sabitlukis', seri: 'lukis', partikel: 'bintang', tema: 'islami', cover: 6, seksi: 1, orn: 13, font: 9, format: 'aplikasi', bingkai: 'kubah', busana: 'modern',
      deskripsi: 'Bulan sabit, melati, dan bingkai kubah. Cocok untuk khitanan, aqiqah, halal bihalal, dan pernikahan bernuansa Islami.', cocok: ['khitanan', 'aqiqah', 'pernikahan', 'syukuran', 'halalbihalal', 'bukber', 'tahlilan'],
      varian: [
        { nama: 'Hijau Zaitun', a: 'Sabit Zaitun', tag: 'hijau', c: { bg: '#F9FAF0', sf: '#FFFFFF', pr: '#4C5F26', ac: '#C4972F', ink: '#242C15', mut: '#64704F', onpr: '#FFFFFF' }, i: ['#E4CF93', '#E4CF93', '#DEE4C2', '#5F7A45', '#97A36E'], k: ['#4C6B2E', '#C9A24A'] },
        { nama: 'Malam Biru', a: 'Sabit Malam', tag: 'biru', c: { bg: '#17264A', sf: '#22345F', pr: '#F0CE7E', ac: '#E9C46A', ink: '#F3F1E8', mut: '#B9C4DC', onpr: '#17264A' }, i: ['#EAF1FF', '#7C9AE0', '#3B5488', '#8FB0B8', '#B4CBD0'], k: ['#2F4C8C', '#7C9AE0'] },
        { nama: 'Emas Pasir', a: 'Sabit Pasir', tag: 'emas', c: { bg: '#FDF9EF', sf: '#FFFFFF', pr: '#865A17', ac: '#C9902F', ink: '#332610', mut: '#736242', onpr: '#FFFFFF' }, i: ['#D8A84A', '#D8A84A', '#F5E3B8', '#8C9A62', '#B0B98A'], k: ['#A8742A', '#DDB65E'] }] }/*P27*/,
    {"id":27,"nama":"Rumah Gadang","b":"Gadang","kunci":"gadang","seri":"pusaka","gaya":"sketsa","partikel":"daun","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":15,"format":"gulir","bingkai":"lengkung","busana":"minang","makna":"Rumah besar keluarga Minangkabau. Atapnya melengkung lancip seperti tanduk kerbau dan disebut gonjong. Di rumah inilah keluarga bermusyawarah dan merayakan hari bahagia.","deskripsi":"Rumah Gadang tergambar goresan demi goresan, lalu tamu diajak masuk lewat pintunya. Lampunya menyala saat malam.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Marun Kunyit","a":"Gadang Marun","tag":"merah","c":{"bg":"#FBF4E6","sf":"#FFFFFF","pr":"#8C2A24","ac":"#D39A3A","ink":"#3A2119","mut":"#73635B","onpr":"#FFFFFF"},"i":["#8C2A24","#D39A3A","#EDD2B3","#7C8F5C","#9BA77E"],"k":["#8F3A2C","#D39A3A"],"n":["#D9A066","#4B2A1E","#8F3A2C"]},{"nama":"Rimba Nagari","a":"Gadang Rimba","tag":"hijau","c":{"bg":"#F6F6EA","sf":"#FFFFFF","pr":"#2F5D46","ac":"#CF9B45","ink":"#22312A","mut":"#616861","onpr":"#FFFFFF"},"i":["#2F5D46","#CF9B45","#E4D4BD","#7C8F5C","#9BA77E"],"k":["#3F6B4E","#CF9B45"],"n":["#C9A27A","#2F3A2E","#3F6B4E"]},{"nama":"Batu Bata","a":"Gadang Bata","tag":"oranye","c":{"bg":"#FDF3EA","sf":"#FFFFFF","pr":"#A8502B","ac":"#5C8A84","ink":"#3B2418","mut":"#75655C","onpr":"#FFFFFF"},"i":["#A8502B","#5C8A84","#F5E0CA","#7C8F5C","#9BA77E"],"k":["#C4653A","#5C8A84"],"n":["#E8C49A","#5A3323","#C4653A"]}],"adat":true},
    {"id":28,"nama":"Joglo Lestari","b":"Joglo","kunci":"joglo","seri":"pusaka","gaya":"sketsa","partikel":"daun","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":15,"format":"gulir","bingkai":"lengkung","busana":"jawa","makna":"Rumah tradisional Jawa. Atapnya yang menjulang ditopang empat tiang utama bernama soko guru, dan pendapanya yang lapang menjadi tempat menyambut tamu.","deskripsi":"Pendapa joglo digambar dengan krayon hangat. Pintunya terbuka saat undangan dibuka.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Sogan Jati","a":"Joglo Sogan","tag":"emas","c":{"bg":"#FAF3E3","sf":"#FFFFFF","pr":"#7A4A21","ac":"#C58F2E","ink":"#38251A","mut":"#72655A","onpr":"#FFFFFF"},"i":["#7A4A21","#C58F2E","#EED9BA","#7C8F5C","#9BA77E"],"k":["#8A5A34","#C58F2E"],"n":["#DDB27C","#46301F","#8A5A34"]},{"nama":"Hijau Pandan","a":"Joglo Pandan","tag":"hijau","c":{"bg":"#F5F7EC","sf":"#FFFFFF","pr":"#436B3C","ac":"#C9963C","ink":"#26331F","mut":"#62695C","onpr":"#FFFFFF"},"i":["#436B3C","#C9963C","#E9DEC6","#7C8F5C","#9BA77E"],"k":["#6C8A55","#C9963C"],"n":["#D8B98C","#33402A","#6C8A55"]},{"nama":"Senja Ungu","a":"Joglo Senja","tag":"ungu","c":{"bg":"#FBF3F3","sf":"#FFFFFF","pr":"#6B3F63","ac":"#D49A4E","ink":"#35222F","mut":"#71636A","onpr":"#FFFFFF"},"i":["#6B3F63","#D49A4E","#F1DED2","#7C8F5C","#9BA77E"],"k":["#80577A","#D49A4E"],"n":["#E2BFA0","#43293A","#80577A"]}],"adat":true},
    {"id":29,"nama":"Candi Bentar","b":"Bentar","kunci":"gapura","seri":"pusaka","gaya":"sketsa","partikel":"kelopak","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":15,"format":"gulir","bingkai":"lengkung","busana":"bali","makna":"Gapura terbelah khas Bali yang kedua sisinya simetris. Ia menandai peralihan dari dunia luar menuju tempat yang dimuliakan.","deskripsi":"Tamu melangkah di antara dua belahan gapura Bali, dengan pelinggih dan tedung di kejauhan.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Bata Dewata","a":"Bentar Bata","tag":"oranye","c":{"bg":"#FCF3E8","sf":"#FFFFFF","pr":"#A3482A","ac":"#C9973A","ink":"#3A221A","mut":"#74635C","onpr":"#FFFFFF"},"i":["#A3482A","#C9973A","#EEC9B1","#7C8F5C","#9BA77E"],"k":["#7E4A34","#C9973A"],"n":["#D98A5E","#50291C","#7E4A34"]},{"nama":"Batu Lumut","a":"Bentar Lumut","tag":"hijau","c":{"bg":"#F4F6EF","sf":"#FFFFFF","pr":"#4B6650","ac":"#C08A3E","ink":"#27312A","mut":"#626862","onpr":"#FFFFFF"},"i":["#4B6650","#C08A3E","#DCDFD2","#7C8F5C","#9BA77E"],"k":["#5F7A5C","#C08A3E"],"n":["#B9BDA6","#37423A","#5F7A5C"]},{"nama":"Kamboja Fajar","a":"Bentar Fajar","tag":"pink","c":{"bg":"#FDF3F1","sf":"#FFFFFF","pr":"#A44A5C","ac":"#D6A04A","ink":"#3C2329","mut":"#756467","onpr":"#FFFFFF"},"i":["#A44A5C","#D6A04A","#F6DBD2","#7C8F5C","#9BA77E"],"k":["#B5606E","#D6A04A"],"n":["#EBB7A4","#5A2F36","#B5606E"]}],"adat":true},
    {"id":30,"nama":"Tongkonan Toraja","b":"Tongkonan","kunci":"tongkonan","seri":"pusaka","gaya":"sketsa","partikel":"daun","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":15,"format":"gulir","bingkai":"lengkung","busana":"modern","makna":"Rumah adat Toraja beratap melengkung seperti perahu. Namanya berasal dari kata tongkon yang berarti duduk, karena di sinilah keluarga besar duduk berkumpul.","deskripsi":"Atap tongkonan yang melengkung digoreskan megah, lengkap dengan pita ukiran dan rimbun pegunungan.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Merah Ukir","a":"Tongkonan Merah","tag":"merah","c":{"bg":"#FBF3E7","sf":"#FFFFFF","pr":"#97301F","ac":"#D59B2C","ink":"#33201A","mut":"#70635C","onpr":"#FFFFFF"},"i":["#97301F","#D59B2C","#E1B4A2","#7C8F5C","#9BA77E"],"k":["#7C5136","#D59B2C"],"n":["#B9553B","#33211B","#7C5136"]},{"nama":"Bambu Hutan","a":"Tongkonan Hutan","tag":"hijau","c":{"bg":"#F5F6EB","sf":"#FFFFFF","pr":"#3F6142","ac":"#CC963A","ink":"#25301F","mut":"#61675C","onpr":"#FFFFFF"},"i":["#3F6142","#CC963A","#E1D4B8","#7C8F5C","#9BA77E"],"k":["#5E7549","#CC963A"],"n":["#C3A26B","#30382A","#5E7549"]},{"nama":"Tanah Kopi","a":"Tongkonan Kopi","tag":"emas","c":{"bg":"#F9F2E8","sf":"#FFFFFF","pr":"#6D4530","ac":"#B9853B","ink":"#33241C","mut":"#6F645D","onpr":"#FFFFFF"},"i":["#6D4530","#B9853B","#E5CBB5","#7C8F5C","#9BA77E"],"k":["#8B6245","#B9853B"],"n":["#C79168","#3D2A20","#8B6245"]}],"adat":true},
    {"id":31,"nama":"Rumah Bolon","b":"Bolon","kunci":"bolon","seri":"pusaka","gaya":"sketsa","partikel":"daun","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":15,"format":"gulir","bingkai":"lengkung","busana":"batak","makna":"Bolon berarti besar. Rumah adat Batak ini dihias ukiran gorga, dan pintunya rendah sehingga setiap tamu yang masuk menundukkan kepala sebagai tanda hormat.","deskripsi":"Rumah Bolon dengan ukiran gorga di mukanya, digambar krayon merah, hitam, dan putih gading.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Gorga Merah","a":"Bolon Gorga","tag":"merah","c":{"bg":"#FBF4EA","sf":"#FFFFFF","pr":"#8E2A22","ac":"#C99433","ink":"#2E1D19","mut":"#726660","onpr":"#FFFFFF"},"i":["#8E2A22","#C99433","#F1E2CD","#7C8F5C","#9BA77E"],"k":["#94352A","#C99433"],"n":["#E3C7A2","#2F1E1A","#94352A"]},{"nama":"Danau Biru","a":"Bolon Danau","tag":"biru","c":{"bg":"#F1F6F8","sf":"#FFFFFF","pr":"#24586F","ac":"#CC9440","ink":"#1D2D36","mut":"#616A71","onpr":"#FFFFFF"},"i":["#24586F","#CC9440","#E6E2D6","#7C8F5C","#9BA77E"],"k":["#3B7086","#CC9440"],"n":["#D6C3A3","#24343C","#3B7086"]},{"nama":"Kayu Pinus","a":"Bolon Pinus","tag":"hijau","c":{"bg":"#F6F6ED","sf":"#FFFFFF","pr":"#4D6236","ac":"#BE8538","ink":"#2A3020","mut":"#65675C","onpr":"#FFFFFF"},"i":["#4D6236","#BE8538","#E8DCC5","#7C8F5C","#9BA77E"],"k":["#73854F","#BE8538"],"n":["#D3B688","#343A26","#73854F"]}],"adat":true},
    {"id":32,"nama":"Rumah Kebaya","b":"Kebaya","kunci":"kebaya","seri":"pusaka","gaya":"sketsa","partikel":"konfeti","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":15,"format":"gulir","bingkai":"lengkung","busana":"betawi","makna":"Rumah khas Betawi dengan atap yang tampak seperti lipatan kebaya. Terasnya luas untuk menjamu tamu, dan pinggir atapnya dihias gigi balang.","deskripsi":"Teras rumah Betawi yang ramai warna, lengkap dengan gigi balang dan langkan.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran","khitanan"],"varian":[{"nama":"Hijau Kuning","a":"Kebaya Ceria","tag":"hijau","c":{"bg":"#F8F8E8","sf":"#FFFFFF","pr":"#2F6B4C","ac":"#E0A526","ink":"#243226","mut":"#62695E","onpr":"#FFFFFF"},"i":["#2F6B4C","#E0A526","#F5E9BD","#7C8F5C","#9BA77E"],"k":["#C4563A","#E0A526"],"n":["#F0D27C","#2F4030","#C4563A"]},{"nama":"Jingga Pasar","a":"Kebaya Jingga","tag":"oranye","c":{"bg":"#FEF4E6","sf":"#FFFFFF","pr":"#A94D1E","ac":"#3F8C7C","ink":"#3A2417","mut":"#74655A","onpr":"#FFFFFF"},"i":["#A94D1E","#3F8C7C","#FAE1BE","#7C8F5C","#9BA77E"],"k":["#D3703A","#3F8C7C"],"n":["#F3C583","#553020","#D3703A"]},{"nama":"Biru Langit","a":"Kebaya Langit","tag":"biru","c":{"bg":"#F1F7FA","sf":"#FFFFFF","pr":"#28608A","ac":"#E0923A","ink":"#1E2F3D","mut":"#5C6770","onpr":"#FFFFFF"},"i":["#28608A","#E0923A","#E3EEF1","#7C8F5C","#9BA77E"],"k":["#C05D4A","#E0923A"],"n":["#CFE0E4","#29404F","#C05D4A"]}],"adat":true},
    {"id":33,"nama":"Limas Musi","b":"Limas","kunci":"limas","seri":"pusaka","gaya":"sketsa","partikel":"bintang","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":15,"format":"gulir","bingkai":"lengkung","busana":"modern","makna":"Rumah adat Sumatera Selatan. Atapnya berbentuk limas terpancung dan lantainya bertingkat, yang disebut bengkilas, tempat keluarga duduk saat hajatan.","deskripsi":"Rumah limas bertingkat di tepi sungai, dengan simbar di puncak atap dan tangga lebar untuk tamu.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Emas Musi","a":"Limas Emas","tag":"emas","c":{"bg":"#FBF4E2","sf":"#FFFFFF","pr":"#80501C","ac":"#CC962F","ink":"#38261A","mut":"#72665A","onpr":"#FFFFFF"},"i":["#80501C","#CC962F","#F0D8B0","#7C8F5C","#9BA77E"],"k":["#8E4F2F","#CC962F"],"n":["#E0AE66","#4A3020","#8E4F2F"]},{"nama":"Merah Songket","a":"Limas Merah","tag":"merah","c":{"bg":"#FCF2EC","sf":"#FFFFFF","pr":"#902B38","ac":"#CF9A3E","ink":"#36201F","mut":"#726360","onpr":"#FFFFFF"},"i":["#902B38","#CF9A3E","#F1D8C4","#7C8F5C","#9BA77E"],"k":["#9A3A40","#CF9A3E"],"n":["#E1B187","#4C2622","#9A3A40"]},{"nama":"Toska Sungai","a":"Limas Toska","tag":"hijau","c":{"bg":"#EFF7F4","sf":"#FFFFFF","pr":"#1F6660","ac":"#CB9140","ink":"#1D302E","mut":"#5C6866","onpr":"#FFFFFF"},"i":["#1F6660","#CB9140","#E5DFCC","#7C8F5C","#9BA77E"],"k":["#3C7F78","#CB9140"],"n":["#D6BB90","#273C39","#3C7F78"]}],"adat":true},
    {"id":34,"nama":"Masjid Menara","b":"Menara","kunci":"menara","seri":"pusaka","gaya":"sketsa","partikel":"bintang","tema":"islami","cover":6,"seksi":1,"orn":13,"font":15,"format":"gulir","bingkai":"lengkung","busana":"modern","makna":"Menara adalah tempat azan dikumandangkan. Di sampingnya, doa dan restu keluarga dipanjatkan untuk hari yang bahagia.","deskripsi":"Masjid berkubah dengan dua menara. Jendelanya menyala hangat dan bintang muncul saat malam.","cocok":["pernikahan","aqiqah","khitanan","syukuran","halalbihalal","bukber"],"varian":[{"nama":"Zamrud","a":"Menara Zamrud","tag":"hijau","c":{"bg":"#F3F8F1","sf":"#FFFFFF","pr":"#1F6149","ac":"#CDA03C","ink":"#1D3128","mut":"#5C6961","onpr":"#FFFFFF"},"i":["#1F6149","#CDA03C","#EFEDDD","#7C8F5C","#9BA77E"],"k":["#2F7B5E","#CDA03C"],"n":["#E8DCC0","#294237","#2F7B5E"]},{"nama":"Biru Kubah","a":"Menara Biru","tag":"biru","c":{"bg":"#F0F5FA","sf":"#FFFFFF","pr":"#274F83","ac":"#CFA043","ink":"#1D2B40","mut":"#606A77","onpr":"#FFFFFF"},"i":["#274F83","#CFA043","#EBEDEA","#7C8F5C","#9BA77E"],"k":["#3E6CA3","#CFA043"],"n":["#E4E0D2","#28374D","#3E6CA3"]},{"nama":"Pasir Hangat","a":"Menara Pasir","tag":"emas","c":{"bg":"#FBF5E9","sf":"#FFFFFF","pr":"#80552A","ac":"#C4933A","ink":"#36281C","mut":"#72685D","onpr":"#FFFFFF"},"i":["#80552A","#C4933A","#F4E9D1","#7C8F5C","#9BA77E"],"k":["#A67B45","#C4933A"],"n":["#EAD6AE","#4C3827","#A67B45"]}]},
    {"id":35,"nama":"Batik Truntum","b":"Truntum","kunci":"truntum","seri":"pusaka","gaya":"kain","partikel":"kelopak","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":16,"format":"gulir","bingkai":"lengkung","busana":"jawa","makna":"Motif bunga kecil yang bertaburan ini dikaitkan dengan cinta yang tumbuh kembali. Dalam pernikahan Jawa, kain truntum biasa dikenakan orang tua mempelai.","deskripsi":"Kain mori dicelup sogan, lalu tersibak ke kiri dan kanan. Taburan bunga truntum menemani setiap bagian.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Sogan Malam","a":"Truntum Sogan","tag":"emas","c":{"bg":"#FAF3E4","sf":"#FFFFFF","pr":"#6B3F1D","ac":"#C08A35","ink":"#35231A","mut":"#71645B","onpr":"#FFFFFF"},"i":["#6B3F1D","#C08A35","#B4A392","#7C8F5C","#9BA77E"],"k":["#C68F3C","#C08A35"],"n":["#4A2A18","#EBCF9A","#C68F3C"]},{"nama":"Nila Tarum","a":"Truntum Nila","tag":"biru","c":{"bg":"#F2F5FA","sf":"#FFFFFF","pr":"#23406E","ac":"#B98A3C","ink":"#1B2638","mut":"#606772","onpr":"#FFFFFF"},"i":["#23406E","#B98A3C","#9CA6B8","#7C8F5C","#9BA77E"],"k":["#C79C4C","#B98A3C"],"n":["#1C2F55","#DCE3EE","#C79C4C"]},{"nama":"Merah Mengkudu","a":"Truntum Mengkudu","tag":"merah","c":{"bg":"#FCF3EE","sf":"#FFFFFF","pr":"#8A2B2F","ac":"#C39240","ink":"#371F20","mut":"#726361","onpr":"#FFFFFF"},"i":["#8A2B2F","#C39240","#C39F9D","#7C8F5C","#9BA77E"],"k":["#D09C4A","#C39240"],"n":["#6E2024","#F1D7B4","#D09C4A"]}],"adat":true},
    {"id":36,"nama":"Mega Mendung","b":"Mega","kunci":"megamendung","seri":"pusaka","gaya":"kain","partikel":"kelopak","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":17,"format":"gulir","bingkai":"lengkung","busana":"modern","makna":"Motif awan berlapis dari Cirebon. Awan yang teduh sering dimaknai sebagai kesabaran: tetap sejuk walau hati sedang panas.","deskripsi":"Awan Cirebon bergulung dalam gradasi warna, terbuka seperti tirai langit.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran","aqiqah"],"varian":[{"nama":"Biru Cirebon","a":"Mega Biru","tag":"biru","c":{"bg":"#F1F6FB","sf":"#FFFFFF","pr":"#1E4C87","ac":"#C9964A","ink":"#1B2A40","mut":"#5F6A77","onpr":"#FFFFFF"},"i":["#1E4C87","#C9964A","#9AAAC1","#7C8F5C","#9BA77E"],"k":["#E0A458","#C9964A"],"n":["#17396B","#BFD9F0","#E0A458"]},{"nama":"Merah Pesisir","a":"Mega Merah","tag":"merah","c":{"bg":"#FDF3EF","sf":"#FFFFFF","pr":"#A0302C","ac":"#3C6E8C","ink":"#3A2120","mut":"#746362","onpr":"#FFFFFF"},"i":["#A0302C","#3C6E8C","#CA9F9C","#7C8F5C","#9BA77E"],"k":["#F0B85A","#3C6E8C"],"n":["#7E211F","#F6CBB2","#F0B85A"]},{"nama":"Hijau Laut","a":"Mega Laut","tag":"hijau","c":{"bg":"#EFF8F5","sf":"#FFFFFF","pr":"#17635B","ac":"#CC8A4C","ink":"#1A2F2C","mut":"#5E6C6A","onpr":"#FFFFFF"},"i":["#17635B","#CC8A4C","#96B3AF","#7C8F5C","#9BA77E"],"k":["#EBB06A","#CC8A4C"],"n":["#114C47","#BFE5D8","#EBB06A"]}],"adat":true},
    {"id":37,"nama":"Batik Sidomukti","b":"Sidomukti","kunci":"sidomukti","seri":"pusaka","gaya":"kain","partikel":"kelopak","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":16,"format":"gulir","bingkai":"lengkung","busana":"jawa","makna":"Sido berarti jadi, mukti berarti mulia dan sejahtera. Kain ini dikenakan pengantin Jawa sebagai doa agar rumah tangganya mulia dan berkecukupan.","deskripsi":"Wajik dan bunga Sidomukti tersusun rapi, dicelup warna, lalu dibuka seperti kain yang disingkap.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Sogan Keraton","a":"Sidomukti Sogan","tag":"emas","c":{"bg":"#FBF4E5","sf":"#FFFFFF","pr":"#70431C","ac":"#BF8A33","ink":"#37251A","mut":"#72665B","onpr":"#FFFFFF"},"i":["#70431C","#BF8A33","#BBA894","#7C8F5C","#9BA77E"],"k":["#C9923B","#BF8A33"],"n":["#5B351B","#F0D9A8","#C9923B"]},{"nama":"Ungu Tua","a":"Sidomukti Ungu","tag":"ungu","c":{"bg":"#F8F3F9","sf":"#FFFFFF","pr":"#5A2F6B","ac":"#C39443","ink":"#2E1E36","mut":"#6C6271","onpr":"#FFFFFF"},"i":["#5A2F6B","#C39443","#B09FB6","#7C8F5C","#9BA77E"],"k":["#CDA04E","#C39443"],"n":["#432151","#E6D3EA","#CDA04E"]},{"nama":"Hijau Botol","a":"Sidomukti Botol","tag":"hijau","c":{"bg":"#F3F7F0","sf":"#FFFFFF","pr":"#285440","ac":"#C0903B","ink":"#1F2E26","mut":"#636B65","onpr":"#FFFFFF"},"i":["#285440","#C0903B","#9DAFA4","#7C8F5C","#9BA77E"],"k":["#CBA04B","#C0903B"],"n":["#1D4232","#DCE6CB","#CBA04B"]}],"adat":true},
    {"id":38,"nama":"Songket Pucuk Rebung","b":"Songket","kunci":"songket","seri":"pusaka","gaya":"kain","partikel":"bintang","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":16,"format":"gulir","bingkai":"lengkung","busana":"modern","makna":"Pucuk rebung adalah tunas bambu yang terus tumbuh lurus ke atas. Motif songket Melayu ini melambangkan harapan yang tumbuh dan hidup yang berguna.","deskripsi":"Benang emas songket berkilau di atas kain pekat, dengan deret pucuk rebung di setiap tepi.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Merah Emas","a":"Songket Merah","tag":"merah","c":{"bg":"#FCF3EC","sf":"#FFFFFF","pr":"#94222F","ac":"#C9962F","ink":"#381E20","mut":"#726261","onpr":"#FFFFFF"},"i":["#94222F","#C9962F","#C69B9B","#7C8F5C","#9BA77E"],"k":["#D98F32","#C9962F"],"n":["#741622","#F2C75C","#D98F32"]},{"nama":"Hitam Emas","a":"Songket Hitam","tag":"hitam","c":{"bg":"#F8F4EA","sf":"#FFFFFF","pr":"#5A4214","ac":"#BF8F2C","ink":"#2A2318","mut":"#6A645C","onpr":"#FFFFFF"},"i":["#5A4214","#BF8F2C","#A09C94","#7C8F5C","#9BA77E"],"k":["#B4532F","#BF8F2C"],"n":["#1D1814","#EBC45A","#B4532F"]},{"nama":"Hijau Melayu","a":"Songket Hijau","tag":"hijau","c":{"bg":"#F2F7F0","sf":"#FFFFFF","pr":"#1E5B3E","ac":"#C6952F","ink":"#1C2E24","mut":"#606B64","onpr":"#FFFFFF"},"i":["#1E5B3E","#C6952F","#98AFA2","#7C8F5C","#9BA77E"],"k":["#D7853A","#C6952F"],"n":["#12432D","#EFC75D","#D7853A"]}],"adat":true},
    {"id":39,"nama":"Tenun Ikat Sumba","b":"Sumba","kunci":"sumba","seri":"pusaka","gaya":"kain","partikel":"daun","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":16,"format":"gulir","bingkai":"lengkung","busana":"modern","makna":"Kuda adalah motif penting pada tenun ikat Sumba dan melambangkan kehormatan serta martabat. Sehelai kainnya ditenun dengan benang yang diikat dan dicelup satu per satu.","deskripsi":"Kuda-kuda Sumba berhadapan di antara pohon hayat, dalam garis tenun yang tegas.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Merah Kombu","a":"Sumba Kombu","tag":"merah","c":{"bg":"#FBF3E9","sf":"#FFFFFF","pr":"#8D3420","ac":"#3F5F78","ink":"#35211A","mut":"#71635C","onpr":"#FFFFFF"},"i":["#8D3420","#3F5F78","#C5A397","#7C8F5C","#9BA77E"],"k":["#E09A3E","#3F5F78"],"n":["#732A1B","#F0DDB9","#E09A3E"]},{"nama":"Biru Kawuru","a":"Sumba Kawuru","tag":"biru","c":{"bg":"#F2F5F8","sf":"#FFFFFF","pr":"#234663","ac":"#B9783A","ink":"#1C2933","mut":"#60696F","onpr":"#FFFFFF"},"i":["#234663","#B9783A","#9CA8B3","#7C8F5C","#9BA77E"],"k":["#CF8544","#B9783A"],"n":["#1B344C","#E9E1CC","#CF8544"]},{"nama":"Cokelat Sabana","a":"Sumba Sabana","tag":"emas","c":{"bg":"#FAF4E8","sf":"#FFFFFF","pr":"#73491F","ac":"#A6632E","ink":"#36271B","mut":"#71675C","onpr":"#FFFFFF"},"i":["#73491F","#A6632E","#B9A894","#7C8F5C","#9BA77E"],"k":["#D8993F","#A6632E"],"n":["#573517","#F1DFB6","#D8993F"]}],"adat":true},
    {"id":40,"nama":"Ukir Enggang","b":"Enggang","kunci":"dayak","seri":"pusaka","gaya":"kain","partikel":"daun","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":17,"format":"gulir","bingkai":"lengkung","busana":"modern","makna":"Enggang adalah burung yang dimuliakan masyarakat Dayak. Ia hidup setia dengan pasangannya, sehingga cocok menjadi lambang dua orang yang berjanji bersama.","deskripsi":"Dua enggang berhadapan di tengah pilin ukiran Dayak yang mengalir di seluruh kain.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Hitam Merah","a":"Enggang Hitam","tag":"hitam","c":{"bg":"#F9F4EB","sf":"#FFFFFF","pr":"#8A2B20","ac":"#C78F32","ink":"#2A201A","mut":"#6F6861","onpr":"#FFFFFF"},"i":["#8A2B20","#C78F32","#A39C96","#7C8F5C","#9BA77E"],"k":["#C9402E","#C78F32"],"n":["#211916","#EFE0BE","#C9402E"]},{"nama":"Hijau Rimba","a":"Enggang Rimba","tag":"hijau","c":{"bg":"#F3F7EE","sf":"#FFFFFF","pr":"#2A5A35","ac":"#C48735","ink":"#1F2E21","mut":"#636B62","onpr":"#FFFFFF"},"i":["#2A5A35","#C48735","#9DAD9E","#7C8F5C","#9BA77E"],"k":["#E0A03A","#C48735"],"n":["#1B3F26","#EDE3BC","#E0A03A"]},{"nama":"Biru Sungai","a":"Enggang Sungai","tag":"biru","c":{"bg":"#F0F6F8","sf":"#FFFFFF","pr":"#1F5268","ac":"#C57A35","ink":"#1B2C34","mut":"#5F6A6F","onpr":"#FFFFFF"},"i":["#1F5268","#C57A35","#98ACB4","#7C8F5C","#9BA77E"],"k":["#E3963E","#C57A35"],"n":["#153D4F","#EAE5CB","#E3963E"]}],"adat":true},
    {"id":41,"nama":"Tapis Lampung","b":"Tapis","kunci":"tapis","seri":"pusaka","gaya":"kain","partikel":"bintang","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":16,"format":"gulir","bingkai":"lengkung","busana":"modern","makna":"Kapal pada kain Lampung melambangkan perjalanan hidup manusia dari satu tahap ke tahap berikutnya. Pernikahan adalah salah satu pelayaran itu.","deskripsi":"Kapal bersulam benang emas berlayar di atas kain tapis yang bergaris rapi.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Marun Benang Emas","a":"Tapis Marun","tag":"merah","c":{"bg":"#FCF3EA","sf":"#FFFFFF","pr":"#80262F","ac":"#C8962F","ink":"#371F1F","mut":"#72635F","onpr":"#FFFFFF"},"i":["#80262F","#C8962F","#BD9C9A","#7C8F5C","#9BA77E"],"k":["#D98A3A","#C8962F"],"n":["#5E1922","#EFC45A","#D98A3A"]},{"nama":"Hitam Pekat","a":"Tapis Hitam","tag":"hitam","c":{"bg":"#F8F4EB","sf":"#FFFFFF","pr":"#604515","ac":"#C1912D","ink":"#2B2419","mut":"#6A655C","onpr":"#FFFFFF"},"i":["#604515","#C1912D","#A29D96","#7C8F5C","#9BA77E"],"k":["#A93F33","#C1912D"],"n":["#201A17","#E9C158","#A93F33"]},{"nama":"Cokelat Lada","a":"Tapis Lada","tag":"emas","c":{"bg":"#FAF3E8","sf":"#FFFFFF","pr":"#6F4422","ac":"#BE8530","ink":"#35261C","mut":"#71665D","onpr":"#FFFFFF"},"i":["#6F4422","#BE8530","#B4A495","#7C8F5C","#9BA77E"],"k":["#CE7A34","#BE8530"],"n":["#4B2D19","#EFCB74","#CE7A34"]}],"adat":true},
    {"id":42,"nama":"Ukir Cenderawasih","b":"Cenderawasih","kunci":"papua","seri":"pusaka","gaya":"kain","partikel":"daun","tema":"nusantara","cover":6,"seksi":1,"orn":13,"font":17,"format":"gulir","bingkai":"lengkung","busana":"modern","makna":"Cenderawasih dijuluki burung surga karena bulunya yang indah. Di undangan ini ia menjadi lambang kabar bahagia yang datang dari jauh.","deskripsi":"Cenderawasih mengembangkan bulunya di antara pilin ukiran bergaya Papua.","cocok":["pernikahan","pertunangan","pemberkatan","tujuhbulanan","syukuran"],"varian":[{"nama":"Tanah Merah","a":"Cenderawasih Merah","tag":"merah","c":{"bg":"#FBF3EA","sf":"#FFFFFF","pr":"#8F3820","ac":"#D09A38","ink":"#35211A","mut":"#71635C","onpr":"#FFFFFF"},"i":["#8F3820","#D09A38","#C1A195","#7C8F5C","#9BA77E"],"k":["#E9A93C","#D09A38"],"n":["#6A2716","#F1DDB5","#E9A93C"]},{"nama":"Laut Raja","a":"Cenderawasih Laut","tag":"biru","c":{"bg":"#EFF7F9","sf":"#FFFFFF","pr":"#15586B","ac":"#CE8A3C","ink":"#182D34","mut":"#5D6B70","onpr":"#FFFFFF"},"i":["#15586B","#CE8A3C","#95B0B8","#7C8F5C","#9BA77E"],"k":["#F0A744","#CE8A3C"],"n":["#0E4656","#E6EBD2","#F0A744"]},{"nama":"Hutan Basah","a":"Cenderawasih Hutan","tag":"hijau","c":{"bg":"#F2F7EE","sf":"#FFFFFF","pr":"#2D5B2F","ac":"#C98A36","ink":"#202E1E","mut":"#636B60","onpr":"#FFFFFF"},"i":["#2D5B2F","#C98A36","#9DAF9B","#7C8F5C","#9BA77E"],"k":["#EBA63B","#C98A36"],"n":["#1E421F","#ECE6BE","#EBA63B"]}],"adat":true}/*/P27*//*P28*/,
    {"id":43,"nama":"Kelopak Kaca","b":"Kaca","kunci":"kaca","seri":"acara","partikel":"bintang","tema":"kantor","cover":6,"seksi":1,"orn":13,"font":7,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Kelopak kaca berbingkai logam mekar di sudut layar, lalu berkilau pelan. Lengkap dengan halaman masalah, manfaat, fasilitas, dan kuota.","cocok":["seminar","peresmian","gala","rapattahunan","umum"],"varian":[{"nama":"Safir Emas","a":"Kaca Safir","tag":"biru","c":{"bg":"#F4F8FE","sf":"#FFFFFF","pr":"#1B3F8F","ac":"#C49A45","ink":"#142244","mut":"#606B83","onpr":"#FFFFFF"},"i":["#1B3F8F","#C49A45","#E6DCC6","#7C8F5C","#9BA77E"],"k":["#1B3F8F","#C49A45"],"n":["#2459B8","#D8AE57","#EAF1FC"]},{"nama":"Zamrud Emas","a":"Kaca Zamrud","tag":"hijau","c":{"bg":"#F2FAF6","sf":"#FFFFFF","pr":"#14614A","ac":"#C49A45","ink":"#10312A","mut":"#59706B","onpr":"#FFFFFF"},"i":["#14614A","#C49A45","#E4DDC1","#7C8F5C","#9BA77E"],"k":["#14614A","#C49A45"],"n":["#1E8A69","#D8AE57","#E6F6EF"]},{"nama":"Rubi Mawar","a":"Kaca Rubi","tag":"merah","c":{"bg":"#FDF4F5","sf":"#FFFFFF","pr":"#8E2240","ac":"#C79262","ink":"#38131E","mut":"#7B6067","onpr":"#FFFFFF"},"i":["#8E2240","#C79262","#EDD7C9","#7C8F5C","#9BA77E"],"k":["#8E2240","#C79262"],"n":["#B93A5C","#E0AE84","#FCEBEE"]}]},
    {"id":44,"nama":"Denyut Sehat","b":"Denyut","kunci":"denyut","seri":"acara","partikel":"daun","tema":"kantor","cover":6,"seksi":1,"orn":13,"font":13,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Pita gelombang mengalir seperti denyut nadi. Cocok untuk seminar kesehatan, kecantikan, dan kebugaran.","cocok":["seminar","peresmian","gathering","umum"],"varian":[{"nama":"Tosca Segar","a":"Denyut Tosca","tag":"tosca","c":{"bg":"#F0FAFA","sf":"#FFFFFF","pr":"#0E6C71","ac":"#F08A5D","ink":"#12343A","mut":"#566D71","onpr":"#FFFFFF"},"i":["#0E6C71","#F08A5D","#F0D8CB","#7C8F5C","#9BA77E"],"k":["#0E6C71","#F08A5D"],"n":["#27B3B1","#F6A27C","#CFEFEE"]},{"nama":"Biru Klinik","a":"Denyut Klinik","tag":"biru","c":{"bg":"#F2F7FD","sf":"#FFFFFF","pr":"#1D5A9E","ac":"#38B48B","ink":"#16304C","mut":"#596B7D","onpr":"#FFFFFF"},"i":["#1D5A9E","#38B48B","#BAE3DB","#7C8F5C","#9BA77E"],"k":["#1D5A9E","#38B48B"],"n":["#4A97E0","#5FD0A8","#D8E9FB"]},{"nama":"Lavender Spa","a":"Denyut Spa","tag":"ungu","c":{"bg":"#F8F5FD","sf":"#FFFFFF","pr":"#5F4397","ac":"#E08BB0","ink":"#2D2148","mut":"#6D6581","onpr":"#FFFFFF"},"i":["#5F4397","#E08BB0","#F1D5E6","#7C8F5C","#9BA77E"],"k":["#5F4397","#E08BB0"],"n":["#9A7FD6","#EDA6C4","#E9E1F9"]}]},
    {"id":45,"nama":"Panggung Cahaya","b":"Panggung","kunci":"panggung","seri":"acara","partikel":"bintang","tema":"kantor","cover":6,"seksi":1,"orn":13,"font":8,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Tirai panggung terbuka dan lampu sorot bergerak di atas nama acara Anda.","cocok":["gala","peresmian","perpisahan","tahunbaru","umum"],"varian":[{"nama":"Merah Beludru","a":"Panggung Beludru","tag":"merah","c":{"bg":"#1B0B12","sf":"#302127","pr":"#F3C25B","ac":"#D8344F","ink":"#FFF4E6","mut":"#B1A59E","onpr":"#17130F"},"i":["#F3C25B","#D8344F","#541724","#7C8F5C","#9BA77E"],"k":["#F3C25B","#D8344F"],"n":["#8E1530","#F3C25B","#FF8A5C"]},{"nama":"Biru Malam","a":"Panggung Malam","tag":"biru","c":{"bg":"#0A1024","sf":"#202638","pr":"#7CC4FF","ac":"#F3C25B","ink":"#EEF4FF","mut":"#A0A6B5","onpr":"#17130F"},"i":["#7CC4FF","#F3C25B","#504534","#7C8F5C","#9BA77E"],"k":["#7CC4FF","#F3C25B"],"n":["#1B3A86","#7CC4FF","#F3C25B"]},{"nama":"Ungu Neon","a":"Panggung Neon","tag":"ungu","c":{"bg":"#150A28","sf":"#2A203B","pr":"#E08CFF","ac":"#5CE1E6","ink":"#F7EEFF","mut":"#AAA0B6","onpr":"#17130F"},"i":["#E08CFF","#5CE1E6","#2A4A61","#7C8F5C","#9BA77E"],"k":["#E08CFF","#5CE1E6"],"n":["#5B2A9A","#E08CFF","#5CE1E6"]}]},
    {"id":46,"nama":"Sirkuit Digital","b":"Sirkuit","kunci":"sirkuit","seri":"acara","partikel":"bintang","tema":"kantor","cover":6,"seksi":1,"orn":13,"font":8,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Garis sirkuit menyala dan judul acara muncul seperti hologram. Untuk seminar teknologi, startup, dan peluncuran aplikasi.","cocok":["seminar","rapattahunan","peresmian","umum"],"varian":[{"nama":"Sian Malam","a":"Sirkuit Sian","tag":"biru","c":{"bg":"#07131F","sf":"#1D2833","pr":"#4FD8F5","ac":"#7CF5B0","ink":"#E9F8FF","mut":"#9CAAB3","onpr":"#17130F"},"i":["#4FD8F5","#7CF5B0","#2A574A","#7C8F5C","#9BA77E"],"k":["#4FD8F5","#7CF5B0"],"n":["#4FD8F5","#7CF5B0","#0F2C42"]},{"nama":"Hijau Matriks","a":"Sirkuit Hijau","tag":"hijau","c":{"bg":"#07170F","sf":"#1D2C25","pr":"#6FF0A0","ac":"#F6E05E","ink":"#EBFFF3","mut":"#9DB0A5","onpr":"#17130F"},"i":["#6FF0A0","#F6E05E","#4F5327","#7C8F5C","#9BA77E"],"k":["#6FF0A0","#F6E05E"],"n":["#6FF0A0","#F6E05E","#103524"]},{"nama":"Jingga Mesin","a":"Sirkuit Jingga","tag":"oranye","c":{"bg":"#19100A","sf":"#2E2620","pr":"#FFA45C","ac":"#5CD6E8","ink":"#FFF3E8","mut":"#B1A69D","onpr":"#17130F"},"i":["#FFA45C","#5CD6E8","#2D4B4D","#7C8F5C","#9BA77E"],"k":["#FFA45C","#5CD6E8"],"n":["#FFA45C","#5CD6E8","#3B2212"]}]},
    {"id":47,"nama":"Gunting Pita","b":"Pita","kunci":"pita","seri":"acara","partikel":"konfeti","tema":"kantor","cover":6,"seksi":1,"orn":13,"font":5,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Tamu menggunting pita untuk membuka undangan. Pas untuk pembukaan toko, kantor, kafe, dan klinik.","cocok":["peresmian","syukuran","gathering","umum"],"varian":[{"nama":"Merah Meriah","a":"Pita Merah","tag":"merah","c":{"bg":"#FFF7F1","sf":"#FFFFFF","pr":"#B3202E","ac":"#D99A2B","ink":"#3A1716","mut":"#7D6360","onpr":"#FFFFFF"},"i":["#B3202E","#D99A2B","#F4DBB6","#7C8F5C","#9BA77E"],"k":["#B3202E","#D99A2B"],"n":["#D62F3F","#F0B64A","#FFE3D2"]},{"nama":"Biru Mitra","a":"Pita Biru","tag":"biru","c":{"bg":"#F3F8FF","sf":"#FFFFFF","pr":"#1F4FA8","ac":"#E0A02C","ink":"#152A4C","mut":"#5C6C84","onpr":"#FFFFFF"},"i":["#1F4FA8","#E0A02C","#EDDEC0","#7C8F5C","#9BA77E"],"k":["#1F4FA8","#E0A02C"],"n":["#2F6FDB","#F2BC4E","#DCE9FC"]},{"nama":"Hijau Usaha","a":"Pita Hijau","tag":"hijau","c":{"bg":"#F4FAF2","sf":"#FFFFFF","pr":"#246B3C","ac":"#E09A2C","ink":"#193322","mut":"#5B6D61","onpr":"#FFFFFF"},"i":["#246B3C","#E09A2C","#EEDDB7","#7C8F5C","#9BA77E"],"k":["#246B3C","#E09A2C"],"n":["#36A05B","#F2B64A","#DDF1DD"]}]},
    {"id":48,"nama":"Kertas Ide","b":"Ide","kunci":"ide","seri":"acara","partikel":"konfeti","tema":"kantor","cover":6,"seksi":1,"orn":13,"font":4,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Bentuk warna-warni menari di layar. Untuk workshop kreatif, kelas, komunitas, dan acara sekolah.","cocok":["seminar","gathering","reuni","olahraga","umum"],"varian":[{"nama":"Primer Ceria","a":"Ide Primer","tag":"kuning","c":{"bg":"#FFF9EC","sf":"#FFFFFF","pr":"#1F4AA8","ac":"#F0643C","ink":"#1E2440","mut":"#666875","onpr":"#FFFFFF"},"i":["#1F4AA8","#F0643C","#FACCB7","#7C8F5C","#9BA77E"],"k":["#1F4AA8","#F0643C"],"n":["#F0643C","#F8BE36","#2F6FDB"]},{"nama":"Pastel Sore","a":"Ide Pastel","tag":"pink","c":{"bg":"#FFF5F6","sf":"#FFFFFF","pr":"#B03A66","ac":"#3F9C94","ink":"#3A1F30","mut":"#78646E","onpr":"#FFFFFF"},"i":["#B03A66","#3F9C94","#C5DAD9","#7C8F5C","#9BA77E"],"k":["#B03A66","#3F9C94"],"n":["#F58CAE","#FFD27A","#7FCFC5"]},{"nama":"Hutan Kota","a":"Ide Hutan","tag":"hijau","c":{"bg":"#F7F9EE","sf":"#FFFFFF","pr":"#2F6B3A","ac":"#E07A3E","ink":"#22301F","mut":"#626B5D","onpr":"#FFFFFF"},"i":["#2F6B3A","#E07A3E","#F0D3B9","#7C8F5C","#9BA77E"],"k":["#2F6B3A","#E07A3E"],"n":["#5FAE5C","#F4B84A","#E98455"]}]},
    {"id":49,"nama":"Regu Siaga Nusantara","b":"Siaga","kunci":"siaga","seri":"petualang","partikel":"konfeti","tema":"anak","cover":6,"seksi":1,"orn":13,"font":18,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Badak pemadam, harimau penjaga, elang pilot, dan penyu penyelamat siap menjemput tamu. Pintu markas terangkat saat undangan dibuka.","cocok":["ultah","khitanan","syukuran","aqiqah","umum"],"varian":[{"nama":"Biru Komando","a":"Siaga Biru","tag":"biru","c":{"bg":"#EAF6FF","sf":"#FFFFFF","pr":"#1D4F91","ac":"#F2A51E","ink":"#16304F","mut":"#566A80","onpr":"#FFFFFF"},"i":["#1D4F91","#F2A51E","#ECDEBC","#7C8F5C","#9BA77E"],"k":["#1D4F91","#F2A51E"],"n":["#8FD3F7","#DDF3FF","#8CCB5E","#F2A51E"]},{"nama":"Merah Pemadam","a":"Siaga Merah","tag":"merah","c":{"bg":"#FFF4EC","sf":"#FFFFFF","pr":"#B3282D","ac":"#F2A51E","ink":"#42191A","mut":"#7D5F5D","onpr":"#FFFFFF"},"i":["#B3282D","#F2A51E","#FBDCAE","#7C8F5C","#9BA77E"],"k":["#B3282D","#F2A51E"],"n":["#FFC9A3","#FFF0DF","#9CCB62","#E8433F"]},{"nama":"Hijau Rimba","a":"Siaga Rimba","tag":"hijau","c":{"bg":"#F1FAEC","sf":"#FFFFFF","pr":"#2C6B35","ac":"#F08A24","ink":"#1F3420","mut":"#5E6D5D","onpr":"#FFFFFF"},"i":["#2C6B35","#F08A24","#F1D8B0","#7C8F5C","#9BA77E"],"k":["#2C6B35","#F08A24"],"n":["#BFE7C0","#EFFBE8","#6DB255","#F08A24"]}]},
    {"id":50,"nama":"Misi Antariksa","b":"Antariksa","kunci":"antariksa","seri":"petualang","partikel":"bintang","tema":"anak","cover":6,"seksi":1,"orn":13,"font":18,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Hitung mundur 3, 2, 1, lalu roket meluncur membawa tamu ke planet pesta. Foto anak tampil di jendela roket.","cocok":["ultah","khitanan","syukuran","aqiqah","umum"],"varian":[{"nama":"Ungu Galaksi","a":"Antariksa Ungu","tag":"ungu","c":{"bg":"#17123A","sf":"#2C274C","pr":"#FFC94D","ac":"#FF7BA8","ink":"#F6F1FF","mut":"#AAA5BC","onpr":"#17130F"},"i":["#FFC94D","#FF7BA8","#5D325B","#7C8F5C","#9BA77E"],"k":["#FFC94D","#FF7BA8"],"n":["#2A1F63","#5A3FA8","#8B6BE0","#FFC94D"]},{"nama":"Biru Orbit","a":"Antariksa Biru","tag":"biru","c":{"bg":"#0C1B3D","sf":"#22304E","pr":"#6FD6FF","ac":"#FFB03A","ink":"#EEF7FF","mut":"#A1ACBD","onpr":"#17130F"},"i":["#6FD6FF","#FFB03A","#55483C","#7C8F5C","#9BA77E"],"k":["#6FD6FF","#FFB03A"],"n":["#123067","#2C64B5","#58A6EA","#FFB03A"]},{"nama":"Jingga Mars","a":"Antariksa Mars","tag":"oranye","c":{"bg":"#2B1230","sf":"#3E2743","pr":"#FFB27A","ac":"#63E0D0","ink":"#FFF3EA","mut":"#B7A6AB","onpr":"#17130F"},"i":["#FFB27A","#63E0D0","#3C5060","#7C8F5C","#9BA77E"],"k":["#FFB27A","#63E0D0"],"n":["#4A1D46","#A9434F","#F08A55","#63E0D0"]}]},
    {"id":51,"nama":"Selam Samudra","b":"Samudra","kunci":"samudra","seri":"petualang","partikel":"gelembung","tema":"anak","cover":6,"seksi":1,"orn":13,"font":18,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Air naik memenuhi layar dan kapal selam mengajak tamu bertemu paus, gurita, dan penyu.","cocok":["ultah","khitanan","syukuran","aqiqah","umum"],"varian":[{"nama":"Biru Laguna","a":"Samudra Laguna","tag":"biru","c":{"bg":"#E6F7FC","sf":"#FFFFFF","pr":"#10597F","ac":"#FF8A5C","ink":"#0F3246","mut":"#516C79","onpr":"#FFFFFF"},"i":["#10597F","#FF8A5C","#EED6CC","#7C8F5C","#9BA77E"],"k":["#10597F","#FF8A5C"],"n":["#6FD0EA","#1F86B5","#F4DDA4","#FF8A5C"]},{"nama":"Tosca Karang","a":"Samudra Karang","tag":"tosca","c":{"bg":"#E8FAF5","sf":"#FFFFFF","pr":"#0E6A60","ac":"#FF7C7C","ink":"#113833","mut":"#4F6B67","onpr":"#FFFFFF"},"i":["#0E6A60","#FF7C7C","#EFD4D1","#7C8F5C","#9BA77E"],"k":["#0E6A60","#FF7C7C"],"n":["#7BE0CD","#1E9C92","#F6E0AE","#FF7C7C"]},{"nama":"Senja Bahari","a":"Samudra Senja","tag":"pink","c":{"bg":"#FFF1F0","sf":"#FFFFFF","pr":"#9A3560","ac":"#FFB13D","ink":"#3F1B31","mut":"#7B606D","onpr":"#FFFFFF"},"i":["#9A3560","#FFB13D","#FFDEBA","#7C8F5C","#9BA77E"],"k":["#9A3560","#FFB13D"],"n":["#FFB9A6","#B45C9E","#FBE0B4","#FFB13D"]}]},
    {"id":52,"nama":"Lembah Dino","b":"Dino","kunci":"dino","seri":"petualang","partikel":"daun","tema":"anak","cover":6,"seksi":1,"orn":13,"font":18,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Semak tersibak, telur retak, dan dino kecil menyambut tamu di lembah gunung api.","cocok":["ultah","khitanan","syukuran","aqiqah","umum"],"varian":[{"nama":"Hijau Purba","a":"Dino Purba","tag":"hijau","c":{"bg":"#F3FAE8","sf":"#FFFFFF","pr":"#3D6A24","ac":"#F08C2E","ink":"#26361B","mut":"#5F6A55","onpr":"#FFFFFF"},"i":["#3D6A24","#F08C2E","#F2D9B0","#7C8F5C","#9BA77E"],"k":["#3D6A24","#F08C2E"],"n":["#BDE6D8","#EFF8D8","#7DBB52","#F08C2E"]},{"nama":"Jingga Lava","a":"Dino Lava","tag":"oranye","c":{"bg":"#FFF4E8","sf":"#FFFFFF","pr":"#A8461A","ac":"#3E9C74","ink":"#40210F","mut":"#7C6555","onpr":"#FFFFFF"},"i":["#A8461A","#3E9C74","#C5DAC5","#7C8F5C","#9BA77E"],"k":["#A8461A","#3E9C74"],"n":["#FFD3A1","#FFEFD9","#B9B14A","#E8602C"]},{"nama":"Biru Kabut","a":"Dino Kabut","tag":"biru","c":{"bg":"#EEF6FA","sf":"#FFFFFF","pr":"#275E7E","ac":"#F2A03D","ink":"#1B3140","mut":"#5B6B75","onpr":"#FFFFFF"},"i":["#275E7E","#F2A03D","#EFDCC1","#7C8F5C","#9BA77E"],"k":["#275E7E","#F2A03D"],"n":["#B6DDF0","#EAF6FB","#74B07A","#F2A03D"]}]},
    {"id":53,"nama":"Safari Nusantara","b":"Safari","kunci":"safari","seri":"petualang","partikel":"daun","tema":"anak","cover":6,"seksi":1,"orn":13,"font":18,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Lihat dari teropong: gajah Sumatra, orangutan, komodo, dan harimau menunggu di padang safari.","cocok":["ultah","khitanan","syukuran","aqiqah","umum"],"varian":[{"nama":"Sabana Emas","a":"Safari Emas","tag":"emas","c":{"bg":"#FEF7E4","sf":"#FFFFFF","pr":"#7B4E16","ac":"#3F8F4F","ink":"#3A2814","mut":"#736554","onpr":"#FFFFFF"},"i":["#7B4E16","#3F8F4F","#C5D8B7","#7C8F5C","#9BA77E"],"k":["#7B4E16","#3F8F4F"],"n":["#FFE0A0","#FFF4D6","#D9B45A","#E07B2E"]},{"nama":"Rimba Hijau","a":"Safari Rimba","tag":"hijau","c":{"bg":"#F2FAEE","sf":"#FFFFFF","pr":"#2C6A38","ac":"#E58A25","ink":"#1F3322","mut":"#5F6D5F","onpr":"#FFFFFF"},"i":["#2C6A38","#E58A25","#EED8B2","#7C8F5C","#9BA77E"],"k":["#2C6A38","#E58A25"],"n":["#C4EBC9","#F0FBEA","#6FB45B","#E58A25"]},{"nama":"Fajar Pink","a":"Safari Fajar","tag":"pink","c":{"bg":"#FFF3F0","sf":"#FFFFFF","pr":"#A33A4B","ac":"#3E8E7E","ink":"#40202A","mut":"#776064","onpr":"#FFFFFF"},"i":["#A33A4B","#3E8E7E","#C5D5CE","#7C8F5C","#9BA77E"],"k":["#A33A4B","#3E8E7E"],"n":["#FFC7C0","#FFEDE4","#C9B062","#F08A4E"]}]},
    {"id":54,"nama":"Istana Peri","b":"Peri","kunci":"peri","seri":"petualang","partikel":"bintang","tema":"anak","cover":6,"seksi":1,"orn":13,"font":18,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Gerbang istana terbuka, serbuk cahaya bertaburan, dan kelinci peri mengantar tamu ke pesta.","cocok":["ultah","khitanan","syukuran","aqiqah","umum"],"varian":[{"nama":"Pink Gula","a":"Peri Gula","tag":"pink","c":{"bg":"#FFF3F8","sf":"#FFFFFF","pr":"#A8356E","ac":"#E0A23A","ink":"#401B33","mut":"#7C6071","onpr":"#FFFFFF"},"i":["#A8356E","#E0A23A","#F6DBBF","#7C8F5C","#9BA77E"],"k":["#A8356E","#E0A23A"],"n":["#FFD0E4","#FFF0F7","#B7DFA0","#F589B7"]},{"nama":"Lavender Mimpi","a":"Peri Lavender","tag":"ungu","c":{"bg":"#F7F3FF","sf":"#FFFFFF","pr":"#6240A6","ac":"#E89BC4","ink":"#2C1F4C","mut":"#6C6384","onpr":"#FFFFFF"},"i":["#6240A6","#E89BC4","#F2D9ED","#7C8F5C","#9BA77E"],"k":["#6240A6","#E89BC4"],"n":["#D9CBFA","#F5EFFF","#AFD9B0","#A98AEA"]},{"nama":"Biru Kristal","a":"Peri Kristal","tag":"biru","c":{"bg":"#EFF7FF","sf":"#FFFFFF","pr":"#2A5B9C","ac":"#D98BB8","ink":"#1A2F4C","mut":"#5A6A7E","onpr":"#FFFFFF"},"i":["#2A5B9C","#D98BB8","#E8D7EA","#7C8F5C","#9BA77E"],"k":["#2A5B9C","#D98BB8"],"n":["#C3E1FB","#EFF8FF","#A8D8B4","#7BB4EC"]}]},
    {"id":55,"nama":"Kereta Ulang Tahun","b":"Kereta","kunci":"kereta","seri":"petualang","partikel":"konfeti","tema":"anak","cover":6,"seksi":1,"orn":13,"font":18,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Kereta melintas membawa huruf nama anak, satu huruf di setiap gerbong, bersama penumpang hewan yang lucu.","cocok":["ultah","khitanan","syukuran","aqiqah","umum"],"varian":[{"nama":"Merah Stasiun","a":"Kereta Merah","tag":"merah","c":{"bg":"#FFF6EC","sf":"#FFFFFF","pr":"#B12D2B","ac":"#2F8FB8","ink":"#401B17","mut":"#7C615B","onpr":"#FFFFFF"},"i":["#B12D2B","#2F8FB8","#C1D7DC","#7C8F5C","#9BA77E"],"k":["#B12D2B","#2F8FB8"],"n":["#BFE7F5","#FFF3DF","#9BCB6B","#E2453F"]},{"nama":"Biru Ekspres","a":"Kereta Biru","tag":"biru","c":{"bg":"#EEF7FF","sf":"#FFFFFF","pr":"#1F559E","ac":"#F2A02B","ink":"#16304E","mut":"#576B7F","onpr":"#FFFFFF"},"i":["#1F559E","#F2A02B","#EFDDBF","#7C8F5C","#9BA77E"],"k":["#1F559E","#F2A02B"],"n":["#A9DAF7","#EEF8FF","#8FC96E","#3A84DC"]},{"nama":"Hijau Kebun","a":"Kereta Kebun","tag":"hijau","c":{"bg":"#F3FAEE","sf":"#FFFFFF","pr":"#2F6D3A","ac":"#E8743B","ink":"#203523","mut":"#606E60","onpr":"#FFFFFF"},"i":["#2F6D3A","#E8743B","#F0D2B8","#7C8F5C","#9BA77E"],"k":["#2F6D3A","#E8743B"],"n":["#C8ECD8","#F2FBE9","#7FBF5A","#3FA35B"]}]},
    {"id":56,"nama":"Pasar Malam Ceria","b":"Pasar Malam","kunci":"pasarmalam","seri":"petualang","partikel":"konfeti","tema":"anak","cover":6,"seksi":1,"orn":13,"font":18,"format":"aplikasi","bingkai":"lengkung","busana":"modern","deskripsi":"Tirai tenda terbuka ke pasar malam: bianglala berputar, komidi putar bergoyang, dan lampu berkelip.","cocok":["ultah","khitanan","syukuran","aqiqah","umum"],"varian":[{"nama":"Malam Biru","a":"Pasar Malam Biru","tag":"biru","c":{"bg":"#111A42","sf":"#262F53","pr":"#FFCB52","ac":"#FF6F91","ink":"#F3F5FF","mut":"#A6ABBF","onpr":"#17130F"},"i":["#FFCB52","#FF6F91","#58345A","#7C8F5C","#9BA77E"],"k":["#FFCB52","#FF6F91"],"n":["#16225C","#3A3F9A","#27356F","#FFCB52"]},{"nama":"Senja Karamel","a":"Pasar Malam Karamel","tag":"oranye","c":{"bg":"#FFF3E2","sf":"#FFFFFF","pr":"#A8431D","ac":"#2C8C8C","ink":"#40200F","mut":"#7C6454","onpr":"#FFFFFF"},"i":["#A8431D","#2C8C8C","#C0D4C8","#7C8F5C","#9BA77E"],"k":["#A8431D","#2C8C8C"],"n":["#FFB27A","#FFE3B5","#C98A4B","#E8552F"]},{"nama":"Permen Kapas","a":"Pasar Malam Permen","tag":"pink","c":{"bg":"#FFF1F7","sf":"#FFFFFF","pr":"#A6336B","ac":"#3BA7B8","ink":"#401B31","mut":"#7C606F","onpr":"#FFFFFF"},"i":["#A6336B","#3BA7B8","#C4DBE4","#7C8F5C","#9BA77E"],"k":["#A6336B","#3BA7B8"],"n":["#FFC4DE","#E6F6FF","#B7E0C8","#F2659B"]}]},
    {"id":57,"nama":"Buku Taman Mawar","b":"Mawar","kunci":"mawar","seri":"popup","partikel":"kelopak","tema":"bunga","cover":6,"seksi":1,"orn":13,"font":1,"format":"gulir","bingkai":"lengkung","busana":"gaun","deskripsi":"Sampul buku terbuka dan taman mawar bangkit dari halamannya: gazebo, lengkung bunga, dan pasangan di tengah.","cocok":["pernikahan","pertunangan","tujuhbulanan","syukuran","pemberkatan"],"varian":[{"nama":"Merah Muda","a":"Buku Mawar","tag":"pink","c":{"bg":"#FDF3F1","sf":"#FFFFFF","pr":"#9C3550","ac":"#C99A4B","ink":"#3C1D27","mut":"#796268","onpr":"#FFFFFF"},"i":["#9C3550","#C99A4B","#EDD8BF","#7C8F5C","#9BA77E"],"k":["#9C3550","#C99A4B"],"n":["#F9DCD9","#F2B3B8","#D9647E","#8FA874"]},{"nama":"Putih Sage","a":"Buku Sage","tag":"hijau","c":{"bg":"#F6F8F1","sf":"#FFFFFF","pr":"#4E6B4A","ac":"#C9A15A","ink":"#2A3328","mut":"#62685F","onpr":"#FFFFFF"},"i":["#4E6B4A","#C9A15A","#E8DEC4","#7C8F5C","#9BA77E"],"k":["#4E6B4A","#C9A15A"],"n":["#E9EFE0","#C9D7BD","#F7F1E6","#7F9A72"]},{"nama":"Senja Peach","a":"Buku Peach","tag":"oranye","c":{"bg":"#FEF4EB","sf":"#FFFFFF","pr":"#A9502F","ac":"#C48F45","ink":"#3F2318","mut":"#766258","onpr":"#FFFFFF"},"i":["#A9502F","#C48F45","#EDD6B9","#7C8F5C","#9BA77E"],"k":["#A9502F","#C48F45"],"n":["#FCE3CF","#F6BE9C","#E58A66","#97A873"]}]},
    {"id":58,"nama":"Buku Kota Lentera","b":"Lentera","kunci":"lentera","seri":"popup","partikel":"bintang","tema":"modern","cover":6,"seksi":1,"orn":13,"font":16,"format":"gulir","bingkai":"lengkung","busana":"modern","deskripsi":"Deretan rumah kertas menyala satu per satu dan lentera naik ke langit malam.","cocok":["pernikahan","pertunangan","tujuhbulanan","syukuran"],"varian":[{"nama":"Malam Nila","a":"Buku Nila","tag":"biru","c":{"bg":"#121B3A","sf":"#27304C","pr":"#FFD27A","ac":"#F08A5C","ink":"#F7F2E6","mut":"#A9A9AC","onpr":"#17130F"},"i":["#FFD27A","#F08A5C","#553C44","#7C8F5C","#9BA77E"],"k":["#FFD27A","#F08A5C"],"n":["#1E2B58","#2D3F78","#445A9C","#FFD27A"]},{"nama":"Anggur Tua","a":"Buku Anggur","tag":"ungu","c":{"bg":"#24122E","sf":"#382741","pr":"#FFC98A","ac":"#E07A9A","ink":"#FBF0F0","mut":"#B2A5AE","onpr":"#17130F"},"i":["#FFC98A","#E07A9A","#5C314E","#7C8F5C","#9BA77E"],"k":["#FFC98A","#E07A9A"],"n":["#3A1F48","#55305F","#7A4A7E","#FFC98A"]},{"nama":"Hijau Botol","a":"Buku Botol","tag":"hijau","c":{"bg":"#0F2621","sf":"#253A35","pr":"#F6CF7E","ac":"#E58C5A","ink":"#F2F7EE","mut":"#A5B0A8","onpr":"#17130F"},"i":["#F6CF7E","#E58C5A","#4F4532","#7C8F5C","#9BA77E"],"k":["#F6CF7E","#E58C5A"],"n":["#1B3B33","#295447","#3F7561","#F6CF7E"]}]},
    {"id":59,"nama":"Buku Bukit Pinus","b":"Pinus","kunci":"pinus","seri":"popup","partikel":"daun","tema":"bunga","cover":6,"seksi":1,"orn":13,"font":17,"format":"gulir","bingkai":"lengkung","busana":"modern","deskripsi":"Gunung, kabut, dan hutan pinus berdiri berlapis di atas buku, dengan pondok kecil yang berasap.","cocok":["pernikahan","pertunangan","tujuhbulanan","syukuran","gathering","reuni"],"varian":[{"nama":"Hijau Kabut","a":"Buku Kabut","tag":"hijau","c":{"bg":"#F1F6F2","sf":"#FFFFFF","pr":"#2F5A47","ac":"#C08A4A","ink":"#1F2F28","mut":"#5E6A64","onpr":"#FFFFFF"},"i":["#2F5A47","#C08A4A","#E2D6C0","#7C8F5C","#9BA77E"],"k":["#2F5A47","#C08A4A"],"n":["#DCE9E2","#A9C7B6","#5E8F77","#E9B872"]},{"nama":"Biru Fajar","a":"Buku Fajar","tag":"biru","c":{"bg":"#F0F5FA","sf":"#FFFFFF","pr":"#2F5478","ac":"#D98F5A","ink":"#1D2C3B","mut":"#5D6772","onpr":"#FFFFFF"},"i":["#2F5478","#D98F5A","#E9D6CA","#7C8F5C","#9BA77E"],"k":["#2F5478","#D98F5A"],"n":["#DCE8F3","#A8C2DA","#5F86AB","#F0B07F"]},{"nama":"Cokelat Gugur","a":"Buku Gugur","tag":"coklat","c":{"bg":"#FAF4EC","sf":"#FFFFFF","pr":"#7A4524","ac":"#B9803A","ink":"#352318","mut":"#73665C","onpr":"#FFFFFF"},"i":["#7A4524","#B9803A","#E6D1B7","#7C8F5C","#9BA77E"],"k":["#7A4524","#B9803A"],"n":["#F1E2CF","#D9B48C","#A9704A","#D9873C"]}]},
    {"id":60,"nama":"Buku Masjid Purnama","b":"Purnama","kunci":"purnama","seri":"popup","partikel":"bintang","tema":"islami","cover":6,"seksi":1,"orn":13,"font":9,"format":"gulir","bingkai":"lengkung","busana":"modern","deskripsi":"Kubah dan menara kertas bangkit di bawah bulan purnama. Lampu gantung bergoyang pelan.","cocok":["pernikahan","aqiqah","khitanan","syukuran","halalbihalal","bukber"],"varian":[{"nama":"Zamrud Malam","a":"Buku Zamrud","tag":"hijau","c":{"bg":"#0E2A26","sf":"#243D3A","pr":"#F2CC78","ac":"#8FD0B5","ink":"#F3F8EE","mut":"#A5B2AA","onpr":"#17130F"},"i":["#F2CC78","#8FD0B5","#355C51","#7C8F5C","#9BA77E"],"k":["#F2CC78","#8FD0B5"],"n":["#17403A","#23594F","#357A6B","#F2CC78"]},{"nama":"Gading Emas","a":"Buku Gading","tag":"emas","c":{"bg":"#FBF6EA","sf":"#FFFFFF","pr":"#7A5520","ac":"#2F7A66","ink":"#35281A","mut":"#6E6559","onpr":"#FFFFFF"},"i":["#7A5520","#2F7A66","#BED1C2","#7C8F5C","#9BA77E"],"k":["#7A5520","#2F7A66"],"n":["#F3E6CB","#E3CA98","#C49A54","#5B9C88"]},{"nama":"Biru Subuh","a":"Buku Subuh","tag":"biru","c":{"bg":"#EFF4FB","sf":"#FFFFFF","pr":"#2A4F86","ac":"#C9963E","ink":"#1B2A42","mut":"#5B6677","onpr":"#FFFFFF"},"i":["#2A4F86","#C9963E","#E4D8C2","#7C8F5C","#9BA77E"],"k":["#2A4F86","#C9963E"],"n":["#DCE6F6","#ABC2E6","#6B8FC9","#F0C26B"]}]},
    {"id":61,"nama":"Buku Pesisir Senja","b":"Pesisir","kunci":"pesisir","seri":"popup","partikel":"kelopak","tema":"bunga","cover":6,"seksi":1,"orn":13,"font":2,"format":"gulir","bingkai":"lengkung","busana":"modern","deskripsi":"Ombak kertas bergerak bergantian, perahu layar berlabuh, dan matahari terbenam di balik pohon kelapa.","cocok":["pernikahan","pertunangan","tujuhbulanan","syukuran"],"varian":[{"nama":"Jingga Senja","a":"Buku Senja","tag":"oranye","c":{"bg":"#FFF3E8","sf":"#FFFFFF","pr":"#A6472A","ac":"#2F7F92","ink":"#3E2219","mut":"#766157","onpr":"#FFFFFF"},"i":["#A6472A","#2F7F92","#C1D0CE","#7C8F5C","#9BA77E"],"k":["#A6472A","#2F7F92"],"n":["#FFD9B0","#F9A66C","#3E8FA3","#F2D7A8"]},{"nama":"Biru Tropis","a":"Buku Tropis","tag":"biru","c":{"bg":"#EEF8FB","sf":"#FFFFFF","pr":"#1C6182","ac":"#E58A4E","ink":"#173543","mut":"#586D78","onpr":"#FFFFFF"},"i":["#1C6182","#E58A4E","#EBD7C7","#7C8F5C","#9BA77E"],"k":["#1C6182","#E58A4E"],"n":["#CFEEF7","#7FCBE0","#2C86A6","#F6DFAF"]},{"nama":"Pink Karang","a":"Buku Karang","tag":"pink","c":{"bg":"#FFF1F0","sf":"#FFFFFF","pr":"#A23B58","ac":"#2F8C8A","ink":"#3E1D29","mut":"#7B6169","onpr":"#FFFFFF"},"i":["#A23B58","#2F8C8A","#C1D3D1","#7C8F5C","#9BA77E"],"k":["#A23B58","#2F8C8A"],"n":["#FFD6D2","#F79FA8","#4AA3A3","#F8DDB8"]}]},
    {"id":62,"nama":"Buku Kapel Salju","b":"Kapel","kunci":"kapel","seri":"popup","partikel":"salju","tema":"modern","cover":6,"seksi":1,"orn":13,"font":17,"format":"gulir","bingkai":"lengkung","busana":"gaun","deskripsi":"Kapel kecil dan pinus bersalju bangkit dari halaman buku, dengan salju turun pelan.","cocok":["pemberkatan","natal","pernikahan","pertunangan","baptisan"],"varian":[{"nama":"Putih Perak","a":"Buku Perak","tag":"abu","c":{"bg":"#F3F6FA","sf":"#FFFFFF","pr":"#3C536E","ac":"#B9924F","ink":"#212C39","mut":"#606871","onpr":"#FFFFFF"},"i":["#3C536E","#B9924F","#E2D8C7","#7C8F5C","#9BA77E"],"k":["#3C536E","#B9924F"],"n":["#E3EAF2","#BACADB","#7F97B2","#E8C67E"]},{"nama":"Hijau Natal","a":"Buku Natal","tag":"hijau","c":{"bg":"#F3F8F4","sf":"#FFFFFF","pr":"#245A40","ac":"#B3352F","ink":"#1C2F25","mut":"#5D6A62","onpr":"#FFFFFF"},"i":["#245A40","#B3352F","#E0BEB9","#7C8F5C","#9BA77E"],"k":["#245A40","#B3352F"],"n":["#DDEBE1","#A9CBB5","#3F7F5F","#D9483F"]},{"nama":"Biru Beku","a":"Buku Beku","tag":"biru","c":{"bg":"#0F2038","sf":"#25344A","pr":"#BFE0FF","ac":"#F2C879","ink":"#F0F6FF","mut":"#A4ADBB","onpr":"#17130F"},"i":["#BFE0FF","#F2C879","#53524C","#7C8F5C","#9BA77E"],"k":["#BFE0FF","#F2C879"],"n":["#1B3358","#2C4C7C","#4B74A8","#F2C879"]}]}/*/P28*/,
    /*P31*/
    {id:63,nama:'Dapur Monster Manis',b:'Monster',kunci:'monster',seri:'kartun',kel:'kartun',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:18,format:'gulir',pembuka:'awan',deskripsi:'Tiga monster berbulu sibuk menghias kue, dapurnya penuh donat, kapkek, dan bendera pesta.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Stroberi Susu',a:'Monster Stroberi Susu',tag:'pink',c:{bg:'#FFF6F3',sf:'#FFFFFF',pr:'#C0184E',ac:'#EBC645',ink:'#431F31',mut:'#755A65',onpr:'#FFFFFF'},k:['#FF7BA5','#6CC8F5'],w:'FF7BA5 6CC8F5 FFD84D 8FD96B|63BE74 A6E08C|F6B53A|FFD9E6 FFF1CF FFFAF5'},{nama:'Blueberry',a:'Monster Blueberry',tag:'biru',c:{bg:'#F4F7FF',sf:'#FFFFFF',pr:'#2F4DE4',ac:'#EBC645',ink:'#232245',mut:'#5C5C77',onpr:'#FFFFFF'},k:['#6E8BFF','#FF9BC4'],w:'6E8BFF FF9BC4 FFD84D 7ED9C3|5DB98A A2DFB4|F6B53A|D6E0FF FFE6F1 F8FAFF'},{nama:'Mint Karamel',a:'Monster Mint Karamel',tag:'tosca',c:{bg:'#F0FBF8',sf:'#FFFFFF',pr:'#257368',ac:'#EBCD6F',ink:'#1A3033',mut:'#576A6B',onpr:'#FFFFFF'},k:['#3CC3A8','#FF9A6B'],w:'3CC3A8 FF9A6B FFE07A A987F0|4FAE7C 9AD9A6|E3A23A|CFF3E9 FFEFD9 F6FDFA'}]},
    {id:64,nama:'Robot Kebun',b:'Robot',kunci:'robot',seri:'kartun',kel:'kartun',partikel:'daun',tema:'anak',cover:6,seksi:1,orn:13,font:4,format:'gulir',pembuka:'barisan',deskripsi:'Robot ramah berantena daun menyiram wortel dan menyapa tamu di antara deretan tunas.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Kebun Pagi',a:'Robot Kebun Pagi',tag:'hijau',c:{bg:'#F3FBF0',sf:'#FFFFFF',pr:'#2E7533',ac:'#EBB836',ink:'#1F2E22',mut:'#5C695D',onpr:'#FFFFFF'},k:['#57B85C','#5AB9F0'],w:'57B85C 5AB9F0 FFC93C FF8A5C|3FA055 8FD46B|F2B134|D9F3D4 FFF4CF F8FDF5'},{nama:'Jingga Wortel',a:'Robot Jingga Wortel',tag:'oranye',c:{bg:'#FFF8EF',sf:'#FFFFFF',pr:'#A44A10',ac:'#EBC347',ink:'#43221C',mut:'#775F58',onpr:'#FFFFFF'},k:['#FF8A3D','#4DB6AC'],w:'FF8A3D 4DB6AC FFD54F 8BC34A|5BAA4C A5D66F|E9A32C|FFE3C7 E2F6EC FFFBF4'},{nama:'Kebun Malam',a:'Robot Kebun Malam',tag:'tosca',c:{bg:'#123042',sf:'#274757',pr:'#8BECB9',ac:'#FFD75E',ink:'#F1FDF6',mut:'#AEC0C0',onpr:'#1B1222'},k:['#6EE7A8','#5AA9FF'],w:'6EE7A8 5AA9FF FFD75E FF8FB1|3FAE72 7FD69A|FFD75E|0E2233 17394A 123042'}]},
    {id:65,nama:'Geng Buah Ceria',b:'Buah',kunci:'buah',seri:'kartun',kel:'kartun',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:18,format:'gulir',pembuka:'taman',deskripsi:'Jeruk, stroberi, dan semangka berpesta di pantai dengan pohon kelapa yang melambai.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Tutti Frutti',a:'Buah Tutti Frutti',tag:'merah',c:{bg:'#FFF6EF',sf:'#FFFFFF',pr:'#C2152E',ac:'#EBCE45',ink:'#431925',mut:'#77585F',onpr:'#FFFFFF'},k:['#FF5A6E','#FFB02E'],w:'FF5A6E FFB02E FFE14D 5BC56B|44A85A 96D96A|F6B53A|FFDCD6 FFF2BF FFFBF3'},{nama:'Jeruk Segar',a:'Buah Jeruk Segar',tag:'oranye',c:{bg:'#FFF9EC',sf:'#FFFFFF',pr:'#925A0E',ac:'#EBCE45',ink:'#432619',mut:'#776255',onpr:'#FFFFFF'},k:['#FF9A2E','#6FCF5C'],w:'FF9A2E 6FCF5C FFE14D FF6F91|4CAF50 A7DB69|F0A52E|FFE7BF F1F9CF FFFCF2'},{nama:'Anggur Manis',a:'Buah Anggur Manis',tag:'ungu',c:{bg:'#F8F4FE',sf:'#FFFFFF',pr:'#7339DE',ac:'#EBC645',ink:'#2D1C40',mut:'#675A76',onpr:'#FFFFFF'},k:['#9B6BE8','#FF7DA8'],w:'9B6BE8 FF7DA8 FFD84D 6AD1B5|56AE7B A3DDA0|E8B04A|E9DCFF FFE3EE FBF8FF'}]},
    {id:66,nama:'Kapibara Santai',b:'Kapibara',kunci:'kapibara',seri:'kartun',kel:'kartun',partikel:'daun',tema:'anak',cover:6,seksi:1,orn:13,font:4,format:'gulir',pembuka:'riak',deskripsi:'Dua kapibara berendam air hangat ditemani bebek karet, uapnya naik pelan di depan pegunungan.',cocok:['ultah','aqiqah','khitanan','syukuran','umum','tujuhbulanan'],varian:[{nama:'Onsen Sore',a:'Kapibara Onsen Sore',tag:'oranye',c:{bg:'#FFF7EE',sf:'#FFFFFF',pr:'#A44A10',ac:'#EBC461',ink:'#40221F',mut:'#765F5A',onpr:'#FFFFFF'},k:['#F08A4B','#63C7C0'],w:'F08A4B 63C7C0 FFD66B F7A8B8|62A86B A5CF85|D99C3F|FFE1C9 E1F5F0 FFFAF3'},{nama:'Hutan Teh',a:'Kapibara Hutan Teh',tag:'hijau',c:{bg:'#F6F9EE',sf:'#FFFFFF',pr:'#47713D',ac:'#EBCD7D',ink:'#252B22',mut:'#61665C',onpr:'#FFFFFF'},k:['#6FA85A','#F2B25C'],w:'6FA85A F2B25C FFE08A E98A7A|5B9A58 A6CE80|CFA044|E1EFCF FFF0D2 FAFCF3'},{nama:'Kabut Biru',a:'Kapibara Kabut Biru',tag:'biru',c:{bg:'#F2F7FE',sf:'#FFFFFF',pr:'#2B66AE',ac:'#EBCD7D',ink:'#20253D',mut:'#5C6174',onpr:'#FFFFFF'},k:['#5D93D6','#F5B26B'],w:'5D93D6 F5B26B FFE08A B7A3EE|5E9F86 A7D0B0|D9A84E|D8E7FB FFF0DC F7FAFF'}]},
    {id:67,nama:'Naga Mungil',b:'Naga',kunci:'naga',seri:'kartun',kel:'kartun',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:18,format:'gulir',pembuka:'komik',deskripsi:'Naga kecil bersayap mungil menjaga kastel, menyemburkan api lilin untuk kue ulang tahun.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Hijau Zamrud',a:'Naga Hijau Zamrud',tag:'hijau',c:{bg:'#F1FBF2',sf:'#FFFFFF',pr:'#26744D',ac:'#EBC643',ink:'#1A2D28',mut:'#586862',onpr:'#FFFFFF'},k:['#3DB574','#FF8A4C'],w:'3DB574 FF8A4C FFD84A 6FA8F5|43A45C 93D37A|EDB03A|D3F2DC FFF0C9 F7FDF6'},{nama:'Merah Bara',a:'Naga Merah Bara',tag:'merah',c:{bg:'#FFF5EF',sf:'#FFFFFF',pr:'#BC2A13',ac:'#EBCD60',ink:'#40171C',mut:'#795A5B',onpr:'#FFFFFF'},k:['#F0503C','#FFB13D'],w:'F0503C FFB13D FFE06A 8C7BE8|5CA35A A7D078|F0A93A|FFDAD0 FFF0C4 FFFAF5'},{nama:'Ungu Ajaib',a:'Naga Ungu Ajaib',tag:'ungu',c:{bg:'#2A2259',sf:'#423975',pr:'#C1ABF7',ac:'#FFD75E',ink:'#F6F3FF',mut:'#B9B4CD',onpr:'#1B1222'},k:['#A884FF','#FF8FB8'],w:'A884FF FF8FB8 FFD75E 6FD3E8|5CB892 9FE0B8|FFD75E|1C1840 342A6B 2A2259'}]},
    {id:68,nama:'Alien Es Krim',b:'Alien',kunci:'alien',seri:'kartun',kel:'kartun',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:4,format:'gulir',pembuka:'bulan',deskripsi:'Alien bersahabat mendarat di planet permen sambil membawa es krim tiga rasa.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Galaksi Permen',a:'Alien Galaksi Permen',tag:'pink',c:{bg:'#FFF6FB',sf:'#FFFFFF',pr:'#BE196B',ac:'#EBCD5C',ink:'#432236',mut:'#755C6B',onpr:'#FFFFFF'},k:['#FF86BE','#A58BFA'],w:'FF86BE A58BFA FFE066 7ADCF0|63C7A0 A9E6C4|F9C74F|FFDDF0 E9E0FF FFF9FD'},{nama:'Mint Kosmik',a:'Alien Mint Kosmik',tag:'tosca',c:{bg:'#F1FDF9',sf:'#FFFFFF',pr:'#217668',ac:'#EBCD5C',ink:'#1C3335',mut:'#596D6D',onpr:'#FFFFFF'},k:['#45D0B5','#FF9AC2'],w:'45D0B5 FF9AC2 FFE066 9D8CF7|4DBE8E 9FE3BE|F4C04E|D0F6EC FFE9F3 F6FEFB'},{nama:'Malam Neon',a:'Alien Malam Neon',tag:'ungu',c:{bg:'#23164F',sf:'#3C2B71',pr:'#CDA2FF',ac:'#FFE45E',ink:'#F9F3FF',mut:'#B9B1CA',onpr:'#1B1222'},k:['#C18BFF','#5FE0D0'],w:'C18BFF 5FE0D0 FFE45E FF8AC6|5FD6A4 A0F0C8|FFE45E|140F38 2D1B66 23164F'}]},
    {id:69,nama:'Kapten Pelangi',b:'Pelangi',kunci:'pelangi',seri:'kartun',kel:'superhero',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:18,format:'gulir',pembuka:'komik',deskripsi:'Dua pahlawan cilik berjubah terbang melintasi pelangi untuk menjemput para tamu.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Biru Langit',a:'Pelangi Biru Langit',tag:'biru',c:{bg:'#F2F8FF',sf:'#FFFFFF',pr:'#1362BC',ac:'#EBC036',ink:'#1A2344',mut:'#5B637C',onpr:'#FFFFFF'},k:['#3E8EF7','#FF5C6C'],w:'3E8EF7 FF5C6C FFD23C 9C6BF2|4DB36A 97DA7E|F6B62E|D5E8FF FFF1CC F8FBFF'},{nama:'Merah Berani',a:'Pelangi Merah Berani',tag:'merah',c:{bg:'#FEF4F1',sf:'#FFFFFF',pr:'#C21727',ac:'#EBC036',ink:'#3E1420',mut:'#78575F',onpr:'#FFFFFF'},k:['#E83F4F','#2E86DE'],w:'E83F4F 2E86DE FFD23C 44C08A|4DB36A 97DA7E|F6B62E|FFDAD8 FFF0C6 FFFAF6'},{nama:'Ungu Nebula',a:'Pelangi Ungu Nebula',tag:'ungu',c:{bg:'#F8F3FF',sf:'#FFFFFF',pr:'#7139E9',ac:'#EBC736',ink:'#291944',mut:'#675A7C',onpr:'#FFFFFF'},k:['#8B5CF6','#FF8A3D'],w:'8B5CF6 FF8A3D FFD93C 2EC4B6|4DB36A 97DA7E|F6B62E|E7DCFF FFEFD2 FBF8FF'}]},
    {id:70,nama:'Srikandi Angin',b:'Angin',kunci:'angin',seri:'kartun',kel:'superhero',partikel:'daun',tema:'anak',cover:6,seksi:1,orn:13,font:4,format:'gulir',pembuka:'awan',deskripsi:'Pahlawan angin berselendang meluncur bersama layang-layang di atas padang bunga.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Angin Laut',a:'Angin Angin Laut',tag:'tosca',c:{bg:'#EEFAF9',sf:'#FFFFFF',pr:'#0D756E',ac:'#EBC451',ink:'#132B32',mut:'#55696E',onpr:'#FFFFFF'},k:['#17A7A0','#FF7F6B'],w:'17A7A0 FF7F6B FFD65A 6C8CF5|45AE74 96D68B|EFB13B|CFF3F0 FFEFD8 F5FDFC'},{nama:'Angin Senja',a:'Angin Angin Senja',tag:'oranye',c:{bg:'#FFF6F1',sf:'#FFFFFF',pr:'#AC4511',ac:'#EBC451',ink:'#431F1E',mut:'#785D5A',onpr:'#FFFFFF'},k:['#FF7A45','#4C7DF0'],w:'FF7A45 4C7DF0 FFD65A F58FB8|5FA958 A9D477|F0A93A|FFE0CC E4ECFF FFFAF6'},{nama:'Angin Malam',a:'Angin Angin Malam',tag:'biru',c:{bg:'#15295A',sf:'#2B427A',pr:'#7FB9FF',ac:'#FFE07A',ink:'#EFF6FF',mut:'#AEB9CE',onpr:'#1B1222'},k:['#5FA8FF','#FF9F6B'],w:'5FA8FF FF9F6B FFE07A B18CFF|4FB88F 93DDB3|FFD76A|0C1A3C 1B3470 15295A'}]},
    {id:71,nama:'Jagoan Batik',b:'Jagoan',kunci:'batik',seri:'kartun',kel:'superhero',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:18,format:'gulir',pembuka:'komik',deskripsi:'Pahlawan berjubah kawung berdiri di atap kota, lengkap dengan panel dan ledakan ala komik.',cocok:['ultah','aqiqah','khitanan','syukuran','umum','perpisahan'],varian:[{nama:'Sogan Perkasa',a:'Jagoan Sogan Perkasa',tag:'coklat',c:{bg:'#FDF5EC',sf:'#FFFFFF',pr:'#A14E27',ac:'#EBB836',ink:'#341919',mut:'#705B58',onpr:'#FFFFFF'},k:['#B5562B','#1F7A8C'],w:'B5562B 1F7A8C FFC93C F2E2C4|5E9B4E A5CB73|E9B03A|FFE4C9 FFF3CF FFFAF2'},{nama:'Merah Marun',a:'Jagoan Merah Marun',tag:'merah',c:{bg:'#FDF4F0',sf:'#FFFFFF',pr:'#B92538',ac:'#EBBD3A',ink:'#38101C',mut:'#73545C',onpr:'#FFFFFF'},k:['#C8283E','#1E5AA8'],w:'C8283E 1E5AA8 FFCF40 F6E7CF|5E9B4E A5CB73|E9B03A|FFD9D6 FFF1CB FFFAF6'},{nama:'Nila Malam',a:'Jagoan Nila Malam',tag:'biru',c:{bg:'#182253',sf:'#2E3971',pr:'#8FAAF4',ac:'#FFD23C',ink:'#EDF2FE',mut:'#ADB4CB',onpr:'#1B1222'},k:['#4F7DF5','#F25C54'],w:'4F7DF5 F25C54 FFD23C F5E9D0|4FAE7C 93D8A4|FFD23C|0E1434 1E2A66 182253'}]},
    {id:72,nama:'Duo Komet',b:'Komet',kunci:'komet',seri:'kartun',kel:'superhero',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:4,format:'gulir',pembuka:'bulan',deskripsi:'Kakak beradik penjaga bintang mendarat di bulan, komet dan planet berputar di belakangnya.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Biru Nebula',a:'Komet Biru Nebula',tag:'biru',c:{bg:'#1B1C56',sf:'#323375',pr:'#8DACF4',ac:'#FFE15A',ink:'#EFF4FF',mut:'#AFB3CC',onpr:'#1B1222'},k:['#5B8CFF','#FF6FA5'],w:'5B8CFF FF6FA5 FFE15A 8E6CF0|4FB88F 93DDB3|FFE15A|0D1136 23246B 1B1C56'},{nama:'Fajar Komet',a:'Komet Fajar Komet',tag:'ungu',c:{bg:'#F8F4FE',sf:'#FFFFFF',pr:'#6E40E1',ac:'#EBC645',ink:'#291B40',mut:'#675C79',onpr:'#FFFFFF'},k:['#8A63E8','#FF8A5C'],w:'8A63E8 FF8A5C FFD84D 5CC8E8|58B487 A3DCA8|EFB23E|E8DFFF FFE9DC FBF8FF'},{nama:'Kuning Meteor',a:'Komet Kuning Meteor',tag:'kuning',c:{bg:'#FFFAEE',sf:'#FFFFFF',pr:'#865F0D',ac:'#EBD061',ink:'#402917',mut:'#716252',onpr:'#FFFFFF'},k:['#F2A91E','#5168E8'],w:'F2A91E 5168E8 FFE36B FF7A6B|5FAE62 A8D67C|E99F1E|FFF0BF E3E9FF FFFDF4'}]},
    {id:73,nama:'Robot Penjaga Kota',b:'Penjaga',kunci:'mecha',seri:'kartun',kel:'superhero',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:18,format:'gulir',pembuka:'komik',deskripsi:'Robot raksasa berhati baik berdiri di antara gedung dan mengangkat tangan menyapa tamu.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Baja Biru',a:'Penjaga Baja Biru',tag:'biru',c:{bg:'#F2F6FD',sf:'#FFFFFF',pr:'#2462BB',ac:'#EBC343',ink:'#1A203E',mut:'#5B6077',onpr:'#FFFFFF'},k:['#3C7DD9','#FF8A3D'],w:'3C7DD9 FF8A3D FFD54A 8CA3C7|5BAF72 A0D78B|EBAA34|D9E7FB FFEFD9 F8FAFE'},{nama:'Merah Siaga',a:'Penjaga Merah Siaga',tag:'merah',c:{bg:'#FEF5F3',sf:'#FFFFFF',pr:'#C31C21',ac:'#EBC343',ink:'#3E151F',mut:'#78585F',onpr:'#FFFFFF'},k:['#E5484D','#3B5B92'],w:'E5484D 3B5B92 FFD54A 9FB1CC|5BAF72 A0D78B|EBAA34|FFDEDB E7EDF9 FFFAF8'},{nama:'Hijau Taktis',a:'Penjaga Hijau Taktis',tag:'hijau',c:{bg:'#F1F9F4',sf:'#FFFFFF',pr:'#267650',ac:'#EBCD5C',ink:'#182A26',mut:'#596864',onpr:'#FFFFFF'},k:['#2FA36B','#F59E3C'],w:'2FA36B F59E3C FFE066 8FB8A8|4BA365 97D486|EBAA34|D8F2E1 FFF1D4 F7FCF8'}]},
    {id:74,nama:'Regu Satwa Super',b:'Satwa',kunci:'satwa',seri:'kartun',kel:'superhero',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:4,format:'gulir',pembuka:'taman',deskripsi:'Kucing, panda, dan gajah bertopeng siap menjaga pesta dari kebosanan.',cocok:['ultah','aqiqah','khitanan','syukuran','umum'],varian:[{nama:'Kuning Ceria',a:'Satwa Kuning Ceria',tag:'kuning',c:{bg:'#FFF9ED',sf:'#FFFFFF',pr:'#8D600E',ac:'#EBCD51',ink:'#412917',mut:'#766454',onpr:'#FFFFFF'},k:['#F7A823','#3F8CE8'],w:'F7A823 3F8CE8 FFE05A 7CC66A|5BAF62 A5D97C|EBA52C|FFEDBE DFEDFF FFFCF3'},{nama:'Merah Muda Kuat',a:'Satwa Merah Muda Kuat',tag:'pink',c:{bg:'#FFF4F9',sf:'#FFFFFF',pr:'#C01457',ac:'#EBC645',ink:'#40192C',mut:'#795B6A',onpr:'#FFFFFF'},k:['#F0588E','#4B9BE8'],w:'F0588E 4B9BE8 FFD84D 8ED07A|5BAF72 A5DA90|F0AE3A|FFDCE9 E4F1FF FFF9FC'},{nama:'Toska Jagoan',a:'Satwa Toska Jagoan',tag:'tosca',c:{bg:'#F0FBF9',sf:'#FFFFFF',pr:'#137262',ac:'#EBC645',ink:'#152C31',mut:'#576A6D',onpr:'#FFFFFF'},k:['#1FAE9E','#F2685C'],w:'1FAE9E F2685C FFD84D 7F8CF0|4BAA78 97D9A2|F0AE3A|D0F3EE FFE6DF F6FDFC'}]},
    {id:75,nama:'Jawa Gemilang',b:'Jawa',kunci:'jawa',seri:'ceria',kel:'adat',partikel:'melati',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Tirai kawung tersibak ke joglo merah, pasangan berblangkon dan cunduk mentul, gong, dan ronce melati.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','tedaksiten','khitanan'],varian:[{nama:'Merah Sogan',a:'Jawa Merah Sogan',tag:'merah',c:{bg:'#FBF1F3',sf:'#FFFFFF',pr:'#B02B40',ac:'#F9C23C',ink:'#38111F',mut:'#73545F',onpr:'#FFFFFF'},k:['#C9304A','#2E7D74'],w:'C9304A 2E7D74 F9C23C F4E3C3|4F9E58 A3D27A|F0B429|F4D6DB FDEABD FDF7F8'},{nama:'Hijau Pupus',a:'Jawa Hijau Pupus',tag:'hijau',c:{bg:'#F1F8F5',sf:'#FFFFFF',pr:'#246E50',ac:'#F9C23C',ink:'#182826',mut:'#596664',onpr:'#FFFFFF'},k:['#2F9B6B','#D9534F'],w:'2F9B6B D9534F F9C23C F6E9CB|4F9E58 A3D27A|F0B429|D5EBE1 FDEABD F7FBF9'},{nama:'Ungu Keraton',a:'Jawa Ungu Keraton',tag:'ungu',c:{bg:'#F7F3FA',sf:'#FFFFFF',pr:'#8144B8',ac:'#EBC255',ink:'#2A1738',mut:'#685972',onpr:'#FFFFFF'},k:['#8A4FBF','#E2973A'],w:'8A4FBF E2973A FFD45E F4E6F7|4F9E58 A3D27A|F0B429|E8DCF2 FFF0C8 FAF8FC'}]},
    {id:76,nama:'Priangan Ceria',b:'Sunda',kunci:'sunda',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Rumah panggung julang ngapak di kaki gunung, siger dan bendo, angklung, serta payung geulis.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','khitanan'],varian:[{nama:'Biru Mega',a:'Sunda Biru Mega',tag:'biru',c:{bg:'#F1F6FB',sf:'#FFFFFF',pr:'#2667A0',ac:'#EBBE51',ink:'#18213A',mut:'#596174',onpr:'#FFFFFF'},k:['#2E7FC8','#F2718B'],w:'2E7FC8 F2718B FFD05A EAF4FF|4F9E58 A3D27A|F0B429|D5E5F4 FFEFC7 F7FAFD'},{nama:'Kuning Kunyit',a:'Sunda Kuning Kunyit',tag:'kuning',c:{bg:'#FDF8EF',sf:'#FFFFFF',pr:'#8E5B0E',ac:'#EBCD6F',ink:'#3F2616',mut:'#786557',onpr:'#FFFFFF'},k:['#E99A1C','#2F8F83'],w:'E99A1C 2F8F83 FFE07A FFF1D0|4F9E58 A3D27A|F0B429|FBEBD2 FFF4D2 FEFBF6'},{nama:'Merah Jambu',a:'Sunda Merah Jambu',tag:'pink',c:{bg:'#FDF3F7',sf:'#FFFFFF',pr:'#BE235C',ac:'#EBBE51',ink:'#3D182C',mut:'#775A69',onpr:'#FFFFFF'},k:['#E0558A','#43A58C'],w:'E0558A 43A58C FFD05A FFE6F0|4F9E58 A3D27A|F0B429|F9DDE8 FFEFC7 FEF8FA'}]},
    {id:77,nama:'Dewata Berwarna',b:'Bali',kunci:'bali',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Candi bentar di tepi laut, pasangan berudeng dan gelungan bunga, canang, kipas, dan kamboja.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','mepandes','melaspas','tigabulanan'],varian:[{nama:'Jingga Senja',a:'Bali Jingga Senja',tag:'oranye',c:{bg:'#FEF5F1',sf:'#FFFFFF',pr:'#AB4211',ac:'#EBBF47',ink:'#401D1C',mut:'#795E5C',onpr:'#FFFFFF'},k:['#F2703D','#2FA79B'],w:'F2703D 2FA79B FFD14F FFF3DC|4F9E58 A3D27A|F0B429|FCE2D8 FFEFC3 FEF9F7'},{nama:'Kuning Emas',a:'Bali Kuning Emas',tag:'kuning',c:{bg:'#FEF8F0',sf:'#FFFFFF',pr:'#8A600E',ac:'#EBCF6F',ink:'#402817',mut:'#796658',onpr:'#FFFFFF'},k:['#EFA51E','#D9427A'],w:'EFA51E D9427A FFE27A FFF6DD|4F9E58 A3D27A|F0B429|FCEDD2 FFF5D2 FEFBF6'},{nama:'Toska Laut',a:'Bali Toska Laut',tag:'tosca',c:{bg:'#EFF8F8',sf:'#FFFFFF',pr:'#0B6D6D',ac:'#EBC451',ink:'#132A32',mut:'#55686D',onpr:'#FFFFFF'},k:['#12A3A0','#F2685C'],w:'12A3A0 F2685C FFD65A F2FBF7|4F9E58 A3D27A|F0B429|D0EDEC FFF1C7 F6FBFB'}]},
    {id:78,nama:'Pesta Minang',b:'Minang',kunci:'minang',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Rumah gadang bergonjong, suntiang bertingkat, marawa berkibar, dan talempong berbaris rapi.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan'],varian:[{nama:'Merah Marawa',a:'Minang Merah Marawa',tag:'merah',c:{bg:'#FCF1F1',sf:'#FFFFFF',pr:'#B42535',ac:'#EBC551',ink:'#3A111D',mut:'#74545D',onpr:'#FFFFFF'},k:['#D42F3F','#F2A51E'],w:'D42F3F F2A51E FFD75A FFF0D2|4F9E58 A3D27A|F0B429|F6D5D9 FFF1C7 FDF7F7'},{nama:'Hijau Sirih',a:'Minang Hijau Sirih',tag:'hijau',c:{bg:'#F0F8F4',sf:'#FFFFFF',pr:'#17704D',ac:'#EBC551',ink:'#142724',mut:'#566662',onpr:'#FFFFFF'},k:['#1E9362','#E2573C'],w:'1E9362 E2573C FFD75A FFF0D2|4F9E58 A3D27A|F0B429|D2E9E0 FFF1C7 F6FBF9'},{nama:'Ungu Songket',a:'Minang Ungu Songket',tag:'ungu',c:{bg:'#F7F1F9',sf:'#FFFFFF',pr:'#883DA4',ac:'#EBC551',ink:'#2B1434',mut:'#68566F',onpr:'#FFFFFF'},k:['#8C3FA8','#F08A3C'],w:'8C3FA8 F08A3C FFD75A FBE9FF|4F9E58 A3D27A|F0B429|E8D9EE FFF1C7 FAF7FC'}]},
    {id:79,nama:'Horas Toba',b:'Batak',kunci:'batak',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Rumah bolon di tepi danau, ulos di bahu, ukiran gorga, dan gendang yang siap ditabuh.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','pemberkatan'],varian:[{nama:'Merah Gorga',a:'Batak Merah Gorga',tag:'merah',c:{bg:'#FBF0F1',sf:'#FFFFFF',pr:'#B52636',ac:'#E5B73F',ink:'#38101C',mut:'#73535C',onpr:'#FFFFFF'},k:['#C92A3A','#2F5FA8'],w:'C92A3A 2F5FA8 F9C846 FFF4E6|4F9E58 A3D27A|F0B429|F4D4D8 FDECC0 FDF6F7'},{nama:'Biru Danau',a:'Batak Biru Danau',tag:'biru',c:{bg:'#F0F5FB',sf:'#FFFFFF',pr:'#1D62A6',ac:'#EBC051',ink:'#151E39',mut:'#575F73',onpr:'#FFFFFF'},k:['#2374C4','#E2573C'],w:'2374C4 E2573C FFD25A EAF5FF|4F9E58 A3D27A|F0B429|D3E3F3 FFF0C7 F6F9FD'},{nama:'Ulos Malam',a:'Batak Ulos Malam',tag:'hitam',c:{bg:'#281A28',sf:'#41303D',pr:'#EE8185',ac:'#FFE07A',ink:'#FCEDED',mut:'#BCAEB2',onpr:'#1B1222'},k:['#E5484D','#F2B134'],w:'E5484D F2B134 FFE07A F6E9D8|4F9E6A 93D08E|FFC94A|1A1420 33202E 281A28'}]},
    {id:80,nama:'Melayu Serumpun',b:'Melayu',kunci:'melayu',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:9,format:'gulir',pembuka:'tirai',deskripsi:'Rumah lipat bersayap layang, tanjak dan tudung bersunting, lampu colok, dan rebana.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','khitanan','halalbihalal'],varian:[{nama:'Kuning Diraja',a:'Melayu Kuning Diraja',tag:'kuning',c:{bg:'#FDF8EE',sf:'#FFFFFF',pr:'#82620D',ac:'#EBCF6F',ink:'#3F2814',mut:'#786655',onpr:'#FFFFFF'},k:['#E9A50F','#2C9C6A'],w:'E9A50F 2C9C6A FFE27A FFF6D9|4F9E58 A3D27A|F0B429|FBEDCF FFF5D2 FEFBF5'},{nama:'Hijau Lancang',a:'Melayu Hijau Lancang',tag:'hijau',c:{bg:'#EFF8F5',sf:'#FFFFFF',pr:'#15724D',ac:'#EBCD6F',ink:'#142825',mut:'#566663',onpr:'#FFFFFF'},k:['#1D9A66','#F0A01E'],w:'1D9A66 F0A01E FFE07A EAFBEF|4F9E58 A3D27A|F0B429|D2EBE0 FFF4D2 F6FBF9'},{nama:'Merah Delima',a:'Melayu Merah Delima',tag:'merah',c:{bg:'#FCF1F3',sf:'#FFFFFF',pr:'#B62A3A',ac:'#EBCD6F',ink:'#3A131F',mut:'#74565F',onpr:'#FFFFFF'},k:['#D2384C','#F0A92A'],w:'D2384C F0A92A FFE07A FFEDE4|4F9E58 A3D27A|F0B429|F6D7DB FFF4D2 FDF7F8'}]},
    {id:81,nama:'Pinisi Losari',b:'Bugis',kunci:'bugis',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Pinisi berlayar di belakang pasangan Bugis-Makassar berbaju bodo dan songkok recca.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','reuni'],varian:[{nama:'Biru Losari',a:'Bugis Biru Losari',tag:'biru',c:{bg:'#F0F6FB',sf:'#FFFFFF',pr:'#16669C',ac:'#EBC051',ink:'#15223A',mut:'#576274',onpr:'#FFFFFF'},k:['#1F83C9','#F25F6E'],w:'1F83C9 F25F6E FFD25A E4F5FF|4F9E58 A3D27A|F0B429|D2E6F4 FFF0C7 F6FAFD'},{nama:'Merah Bodo',a:'Bugis Merah Bodo',tag:'pink',c:{bg:'#FDF3F6',sf:'#FFFFFF',pr:'#BB1D53',ac:'#EBC051',ink:'#3D1528',mut:'#775866',onpr:'#FFFFFF'},k:['#E2447A','#2FA0B8'],w:'E2447A 2FA0B8 FFD25A FFE9F1|4F9E58 A3D27A|F0B429|F9DAE4 FFF0C7 FEF8FA'},{nama:'Ungu Bodo',a:'Bugis Ungu Bodo',tag:'ungu',c:{bg:'#F7F3FC',sf:'#FFFFFF',pr:'#7A3DC8',ac:'#EBC755',ink:'#29173B',mut:'#675975',onpr:'#FFFFFF'},k:['#8651CC','#F59A3C'],w:'8651CC F59A3C FFD95E F1E8FF|4F9E58 A3D27A|F0B429|E7DCF5 FFF2C8 FAF8FD'}]},
    {id:82,nama:'Enggang Borneo',b:'Dayak',kunci:'dayak',seri:'ceria',kel:'adat',partikel:'daun',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Rumah betang di tepi rimba, mahkota bulu, untaian manik, perisai talawang, dan burung enggang.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','gathering'],varian:[{nama:'Hijau Rimba',a:'Dayak Hijau Rimba',tag:'hijau',c:{bg:'#F1F8F3',sf:'#FFFFFF',pr:'#25713D',ac:'#EBBE43',ink:'#172620',mut:'#58655F',onpr:'#FFFFFF'},k:['#2B8F4E','#E2573C'],w:'2B8F4E E2573C FFD04A FFF4DE|4F9E58 A3D27A|F0B429|D5E9DC FFEFC1 F7FBF8'},{nama:'Merah Manik',a:'Dayak Merah Manik',tag:'merah',c:{bg:'#FCF1F1',sf:'#FFFFFF',pr:'#B52C22',ac:'#EBBE43',ink:'#3B131A',mut:'#75565B',onpr:'#FFFFFF'},k:['#D8392F','#2C7FC0'],w:'D8392F 2C7FC0 FFD04A FFF4DE|4F9E58 A3D27A|F0B429|F7D7D5 FFEFC1 FDF7F7'},{nama:'Malam Borneo',a:'Dayak Malam Borneo',tag:'emas',c:{bg:'#142E25',sf:'#2B493E',pr:'#F5B54B',ac:'#FFE07A',ink:'#FEF6E9',mut:'#B8BAAE',onpr:'#1B1222'},k:['#F2A31E','#2FBF8A'],w:'F2A31E 2FBF8A FFE07A F7EBD3|3FA868 86D88E|FFD04A|0D1F1A 1B3B2F 142E25'}]},
    {id:83,nama:'Sasirangan Banua',b:'Banjar',kunci:'banjar',seri:'ceria',kel:'adat',partikel:'melati',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Rumah bubungan tinggi di tepi sungai, jukung pasar terapung, untaian melati, dan motif sasirangan.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','halalbihalal'],varian:[{nama:'Kuning Sasirangan',a:'Banjar Kuning Sasirangan',tag:'kuning',c:{bg:'#FDF8EF',sf:'#FFFFFF',pr:'#8A630E',ac:'#EBCD6F',ink:'#3E2715',mut:'#776656',onpr:'#FFFFFF'},k:['#E8A012','#2E8FC4'],w:'E8A012 2E8FC4 FFE07A FFF5DA|4F9E58 A3D27A|F0B429|FAECD0 FFF4D2 FEFBF6'},{nama:'Toska Intan',a:'Banjar Toska Intan',tag:'tosca',c:{bg:'#EFF8F7',sf:'#FFFFFF',pr:'#0B6F5D',ac:'#EBC451',ink:'#13292D',mut:'#55676A',onpr:'#FFFFFF'},k:['#14A08A','#EE6A8C'],w:'14A08A EE6A8C FFD65A E5FBF5|4F9E58 A3D27A|F0B429|D0ECE8 FFF1C7 F6FBFA'},{nama:'Ungu Banua',a:'Banjar Ungu Banua',tag:'ungu',c:{bg:'#F8F3FB',sf:'#FFFFFF',pr:'#863CC4',ac:'#EBCC65',ink:'#2B173A',mut:'#695974',onpr:'#FFFFFF'},k:['#9250C8','#F2A03A'],w:'9250C8 F2A03A FFDF70 F5EAFF|4F9E58 A3D27A|F0B429|E9DCF4 FFF4CE FBF8FD'}]},
    {id:84,nama:'Lumbung Rinjani',b:'Sasak',kunci:'sasak',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Lumbung beratap lengkung di kaki gunung, sapuq dan kain songket, gendang beleq, dan gerabah.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','khitanan'],varian:[{nama:'Merah Bata',a:'Sasak Merah Bata',tag:'oranye',c:{bg:'#FCF3F1',sf:'#FFFFFF',pr:'#AA3E1E',ac:'#EBBA43',ink:'#3C1819',mut:'#765A5A',onpr:'#FFFFFF'},k:['#D9542B','#2C8F86'],w:'D9542B 2C8F86 FFCB4A FFF0DC|4F9E58 A3D27A|F0B429|F7DDD5 FFEDC1 FDF8F7'},{nama:'Nila Songket',a:'Sasak Nila Songket',tag:'biru',c:{bg:'#F1F4FA',sf:'#FFFFFF',pr:'#345EB3',ac:'#EBC251',ink:'#191B37',mut:'#5A5C72',onpr:'#FFFFFF'},k:['#3561B8','#EE7A3C'],w:'3561B8 EE7A3C FFD45A EDF3FF|4F9E58 A3D27A|F0B429|D7DFF1 FFF0C7 F7F9FC'},{nama:'Hijau Sembalun',a:'Sasak Hijau Sembalun',tag:'hijau',c:{bg:'#F1F8F3',sf:'#FFFFFF',pr:'#2B7236',ac:'#EBC251',ink:'#1B281F',mut:'#5B665F',onpr:'#FFFFFF'},k:['#3F9A4A','#E0803A'],w:'3F9A4A E0803A FFD45A F2FAE6|4F9E58 A3D27A|F0B429|D9EBDB FFF0C7 F7FBF8'}]},
    {id:85,nama:'Flobamora Berseri',b:'NTT',kunci:'ntt',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Mbaru niang di sabana tepi laut, topi tiilangga dan bula molik, sasando, kuda, dan tenun ikat.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','pemberkatan'],varian:[{nama:'Jingga Sabana',a:'NTT Jingga Sabana',tag:'oranye',c:{bg:'#FDF6F0',sf:'#FFFFFF',pr:'#9D5010',ac:'#EBBE43',ink:'#3E1F17',mut:'#776058',onpr:'#FFFFFF'},k:['#E87A22','#2B7FB8'],w:'E87A22 2B7FB8 FFD04A FFF1D8|4F9E58 A3D27A|F0B429|FAE4D3 FFEFC1 FEFAF6'},{nama:'Merah Tenun',a:'NTT Merah Tenun',tag:'merah',c:{bg:'#FBF1F1',sf:'#FFFFFF',pr:'#B02C36',ac:'#E5B73F',ink:'#38111D',mut:'#73545D',onpr:'#FFFFFF'},k:['#C9313F','#2B6FA8'],w:'C9313F 2B6FA8 F9C846 FFEFE2|4F9E58 A3D27A|F0B429|F4D6D9 FDECC0 FDF7F7'},{nama:'Biru Selat',a:'NTT Biru Selat',tag:'biru',c:{bg:'#F0F5FA',sf:'#FFFFFF',pr:'#2260A6',ac:'#EBC451',ink:'#161C35',mut:'#575D70',onpr:'#FFFFFF'},k:['#2466B0','#F2813C'],w:'2466B0 F2813C FFD65A E9F3FF|4F9E58 A3D27A|F0B429|D3E0EF FFF1C7 F6F9FC'}]},
    {id:86,nama:'Manise Banda',b:'Maluku',kunci:'maluku',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Baileo di pantai berpasir, baju cele kotak-kotak, cengkeh, pala, tifa, dan kerang laut.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','pemberkatan','reuni'],varian:[{nama:'Merah Cele',a:'Maluku Merah Cele',tag:'merah',c:{bg:'#FCF1F1',sf:'#FFFFFF',pr:'#B62430',ac:'#EBC051',ink:'#3B121C',mut:'#75555C',onpr:'#FFFFFF'},k:['#D7333F','#1F95C8'],w:'D7333F 1F95C8 FFD25A FFF1EC|4F9E58 A3D27A|F0B429|F7D6D9 FFF0C7 FDF7F7'},{nama:'Biru Banda',a:'Maluku Biru Banda',tag:'biru',c:{bg:'#EFF7FB',sf:'#FFFFFF',pr:'#11679D',ac:'#EBCD6F',ink:'#13223A',mut:'#556274',onpr:'#FFFFFF'},k:['#1987C6','#F2A01E'],w:'1987C6 F2A01E FFE07A E6F6FF|4F9E58 A3D27A|F0B429|D1E7F4 FFF4D2 F6FAFD'},{nama:'Hijau Pala',a:'Maluku Hijau Pala',tag:'hijau',c:{bg:'#F1F8F5',sf:'#FFFFFF',pr:'#24724B',ac:'#EBC051',ink:'#172824',mut:'#586663',onpr:'#FFFFFF'},k:['#2C9A63','#E2574C'],w:'2C9A63 E2574C FFD25A F0FAEC|4F9E58 A3D27A|F0B429|D5EBE0 FFF0C7 F7FBF9'}]},
    {id:87,nama:'Cenderawasih Raya',b:'Papua',kunci:'papua',seri:'ceria',kel:'adat',partikel:'daun',tema:'nusantara',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'tirai',deskripsi:'Honai di lembah pegunungan, mahkota bulu, noken, tifa, dan cenderawasih berekor emas.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','pemberkatan'],varian:[{nama:'Kuning Cenderawasih',a:'Papua Kuning Cenderawasih',tag:'kuning',c:{bg:'#FEF8EF',sf:'#FFFFFF',pr:'#8B5F0E',ac:'#EBCD6F',ink:'#402715',mut:'#756353',onpr:'#FFFFFF'},k:['#F0A012','#C9402F'],w:'F0A012 C9402F FFE07A FFF3D4|4F9E58 A3D27A|F0B429|FCECD0 FFF4D2 FEFBF6'},{nama:'Merah Kasuari',a:'Papua Merah Kasuari',tag:'merah',c:{bg:'#FCF1F1',sf:'#FFFFFF',pr:'#B03426',ac:'#EBCB65',ink:'#391319',mut:'#74565A',onpr:'#FFFFFF'},k:['#CE3A2C','#F2A81E'],w:'CE3A2C F2A81E FFDE70 FFEFDF|4F9E58 A3D27A|F0B429|F5D8D5 FFF4CE FDF7F7'},{nama:'Hijau Lembah',a:'Papua Hijau Lembah',tag:'hijau',c:{bg:'#F0F7F3',sf:'#FFFFFF',pr:'#246E40',ac:'#EBC959',ink:'#172521',mut:'#586460',onpr:'#FFFFFF'},k:['#2A8C52','#F2992A'],w:'2A8C52 F2992A FFDB62 F1FAE8|4F9E58 A3D27A|F0B429|D4E8DC FFF3CA F6FAF8'}]},
    {id:88,nama:'Nusantara Modern',b:'Padu',kunci:'padu',seri:'ceria',kel:'adat',partikel:'kelopak',tema:'nusantara',cover:6,seksi:1,orn:13,font:5,format:'gulir',pembuka:'tirai',deskripsi:'Paduan mega mendung, kawung, dan tumpal dengan siluet kota. Untuk keluarga lintas daerah atau acara modern.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','wisuda','gathering','peresmian'],varian:[{nama:'Toska Modern',a:'Padu Toska Modern',tag:'tosca',c:{bg:'#EFF8F8',sf:'#FFFFFF',pr:'#0C6D6A',ac:'#EBBD51',ink:'#132830',mut:'#55666C',onpr:'#FFFFFF'},k:['#159A97','#F5796B'],w:'159A97 F5796B FFCF5A E6F8F6|4F9E58 A3D27A|F0B429|D0EBEA FFEFC7 F6FBFB'},{nama:'Terakota',a:'Padu Terakota',tag:'oranye',c:{bg:'#FDF5F2',sf:'#FFFFFF',pr:'#AD4120',ac:'#EBC06F',ink:'#3C1B1D',mut:'#765C5D',onpr:'#FFFFFF'},k:['#DB6440','#3B7F9E'],w:'DB6440 3B7F9E FFD27A FFF0E4|4F9E58 A3D27A|F0B429|F8E0D9 FFF0D2 FEF9F7'},{nama:'Nila Emas',a:'Padu Nila Emas',tag:'biru',c:{bg:'#19264E',sf:'#303E6A',pr:'#96ACF5',ac:'#FFDA7A',ink:'#EFF3FE',mut:'#AFB6C9',onpr:'#1B1222'},k:['#5E82F0','#F2A65A'],w:'5E82F0 F2A65A FFDA7A E9EEFF|4FA886 93D6B0|FFD36B|0F1636 20305F 19264E'}]},
    {id:89,nama:'Halaman Utama',b:'Editorial',kunci:'editorial',seri:'gaya',kel:'minimalis',partikel:'kelopak',tema:'modern',cover:6,seksi:1,orn:13,font:1,format:'gulir',pembuka:'pintu',deskripsi:'Tata letak ala majalah: bidang warna tegas, garis tipis, dan bunga satu goresan.',cocok:['pernikahan','pertunangan','gala','peresmian','seminar','wisuda','ultah'],varian:[{nama:'Terakota Krem',a:'Editorial Terakota Krem',tag:'oranye',c:{bg:'#FDF7F1',sf:'#FFFFFF',pr:'#A94532',ac:'#F2A65A',ink:'#38181C',mut:'#735B5C',onpr:'#FFFFFF'},k:['#C8553D','#E9C9A8'],w:'C8553D E9C9A8 F2A65A 8FA58B|6F8A6B A9BBA0|9C7A4E|FBF3E8 F5E6D6 FFFCF7'},{nama:'Biru Tinta',a:'Editorial Biru Tinta',tag:'biru',c:{bg:'#F9FAFC',sf:'#FFFFFF',pr:'#2F4E8C',ac:'#F0B45C',ink:'#18172E',mut:'#5C5B6C',onpr:'#FFFFFF'},k:['#2F4E8C','#C9D7EE'],w:'2F4E8C C9D7EE F0B45C A8B7A0|6F8A7B A9BBB0|7C7A6E|F3F6FB E6ECF7 FFFFFF'},{nama:'Hitam Merah',a:'Editorial Hitam Merah',tag:'hitam',c:{bg:'#FEF9F9',sf:'#FFFFFF',pr:'#CB2B28',ac:'#F2C14E',ink:'#3B111A',mut:'#76575D',onpr:'#FFFFFF'},k:['#D6322F','#D9D9D6'],w:'D6322F D9D9D6 F2C14E 9A9A96|6C7A70 A8B2AA|555555|FBFBFA F0F0EE FFFFFF'}]},
    {id:90,nama:'Kebun Botani',b:'Botani',kunci:'botani',seri:'gaya',kel:'bunga',partikel:'daun',tema:'bunga',cover:6,seksi:1,orn:13,font:2,format:'gulir',pembuka:'taman',deskripsi:'Lembar herbarium dengan daun berpasangan, bunga krisan, kumbang, dan label kecil bertulis tangan.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','ultah','pemberkatan'],varian:[{nama:'Herbarium',a:'Botani Herbarium',tag:'hijau',c:{bg:'#FDF8F2',sf:'#FFFFFF',pr:'#B74160',ac:'#E9B44C',ink:'#381A29',mut:'#735D65',onpr:'#FFFFFF'},k:['#C8607A','#7FA65C'],w:'C8607A 7FA65C E9B44C 6F9FB5|4F7D4A 93B573|B48A3E|F6F1DF EDF2DC FFFDF6'},{nama:'Lavender Kebun',a:'Botani Lavender Kebun',tag:'ungu',c:{bg:'#FBF9F8',sf:'#FFFFFF',pr:'#7B57B4',ac:'#E9B44C',ink:'#2A1D38',mut:'#695F72',onpr:'#FFFFFF'},k:['#8A6BBE','#C58AB0'],w:'8A6BBE C58AB0 E9B44C 7FA65C|5A7F56 9CB882|B48A3E|F3EDF8 F1F3DF FFFDFA'},{nama:'Krisan Kuning',a:'Botani Krisan Kuning',tag:'kuning',c:{bg:'#FEFAEE',sf:'#FFFFFF',pr:'#945E10',ac:'#E0B851',ink:'#3D2617',mut:'#776658',onpr:'#FFFFFF'},k:['#E09A1F','#C8604A'],w:'E09A1F C8604A F4C95A 7D9A58|55804A 9CB86F|B48A3E|FBF0D0 F3F3DC FFFDF4'}]},
    {id:91,nama:'Sapuan Cat Air',b:'Cat Air',kunci:'catair',seri:'gaya',kel:'catair',partikel:'kelopak',tema:'bunga',cover:6,seksi:1,orn:13,font:10,format:'gulir',pembuka:'riak',deskripsi:'Noda cat air berlapis membentuk bunga dan daun, ringan dan lembut di semua halaman.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','ultah','aqiqah'],varian:[{nama:'Mawar Pagi',a:'Cat Air Mawar Pagi',tag:'pink',c:{bg:'#FFFAFA',sf:'#FFFFFF',pr:'#CA204B',ac:'#F2C14E',ink:'#402231',mut:'#79636D',onpr:'#FFFFFF'},k:['#F08AA4','#F7B7A0'],w:'F08AA4 F7B7A0 F2C14E B9A4E8|6FA986 A7CFA6|D9A05A|FFE9EE FFF4EA FFFDFD'},{nama:'Laut Sore',a:'Cat Air Laut Sore',tag:'biru',c:{bg:'#FAFBFE',sf:'#FFFFFF',pr:'#206ABF',ac:'#F5C36B',ink:'#242940',mut:'#646879',onpr:'#FFFFFF'},k:['#6FA6E8','#8FD0D6'],w:'6FA6E8 8FD0D6 F5C36B C3A6EE|6BA8A0 A3D2C6|C9A05A|E7F1FD EAF9F8 FEFEFF'},{nama:'Daun Sage',a:'Cat Air Daun Sage',tag:'hijau',c:{bg:'#FBFDF9',sf:'#FFFFFF',pr:'#4E754B',ac:'#F0B96B',ink:'#2B2D2C',mut:'#696B6A',onpr:'#FFFFFF'},k:['#8DB48A','#C9D89A'],w:'8DB48A C9D89A F0B96B E7A6A0|6E9E78 A9CBA0|C9A05A|EEF5E8 FBF6E4 FEFFFC'}]},
    {id:92,nama:'Kaset 90-an',b:'Retro',kunci:'retro',seri:'gaya',kel:'retro',partikel:'konfeti',tema:'modern',cover:6,seksi:1,orn:13,font:8,format:'gulir',pembuka:'komik',deskripsi:'Kaset, boombox, disket, dan matahari bergaris di atas lantai kisi. Suasana pesta 80-an dan 90-an.',cocok:['ultah','reuni','gala','tahunbaru','gathering','perpisahan','pernikahan'],varian:[{nama:'Neon Arkade',a:'Retro Neon Arkade',tag:'pink',c:{bg:'#FFF4FA',sf:'#FFFFFF',pr:'#C01466',ac:'#EBCE45',ink:'#43172E',mut:'#775668',onpr:'#FFFFFF'},k:['#FF4F9A','#2EC4E6'],w:'FF4F9A 2EC4E6 FFE14D 8A5CF0|3CC08E 8DE0B0|FFC531|FFD9EA DDF7FC FFF9FD'},{nama:'Oranye Vinil',a:'Retro Oranye Vinil',tag:'oranye',c:{bg:'#FFF6EA',sf:'#FFFFFF',pr:'#AC4711',ac:'#E4B431',ink:'#401C19',mut:'#795D58',onpr:'#FFFFFF'},k:['#F0692B','#2A9D8F'],w:'F0692B 2A9D8F F8C537 B5487A|5E9E62 A8CF88|E9A92E|FFE3C4 FFF1C9 FFFAF0'},{nama:'Malam Disko',a:'Retro Malam Disko',tag:'ungu',c:{bg:'#2A1052',sf:'#432471',pr:'#FF7FB9',ac:'#FFE14D',ink:'#FFEFF6',mut:'#BFACC5',onpr:'#1B1222'},k:['#FF5FA8','#35D6E8'],w:'FF5FA8 35D6E8 FFE14D A07BFF|3CC08E 8DE0B0|FFE14D|160B36 351466 2A1052'}]},
    {id:93,nama:'Pondok Hangat',b:'Pondok',kunci:'pondok',seri:'gaya',kel:'pondok',partikel:'daun',tema:'bunga',cover:6,seksi:1,orn:13,font:15,format:'gulir',pembuka:'pintu',deskripsi:'Pondok beratap jerami, jamur, roti hangat, dan kain kotak yang dijemur di antara bunga liar.',cocok:['pernikahan','pertunangan','syukuran','tujuhbulanan','ultah','aqiqah','gathering'],varian:[{nama:'Kebun Stroberi',a:'Pondok Kebun Stroberi',tag:'merah',c:{bg:'#FEF6F0',sf:'#FFFFFF',pr:'#C52E36',ac:'#F2C25B',ink:'#3C1A25',mut:'#765C62',onpr:'#FFFFFF'},k:['#D9626A','#8FB56A'],w:'D9626A 8FB56A F2C25B FFF3E0|6A9E58 A9CB83|C9974A|FBE7DC F3F3D8 FFFBF4'},{nama:'Madu Lavender',a:'Pondok Madu Lavender',tag:'ungu',c:{bg:'#FBF7FD',sf:'#FFFFFF',pr:'#7953AE',ac:'#DFBA64',ink:'#2D2139',mut:'#6B6174',onpr:'#FFFFFF'},k:['#9A7FC4','#E2A86A'],w:'9A7FC4 E2A86A F2CB6E F7EEFF|6F9E6A AFCB8E|C9974A|EEE6F8 FBF0DC FEFBFF'},{nama:'Hijau Lumut',a:'Pondok Hijau Lumut',tag:'hijau',c:{bg:'#F9FAF0',sf:'#FFFFFF',pr:'#5C723E',ac:'#DFB760',ink:'#272821',mut:'#66675F',onpr:'#FFFFFF'},k:['#7A9A52','#D98A5C'],w:'7A9A52 D98A5C F2C86A FFF5DF|5F8E4C A4C47A|C9974A|EDF2DA FAEEDC FDFDF5'}]},
    {id:94,nama:'Langit Musim Panas',b:'Anime',kunci:'anime',seri:'gaya',kel:'anime',partikel:'kelopak',tema:'modern',cover:6,seksi:1,orn:13,font:4,format:'gulir',pembuka:'awan',deskripsi:'Gaya animasi cel-shading: mata berbinar, awan menjulang, laut biru, dan lonceng angin.',cocok:['pernikahan','pertunangan','ultah','wisuda','reuni','perpisahan'],varian:[{nama:'Sakura Laut',a:'Anime Sakura Laut',tag:'pink',c:{bg:'#FBF8FC',sf:'#FFFFFF',pr:'#C61949',ac:'#EBCF6F',ink:'#431F2F',mut:'#775D6A',onpr:'#FFFFFF'},k:['#FF7C9C','#4AA8F0'],w:'FF7C9C 4AA8F0 FFE27A 7CCBA2|55AE7A A5D99A|EDB23E|FFE1E8 DDEFFE FBFCFF'},{nama:'Jingga Senja',a:'Anime Jingga Senja',tag:'oranye',c:{bg:'#FFF7F1',sf:'#FFFFFF',pr:'#A44A10',ac:'#EBBE7D',ink:'#43221F',mut:'#785F5B',onpr:'#FFFFFF'},k:['#FF8A4C','#8A7BE8'],w:'FF8A4C 8A7BE8 FFD08A F58FB0|6AA870 AFD494|EDB23E|FFE2CE EAE4FE FFFAF6'},{nama:'Toska Pagi',a:'Anime Toska Pagi',tag:'tosca',c:{bg:'#F1FCF9',sf:'#FFFFFF',pr:'#137463',ac:'#EBCD6F',ink:'#152C30',mut:'#576A6C',onpr:'#FFFFFF'},k:['#1FB09A','#52B5EC'],w:'1FB09A 52B5EC FFE07A FF9A86|4BAE7C 9CDCA6|EDB23E|D3F4EE E1F2FE F7FEFC'}]},
    {id:95,nama:'Buku Hutan Ajaib',b:'Dongeng',kunci:'dongeng',seri:'gaya',kel:'fantasi',partikel:'daun',tema:'anak',cover:6,seksi:1,orn:13,font:17,format:'gulir',pembuka:'pintu',deskripsi:'Rumah jamur, kunang-kunang, dan pohon tua yang membuka cerita seperti halaman buku dongeng.',cocok:['ultah','aqiqah','pernikahan','pertunangan','syukuran'],varian:[{nama:'Ungu Senja',a:'Dongeng Ungu Senja',tag:'ungu',c:{bg:'#F9F6FE',sf:'#FFFFFF',pr:'#7248C9',ac:'#EBC669',ink:'#2A1D3C',mut:'#685E76',onpr:'#FFFFFF'},k:['#8E6BD0','#4F8F8A'],w:'8E6BD0 4F8F8A FFD874 C9A0F0|4B8F62 8CC47A|E6B24A|E9E0FA FFF0D6 FCFAFF'},{nama:'Tudung Merah',a:'Dongeng Tudung Merah',tag:'merah',c:{bg:'#FEF6F3',sf:'#FFFFFF',pr:'#BF2830',ac:'#EBC060',ink:'#3C1620',mut:'#76595F',onpr:'#FFFFFF'},k:['#D94A52','#5A8F6A'],w:'D94A52 5A8F6A FFD26A A88AD8|4B8F55 93C474|E6B24A|FCE0DC EEF3DC FFFBF8'},{nama:'Malam Peri',a:'Dongeng Malam Peri',tag:'biru',c:{bg:'#1F2656',sf:'#373E74',pr:'#C5AEF7',ac:'#FFE27A',ink:'#F8F5FE',mut:'#B7B7CC',onpr:'#1B1222'},k:['#B79AF5','#4AA8A0'],w:'B79AF5 4AA8A0 FFE27A F5A3C7|4BA37C 90D6A4|FFE08A|141838 28306A 1F2656'}]},
    {id:96,nama:'Semesta Kita',b:'Semesta',kunci:'semesta',seri:'gaya',kel:'langit',partikel:'konfeti',tema:'modern',cover:6,seksi:1,orn:13,font:13,format:'gulir',pembuka:'bulan',deskripsi:'Dua astronaut cilik di bulan, planet bercincin, satelit, dan nebula yang berpendar.',cocok:['pernikahan','pertunangan','ultah','wisuda','gala','tahunbaru','aqiqah'],varian:[{nama:'Nebula Ungu',a:'Semesta Nebula Ungu',tag:'ungu',c:{bg:'#21184C',sf:'#3B2F69',pr:'#D1A2FF',ac:'#FFD98A',ink:'#F9F3FF',mut:'#B8B1C9',onpr:'#1B1222'},k:['#C58BFF','#5C6CF0'],w:'C58BFF 5C6CF0 FFD98A FF9AC8|5FBF9A A0E2C0|FFD98A|120E30 2C1F5E 21184C'},{nama:'Biru Galaksi',a:'Semesta Biru Galaksi',tag:'biru',c:{bg:'#12254D',sf:'#283E6A',pr:'#8CC1FF',ac:'#FFE08A',ink:'#F1F7FF',mut:'#AEB8CA',onpr:'#1B1222'},k:['#6FB2FF','#3E5AD8'],w:'6FB2FF 3E5AD8 FFE08A A58BFF|5FBF9A A0E2C0|FFE08A|0A1230 18305F 12254D'},{nama:'Bulan Krem',a:'Semesta Bulan Krem',tag:'emas',c:{bg:'#FEFAEF',sf:'#FFFFFF',pr:'#8C5E18',ac:'#EBD092',ink:'#3C2619',mut:'#736356',onpr:'#FFFFFF'},k:['#D99A2B','#5A66B8'],w:'D99A2B 5A66B8 FFE3A0 E58FA0|6AA88A AED6B4|D9A53A|FFF1CF E9EBFA FFFDF5'}]},
    {id:97,nama:'Pesta Konfeti',b:'Konfeti',kunci:'konfeti',seri:'gaya',kel:'pestaanak',partikel:'konfeti',tema:'anak',cover:6,seksi:1,orn:13,font:18,format:'gulir',pembuka:'taman',deskripsi:'Topi pesta, balon, terompet, dan kue lilin di tengah hujan konfeti.',cocok:['ultah','aqiqah','khitanan','syukuran','umum','perpisahan','gathering'],varian:[{nama:'Pelangi Cerah',a:'Konfeti Pelangi Cerah',tag:'pink',c:{bg:'#FFF6F9',sf:'#FFFFFF',pr:'#C3164E',ac:'#EBC737',ink:'#431A2C',mut:'#775967',onpr:'#FFFFFF'},k:['#FF5F8F','#3FA9F5'],w:'FF5F8F 3FA9F5 FFD93D 7ED957|55B86A A5DE84|F4B52E|FFDDE8 E0F1FF FFFBFC'},{nama:'Biru Kuning',a:'Konfeti Biru Kuning',tag:'biru',c:{bg:'#F3F8FF',sf:'#FFFFFF',pr:'#1365C0',ac:'#EBCB43',ink:'#1A2343',mut:'#5B637B',onpr:'#FFFFFF'},k:['#3F8EF5','#FF8A3D'],w:'3F8EF5 FF8A3D FFDE4A 5CCFA8|55B86A A5DE84|F4B52E|D9E9FF FFF2C9 F9FBFF'},{nama:'Ungu Permen',a:'Konfeti Ungu Permen',tag:'ungu',c:{bg:'#F9F5FF',sf:'#FFFFFF',pr:'#7B33E8',ac:'#EBCD43',ink:'#2D1A42',mut:'#6A5C7B',onpr:'#FFFFFF'},k:['#9A62F0','#FF7FB0'],w:'9A62F0 FF7FB0 FFE04A 49C9C0|55B88A A5DEB0|F4B52E|E9DEFF FFE5F0 FCFAFF'}]},
    {id:98,nama:'Pesta Musim',b:'Musim',kunci:'musim',seri:'gaya',kel:'musiman',partikel:'konfeti',tema:'perayaan',cover:6,seksi:1,orn:13,font:16,format:'gulir',pembuka:'pita',deskripsi:'Tiga suasana dalam satu tema: Lebaran dengan ketupat, Imlek dengan lampion, serta Merdeka dan Tahun Baru dengan kembang api.',cocok:['halalbihalal','tahunbaru','bukber','syukuran','gathering','reuni','gala','umum'],varian:[{nama:'Lebaran',a:'Musim Lebaran',tag:'hijau',c:{bg:'#F2FAF5',sf:'#FFFFFF',pr:'#247457',ac:'#EBCD6F',ink:'#172828',mut:'#596766',onpr:'#FFFFFF'},k:['#2C9C74','#F2A93A'],w:'2C9C74 F2A93A FFE07A DDF5E6|3F9E62 9ED47E|EDB233|D6F1E2 FFF1CC F8FDF9'},{nama:'Imlek',a:'Musim Imlek',tag:'merah',c:{bg:'#FEF4EF',sf:'#FFFFFF',pr:'#C11D28',ac:'#EBCB61',ink:'#3D121C',mut:'#77565B',onpr:'#FFFFFF'},k:['#E0343F','#F2A01E'],w:'E0343F F2A01E FFDD6B FFE9D9|4F9E58 A3D27A|F0B429|FFD9D2 FFEDC2 FFFAF4'},{nama:'Merdeka & Tahun Baru',a:'Musim Merdeka & Tahun Baru',tag:'merah',c:{bg:'#FEF6F6',sf:'#FFFFFF',pr:'#C71823',ac:'#EBCE51',ink:'#3E141F',mut:'#785860',onpr:'#FFFFFF'},k:['#E8404A','#4C6FE8'],w:'E8404A 4C6FE8 FFE15A FFF4F2|4F9E68 A3D28A|F0B429|FFE0DE E3EAFF FFFCFB'}]}
    /*P31-akhir*/
  ],
  kelompokSig: { bunga: '🌸 Bunga & daun', karakter: '🐰 Karakter lucu', hias: '🎀 Pita & bintang', budaya: '🪷 Budaya & islami', mewah: '👑 Elegan' },
  namaPembuka: { gerbang: 'Gerbang keraton', segel: 'Segel lilin', rasi: 'Rasi bintang', mekar: 'Bunga mekar', buku: 'Buku dongeng', daun: 'Tirai daun', film: 'Hitung mundur film', candi: 'Candi bentar', lentera: 'Lentera terbang', salju: 'Bola salju', neon: 'Papan neon', balon: 'Balon terbang', taman: 'Taman mawar tersibak', bulan: 'Gerbang bulan', barisan: 'Ladang tulip', pita: 'Pita kado terurai', tirai: 'Tirai panggung', awan: 'Menembus awan', sarang: 'Sarang madu', merak: 'Ekor merak', riak: 'Riak telaga', pintu: 'Pintu istana mozaik', komik: 'Panel komik' },
  ornamen: [
    { id: 1, nama: 'Bunga', b: 'Garden', tag: 'floral', tema: 'klasik' },
    { id: 2, nama: 'Deco', b: 'Deco', tag: 'artdeco', tema: 'klasik' },
    { id: 3, nama: 'Ombak', b: 'Wave', tag: 'pantai', tema: 'klasik' },
    { id: 4, nama: 'Bintang', b: 'Starlight', tag: 'ceria', tema: 'klasik' },
    { id: 5, nama: 'Daun', b: 'Leaf', tag: 'botani', tema: 'klasik' },
    { id: 6, nama: 'Garis', b: 'Line', tag: 'minimalis', tema: 'klasik' },
    { id: 7, nama: 'Geometri Islami', b: 'Arabesque', tag: 'islami', tema: 'islami' },
    { id: 8, nama: 'Lentera & Kubah', b: 'Lantern', tag: 'islami', tema: 'islami' },
    { id: 9, nama: 'Kawung (Jawa)', b: 'Kawung', tag: 'jawa', tema: 'nusantara' },
    { id: 10, nama: 'Mega Mendung (Sunda)', b: 'Megamendung', tag: 'sunda', tema: 'nusantara' },
    { id: 11, nama: 'Kamboja (Bali)', b: 'Kamboja', tag: 'bali', tema: 'nusantara' },
    { id: 12, nama: 'Songket (Minang)', b: 'Songket', tag: 'minang', tema: 'nusantara' },
    { id: 13, nama: 'Cat Air', b: 'Watercolor', tag: 'floral', tema: 'bunga' },
    { id: 14, nama: 'Pampas Boho', b: 'Pampas', tag: 'rustic', tema: 'bunga' },
    { id: 15, nama: 'Balon & Bendera', b: 'Party', tag: 'anak', tema: 'anak' },
    { id: 16, nama: 'Awan & Pelangi', b: 'Rainbow', tag: 'anak', tema: 'anak' },
    { id: 17, nama: 'Geometris', b: 'Bauhaus', tag: 'modern', tema: 'modern' },
    { id: 18, nama: 'Abstrak', b: 'Flow', tag: 'modern', tema: 'modern' },
    { id: 19, nama: 'Bola & Lapangan', b: 'Kickoff', tag: 'sport', tema: 'sport' },
    { id: 20, nama: 'Piala & Medali', b: 'Champion', tag: 'sport', tema: 'sport' },
    { id: 21, nama: 'Garis Korporat', b: 'Corporate', tag: 'korporat', tema: 'kantor' },
    { id: 22, nama: 'Heksagon', b: 'Hexa', tag: 'korporat', tema: 'kantor' },
    { id: 23, nama: 'Lencana Laurel', b: 'Laurel', tag: 'formal', tema: 'sekolah' },
    { id: 24, nama: 'Toga & Ijazah', b: 'Graduate', tag: 'sekolah', tema: 'sekolah' },
    { id: 25, nama: 'Buku & Pensil', b: 'Campus', tag: 'sekolah', tema: 'sekolah' },
    { id: 26, nama: 'Cemara & Bintang', b: 'Noel', tag: 'natal', tema: 'perayaan' },
    { id: 27, nama: 'Kembang Api', b: 'Firework', tag: 'tahunbaru', tema: 'perayaan' }
  ],
  wadahKado: [
    { id: 1, nama: 'Amplop', b: 'Letter' },
    { id: 2, nama: 'Angpao', b: 'Angpao' },
    { id: 3, nama: 'Kotak Kado', b: 'Giftbox' },
    { id: 4, nama: 'Kartu Gosok', b: 'Scratch' },
    { id: 5, nama: 'Kotak Misteri', b: 'Mystery' },
    { id: 6, nama: 'Balon', b: 'Balloon' },
    { id: 7, nama: 'Lentera', b: 'Lantern' },
    { id: 8, nama: 'Medali', b: 'Medal' }
  ],
  wadahKal: [
    { id: 1, nama: 'Amplop', b: 'Envelope' },
    { id: 2, nama: 'Kotak', b: 'Box' },
    { id: 3, nama: 'Kartu', b: 'Card' },
    { id: 4, nama: 'Toples', b: 'Jar' },
    { id: 5, nama: 'Pohon', b: 'Tree' },
    { id: 6, nama: 'Lentera', b: 'Fanous' },
    { id: 7, nama: 'Balon', b: 'Pop' },
    { id: 8, nama: 'Bola', b: 'Ball' }
  ],
  revealKado: ['pop', 'geser', 'putar', 'ledak'],
  efekKado: ['confetti', 'hati', 'bintang', 'kembangapi', 'kelopak'],
  gridKal: ['rapi', 'acak', 'baris'],
  efekKal: ['confetti', 'hati', 'bintang', 'salju', 'kelopak'],
  namaEfek: { confetti: 'Konfeti', hati: 'Hati', bintang: 'Bintang', kembangapi: 'Kembang api', kelopak: 'Kelopak bunga', salju: 'Salju' },
  kategori: {
    UNDANGAN: [
      { id: 'pernikahan', nama: 'Pernikahan', tokoh: ['Mempelai wanita', 'Mempelai pria'], grup: 'Keluarga' },
      { id: 'pemberkatan', nama: 'Pemberkatan Nikah', tokoh: ['Mempelai wanita', 'Mempelai pria'], grup: 'Keagamaan', agama: 'kristiani' },
      { id: 'pertunangan', nama: 'Lamaran / Tunangan', tokoh: ['Calon mempelai wanita', 'Calon mempelai pria'], grup: 'Keluarga' },
      { id: 'tujuhbulanan', nama: '7 Bulanan / Tingkeban', tokoh: ['Calon ayah & ibu'], grup: 'Tradisi' },
      { id: 'tigabulanan', nama: '3 Bulanan / Ngotonin', tokoh: ['Bayi'], grup: 'Tradisi' },
      { id: 'aqiqah', nama: 'Aqiqah', tokoh: ['Bayi'], grup: 'Keagamaan', agama: 'islami' },
      { id: 'tedaksiten', nama: 'Tedak Siten', tokoh: ['Anak'], grup: 'Tradisi' },
      { id: 'khitanan', nama: 'Khitanan', tokoh: ['Anak'], grup: 'Keagamaan' },
      { id: 'baptisan', nama: 'Baptisan', tokoh: ['Anak'], grup: 'Keagamaan', agama: 'kristiani' },
      { id: 'komuni', nama: 'Komuni Pertama', tokoh: ['Anak'], grup: 'Keagamaan', agama: 'kristiani' },
      { id: 'mepandes', nama: 'Mepandes / Potong Gigi', tokoh: ['Yang mepandes'], grup: 'Tradisi', agama: 'hindu' },
      { id: 'melaspas', nama: 'Melaspas', tokoh: ['Tuan rumah'], grup: 'Tradisi', agama: 'hindu' },
      { id: 'ultah', nama: 'Ulang Tahun', tokoh: ['Yang berulang tahun'], grup: 'Perayaan' },
      { id: 'wisuda', nama: 'Wisuda', tokoh: ['Wisudawan/wati'], grup: 'Perayaan' },
      { id: 'syukuran', nama: 'Syukuran / Tasyakuran', tokoh: ['Tuan rumah'], grup: 'Keluarga' },
      { id: 'natal', nama: 'Perayaan Natal', tokoh: ['Penyelenggara'], grup: 'Keagamaan', agama: 'kristiani' },
      { id: 'halalbihalal', nama: 'Halal Bihalal', tokoh: ['Penyelenggara'], grup: 'Keagamaan', agama: 'islami' },
      { id: 'bukber', nama: 'Buka Bersama', tokoh: ['Penyelenggara'], grup: 'Keagamaan', agama: 'islami' },
      { id: 'tahlilan', nama: 'Tahlilan / Haul', tokoh: ['Almarhum/Almarhumah'], grup: 'Keagamaan', agama: 'islami' },
      { id: 'reuni', nama: 'Reuni', tokoh: ['Panitia'], grup: 'Perayaan' },
      { id: 'perpisahan', nama: 'Perpisahan / Pelepasan', tokoh: ['Penyelenggara'], grup: 'Formal' },
      { id: 'peresmian', nama: 'Peresmian / Grand Opening', tokoh: ['Penyelenggara'], grup: 'Formal' },
      { id: 'seminar', nama: 'Rapat / Seminar', tokoh: ['Penyelenggara'], grup: 'Formal' },
      { id: 'olahraga', nama: 'Event Olahraga', tokoh: ['Penyelenggara'], grup: 'Formal' },
      { id: 'gathering', nama: 'Gathering & Outing', tokoh: ['Penyelenggara'], grup: 'Formal' },
      { id: 'rapattahunan', nama: 'Annual Meeting / Rapat Tahunan', tokoh: ['Penyelenggara'], grup: 'Formal' },
      { id: 'gala', nama: 'Gala Dinner & Pesta', tokoh: ['Penyelenggara'], grup: 'Perayaan' },
      { id: 'tahunbaru', nama: 'Malam Tahun Baru', tokoh: ['Penyelenggara'], grup: 'Perayaan' },
      { id: 'umum', nama: 'Acara Umum', tokoh: ['Penyelenggara'], grup: 'Formal' }
    ],
    KADO: [
      { id: 'ultah', nama: 'Ulang Tahun' },
      { id: 'anniversary', nama: 'Anniversary' },
      { id: 'wisuda', nama: 'Wisuda' },
      { id: 'lebaran', nama: 'Lebaran / Angpao' },
      { id: 'juara', nama: 'Selamat Juara / Prestasi' },
      { id: 'umum', nama: 'Kado Umum' },
      { id: 'terimakasih', nama: 'Terima Kasih' },
      { id: 'semangat', nama: 'Semangat & Doa' },
      { id: 'maaf', nama: 'Minta Maaf' },
      { id: 'ortu', nama: 'Hari Ibu & Hari Ayah' },
      { id: 'natal', nama: 'Natal & Tahun Baru' }
    ],
    KALENDER: [
      { id: 'ultah', nama: 'Hitung Mundur Ulang Tahun' },
      { id: 'anniversary', nama: 'Anniversary' },
      { id: 'ramadhan', nama: 'Ramadhan' },
      { id: 'harih', nama: 'Menuju Hari H' },
      { id: 'umum', nama: 'Kejutan Umum' },
      { id: 'keluarga', nama: 'Kalender Keluarga', bulan: 1 },
      { id: 'target', nama: 'Target & Kerja', bulan: 1 },
      { id: 'anak', nama: 'Anak & Ulang Tahun', bulan: 1 },
      { id: 'ibadah', nama: 'Ibadah & Hari Besar', bulan: 1 },
      { id: 'tabungan', nama: 'Keuangan & Tabungan', bulan: 1 }
    ]
  },
  naskah: {
    undangan: {
      pernikahan: { judul: 'The Wedding of', sapaan: 'Dengan memohon rahmat dan ridho Tuhan Yang Maha Esa, kami bermaksud menyelenggarakan pernikahan putra-putri kami. Merupakan suatu kebahagiaan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.', acara: ['Akad Nikah', 'Resepsi'], penutup: 'Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami ucapkan terima kasih.', kutipan: 'Cinta tidak terdiri dari saling memandang, tetapi melihat bersama ke arah yang sama.', kutipanSumber: 'Antoine de Saint-Exupéry' },
      khitanan: { judul: 'Tasyakuran Khitanan', sapaan: 'Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara tasyakuran khitanan putra kami.', acara: ['Tasyakuran Khitanan', 'Ramah Tamah'], penutup: 'Kehadiran dan doa Bapak/Ibu/Saudara/i sangat berarti bagi kami. Terima kasih.' },
      aqiqah: { judul: 'Tasyakuran Aqiqah', sapaan: 'Dengan penuh rasa syukur atas kelahiran buah hati kami, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara aqiqah.', acara: ['Aqiqah & Doa Bersama', 'Ramah Tamah'], penutup: 'Mohon doa agar ananda tumbuh menjadi anak yang sehat, berbakti, dan membawa kebaikan. Terima kasih.' },
      ultah: { judul: 'Birthday Party', sapaan: 'Yuk, datang dan rayakan hari spesial bersama kami! Kehadiranmu akan membuat pesta ini makin seru.', acara: ['Pesta Ulang Tahun'], penutup: 'Sampai jumpa di pesta! Terima kasih sudah datang dan mendoakan.' },
      syukuran: { judul: 'Syukuran', sapaan: 'Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara syukuran keluarga kami.', acara: ['Doa Bersama', 'Ramah Tamah'], penutup: 'Atas kehadiran dan doa Bapak/Ibu/Saudara/i, kami ucapkan terima kasih.' },
      wisuda: { judul: 'Graduation Day', sapaan: 'Perjalanan panjang ini akhirnya sampai di garis finis. Kami mengundang Anda untuk merayakan hari kelulusan bersama.', acara: ['Syukuran Wisuda'], penutup: 'Terima kasih atas doa dan dukungan selama ini.' },
      olahraga: { judul: 'Undangan Resmi', sapaan: 'Dengan hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan memeriahkan pembukaan acara olahraga kami. Mari junjung tinggi sportivitas!', acara: ['Upacara Pembukaan', 'Pertandingan Perdana'], penutup: 'Kehadiran Anda adalah semangat bagi para atlet. Terima kasih.', kutipan: 'Menang dengan rendah hati, kalah dengan kepala tegak.', kutipanSumber: '' },
      umum: { judul: 'Undangan', sapaan: 'Dengan hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara kami.', acara: ['Acara Utama'], penutup: 'Merupakan suatu kehormatan apabila Bapak/Ibu/Saudara/i berkenan hadir. Terima kasih.' },
      pemberkatan: { judul: 'Holy Matrimony', sapaan: 'Dengan penuh sukacita dan kasih karunia Tuhan, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan menjadi saksi pemberkatan pernikahan kami.', acara: ['Pemberkatan Nikah', 'Resepsi'], penutup: 'Kehadiran dan doa Bapak/Ibu/Saudara/i adalah berkat bagi kami. Terima kasih.' },
      pertunangan: { judul: 'Engagement Day', sapaan: 'Dengan rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara lamaran dan pertunangan putra-putri kami.', acara: ['Acara Lamaran'], penutup: 'Mohon doa restu agar langkah kami menuju pernikahan dimudahkan. Terima kasih.' },
      tujuhbulanan: { judul: 'Syukuran 7 Bulanan', sapaan: 'Dengan penuh rasa syukur atas kehamilan tujuh bulan buah hati kami, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara tingkeban dan doa bersama.', acara: ['Pengajian & Doa Bersama', 'Siraman'], penutup: 'Mohon doa agar ibu dan bayi diberi kesehatan dan kelancaran hingga persalinan. Terima kasih.' },
      tigabulanan: { judul: 'Upacara 3 Bulanan', sapaan: 'Dengan rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada upacara tiga bulanan putra/putri kami.', acara: ['Upacara Tiga Bulanan', 'Ramah Tamah'], penutup: 'Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami ucapkan terima kasih.' },
      tedaksiten: { judul: 'Tedak Siten', sapaan: 'Dengan penuh rasa syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada upacara tedak siten, langkah pertama putra/putri kami menginjak tanah.', acara: ['Upacara Tedak Siten', 'Ramah Tamah'], penutup: 'Mohon doa agar ananda tumbuh sehat dan selalu melangkah di jalan kebaikan. Terima kasih.' },
      baptisan: { judul: 'Sakramen Baptis', sapaan: 'Dengan sukacita, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada ibadah baptisan anak kami.', acara: ['Ibadah Baptisan', 'Ramah Tamah'], penutup: 'Terima kasih atas doa dan kehadiran Bapak/Ibu/Saudara/i.' },
      komuni: { judul: 'Komuni Pertama', sapaan: 'Dengan penuh syukur, kami mengundang Bapak/Ibu/Saudara/i untuk hadir dan mendoakan anak kami yang menerima Komuni Pertama.', acara: ['Misa Komuni Pertama', 'Syukuran'], penutup: 'Terima kasih atas kehadiran dan doa Bapak/Ibu/Saudara/i.' },
      mepandes: { judul: 'Upacara Mepandes', sapaan: 'Atas asung kertha wara nugraha Ida Sang Hyang Widhi Wasa, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada upacara mepandes (potong gigi) putra/putri kami.', acara: ['Upacara Mepandes', 'Resepsi'], penutup: 'Merupakan kehormatan bagi kami apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.' },
      melaspas: { judul: 'Upacara Melaspas', sapaan: 'Atas asung kertha wara nugraha Ida Sang Hyang Widhi Wasa, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada upacara melaspas rumah kami.', acara: ['Upacara Melaspas', 'Ramah Tamah'], penutup: 'Atas kehadiran dan doa restu Bapak/Ibu/Saudara/i, kami ucapkan terima kasih.' },
      natal: { judul: 'Perayaan Natal', sapaan: 'Damai Natal menyertai kita semua. Dengan sukacita, kami mengundang Bapak/Ibu/Saudara/i untuk hadir merayakan Natal bersama.', acara: ['Ibadah Natal', 'Ramah Tamah'], penutup: 'Selamat Natal. Kiranya damai dan kasih Kristus menyertai kita semua.', kutipan: 'Kemuliaan bagi Allah di tempat yang mahatinggi dan damai sejahtera di bumi di antara manusia yang berkenan kepada-Nya.', kutipanSumber: 'Lukas 2:14' },
      halalbihalal: { judul: 'Halal Bihalal', sapaan: 'Dalam suasana Idul Fitri yang penuh berkah, kami mengundang Bapak/Ibu/Saudara/i untuk bersilaturahmi pada acara halal bihalal.', acara: ['Halal Bihalal', 'Ramah Tamah'], penutup: 'Taqabbalallahu minna wa minkum. Mohon maaf lahir dan batin.' },
      bukber: { judul: 'Buka Puasa Bersama', sapaan: 'Mari mempererat silaturahmi di bulan suci. Kami mengundang Bapak/Ibu/Saudara/i untuk berbuka puasa bersama.', acara: ['Buka Puasa Bersama', 'Salat Magrib Berjamaah'], penutup: 'Semoga Ramadhan ini membawa berkah bagi kita semua. Terima kasih.' },
      tahlilan: { judul: 'Undangan Tahlil', sapaan: 'Dengan mengharap rida Allah SWT, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara tahlil dan doa bersama untuk almarhum/almarhumah.', acara: ['Tahlil & Doa Bersama'], penutup: 'Atas kehadiran dan doa Bapak/Ibu/Saudara/i, kami ucapkan terima kasih. Semoga amal ibadah almarhum/almarhumah diterima di sisi-Nya.' },
      reuni: { judul: 'Reuni Akbar', sapaan: 'Sudah lama tidak bertemu? Saatnya kumpul lagi! Kami mengundang teman-teman semua untuk hadir di acara reuni.', acara: ['Reuni & Ramah Tamah'], penutup: 'Sampai jumpa! Bawa cerita dan senyum terbaikmu.' },
      perpisahan: { judul: 'Acara Perpisahan', sapaan: 'Setiap pertemuan pasti ada perpisahan. Dengan hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara perpisahan dan pelepasan.', acara: ['Acara Pelepasan', 'Ramah Tamah'], penutup: 'Terima kasih atas kebersamaan selama ini. Sampai jumpa di perjalanan berikutnya.' },
      peresmian: { judul: 'Grand Opening', sapaan: 'Dengan hormat, kami mengundang Bapak/Ibu/Saudara/i untuk hadir pada acara peresmian dan pembukaan perdana kami.', acara: ['Peresmian', 'Ramah Tamah'], penutup: 'Kehadiran Bapak/Ibu/Saudara/i merupakan kehormatan bagi kami. Terima kasih.' },
      seminar: { judul: 'Undangan Resmi', sapaan: 'Dengan hormat, kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri rapat/seminar yang akan kami selenggarakan.', acara: ['Registrasi', 'Acara Utama'], penutup: 'Atas perhatian dan kehadiran Bapak/Ibu/Saudara/i, kami ucapkan terima kasih.' },
      gathering: { judul: 'Family Gathering', sapaan: 'Saatnya rehat sejenak dari rutinitas! Kami mengundang Bapak/Ibu/Saudara/i beserta keluarga untuk hadir dan mempererat kebersamaan dalam acara gathering kami.', acara: ['Registrasi & Sarapan', 'Games & Outbound', 'Makan Siang Bersama'], penutup: 'Sampai jumpa di lokasi. Mari ciptakan momen seru bersama!' },
      rapattahunan: { judul: 'Annual Meeting', sapaan: 'Dengan hormat, bersama ini kami mengundang Bapak/Ibu untuk menghadiri Rapat Tahunan guna membahas capaian tahun ini dan rencana kerja tahun mendatang.', acara: ['Registrasi', 'Rapat Tahunan', 'Makan Malam & Apresiasi'], penutup: 'Atas perhatian dan kehadiran Bapak/Ibu, kami ucapkan terima kasih.' },
      gala: { judul: 'Gala Dinner', sapaan: 'Dengan senang hati kami mengundang Anda untuk hadir dalam malam istimewa penuh apresiasi, hiburan, dan kebersamaan.', acara: ['Welcome Drink', 'Gala Dinner & Hiburan'], penutup: 'Kehadiran Anda melengkapi malam istimewa ini. Sampai jumpa!' },
      tahunbaru: { judul: 'Malam Tahun Baru', sapaan: 'Mari tutup tahun dengan penuh syukur dan sambut tahun baru bersama! Kami mengundang Anda merayakan malam pergantian tahun.', acara: ['Makan Malam', 'Hitung Mundur & Kembang Api'], penutup: 'Selamat tahun baru! Semoga tahun yang akan datang penuh berkah dan kebahagiaan.' },
    },
    agama: {
      islami: { buka: 'Assalamu’alaikum Warahmatullahi Wabarakatuh', tutup: 'Wassalamu’alaikum Warahmatullahi Wabarakatuh', ganti: { 'Tuhan Yang Maha Esa': 'Allah SWT' }, kutipan: { pernikahan: ['Dan di antara tanda-tanda kekuasaan-Nya ialah Dia menciptakan untukmu pasangan dari jenismu sendiri, supaya kamu cenderung dan merasa tenteram kepadanya, dan dijadikan-Nya di antaramu rasa kasih dan sayang.', 'QS. Ar-Rum: 21'] } },
      kristiani: { buka: 'Salam damai sejahtera dalam kasih Tuhan Yesus Kristus.', tutup: 'Tuhan memberkati.', ganti: { 'Tuhan Yang Maha Esa': 'Tuhan' }, kutipan: { pernikahan: ['Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.', 'Matius 19:6'], pemberkatan: ['Demikianlah mereka bukan lagi dua, melainkan satu. Karena itu, apa yang telah dipersatukan Allah, tidak boleh diceraikan manusia.', 'Matius 19:6'] } },
      hindu: { buka: 'Om Swastyastu', tutup: 'Om Shanti Shanti Shanti Om', ganti: { 'Tuhan Yang Maha Esa': 'Ida Sang Hyang Widhi Wasa' } },
      buddha: { buka: 'Namo Buddhaya', tutup: 'Semoga semua makhluk hidup berbahagia.' }
    },
    tema: {
      islami: { agama: 'islami' },
      nusantara: { kutipan: { pernikahan: ['Witing tresno jalaran soko kulino.', 'Pepatah Jawa — cinta tumbuh karena terbiasa bersama'] } },
      anak: { penutupTambah: 'Jangan lupa bawa senyum terbaikmu! 🎈' },
      sport: { penutupTambah: 'Salam olahraga! 🏆' }
    },
    kado: {
      ultah: { judul: 'Selamat ulang tahun!', pesan: 'Semoga panjang umur, sehat selalu, dan semua mimpimu satu per satu jadi nyata. Ini kado kecil dariku, semoga bikin kamu senyum hari ini.' },
      anniversary: { judul: 'Happy anniversary, sayang', pesan: 'Terima kasih sudah memilih berjalan bersamaku. Setiap hari bersamamu adalah hadiah. Semoga kita terus tumbuh, saling menjaga, dan saling menguatkan.' },
      wisuda: { judul: 'Selamat wisuda!', pesan: 'Kerja keras, begadang, dan revisi itu akhirnya terbayar. Semoga langkah berikutnya makin cemerlang.' },
      lebaran: { judul: 'Selamat Hari Raya', pesan: 'Mohon maaf lahir dan batin. Semoga kita dipertemukan kembali dengan Ramadhan berikutnya. Ini sedikit angpao untukmu.' },
      juara: { judul: 'Selamat, Juara!', pesan: 'Latihan dan perjuanganmu terbayar lunas. Bangga sekali melihat prestasimu. Terus semangat dan tetap rendah hati!' },
      umum: { judul: 'Ada kado untukmu!', pesan: 'Sebuah kado kecil sebagai tanda sayang dan terima kasih. Semoga harimu menyenangkan!' },
      terimakasih: { judul: 'Terima kasih, ya', pesan: 'Mungkin menurutmu itu hal kecil. Buatku, bantuanmu datang tepat waktu dan sampai sekarang masih kuingat. Terima kasih sudah selalu ada.' },
      semangat: { judul: 'Kamu pasti bisa', pesan: 'Pelan-pelan saja, tidak perlu buru-buru. Aku tahu kamu sudah berusaha keras. Istirahat sebentar, lalu lanjut lagi. Aku mendoakanmu dari sini.' },
      maaf: { judul: 'Maafkan aku, ya', pesan: 'Aku salah, dan aku menyesal. Aku tidak mau mencari alasan. Aku hanya ingin memperbaikinya, kalau kamu masih mau memberi kesempatan.' },
      ortu: { judul: 'Untuk Ibu dan Ayah', pesan: 'Terima kasih untuk setiap bekal, setiap doa, dan setiap kali Ibu Ayah bilang tidak apa-apa padahal lelah. Semoga sehat selalu. Aku sayang Ibu dan Ayah.' },
      natal: { judul: 'Selamat Natal & Tahun Baru', pesan: 'Semoga damai Natal tinggal di rumahmu sepanjang tahun, dan tahun yang baru membawa lebih banyak alasan untuk tersenyum.' }
    },
    kalender: {
      ultah: { judul: 'Menuju Hari Spesialmu', sub: 'Satu amplop setiap hari sampai hari ulang tahunmu tiba.', hadiah: [['Sarapan favorit diantar', 'pengalaman'], ['Voucher belanja', 'kupon'], ['Surat cinta', 'pesan'], ['Nonton film pilihanmu', 'pengalaman'], ['Hadiah rahasia', 'barang'], ['Kue ulang tahun', 'barang'], ['Pesta kejutan!', 'pengalaman']] },
      anniversary: { judul: 'Ada Pesan Untukmu, Sayang', sub: 'Buka satu amplop setiap hari. Setiap amplop berisi cerita kita.', hadiah: [['Makan malam romantis', 'pengalaman'], ['Kupon pijat 30 menit', 'kupon'], ['Buket bunga', 'barang'], ['Surat cinta', 'pesan'], ['Jalan-jalan berdua', 'pengalaman'], ['Foto kenangan dicetak', 'barang'], ['Hadiah rahasia', 'barang']] },
      ramadhan: { judul: 'Kalender Ramadhan', sub: 'Satu kejutan kecil setiap hari, menemani ibadah puasamu.', hadiah: [['Takjil favorit', 'barang'], ['Buka puasa bersama', 'pengalaman'], ['Doa untukmu', 'pesan'], ['Kurma premium', 'barang'], ['Sahur spesial', 'pengalaman'], ['Sedekah atas namamu', 'pesan'], ['Baju lebaran', 'barang']] },
      harih: { judul: 'Hitung Mundur Hari H', sub: 'Setiap hari satu amplop, sampai hari yang kita tunggu tiba.', hadiah: [['Pesan semangat', 'pesan'], ['Kopi kesukaanmu', 'barang'], ['Kupon bebas tugas', 'kupon'], ['Playlist spesial', 'pesan'], ['Makan siang berdua', 'pengalaman'], ['Hadiah rahasia', 'barang'], ['Kejutan Hari H!', 'pengalaman']] },
      umum: { judul: 'Kejutan Untukmu', sub: 'Buka satu per satu hadiah rahasiamu setiap hari.', hadiah: [['Hadiah pertama', 'barang'], ['Voucher spesial', 'kupon'], ['Pesan rahasia', 'pesan'], ['Jalan-jalan', 'pengalaman'], ['Camilan favorit', 'barang'], ['Kupon permintaan', 'kupon'], ['Hadiah terakhir', 'barang']] },
      keluarga: { judul: 'Kalender Keluarga Kami', sub: 'Ulang tahun, jadwal, dan janji keluarga di satu tempat.', hadiah: [['Kejutan kecil', 'barang'], ['Pesan untukmu', 'pesan']] },
      target: { judul: 'Tahun Penuh Langkah', sub: 'Satu target per bulan, satu langkah per hari.', hadiah: [['Kejutan kecil', 'barang'], ['Pesan untukmu', 'pesan']] },
      anak: { judul: 'Kalender Petualangan', sub: 'Hari penting si kecil, dari ulang tahun sampai pentas sekolah.', hadiah: [['Kejutan kecil', 'barang'], ['Pesan untukmu', 'pesan']] },
      ibadah: { judul: 'Kalender Ibadah', sub: 'Hari besar dan niat baik yang ingin dijaga sepanjang tahun.', hadiah: [['Kejutan kecil', 'barang'], ['Pesan untukmu', 'pesan']] },
      tabungan: { judul: 'Kalender Menabung', sub: 'Setoran kecil yang rutin, impian yang makin dekat.', hadiah: [['Kejutan kecil', 'barang'], ['Pesan untukmu', 'pesan']] }
    }
  }
};
  const E = { D: D, lokal: {}, cssUrl: 'css/render.css?v=18', _css: null };
  const esc = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const pad = (n, l) => String(n).padStart(l, '0');
  const nl2br = s => esc(s).replace(/\n/g, '<br>');
  E.esc = esc;

  // ---------------- Kode → komponen (jumlah dari data) ----------------
  const N = {
    S: D.seksi.length, L: D.cover.length * D.seksi.length, P: D.palet.length, O: D.ornamen.length,
    WK: D.wadahKado.length, WC: D.wadahKal.length, EK: D.efekKado.length, EC: D.efekKal.length,
    AK: D.revealKado.length * D.efekKado.length, AC: D.gridKal.length * D.efekKal.length,
    SG: D.signature.length, SV: 3, KN: D.konsep.length, KS: D.kadoSpesial.length, LS: D.kalSpesial.length
  };
  /** Nomor urut template undangan; 20 ornamen pertama memakai rumus lama agar nama template lama tidak berubah. */
  const idxUnd = (L, P, O) => O <= 20 ? ((L - 1) * N.P + (P - 1)) * 20 + O : N.L * N.P * 20 + ((L - 1) * N.P + (P - 1)) * (N.O - 20) + (O - 20);
  E.N = N;
  E.tema = id => D.tema.find(t => t.id === id) || D.tema[0];
  E.parse = function (kode) {
    const k = String(kode || '').toUpperCase();
    let m = k.match(/^UND-L(\d{2})-P(\d{2})-O(\d{2})$/);
    if (m) {
      const L = +m[1], P = +m[2], O = +m[3];
      if (L < 1 || L > N.L || P < 1 || P > N.P || O < 1 || O > N.O) return null;
      return { kode: k, lini: 'UNDANGAN', L, P, O, pal: D.palet[P - 1], cover: Math.floor((L - 1) / N.S) + 1, seksi: ((L - 1) % N.S) + 1, tema: D.ornamen[O - 1].tema, idx: idxUnd(L, P, O) };
    }
    m = k.match(/^SIG-(\d{2})-V(\d)$/);
    if (m) {
      const S = +m[1], V = +m[2], t = D.signature[S - 1];
      if (!t || V < 1 || V > t.varian.length) return null;
      return { kode: k, lini: 'UNDANGAN', sig: true, S, V, sg: t, pal: t.varian[V - 1], O: t.orn, cover: t.cover, seksi: t.seksi, L: (t.cover - 1) * N.S + t.seksi, tema: t.tema, agama: t.agama || '', pembuka: t.pembuka, idx: S * 10 + V };
    }
    m = k.match(/^KON-(\d{2})-V(\d)$/);
    if (m) {
      const K = +m[1], V = +m[2], t = D.konsep[K - 1];
      if (!t || V < 1 || V > t.varian.length) return null;
      return { kode: k, lini: 'UNDANGAN', kon: true, ilu: t.seri === 'ilustrasi', luk: t.seri === 'lukis', pus: t.seri === 'pusaka', aca: t.seri === 'acara', pet: t.seri === 'petualang', pop: t.seri === 'popup', s28: ['acara', 'petualang', 'popup'].indexOf(t.seri) > -1, krt: ['kartun', 'ceria', 'gaya'].indexOf(t.seri) > -1, ktn: t.seri === 'kartun' && t.kel === 'kartun', hro: t.kel === 'superhero', cer: t.seri === 'ceria', gys: t.seri === 'gaya', pembuka: t.pembuka || '', K, V, kn: t, pal: t.varian[V - 1], O: t.orn, cover: t.cover, seksi: t.seksi, L: (t.cover - 1) * N.S + t.seksi, tema: t.tema, idx: 900 + K * 10 + V };
    }
    // v2.8: kado & kalender spesial (bisa dimainkan)
    m = k.match(/^(KDS|KLS)-(\d{2})-V(\d)$/);
    if (m) {
      const kado = m[1] === 'KDS', X = +m[2], V = +m[3], t = (kado ? D.kadoSpesial : D.kalSpesial)[X - 1];
      if (!t || V < 1 || V > t.varian.length) return null;
      return { kode: k, lini: kado ? 'KADO' : 'KALENDER', sp: true, ku: t.jenis === 'kartu', kb: t.jenis === 'bulan', br: !!t.jenis, X, V, sx: t, pal: t.varian[V - 1], W: 0, A: 0, P: 0, efek: t.efek, reveal: 'pop', grid: 'rapi', idx: 9000 + X * 10 + V };
    }
    m = k.match(/^(KAD|KAL)-W(\d)-A(\d{2})-P(\d{2})$/);
    if (m) {
      const kado = m[1] === 'KAD', W = +m[2], A = +m[3], P = +m[4], nA = kado ? N.AK : N.AC;
      if (W < 1 || W > (kado ? N.WK : N.WC) || A < 1 || A > nA || P < 1 || P > N.P) return null;
      const o = { kode: k, lini: kado ? 'KADO' : 'KALENDER', W, A, P, pal: D.palet[P - 1], idx: ((W - 1) * nA + (A - 1)) * N.P + P };
      if (kado) { o.reveal = D.revealKado[Math.floor((A - 1) / N.EK)]; o.efek = D.efekKado[(A - 1) % N.EK]; }
      else { o.grid = D.gridKal[Math.floor((A - 1) / N.EC)]; o.efek = D.efekKal[(A - 1) % N.EC]; }
      return o;
    }
    return null;
  };
  /** Susun kode dari komponen: {lini, L,P,O} atau {lini, W,A,P}. */
  E.kode = function (o) {
    if (o.sig) return 'SIG-' + pad(o.S, 2) + '-V' + o.V;
    if (o.kon) return 'KON-' + pad(o.K, 2) + '-V' + o.V;
    if (o.sp) return (o.lini === 'KADO' ? 'KDS-' : 'KLS-') + pad(o.X, 2) + '-V' + o.V;
    if (o.lini === 'UNDANGAN') return 'UND-L' + pad(o.L, 2) + '-P' + pad(o.P, 2) + '-O' + pad(o.O, 2);
    return (o.lini === 'KADO' ? 'KAD' : 'KAL') + '-W' + o.W + '-A' + pad(o.A, 2) + '-P' + pad(o.P, 2);
  };
  /** Semua kode buatan tangan pada satu lini. Toko memakainya agar seri baru langsung tampil walau katalog di GitHub belum diterbitkan ulang. */
  E.kodeKhusus = function (lini) {
    const u = (awal, L) => L.reduce((a, t) => a.concat(t.varian.map((_, v) => awal + pad(t.id, 2) + '-V' + (v + 1))), []);
    return lini === 'UNDANGAN' ? u('KON-', D.konsep).concat(u('SIG-', D.signature)) : lini === 'KADO' ? u('KDS-', D.kadoSpesial) : lini === 'KALENDER' ? u('KLS-', D.kalSpesial) : [];
  };
  /** Ganti satu komponen kode (mis. palet) dan kembalikan kode baru. */
  E.ganti = function (kode, ubah) { const f = E.parse(kode); return f ? E.kode(Object.assign({}, f, ubah)) : kode; };
  E.nama = function (kode) {
    const f = E.parse(kode); if (!f) return kode;
    const pal = f.pal;
    if (f.sig) return f.sg.nama + ' · ' + pal.nama;
    if (f.kon) return f.kn.nama + ' · ' + pal.nama;
    if (f.sp) return f.sx.nama + ' · ' + pal.nama;
    if (f.lini === 'UNDANGAN') return pal.a + ' ' + D.ornamen[f.O - 1].b + ' ' + pad(f.idx, 4);
    return pal.a + ' ' + (f.lini === 'KADO' ? D.wadahKado : D.wadahKal)[f.W - 1].b + ' ' + pad(f.idx, 4);
  };
  E.info = function (kode) {
    const f = E.parse(kode); if (!f) return null;
    const pal = f.pal, o = { lini: f.lini, palet: pal.nama, warna: pal.tag }, ne = e => D.namaEfek[e] || e;
    if (f.sig) { o.signature = f.sg.nama; o.pembuka = D.namaPembuka[f.pembuka]; o.layout = D.seksi[f.seksi - 1].nama + ' ' + D.cover[f.cover - 1].nama; o.gaya = D.cover[f.cover - 1].gaya; o.ornamen = D.ornamen[f.O - 1].nama; o.tema = E.tema(f.tema).nama; o.temaId = f.tema; o.deskripsi = f.sg.deskripsi; }
    else if (f.ilu) { o.ilustrasi = f.kn.nama; o.layout = 'Ilustrasi ' + f.kn.b; o.gaya = 'ilustrasi'; o.tema = 'Seri Ilustrasi'; o.temaId = 'ilustrasi'; o.deskripsi = f.kn.deskripsi; o.format = f.kn.format; }
    else if (f.luk) { o.lukisan = f.kn.nama; o.layout = 'Lukisan ' + f.kn.b; o.gaya = 'lukisan'; o.tema = 'Seri Lukisan'; o.temaId = 'lukisan'; o.deskripsi = f.kn.deskripsi; o.format = f.kn.format; }
    else if (f.pus) { o.pusaka = f.kn.nama; o.layout = (f.kn.gaya === 'sketsa' ? 'Sketsa ' : 'Kain ') + f.kn.b; o.gaya = 'pusaka'; o.tema = 'Seri Pusaka'; o.temaId = 'pusaka'; o.deskripsi = f.kn.deskripsi; o.format = f.kn.format; }
    else if (f.s28) {
      const q = f.aca ? ['acaraSeri', 'Acara ', 'acaraseri', 'Seri Acara'] : f.pet ? ['petualang', 'Petualangan ', 'petualang', 'Seri Petualangan'] : ['popup', 'Buku ', 'popup', 'Seri Buku Pop-up'];
      o[q[0]] = f.kn.nama; o.layout = q[1] + f.kn.b; o.gaya = o.temaId = q[2]; o.tema = q[3]; o.deskripsi = f.kn.deskripsi; o.format = f.kn.format;
    }
    else if (f.krt) { const q = { kartun: ['kartun', 'Kartun ', 'Seri Kartun & Superhero'], ceria: ['ceria', 'Adat ', 'Seri Adat Ceria'], gaya: ['gayaSeri', 'Gaya ', 'Seri Aneka Gaya'] }[f.kn.seri]; o[q[0]] = f.kn.nama; o.layout = q[1] + f.kn.b; o.gaya = o.temaId = f.kn.seri; o.tema = q[2]; o.deskripsi = f.kn.deskripsi; o.format = f.kn.format; o.pembuka = D.namaPembuka[f.pembuka]; }
    else if (f.sp) { o.spesial = f.sx.nama; o.wadah = f.sx.nama; o.animasi = 'Bisa dimainkan'; o.tema = f.lini === 'KADO' ? 'Kado Spesial' : 'Kalender Spesial'; o.temaId = 'spesial'; o.deskripsi = f.sx.deskripsi; o.hint = f.sx.hint; }
    else if (f.kon) { o.konsep = f.kn.nama; o.layout = 'Konsep ' + f.kn.b; o.gaya = 'konsep'; o.tema = 'Seri Konsep'; o.temaId = 'konsep'; o.deskripsi = f.kn.deskripsi; o.format = f.kn.format; }
    else if (f.lini === 'UNDANGAN') { o.layout = D.seksi[f.seksi - 1].nama + ' ' + D.cover[f.cover - 1].nama; o.gaya = D.cover[f.cover - 1].gaya; o.ornamen = D.ornamen[f.O - 1].nama; o.ornTag = D.ornamen[f.O - 1].tag; o.tema = E.tema(f.tema).nama; o.temaId = f.tema; }
    else if (f.lini === 'KADO') { o.wadah = D.wadahKado[f.W - 1].nama; o.animasi = f.reveal + ' + ' + ne(f.efek); }
    else { o.wadah = D.wadahKal[f.W - 1].nama; o.animasi = f.grid + ' + ' + ne(f.efek); }
    return o;
  };
  E.fontOf = function (f) {
    if (f.sig) return D.font[f.sg.font - 1];
    if (f.kon) return D.font[f.kn.font - 1];
    if (f.sp) return D.font[f.sx.font - 1];
    if (f.lini === 'UNDANGAN') { const t = E.tema(f.tema); return D.font[(t.font || f.cover) - 1]; }
    if (f.lini === 'KADO') return D.font[[0, 4, 3, 1, 3, 3, 8, 7][f.W - 1]];
    return D.font[[0, 3, 4, 5, 2, 8, 3, 7][f.W - 1]];
  };
  E.palet = f => f.pal.i ? Object.assign({}, f.pal.c, { i: f.pal.i, k: f.pal.k }) : f.pal.c;
  // ================= WARNA PILIHAN PEMBELI (v3.1) =================
  // Palet bawaan hanya saran. Pembeli boleh mengganti warna dominan, aksen, dan latar; di sini warnanya dijaga
  // supaya tulisan tetap terbaca (kontras minimal 4,5 : 1) dan gambar, motif, serta susunan temanya tidak berubah.
  const HEX = /^#[0-9A-F]{6}$/, kunciWarna = ['dom', 'aks', 'latar'];
  const lumW = c => { const v = [1, 3, 5].map(i => { const x = parseInt(c.slice(i, i + 2), 16) / 255; return x <= .03928 ? x / 12.92 : Math.pow((x + .055) / 1.055, 2.4); }); return .2126 * v[0] + .7152 * v[1] + .0722 * v[2]; };
  const kontras = (a, b) => { const x = lumW(a), y = lumW(b); return (Math.max(x, y) + .05) / (Math.min(x, y) + .05); };
  const hsl = c => { const [r, g, b] = [1, 3, 5].map(i => parseInt(c.slice(i, i + 2), 16) / 255), M = Math.max(r, g, b), m = Math.min(r, g, b), l = (M + m) / 2, d = M - m; return d ? [(M === r ? ((g - b) / d + 6) % 6 : M === g ? (b - r) / d + 2 : (r - g) / d + 4) * 60, d / (1 - Math.abs(2 * l - 1)), l] : [0, 0, l]; };
  const jepit = (x, a, b) => Math.max(a, Math.min(b, x));
  const dariHsl = (h, t, l) => { t = jepit(t, 0, 1); l = jepit(l, 0, 1); const a = t * Math.min(l, 1 - l), f = n => { const k = (n + h / 30) % 12; return Math.round(255 * (l - a * Math.max(-1, Math.min(k - 3, 9 - k, 1)))).toString(16).padStart(2, '0'); }; return ('#' + f(0) + f(8) + f(4)).toUpperCase(); };
  const campurW = (a, b, t) => '#' + [1, 3, 5].map(i => Math.round(parseInt(a.slice(i, i + 2), 16) * (1 - t) + parseInt(b.slice(i, i + 2), 16) * t).toString(16).padStart(2, '0')).join('').toUpperCase();
  E.kontras = kontras; E.hsl = hsl; E.dariHsl = dariHsl;
  /** Hanya tiga kunci berisi HEX yang diterima; kosong = pakai warna bawaan tema. */
  E.warnaBersih = function (w) {
    if (!w || typeof w !== 'object') return null; const o = {};
    kunciWarna.forEach(k => { const v = String(w[k] || '').toUpperCase(); if (HEX.test(v)) o[k] = v; });
    return Object.keys(o).length ? o : null;
  };
  /** Geser terang-gelap c sampai cukup kontras terhadap semua alas. */
  const sampaiKontras = (c, alas, min, naik) => { const q = hsl(c); let l = q[2], x = c; for (let i = 0; i < 110 && alas.some(b => kontras(x, b) < min); i++) { l += naik ? .01 : -.01; if (l <= 0 || l >= 1) { x = naik ? '#FFFFFF' : '#000000'; break; } x = dariHsl(q[0], q[1], l); } return x; };
  /** Tema f dengan warna pilihan pembeli. Tidak mengubah f asal. */
  E.warnai = function (f, warna) {
    const W = E.warnaBersih(warna); if (!f || !W) return f;
    const c0 = f.pal.c, dom = W.dom || c0.pr, aks = W.aks || c0.ac, h0 = hsl(c0.bg), hd = hsl(dom);
    let bg = W.latar || (W.dom ? dariHsl(hd[0], Math.min(hd[1], h0[2] < .3 ? .5 : .7) * (h0[2] < .3 ? 1 : .85), h0[2]) : c0.bg);
    const q = hsl(bg); let l = q[2], L = lumW(bg); // latar tengah-tengah membuat tulisan sulit dibaca: geser ke terang atau gelap
    if (L > .055 && L < .6) { const naik = L > .13; for (let i = 0; i < 110 && (naik ? L < .6 : L > .055); i++) { l += naik ? .01 : -.01; bg = dariHsl(q[0], q[1], l); L = lumW(bg); } }
    const mlm = L < .2, sf = mlm ? dariHsl(hsl(bg)[0], Math.min(hsl(bg)[1], .6), hsl(bg)[2] + .07) : campurW(bg, '#FFFFFF', .78);
    const alas = [bg, sf, campurW(sf, dom, mlm ? .08 : .12), campurW(sf, aks, mlm ? .08 : .1), campurW(bg, dom, mlm ? .1 : .16)];
    const hi = W.latar && hsl(bg)[1] > .15 ? hsl(bg)[0] : hd[0];
    const ink = sampaiKontras(mlm ? dariHsl(hi, .25, .95) : dariHsl(hi, Math.min(hd[1], .45), .15), alas, 7, mlm), mut = sampaiKontras(campurW(ink, bg, .3), alas, 4.6, mlm), pr = sampaiKontras(dom, alas, 4.6, mlm), ac = sampaiKontras(aks, [sf], 1.5, mlm);
    const onpr = kontras('#FFFFFF', pr) >= 4.5 ? '#FFFFFF' : '#1B1222', c = { bg, sf, pr, ac, ink, mut, onpr };
    // Warna gambar bawaan dipetakan ke warna baru menurut kedekatan ronanya; daun, kulit, dan warna netral dibiarkan.
    const k0 = f.pal.k || [], jr = (a, b) => { const d = Math.abs(a - b) % 360; return d > 180 ? 360 - d : d; }, jd = [c0.pr].concat(k0[0] || [], (f.pal.n || [])[0] || []).map(hsl).filter(x => x[1] > .12), ja = [c0.ac].concat(k0[1] || []).map(hsl).filter(x => x[1] > .12), ha = hsl(aks);
    const peta = x => { if (!HEX.test(String(x).toUpperCase())) return x; const v = hsl(x); if (v[1] < .1) return x; if (v[2] > .9 || (h0[2] < .25 && v[2] < .2)) return W.latar || W.dom ? dariHsl(W.latar ? hsl(bg)[0] : hd[0], v[1], v[2]) : x;
      const a = Math.min(999, ...jd.map(z => jr(z[0], v[0]))), b = Math.min(999, ...ja.map(z => jr(z[0], v[0]))), m = Math.min(a, b); if (m > 34) return x;
      const u = a <= b ? (W.dom ? hd : null) : (W.aks ? ha : null); return u ? dariHsl(u[0], u[1] < .08 ? u[1] : jepit((u[1] + v[1]) / 2, .2, 1), jepit(v[2] * .62 + u[2] * .38, .1, .92)) : x; };
    const pal = Object.assign({}, f.pal, { c, asli: f.pal }); ['i', 'k', 'n'].forEach(k => { if (Array.isArray(f.pal[k])) pal[k] = f.pal[k].map(peta); });
    if (k0.length) { if (W.dom) pal.k[0] = dom; if (W.aks) pal.k[1] = aks; } if (pal.i) { pal.i[0] = pr; pal.i[1] = ac; }
    const geserLatar = !!(W.latar && bg !== W.latar), geserDom = !!(W.dom && pr !== W.dom);
    return Object.assign({}, f, { pal, wk: { dom: W.dom || '', aks: W.aks || '', latar: W.latar || W.dom ? bg : '' }, kw: '~' + kunciWarna.map(k => (W[k] || '').slice(1)).join('-'), jaga: { latar: geserLatar ? bg : '', dom: geserDom ? pr : '', kontras: Math.min(kontras(pr, bg), kontras(pr, sf), kontras(mut, bg), kontras(mut, sf)), baca: kontras(ink, bg) } });
  };
  /** Agama naskah: kategori acara > tema Signature > tema biasa. */
  E.agamaDari = function (kat, f) {
    const k = D.kategori.UNDANGAN.find(x => x.id === kat);
    if (k && k.agama) return k.agama;
    if (f && f.agama) return f.agama;
    const tm = f && D.naskah.tema[f.tema];
    return (tm && tm.agama) || '';
  };
  const BOBOT = { 'Playfair Display': '400;700', 'Lato': '400;700', 'Cormorant Garamond': '400;600;700', 'Montserrat': '400;600;700', 'Great Vibes': '', 'Poppins': '400;600;700', 'Fredoka': '400;600;700', 'Nunito': '400;600;700', 'DM Serif Display': '', 'DM Sans': '400;600;700', 'Sacramento': '', 'Quicksand': '400;600;700', 'Plus Jakarta Sans': '400;600;700;800', 'Cinzel': '400;600;700', 'Bebas Neue': '', 'Amiri': '400;700', 'Parisienne': '', 'Alex Brush': '', 'Pinyon Script': '', 'Marcellus': '', 'Allura': '', 'Baloo 2': '600;700;800', 'Bangers': '', 'Righteous': '', 'Archivo Black': '' };
  const _fontDimuat = {};
  E.muatFont = function (list) {
    const baru = list.filter(n => n && !_fontDimuat[n]);
    if (!baru.length) return;
    baru.forEach(n => { _fontDimuat[n] = 1; });
    const fam = baru.map(n => 'family=' + n.replace(/ /g, '+') + (BOBOT[n] ? ':wght@' + BOBOT[n] : '')).join('&');
    const l = document.createElement('link');
    l.rel = 'stylesheet'; l.href = 'https://fonts.googleapis.com/css2?' + fam + '&display=swap';
    document.head.appendChild(l);
  };
  E.muatSemuaFont = () => E.muatFont(D.font.reduce((a, f) => a.concat([f.judul, f.isi]), []));
  E.img = function (id, w) {
    if (!id) return '';
    if (E.lokal[id]) return E.lokal[id];
    if (/^(data:|https?:)/.test(id)) return id;
    return 'https://drive.google.com/thumbnail?id=' + encodeURIComponent(id) + '&sz=w' + (w || 1200);
  };
  E.musikUrl = function (m) { if (!m) return ''; if (E.lokal[m]) return E.lokal[m]; return /^https?:/.test(m) ? m : 'assets/music/' + m + '.mp3'; };
  E.vars = function (c, font) {
    return '--bg:' + c.bg + ';--sf:' + c.sf + ';--pr:' + c.pr + ';--ac:' + c.ac + ';--ink:' + c.ink + ';--mut:' + c.mut + ';--onpr:' + c.onpr +
      ";--fj:'" + font.judul + "',serif;--fi:'" + font.isi + "',sans-serif" + (c.i ? c.i.map((x, k) => ';--i' + (k + 1) + ':' + x).join('') : '');
  };
  const gelap = c => parseInt(c.bg.slice(1, 3), 16) < 80;

  // ---------------- Ornamen SVG (currentColor) ----------------
  const ORN = {
    1: '<svg viewBox="0 0 120 120"><g fill="currentColor"><circle cx="18" cy="18" r="7"/><ellipse cx="34" cy="14" rx="10" ry="5" transform="rotate(-20 34 14)" opacity=".7"/><ellipse cx="14" cy="34" rx="5" ry="10" transform="rotate(-20 14 34)" opacity=".7"/><circle cx="44" cy="30" r="4" opacity=".5"/><circle cx="30" cy="44" r="4" opacity=".5"/><ellipse cx="58" cy="10" rx="9" ry="3.5" opacity=".45"/><ellipse cx="10" cy="58" rx="3.5" ry="9" opacity=".45"/><circle cx="18" cy="18" r="3" fill="var(--sf)"/></g><path d="M2 2 Q60 10 100 4 M2 2 Q10 60 4 100" stroke="currentColor" stroke-width="1.5" fill="none" opacity=".6"/></svg>',
    2: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 4h70M4 4v70M12 12h46M12 12v46"/><path d="M4 4 L40 40" opacity=".5"/><path d="M20 4a16 16 0 0 1-16 16M36 4a32 32 0 0 1-32 32M52 4a48 48 0 0 1-48 48" opacity=".7"/><rect x="34" y="34" width="10" height="10" transform="rotate(45 39 39)" fill="currentColor"/></svg>',
    3: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round"><path d="M2 20c12-10 22 10 34 0s22 10 34 0 22 10 34 0" opacity=".9"/><path d="M2 34c12-10 22 10 34 0s22 10 34 0" opacity=".6"/><path d="M2 48c12-10 22 10 34 0" opacity=".4"/><circle cx="96" cy="44" r="3" fill="currentColor"/><circle cx="72" cy="58" r="2" fill="currentColor" opacity=".6"/></svg>',
    4: '<svg viewBox="0 0 120 120" fill="currentColor"><path d="M24 4l4 12 12 4-12 4-4 12-4-12-12-4 12-4z"/><path d="M62 18l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z" opacity=".7"/><path d="M14 56l2.5 7 7 2.5-7 2.5-2.5 7-2.5-7-7-2.5 7-2.5z" opacity=".7"/><circle cx="48" cy="44" r="2.5" opacity=".6"/><circle cx="88" cy="10" r="2" opacity=".5"/><circle cx="8" cy="92" r="2" opacity=".5"/></svg>',
    5: '<svg viewBox="0 0 120 120" fill="currentColor"><path d="M4 4 C30 20 50 40 70 80" stroke="currentColor" stroke-width="1.6" fill="none"/><path d="M18 12c10-8 22-6 24 4-10 6-20 4-24-4z" opacity=".85"/><path d="M30 28c-10-4-16 4-12 12 8 2 14-4 12-12z" opacity=".7"/><path d="M40 36c10-8 22-4 22 6-10 6-20 2-22-6z" opacity=".85"/><path d="M50 56c-10-4-16 4-12 12 8 2 14-4 12-12z" opacity=".6"/><path d="M58 64c10-6 20-2 20 8-10 4-18 0-20-8z" opacity=".5"/></svg>',
    6: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M6 6h90M6 6v90"/><path d="M14 14h60M14 14v60" opacity=".55"/><rect x="2" y="2" width="8" height="8" transform="rotate(45 6 6)" fill="currentColor"/></svg>'
  };
  // ---- Ornamen tema baru (gambar orisinal, warna mengikuti palet) ----
  const f1 = n => Math.round(n * 10) / 10;
  const qpt = (a, c, b, t) => [(1 - t) * (1 - t) * a[0] + 2 * (1 - t) * t * c[0] + t * t * b[0], (1 - t) * (1 - t) * a[1] + 2 * (1 - t) * t * c[1] + t * t * b[1]];
  function bulu(a, c, b, n, pj) { // malai pampas: batang lengkung + serat
    let d = 'M' + a + 'Q' + c + ' ' + b;
    for (let i = 3; i <= n; i++) {
      const t = i / n, p = qpt(a, c, b, t), q = qpt(a, c, b, Math.min(1, t + .02)), ang = Math.atan2(q[1] - p[1], q[0] - p[0]), l = pj * (0.5 + t * .7);
      [-1, 1].forEach(sg => { const g = ang + sg * .7; d += 'M' + f1(p[0]) + ' ' + f1(p[1]) + 'l' + f1(Math.cos(g) * l) + ' ' + f1(Math.sin(g) * l); });
    }
    return d;
  }
  function zigzag(x0, y0, n, w, h, hor) { // pucuk rebung songket
    let d = '';
    for (let i = 0; i < n; i++) d += hor ? 'M' + (x0 + i * w) + ' ' + y0 + 'l' + w / 2 + ' ' + h + 'l' + w / 2 + ' ' + (-h) + 'z' : 'M' + x0 + ' ' + (y0 + i * w) + 'l' + h + ' ' + w / 2 + 'l' + (-h) + ' ' + w / 2 + 'z';
    return d;
  }
  function bendera() { // tali bendera pesta
    const a = [2, 6], c = [56, 26], b = [118, 4];
    let d = '';
    for (let i = 0; i < 6; i++) { const t = .08 + i * .155, p = qpt(a, c, b, t), q = qpt(a, c, b, t + .1); d += '<path d="M' + f1(p[0]) + ' ' + f1(p[1]) + 'L' + f1(q[0]) + ' ' + f1(q[1]) + 'L' + f1((p[0] + q[0]) / 2 + 1) + ' ' + f1((p[1] + q[1]) / 2 + 13) + 'z" fill="' + (i % 2 ? 'var(--pr)' : 'currentColor') + '" opacity="' + (i % 3 === 2 ? .6 : .9) + '"/>'; }
    return '<path d="M2 6Q56 26 118 4" fill="none" stroke="currentColor" stroke-width="1.2"/>' + d;
  }
  function laurel(x, y, n, arah) { // ranting daun salam di sepanjang tepi
    let d = '';
    for (let i = 0; i < n; i++) { const yy = y + i * 9, r = arah * (30 + i * 4); d += '<ellipse cx="' + (x + (i % 2 ? 5 : -5)) + '" cy="' + yy + '" rx="3.2" ry="7" transform="rotate(' + (i % 2 ? r : -r) + ' ' + (x + (i % 2 ? 5 : -5)) + ' ' + yy + ')"/>'; }
    return '<path d="M' + x + ' ' + (y - 6) + 'V' + (y + n * 9) + '" stroke="currentColor" stroke-width="1.2" fill="none"/><g fill="currentColor" opacity=".85">' + d + '</g>';
  }
  const kawung = (x, y, sk, op) => '<g transform="translate(' + x + ' ' + y + ') rotate(45) scale(' + sk + ')" opacity="' + op + '"><ellipse cy="-10" rx="6.5" ry="9.5"/><ellipse cy="10" rx="6.5" ry="9.5"/><ellipse cx="-10" rx="9.5" ry="6.5"/><ellipse cx="10" rx="9.5" ry="6.5"/><circle r="2.6" fill="var(--sf)"/><path d="M0-15v5M0 10v5M-15 0h5M10 0h5" stroke="var(--sf)" stroke-width="1.4"/></g>';
  const awan = 'M4 40c0-8 7-13 14-11c2-9 13-13 20-6c6-5 17-1 17 8c7 1 9 9 4 13H8c-3 0-4-2-4-4z';
  const kamboja = (x, y, sk) => '<g transform="translate(' + x + ' ' + y + ') scale(' + sk + ')">' + [0, 72, 144, 216, 288].map(r => '<path d="M0 0C7-3 15-15 5-23C-3-20-5-7 0 0z" transform="rotate(' + r + ')"/>').join('') + '<circle r="3.4" fill="var(--pr)"/></g>';
  Object.assign(ORN, {
    7: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.4"><path d="M4 4h100M4 4v100" stroke-width="1.8"/><path d="M11 11h64M11 11v64" opacity=".5"/><g transform="translate(32 32)"><rect x="-15" y="-15" width="30" height="30" fill="currentColor" fill-opacity=".16"/><rect x="-15" y="-15" width="30" height="30" transform="rotate(45)" fill="currentColor" fill-opacity=".16"/><circle r="10.5"/><circle r="5.5" fill="currentColor"/><path d="M0-21V-10M0 10v11M-21 0h11M10 0h11" opacity=".7"/></g><g fill="currentColor" stroke="none"><path d="M76 11l4 4-4 4-4-4zM11 76l4 4-4 4-4-4z"/><path d="M92 11l2.5 2.5-2.5 2.5-2.5-2.5zM11 92l2.5 2.5-2.5 2.5-2.5-2.5z" opacity=".6"/></g><path d="M56 18a8 8 0 0 1 8 8M18 56a8 8 0 0 0 8 8" opacity=".6"/></svg>',
    8: '<svg viewBox="0 0 120 120" fill="currentColor"><path d="M0 3h116" stroke="currentColor" stroke-width="1.5" fill="none" opacity=".6"/><path d="M28 3v15M58 3v26" stroke="currentColor" stroke-width="1.2"/><path d="M28 17l-9 9h18z"/><rect x="19" y="26" width="18" height="25" rx="3" fill-opacity=".22" stroke="currentColor" stroke-width="1.6"/><path d="M28 30c-4.5 4.5-4.5 13 0 18c4.5-5 4.5-13.5 0-18z" fill="var(--pr)" opacity=".75"/><path d="M19 51h18l-9 9z"/><path d="M28 60v6" stroke="currentColor" stroke-width="1.2"/><g opacity=".75"><path d="M58 28l-6 6h12z"/><rect x="52" y="34" width="12" height="16" rx="2" fill-opacity=".2" stroke="currentColor" stroke-width="1.2"/><path d="M52 50h12l-6 6z"/></g><path d="M36 70a18 18 0 1 0 0 34a14 14 0 1 1 0-34z" opacity=".8"/><path d="M84 14l2 5 5 2-5 2-2 5-2-5-5-2 5-2z" opacity=".7"/><path d="M52 82l1.5 3.5 3.5 1.5-3.5 1.5-1.5 3.5-1.5-3.5-3.5-1.5 3.5-1.5z" opacity=".6"/></svg>',
    9: '<svg viewBox="0 0 120 120" fill="currentColor"><path d="M4 4h100M4 4v100M10 10h50M10 10v50" stroke="currentColor" stroke-width="1.3" fill="none" opacity=".7"/>' + kawung(30, 30, 1, .95) + kawung(68, 22, .62, .65) + kawung(22, 68, .62, .65) + kawung(92, 14, .4, .4) + kawung(14, 92, .4, .4) + '</svg>',
    10: '<svg viewBox="0 0 120 120" fill="currentColor"><g transform="translate(-2 -6) scale(1.9)" opacity=".2"><path d="' + awan + '"/></g><g transform="translate(4 2) scale(1.45)" opacity=".45"><path d="' + awan + '"/></g><g transform="translate(9 9)"><path d="' + awan + '"/><path d="M10 38c2-5 7-7 12-5M30 24c4-4 10-3 13 1" stroke="var(--sf)" stroke-width="1.6" fill="none"/></g><g transform="translate(62 2) scale(.7)" opacity=".55"><path d="' + awan + '"/></g><g transform="translate(2 70) scale(.62)" opacity=".5"><path d="' + awan + '"/></g></svg>',
    11: '<svg viewBox="0 0 120 120" fill="currentColor"><g opacity=".45"><ellipse cx="46" cy="16" rx="22" ry="6" transform="rotate(18 46 16)"/><ellipse cx="16" cy="46" rx="6" ry="22" transform="rotate(-18 16 46)"/></g><path d="M8 8C30 22 44 40 52 66" stroke="currentColor" stroke-width="1.2" fill="none" opacity=".6"/>' + kamboja(26, 26, 1) + '<g opacity=".7">' + kamboja(70, 12, .55) + kamboja(12, 70, .55) + '</g></svg>',
    12: '<svg viewBox="0 0 120 120" fill="currentColor"><path d="M2 2h116M2 2v116M2 22h116M22 2v116" stroke="currentColor" stroke-width="1.2" fill="none" opacity=".55"/><path d="' + zigzag(44, 4, 9, 8, 14, true) + zigzag(4, 44, 9, 8, 14, false) + '" opacity=".75"/><g transform="translate(24 24) rotate(45)"><rect x="-14" y="-14" width="28" height="28" fill-opacity=".22"/><rect x="-9" y="-9" width="18" height="18" fill="none" stroke="currentColor" stroke-width="1.6"/><rect x="-4" y="-4" width="8" height="8" fill="var(--pr)" opacity=".8"/></g><path d="M44 34l4 4-4 4-4-4zM34 44l4 4-4 4-4-4z" opacity=".7"/></svg>',
    13: '<svg viewBox="0 0 120 120" fill="currentColor"><circle cx="24" cy="24" r="17" opacity=".2"/><circle cx="33" cy="17" r="12" opacity=".28"/><circle cx="17" cy="33" r="12" opacity=".28"/><circle cx="26" cy="26" r="8" opacity=".5"/><path d="M26 26c3-3 7-2 7 2s-5 6-8 3-2-8 3-10 11 2 10 8" stroke="var(--pr)" stroke-width="1.4" fill="none" opacity=".6"/><circle cx="60" cy="12" r="8" opacity=".22"/><circle cx="61" cy="13" r="4" opacity=".45"/><circle cx="12" cy="60" r="8" opacity=".22"/><circle cx="13" cy="61" r="4" opacity=".45"/><g fill="none" stroke="currentColor" stroke-width="1.2" opacity=".6"><path d="M38 32c10 4 18 12 22 24"/><path d="M32 38c4 10 12 18 24 22"/></g><g opacity=".4"><path d="M47 39c6-1 9 3 8 8-6 0-9-3-8-8z"/><path d="M39 47c-1 6 3 9 8 8 0-6-3-9-8-8z"/><path d="M56 50c5 0 7 3 6 7-5 0-7-3-6-7z"/></g><circle cx="88" cy="8" r="3" opacity=".3"/><circle cx="8" cy="88" r="3" opacity=".3"/></svg>',
    14: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round"><g stroke-width="1.1" opacity=".85"><path d="' + bulu([6, 6], [40, 12], [74, 40], 16, 7) + '"/><path d="' + bulu([6, 6], [12, 40], [40, 74], 16, 7) + '"/></g><g stroke-width="1" opacity=".55"><path d="' + bulu([6, 6], [30, 30], [56, 56], 12, 6) + '"/></g><g stroke-width="3" opacity=".5"><path d="M80 14a14 14 0 0 1 28 0"/><path d="M86 14a8 8 0 0 1 16 0" stroke="var(--pr)"/></g><circle cx="16" cy="96" r="2.4" fill="currentColor" stroke="none" opacity=".5"/><circle cx="26" cy="104" r="1.6" fill="currentColor" stroke="none" opacity=".4"/></svg>',
    15: '<svg viewBox="0 0 120 120">' + bendera() + '<path d="M18 58q4 18-2 30M38 50q-4 16 4 30" fill="none" stroke="currentColor" stroke-width="1" opacity=".7"/><ellipse cx="18" cy="46" rx="10" ry="13" fill="currentColor"/><path d="M15 59h6l-3 4z" fill="currentColor"/><ellipse cx="38" cy="38" rx="9" ry="12" fill="var(--pr)" opacity=".85"/><path d="M35 50h6l-3 4z" fill="var(--pr)"/><ellipse cx="14.5" cy="41" rx="2.5" ry="4" fill="#fff" opacity=".5"/><ellipse cx="35" cy="33" rx="2.2" ry="3.6" fill="#fff" opacity=".5"/><g fill="currentColor" opacity=".7"><circle cx="64" cy="40" r="2"/><rect x="54" y="56" width="4" height="4" transform="rotate(30 56 58)"/><circle cx="8" cy="100" r="1.8"/></g></svg>',
    16: '<svg viewBox="0 0 120 120" fill="none" stroke-linecap="round"><path d="M12 56a30 30 0 0 1 60 0" stroke="currentColor" stroke-width="6"/><path d="M19 56a23 23 0 0 1 46 0" stroke="var(--pr)" stroke-width="5" opacity=".75"/><path d="M26 56a16 16 0 0 1 32 0" stroke="currentColor" stroke-width="4" opacity=".45"/><g fill="var(--sf)" stroke="currentColor" stroke-width="1.6"><path d="M2 62a7 7 0 0 1 9-8a9 9 0 0 1 16 2a6 6 0 0 1 2 11H6a5 5 0 0 1-4-5z"/><path d="M58 62a6 6 0 0 1 8-7a8 8 0 0 1 14 2a5 5 0 0 1 1 10H62a4 4 0 0 1-4-5z"/></g><g fill="currentColor" stroke="none" opacity=".8"><path d="M92 12l2 5 5 2-5 2-2 5-2-5-5-2 5-2z"/><path d="M14 92l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z" opacity=".7"/><circle cx="84" cy="34" r="2"/></g></svg>',
    17: '<svg viewBox="0 0 120 120"><path d="M0 0h40a40 40 0 0 1-40 40z" fill="currentColor" opacity=".9"/><circle cx="58" cy="12" r="9" fill="var(--pr)" opacity=".8"/><path d="M12 52h22v22H12z" fill="none" stroke="currentColor" stroke-width="2"/><g fill="currentColor" opacity=".55"><circle cx="80" cy="8" r="2.2"/><circle cx="90" cy="8" r="2.2"/><circle cx="100" cy="8" r="2.2"/><circle cx="8" cy="86" r="2.2"/><circle cx="8" cy="96" r="2.2"/><circle cx="8" cy="106" r="2.2"/></g><path d="M44 44l18 18" stroke="currentColor" stroke-width="2" opacity=".6"/><path d="M50 30a20 20 0 0 1 20 20" fill="none" stroke="var(--pr)" stroke-width="2" opacity=".5"/></svg>',
    18: '<svg viewBox="0 0 120 120"><path d="M6 30C6 12 26 2 42 10s22 2 28 14-4 26-20 28-22 8-32 2S6 48 6 30z" fill="currentColor" opacity=".3"/><path d="M14 30c0-10 10-16 20-12s14 2 16 10-4 14-14 14-22-2-22-12z" fill="var(--pr)" opacity=".18"/><path d="M4 70C30 66 58 48 70 6" fill="none" stroke="currentColor" stroke-width="1.4" opacity=".7"/><path d="M4 82C40 76 74 52 86 4" fill="none" stroke="currentColor" stroke-width="1" opacity=".4"/><circle cx="80" cy="30" r="3" fill="currentColor" opacity=".6"/><circle cx="30" cy="80" r="3" fill="var(--pr)" opacity=".5"/></svg>',
    19: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor"><path d="M4 4h108M4 4v108" stroke-width="2.2"/><path d="M4 22a18 18 0 0 0 18-18" stroke-width="1.8"/><path d="M4 4l-0 0M6 2v30" stroke-width="1.6"/><path d="M6 2l16 7-16 7z" fill="var(--pr)" stroke="none" opacity=".85"/><g transform="translate(46 46)"><circle r="15" fill="var(--sf)" stroke-width="2"/><path d="M0-6l5.7 4.1-2.2 6.8h-7l-2.2-6.8z" fill="currentColor" stroke="none"/><path d="M0-6V-15M5.7-1.9l8.6-2.8M3.5 4.9l5.3 7.3M-3.5 4.9l-5.3 7.3M-5.7-1.9l-8.6-2.8" stroke-width="1.4"/></g><path d="M30 80l50-50" stroke-width="1.2" stroke-dasharray="4 5" opacity=".5"/></svg>',
    20: '<svg viewBox="0 0 120 120" fill="currentColor"><g transform="translate(14 10)"><path d="M10 6h24v9c0 11-5 17-12 19c-7-2-12-8-12-19z"/><path d="M10 9H4c0 8 3 12 7 13M34 9h6c0 8-3 12-7 13" fill="none" stroke="currentColor" stroke-width="2.2"/><rect x="19" y="33" width="6" height="8"/><rect x="12" y="41" width="20" height="6" rx="1.5" fill="var(--pr)"/><path d="M22 12l1.6 3.3 3.6.5-2.6 2.5.6 3.6-3.2-1.7-3.2 1.7.6-3.6-2.6-2.5 3.6-.5z" fill="var(--sf)"/></g><g transform="translate(72 6)" opacity=".85"><path d="M0 0l8 14h6L6 0zM20 0l-8 14H6l8-14z" fill="var(--pr)"/><circle cx="10" cy="22" r="9"/><circle cx="10" cy="22" r="5" fill="var(--sf)" opacity=".6"/></g>' + laurel(8, 70, 5, 1) + '<path d="M60 70l1.6 3.4 3.6.4-2.7 2.5.7 3.6-3.2-1.8-3.2 1.8.7-3.6-2.7-2.5 3.6-.4z" opacity=".6"/></svg>'
  });
  // ---- Ornamen tema Kantor, Sekolah, Natal & Tahun Baru ----
  const heks = (x, y, r) => 'M' + Array.from({ length: 6 }, (_, i) => { const a = Math.PI / 3 * i + Math.PI / 6; return f1(x + r * Math.cos(a)) + ' ' + f1(y + r * Math.sin(a)); }).join('L') + 'Z';
  const ledak = (x, y, r, n, w) => '<g transform="translate(' + x + ' ' + y + ')">' + Array.from({ length: n }, (_, i) => { const a = 2 * Math.PI * i / n; return '<path d="M' + f1(Math.cos(a) * r * .35) + ' ' + f1(Math.sin(a) * r * .35) + 'L' + f1(Math.cos(a) * r) + ' ' + f1(Math.sin(a) * r) + '"/><circle cx="' + f1(Math.cos(a) * (r + 3)) + '" cy="' + f1(Math.sin(a) * (r + 3)) + '" r="' + w + '" fill="currentColor" stroke="none"/>'; }).join('') + '</g>';
  Object.assign(ORN, {
    21: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor"><path d="M4 4h96M4 4v96" stroke-width="2.4"/><path d="M14 14h56M14 14v56" stroke-width="1.2" opacity=".55"/><path d="M24 4v14M4 24h14" stroke-width="2.4"/><rect x="30" y="30" width="10" height="10" fill="currentColor" stroke="none"/><rect x="44" y="30" width="6" height="6" fill="var(--pr)" stroke="none" opacity=".75"/><rect x="30" y="44" width="6" height="6" fill="var(--pr)" stroke="none" opacity=".75"/><g fill="currentColor" stroke="none" opacity=".45"><circle cx="80" cy="12" r="1.6"/><circle cx="88" cy="12" r="1.6"/><circle cx="96" cy="12" r="1.6"/><circle cx="12" cy="80" r="1.6"/><circle cx="12" cy="88" r="1.6"/><circle cx="12" cy="96" r="1.6"/></g></svg>',
    22: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-width="1.6"><path d="' + heks(16, 14, 12) + heks(37, 14, 12) + heks(26.5, 32, 12) + heks(16, 50, 12) + '"/><path d="' + heks(26.5, 32, 7) + '" fill="var(--pr)" stroke="none" opacity=".55"/><path d="' + heks(58, 14, 12) + heks(47.5, 32, 12) + '" opacity=".55"/><path d="' + heks(79, 14, 12) + heks(26.5, 68, 12) + '" opacity=".3"/><path d="' + heks(16, 86, 12) + '" opacity=".18"/></svg>',
    23: '<svg viewBox="0 0 120 120" fill="currentColor"><path d="M4 4h74M4 4v74" stroke="currentColor" stroke-width="1.2" fill="none" opacity=".55"/><g transform="translate(0 8)">' + laurel(12, 14, 7, 1) + '</g><g transform="matrix(0 1 1 0 8 0)">' + laurel(12, 14, 7, 1) + '</g><g transform="translate(48 48)"><path d="M-8 10l-6 18 8-4 4 7 3-17M8 10l6 18-8-4-4 7-3-17" opacity=".85"/><circle r="14" fill="var(--sf)" stroke="currentColor" stroke-width="2"/><circle r="10" fill="none" stroke="currentColor" stroke-width=".8" opacity=".6"/><path d="M0-7l2.1 4.4 4.8.6-3.5 3.3 1 4.8L0 3.7l-4.4 2.4 1-4.8-3.5-3.3 4.8-.6z" fill="var(--pr)"/></g></svg>',
    24: '<svg viewBox="0 0 120 120"><g fill="currentColor"><path d="M6 24L36 12l30 12-30 12z"/><path d="M18 30v10c0 6 36 6 36 0V30l-18 7z" opacity=".85"/></g><path d="M36 24l24 4v14" fill="none" stroke="var(--pr)" stroke-width="1.8"/><path d="M57 42h6l-1 9h-4z" fill="var(--pr)"/><g transform="rotate(-24 36 74)"><rect x="8" y="68" width="56" height="12" rx="6" fill="var(--sf)" stroke="currentColor" stroke-width="1.8"/><ellipse cx="14" cy="74" rx="3" ry="6" fill="currentColor" opacity=".5"/><rect x="33" y="66" width="5" height="16" fill="var(--pr)"/></g><g fill="currentColor" opacity=".55"><path d="M86 10l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"/><path d="M10 98l1.2 3 3 1.2-3 1.2-1.2 3-1.2-3-3-1.2 3-1.2z"/></g></svg>',
    25: '<svg viewBox="0 0 120 120"><g stroke="currentColor" stroke-width="1.6"><rect x="8" y="10" width="46" height="10" rx="2" fill="var(--pr)" fill-opacity=".85"/><rect x="12" y="20" width="42" height="10" rx="2" fill="var(--sf)"/><rect x="5" y="30" width="50" height="10" rx="2" fill="currentColor" fill-opacity=".22"/></g><path d="M18 20v10M46 10v10" stroke="currentColor" stroke-width="1.2" opacity=".6"/><g transform="rotate(40 34 70)"><rect x="8" y="64" width="40" height="9" fill="currentColor"/><path d="M48 64l11 4.5-11 4.5z" fill="var(--sf)" stroke="currentColor" stroke-width="1.4"/><rect x="2" y="64" width="6" height="9" fill="var(--pr)"/></g><g fill="none" stroke="currentColor" stroke-width="1.2" opacity=".6"><ellipse cx="88" cy="22" rx="12" ry="4.5"/><ellipse cx="88" cy="22" rx="12" ry="4.5" transform="rotate(60 88 22)"/><ellipse cx="88" cy="22" rx="12" ry="4.5" transform="rotate(-60 88 22)"/></g><circle cx="88" cy="22" r="2.2" fill="currentColor"/></svg>',
    26: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round"><g stroke-width="1.5"><path d="' + bulu([2, 2], [46, 6], [92, 30], 18, 8) + '"/><path d="' + bulu([2, 2], [6, 46], [30, 92], 18, 8) + '"/></g><g stroke-width="1" opacity=".5"><path d="' + bulu([4, 4], [34, 30], [60, 62], 12, 6) + '"/></g><path d="M44 18v10M24 40v10" stroke-width="1"/><circle cx="44" cy="32" r="5.5" fill="var(--pr)" stroke="none"/><circle cx="24" cy="54" r="4.5" fill="currentColor" stroke="none" opacity=".8"/><path d="M72 64l3 7 7.5.6-5.8 4.8 1.8 7.4L72 80l-6.5 3.8 1.8-7.4-5.8-4.8 7.5-.6z" fill="var(--pr)" stroke="none"/></svg>',
    27: '<svg viewBox="0 0 120 120" fill="none" stroke="currentColor" stroke-linecap="round" stroke-width="1.6">' + ledak(30, 30, 22, 12, 1.4) + '<g stroke="var(--pr)">' + ledak(76, 18, 12, 10, 1) + '</g><g opacity=".6">' + ledak(16, 78, 11, 9, 1) + '</g><path d="M52 118q-4-30 6-52" stroke-dasharray="2 4" opacity=".5"/></svg>'
  });
  const orn = (O, cls) => '<i class="orn ' + (cls || '') + '" aria-hidden="true">' + ORN[O] + '</i>';
  const sudut = O => orn(O, 'tl') + orn(O, 'tr') + orn(O, 'bl') + orn(O, 'br');
  const pemisah = O => '<div class="pemisah" aria-hidden="true"><i class="orn mini">' + ORN[O] + '</i><span></span><i class="orn mini fl">' + ORN[O] + '</i></div>';

  // ---------------- Naskah otomatis (sama dengan backend) ----------------
  /** Teks undangan otomatis sesuai kategori acara & tema. */
  E.naskahUnd = function (kat, tema, agama) {
    const NU = D.naskah.undangan[kat] || D.naskah.undangan.umum, TM = D.naskah.tema[tema] || {};
    const ag = agama === undefined ? E.agamaDari(kat, { tema: tema }) : agama, AG = D.naskah.agama[ag] || {};
    let sapaan = NU.sapaan, penutup = NU.penutup;
    if (AG.ganti) Object.keys(AG.ganti).forEach(k => { sapaan = sapaan.split(k).join(AG.ganti[k]); });
    if (AG.buka && sapaan.indexOf(AG.buka) < 0) sapaan = AG.buka + '\n\n' + sapaan;
    if (TM.penutupTambah) penutup += ' ' + TM.penutupTambah;
    if (AG.tutup && penutup.indexOf(AG.tutup) < 0) penutup += '\n\n' + AG.tutup;
    const kq = (AG.kutipan && AG.kutipan[kat]) || (TM.kutipan && TM.kutipan[kat]) || (NU.kutipan ? [NU.kutipan, NU.kutipanSumber || ''] : null);
    return { judul: NU.judul, sapaan, penutup, acara: NU.acara, kutipan: kq ? kq[0] : '', kutipanSumber: kq ? kq[1] : '' };
  };
  E.naskahKado = kat => D.naskah.kado[kat] || D.naskah.kado.umum;
  E.naskahKal = kat => D.naskah.kalender[kat] || D.naskah.kalender.umum;
  E.hashtag = (tokoh, kat) => { const n = (tokoh || []).map(t => (t.panggilan || String(t.nama || '').split(' ')[0] || '').replace(/[^A-Za-z0-9]/g, '')).filter(Boolean); return n.length ? '#' + n.join('') + ({ pernikahan: 'Menikah', khitanan: 'Khitanan', aqiqah: 'Aqiqah', ultah: 'Birthday', wisuda: 'Graduation', gathering: 'Gathering', rapattahunan: 'AnnualMeeting', gala: 'GalaNight', tahunbaru: 'NewYear' }[kat] || '') : ''; };

  // ---------------- Data contoh ----------------
  const NAMA_CONTOH = { pernikahan: [['Rani Lestari', 'Rani', 'Putri dari Bpk. Ahmad & Ibu Sari'], ['Dimas Pratama', 'Dimas', 'Putra dari Bpk. Budi & Ibu Wati']], khitanan: [['Muhammad Rafi', 'Rafi', 'Putra dari Bpk. Hasan & Ibu Nur']], aqiqah: [['Aisyah Putri', 'Aisyah', 'Putri dari Bpk. Arif & Ibu Dewi']], ultah: [['Kirana Ayu', 'Kirana', 'Ulang tahun ke-7']], syukuran: [['Keluarga Bpk. Hendra', 'Kel. Hendra', 'Syukuran rumah baru']], wisuda: [['Nadia Putri, S.Kom.', 'Nadia', 'Universitas Nusantara']], olahraga: [['Turnamen Futsal Pelajar 2027', 'Futsal Cup', 'Panitia Penyelenggara']], umum: [['Keluarga Besar Wijaya', 'Wijaya', '']],
    pemberkatan: [['Maria Angelina', 'Angel', 'Putri dari Bpk. Yohanes & Ibu Lusi'], ['Stefanus Adi', 'Stefan', 'Putra dari Bpk. Petrus & Ibu Rina']], pertunangan: [['Salsa Amelia', 'Salsa', 'Putri dari Bpk. Rudi & Ibu Tini'], ['Fajar Nugroho', 'Fajar', 'Putra dari Bpk. Agus & Ibu Yati']],
    tujuhbulanan: [['Dimas & Rani', 'Dimas & Rani', 'Menanti buah hati pertama']], tigabulanan: [['I Putu Arya', 'Arya', 'Putra dari I Made Suta & Ni Luh Sari']], tedaksiten: [['Raka Aditya', 'Raka', 'Putra dari Bpk. Bayu & Ibu Laras']],
    baptisan: [['Gabriel Kenzo', 'Kenzo', 'Putra dari Bpk. Markus & Ibu Grace']], komuni: [['Clara Valencia', 'Clara', 'Putri dari Bpk. Antonius & Ibu Theresia']], mepandes: [['Ni Kadek Ayu Lestari', 'Ayu', 'Putri dari I Wayan Darma & Ni Made Sri']],
    melaspas: [['Keluarga I Ketut Wirawan', 'Kel. Wirawan', 'Rumah baru di Denpasar']], natal: [['Jemaat GKI Harapan', 'GKI Harapan', 'Panitia Natal 2026']], halalbihalal: [['Keluarga Besar Bani Salim', 'Bani Salim', 'Idul Fitri 1448 H']],
    bukber: [['Alumni SMA Nusantara 2015', 'Alumni 2015', 'Panitia Bukber']], tahlilan: [['Alm. H. Abdul Rahman', 'Alm. H. Abdul Rahman', 'Wafat 2 Januari 2027']], reuni: [['Alumni SMA Nusantara 2010', 'Reuni 2010', 'Panitia Reuni']],
    perpisahan: [['Kelas XII SMA Nusantara', 'Angkatan 2027', 'Panitia Pelepasan']], peresmian: [['Kopi Senja Nusantara', 'Kopi Senja', 'Cabang Kemang']], seminar: [['Seminar Nasional Pendidikan', 'Semnas 2027', 'Panitia Penyelenggara']],
    gathering: [['PT Maju Bersama', 'Maju Bersama', 'Family Gathering 2027']], rapattahunan: [['PT Nusantara Sejahtera', 'Nusantara Sejahtera', 'Annual Meeting 2027']],
    gala: [['Yayasan Cahaya Bangsa', 'Cahaya Bangsa', 'Malam Apresiasi 2027']], tahunbaru: [['Komunitas Warga Griya Asri', 'Griya Asri', 'Panitia Tahun Baru']] };
  const FORMAL = ['seminar', 'rapattahunan', 'gathering', 'gala', 'peresmian', 'perpisahan', 'wisuda', 'tahunbaru', 'natal', 'reuni', 'olahraga', 'umum'];
  /** Bagian tambahan contoh: dresscode, pengisi acara, narahubung, ketentuan. */
  function contohTambahan(kat) {
    if (FORMAL.indexOf(kat) > -1) return {
      dresscode: { judul: kat === 'gathering' ? 'Kasual & Sporty' : kat === 'tahunbaru' || kat === 'gala' ? 'Formal Glamor' : 'Formal / Batik', warna: kat === 'gathering' ? ['#1E3A8A', '#FFFFFF', '#F59E0B'] : ['#1F2A44', '#8C6A2C', '#FFFFFF'], catatan: kat === 'gathering' ? 'Kaos panitia, celana olahraga, sepatu kets.' : 'Kemeja, batik, atau gaun rapi.', hindari: 'Sandal jepit, kaos oblong' },
      pengisi: [{ peran: 'Pembawa Acara', nama: 'Rizky & Nadia' }, { peran: 'Sambutan', nama: 'Ketua Panitia' }, { peran: 'Hiburan', nama: 'Akustik Senja' }],
      kontak: [{ nama: 'Alfian', peran: 'Panitia', wa: '081234567890' }],
      ketentuan: 'Harap hadir 15 menit sebelum acara dimulai.\nTunjukkan kartu tamu (QR) saat registrasi.\nUndangan berlaku untuk nama yang tercantum.'
    };
    if (['pernikahan', 'pemberkatan', 'pertunangan'].indexOf(kat) > -1) return { laguKami: [{ url: '', judul: 'Lagu pertama kita', cerita: 'Terdengar di radio kafe saat kami pertama bertemu.' }], rute: { umum: 'Turun di Stasiun Melati, lanjut ojek daring ±10 menit.', mobil: 'Masuk dari Jl. Kenanga, gerbang utama di sisi kiri.', motor: 'Bisa lewat gerbang samping Jl. Anggrek.', parkir: 'Basement P1 dan halaman timur, gratis untuk tamu.', tautan: '', label: '' }, turut: 'Keluarga Besar Bpk. Ahmad\nKeluarga Besar Bpk. Budi', tanya: [{ t: 'Boleh membawa anak?', j: 'Tentu, kami menyediakan sudut bermain kecil.' }], dresscode: { judul: 'Nuansa Pastel', warna: ['#E8C1C5', '#C9D6C3', '#D9C8E8', '#F3E3C3'], catatan: 'Kami akan senang bila tamu mengenakan warna lembut.', hindari: 'Putih polos' } };
    return {};
  }
  /** Contoh isi bagian seminar, workshop, dan pembukaan usaha (pratinjau + tombol "Isi contoh" di editor). */
  E.contohAcara = function (kat) {
    if (kat === 'peresmian') return {
      masalah: { judul: 'Pernah merasa begini?', item: 'Susah mencari tempat ngopi yang tenang\nWi-Fi lambat saat harus rapat daring\nParkir selalu penuh', ajakan: 'Kami membangun tempat ini untuk Anda.' },
      manfaat: { judul: 'Yang bisa dinikmati di hari pembukaan', item: 'Mencicipi menu andalan bersama barista\nTur singkat ruang kerja bersama\nKartu anggota untuk 100 tamu pertama' },
      fasilitas: { judul: 'Bingkisan untuk tamu', harga: 'Gratis', item: [{ nama: 'Kopi susu ukuran besar', nilai: '35000' }, { nama: 'Tumbler edisi pembukaan', nilai: '85000' }, { nama: 'Voucher kunjungan berikutnya', nilai: '25000' }] },
      sorotan: { judul: 'Menu andalan', item: [{ nama: 'Senja Latte', ket: 'Espresso, susu segar, dan gula aren.', foto: '' }, { nama: 'Roti Panggang Keju', ket: 'Dipanggang setiap pagi.', foto: '' }] },
      kuota: { judul: 'Kuota terbatas', total: '100', terisi: '64', batas: '', catatan: '', label: 'Pesan tempat lewat WhatsApp', wa: '081234567890' }
    };
    return {
      masalah: { judul: 'Apakah Anda sering mengalami ini?', item: 'Materi pelatihan sulit diterapkan di pekerjaan\nTugas menumpuk karena belum punya alur kerja\nBelum percaya diri memakai alat digital', ajakan: 'Mari cari jalan keluarnya bersama.' },
      manfaat: { judul: 'Yang akan Anda dapatkan', item: 'Alur kerja sederhana yang bisa langsung dipakai\nPraktik langsung didampingi mentor\nTemplate siap pakai dan rekaman sesi' },
      fasilitas: { judul: 'Fasilitas peserta', harga: 'Gratis', item: [{ nama: 'Modul dan template', nilai: '150000' }, { nama: 'Sertifikat', nilai: '50000' }, { nama: 'Makan siang dan kopi', nilai: '75000' }] },
      sorotan: { judul: 'Materi utama', item: [{ nama: 'Memetakan masalah', ket: 'Menemukan bagian yang paling banyak menyita waktu.', foto: '' }, { nama: 'Membangun kebiasaan', ket: 'Menyusun langkah kecil untuk 30 hari.', foto: '' }] },
      kuota: { judul: 'Kuota terbatas', total: '50', terisi: '32', batas: '', catatan: '', label: 'Reservasi lewat WhatsApp', wa: '081234567890' }
    };
  };
  E.contoh = function (lini, kategori, tema, agama) {
    const tgl = new Date(Date.now() + 40 * 864e5).toISOString().slice(0, 10);
    if (lini === 'UNDANGAN') {
      const kat = (D.kategori.UNDANGAN.find(k => k.id === kategori) || D.kategori.UNDANGAN[0]);
      const nama = NAMA_CONTOH[kat.id] || NAMA_CONTOH[kat.tokoh.length === 2 ? 'pernikahan' : 'umum'], nk = E.naskahUnd(kat.id, tema, agama);
      const tokoh = kat.tokoh.map((p, i) => ({ peran: p, nama: (nama[i] || [])[0] || p, panggilan: (nama[i] || [])[1] || '', ortu: (nama[i] || [])[2] || '', foto: '', ig: '' }));
      return {
        judul: nk.judul, sapaan: nk.sapaan, tokoh,
        acara: nk.acara.map((n, i) => ({ nama: n, tanggal: tgl, mulai: i ? '11:00' : '09:00', selesai: i ? 'Selesai' : '11:00', zona: 'WIB', tempat: kat.id === 'olahraga' ? 'GOR Pemuda' : 'Gedung Serbaguna Melati', alamat: 'Jl. Melati No. 10, Jakarta', peta: i ? '' : 'https://maps.google.com' })),
        kutipan: nk.kutipan, kutipanSumber: nk.kutipanSumber,
        cerita: kat.id === 'pernikahan' || kat.id === 'pemberkatan' ? [{ judul: 'Pertama bertemu', tanggal: '2021', isi: 'Kami bertemu di sebuah acara kampus.' }, { judul: 'Lamaran', tanggal: '2026', isi: 'Dengan restu keluarga, kami melangkah bersama.' }] : [],
        galeri: [], sampul: '', hadiah: kat.id === 'olahraga' ? [] : [{ bank: 'BCA', norek: '1234567890', an: tokoh[0].nama }], alamatKado: '',
        musik: '', penutup: nk.penutup, tampilRsvp: true, tampilUcapan: true, tampilHitung: true, hashtag: E.hashtag(tokoh, kat.id), livestream: '', ...contohTambahan(kat.id), ...(['seminar', 'peresmian'].indexOf(kat.id) > -1 ? E.contohAcara(kat.id) : {})
      };
    }
    if (lini === 'KADO') { const nk = E.naskahKado(kategori); return { pengirim: 'Dimas', penerima: 'Rani', judul: nk.judul, pesan: nk.pesan, foto: [], video: '', voice: '', musik: '', voucher: { kode: 'KOPI-7H2Q', ket: 'Voucher kopi favoritmu' }, tautan: { label: '', url: '' }, jadwal: '', kunci: { tanya: '', ada: false }, tampilBalas: true }; }
    const nk = E.naskahKal(kategori);
    return { pengirim: 'Dimas', penerima: 'Rani', judul: nk.judul, sub: nk.sub, loading: 'Menyiapkan kejutan…', foto: '', jumlah: 7, mode: 'harian', mulai: new Date().toISOString().slice(0, 10), hariH: '', musik: '', penutup: '', kategori: kategori };
  };
  /** Isian contoh khusus desain v3.2: kartu ucapan (kata-kata per penerima) dan kalender bulanan. */
  E.contohDesain = function (kode, kategori, d) {
    const f = E.parse(kode); if (!f || !f.br) return d; const U = window.TSDUcapan;
    if (f.kb && window.TSDBulan) return Object.assign({}, d, { judul: 'Kalender ' + 2027, sub: '' }, window.TSDBulan.contoh(kategori, 2027));
    if (f.ku && U) return Object.assign({}, d, U.contoh(f, kategori), { voucher: { kode: '', ket: '' } });
    return d;
  };
  E.contohKalender = function (n, kategori) {
    const h = E.naskahKal(kategori).hadiah;
    return Array.from({ length: n || 7 }, (_, i) => ({ no: i + 1, judul: h[i % h.length][0], kategori: h[i % h.length][1], deskripsi: 'Hadiah spesial hari ke-' + (i + 1), pesan: 'Semoga harimu menyenangkan 💙', media: '', kode: 'V-' + (i + 1) }));
  };

  // ---------------- Thumbnail katalog (ringan, tanpa shadow) ----------------
  /** Ringkas data milik pembeli/klien untuk thumbnail personal: {judul, nama, tgl} atau {untuk}. */
  E.pers = function (lini, d, kat) {
    if (!d) return null;
    if (lini === 'UNDANGAN') {
      const tk = (d.tokoh || []).filter(t => t && (t.nama || t.panggilan));
      const nama = tk.map(t => t.panggilan || String(t.nama).split(' ')[0]).join(' & ');
      if (!nama) return null;
      const a0 = (d.acara || []).find(a => a && a.tanggal) || {};
      return { judul: d.judul || (kat ? E.naskahUnd(kat).judul : ''), nama, tgl: a0.tanggal ? tglPendek(a0.tanggal) : '' };
    }
    return d.penerima ? { untuk: String(d.penerima) } : null;
  };
  /** Thumbnail template. pers (opsional) = data pembeli agar desain tampil dengan nama & tanggalnya sendiri. */
  // Teks contoh di thumbnail untuk tema non-pernikahan (judul, nama, inisial)
  const TH_TEMA = { kantor: ['Annual Meeting 2027', 'Nusantara Group', 'NG'], sekolah: ['Wisuda Angkatan XII', 'SMA Harapan', 'SH'], perayaan: ['Malam Tahun Baru', 'Keluarga Hartono', 'KH'] };
  // ================= SERI ILUSTRASI (v2.3) =================
  // Ilustrasi SVG orisinal buatan sendiri. Warna lewat kelas: c1–c5 = varian.i, cp = primer, ca = aksen,
  // cw = putih, cb = latar, ci = tinta. Kelas g* = garis (stroke) dengan warna yang sama.
  const IL = (function () {
    const n = v => Math.round(v * 10) / 10;
    const tr = (x, y, a, s) => ' transform="translate(' + n(x) + ' ' + n(y) + ')' + (a ? ' rotate(' + n(a) + ')' : '') + (s ? ' scale(' + s + ')' : '') + '"';
    const daun = (x, y, p, a, k) => '<path class="' + k + '"' + tr(x, y, a) + ' d="M0 0Q' + n(p * .5) + ' ' + n(-p * .4) + ' ' + n(p) + ' 0Q' + n(p * .5) + ' ' + n(p * .4) + ' 0 0Z"/>';
    const mawar = (x, y, r) => '<g' + tr(x, y) + '><circle class="c1" r="' + n(r) + '"/><circle class="c3" cx="' + n(-r * .28) + '" cy="' + n(-r * .3) + '" r="' + n(r * .42) + '" opacity=".75"/>' +
      '<path class="g2" stroke-width="' + n(Math.max(1.2, r * .13)) + '" d="M' + n(-r * .55) + ' ' + n(r * .1) + 'a' + n(r * .55) + ' ' + n(r * .55) + ' 0 1 0 ' + n(r * .6) + ' ' + n(-r * .55) + 'a' + n(r * .3) + ' ' + n(r * .3) + ' 0 1 0 ' + n(-r * .2) + ' ' + n(r * .45) + '"/></g>';
    const peoni = (x, y, r) => { let s = '<g' + tr(x, y) + '>'; for (let i = 0; i < 6; i++) s += '<ellipse class="' + (i % 2 ? 'c2' : 'c1') + '" rx="' + n(r * .58) + '" ry="' + n(r * .4) + '" transform="rotate(' + i * 60 + ') translate(' + n(r * .46) + ' 0)"/>'; return s + '<circle class="c3" r="' + n(r * .36) + '"/><circle class="ca" r="' + n(r * .13) + '"/></g>'; };
    const kuncup = (x, y, r, k) => '<circle class="' + (k || 'c3') + '" cx="' + n(x) + '" cy="' + n(y) + '" r="' + n(r) + '"/>';
    const hati = (x, y, s, k) => '<path class="' + k + '"' + tr(x, y, 0, s) + ' d="M0 6C-9-3-9-11-4-12-1-13 0-10 0-8 0-10 1-13 4-12 9-11 9-3 0 6Z"/>';
    const bintang = (x, y, r, k) => { let d = ''; for (let i = 0; i < 10; i++) { const a = Math.PI / 5 * i - Math.PI / 2, q = i % 2 ? r * .45 : r; d += (i ? 'L' : 'M') + n(x + q * Math.cos(a)) + ' ' + n(y + q * Math.sin(a)); } return '<path class="' + k + '" d="' + d + 'Z"/>'; };
    const kawung = (x, y, r, k1, k2) => '<g' + tr(x, y) + '>' + [0, 90, 180, 270].map(a => '<ellipse class="' + k1 + '" rx="' + n(r * .55) + '" ry="' + n(r * .3) + '" transform="rotate(' + (a + 45) + ') translate(' + n(r * .55) + ' 0)"/>').join('') + '<circle class="' + k2 + '" r="' + n(r * .16) + '"/></g>';
    const balon = (x, y, r, k, tali) => '<g' + tr(x, y) + '><g class="il-goyang">' + (tali ? '<path class="gi" stroke-width="1.2" opacity=".45" d="M0 ' + n(r * 1.18) + 'q' + n(-r * .3) + ' ' + n(r * .6) + ' 0 ' + n(r * 1.2) + 't0 ' + n(r * 1.1) + '"/>' : '') +
      '<ellipse class="' + k + '" rx="' + n(r) + '" ry="' + n(r * 1.18) + '"/><path class="' + k + '" d="M' + n(-r * .14) + ' ' + n(r * 1.14) + 'h' + n(r * .28) + 'l' + n(-r * .14) + ' ' + n(r * .14) + 'z"/><ellipse class="cw" cx="' + n(-r * .38) + '" cy="' + n(-r * .45) + '" rx="' + n(r * .16) + '" ry="' + n(r * .28) + '" opacity=".55" transform="rotate(25 ' + n(-r * .38) + ' ' + n(-r * .45) + ')"/></g></g>';
    const awan = (x, y, s) => '<g' + tr(x, y, 0, s) + ' opacity=".9"><ellipse class="cw" rx="26" ry="11"/><ellipse class="cw" cx="-14" cy="-6" rx="13" ry="10"/><ellipse class="cw" cx="9" cy="-10" rx="15" ry="12"/></g>';
    const ikan = (x, y, s, k, balik) => '<g' + tr(x, y, 0, s) + (balik ? '><g transform="scale(-1 1)">' : '><g>') + '<ellipse class="' + k + '" rx="14" ry="8"/><path class="' + k + '" d="M12 0l10-8v16z"/><circle class="ci" cx="-7" cy="-2" r="1.6"/></g></g>';
    /** Bulan sabit: lingkaran (cx,cy,r) dikurangi lingkaran (bx,by,r2) — path, tanpa mask. */
    const sabit = (cx, cy, r, bx, by, r2, k) => {
      const dx = bx - cx, dy = by - cy, d = Math.hypot(dx, dy), a = (r * r - r2 * r2 + d * d) / (2 * d), h = Math.sqrt(Math.max(0, r * r - a * a));
      const mx = cx + a * dx / d, my = cy + a * dy / d, p1 = [mx + h * dy / d, my - h * dx / d], p2 = [mx - h * dy / d, my + h * dx / d];
      return '<path class="' + k + '" d="M' + n(p1[0]) + ' ' + n(p1[1]) + 'A' + r + ' ' + r + ' 0 1 0 ' + n(p2[0]) + ' ' + n(p2[1]) + 'A' + r2 + ' ' + r2 + ' 0 0 1 ' + n(p1[0]) + ' ' + n(p1[1]) + 'Z"/>';
    };
    const melati = (x, y, r) => '<g' + tr(x, y) + '>' + [0, 72, 144, 216, 288].map(a => '<ellipse class="cw" rx="' + n(r * .5) + '" ry="' + n(r * .28) + '" transform="rotate(' + a + ') translate(' + n(r * .45) + ' 0)"/>').join('') + '<circle class="c1" r="' + n(r * .2) + '"/></g>';

    const S = {};
    // 1. Taman Cat Air — lengkung bunga; slot foto di tengah lengkung
    S.taman = { h: 290, slot: [200, 178, 74], svg: function () {
      let s = '<ellipse class="c3" cx="200" cy="178" rx="96" ry="104" opacity=".35"/>';
      const N = 16;
      for (let t = 0; t <= N; t++) {
        const a = Math.PI * (1 - t / N), x = 200 + 150 * Math.cos(a), y = 286 - 196 * Math.sin(a), tg = -Math.atan2(196 * Math.cos(a), -150 * Math.sin(a)) * 180 / Math.PI;
        s += daun(x, y, 30, tg + 205, t % 2 ? 'c4' : 'c5') + daun(x, y, 26, tg - 25, t % 2 ? 'c5' : 'c4');
      }
      for (let t = 0; t <= N; t++) {
        const a = Math.PI * (1 - t / N), x = 200 + 150 * Math.cos(a), y = 286 - 196 * Math.sin(a);
        if (t % 4 === 0) s += peoni(x, y, t === 8 ? 24 : 18); else if (t % 2 === 0) s += mawar(x, y, t === 6 || t === 10 ? 16 : 13); else s += kuncup(x + 6, y - 4, 4.5) + kuncup(x - 5, y + 5, 3, 'c2');
      }
      s += daun(40, 286, 46, 200, 'c5') + daun(40, 286, 40, 245, 'c4') + peoni(50, 270, 22) + mawar(78, 284, 15) + daun(360, 286, 46, -20, 'c5') + daun(360, 286, 40, -65, 'c4') + peoni(350, 270, 22) + mawar(322, 284, 15);
      return s;
    } };
    // 2. Kartun Pasangan — gapura bunga + pasangan (tanpa slot; foto tampil di atas ilustrasi)
    S.pasangan = { h: 290, slot: null, svg: function () {
      let s = '<ellipse class="ca" cx="200" cy="282" rx="170" ry="12" opacity=".45"/>';
      s += '<rect class="c5" x="74" y="128" width="12" height="154" rx="6" opacity=".55"/><rect class="c5" x="314" y="128" width="12" height="154" rx="6" opacity=".55"/>';
      for (let t = 0; t <= 14; t++) { const a = Math.PI * (1 - t / 14), x = 200 + 120 * Math.cos(a), y = 134 - 104 * Math.sin(a); s += daun(x, y, 22, t * 13 + 160, t % 2 ? 'c5' : 'c4') + (t % 3 === 0 ? mawar(x, y, 11) : kuncup(x, y, 5, 'c4')); }
      // pengantin pria
      s += '<g class="il-goyang-pelan"><rect class="c2" x="148" y="226" width="12" height="54" rx="4"/><rect class="c2" x="164" y="226" width="12" height="54" rx="4"/><rect class="ci" x="145" y="274" width="16" height="7" rx="3"/><rect class="ci" x="163" y="274" width="16" height="7" rx="3"/>' +
        '<path class="c2" d="M140 170q22-12 44 0l4 62h-52z"/><path class="cw" d="M155 166h14l-7 26z"/><path class="cp" d="M160 172h4l1 16-3 4-3-4z"/><path class="c2" d="M140 172q-10 24-6 50l9-2q-2-22 4-40z"/><path class="c2" d="M184 172q14 18 16 34l-9 3q-4-14-12-26z"/>' +
        '<circle class="c3" cx="162" cy="144" r="18"/><path class="ci" d="M144 142q0-22 19-22 18 0 18 20-6-10-19-10-12 0-18 12z"/><circle class="ci" cx="156" cy="146" r="1.8"/><circle class="ci" cx="168" cy="146" r="1.8"/><path class="gi" stroke-width="1.6" d="M157 153q5 4 10 0"/><circle class="c4" cx="152" cy="151" r="3" opacity=".5"/><circle class="c4" cx="172" cy="151" r="3" opacity=".5"/></g>';
      // pengantin wanita
      s += '<g class="il-goyang-pelan"><path class="cw" opacity=".75" d="M226 128q30-6 34 30l10 118h-34z"/><path class="c1 gs" d="M222 176h30l30 104h-90z"/><path class="c1 gs" d="M224 158q13-8 26 0l2 20h-30z"/><path class="c1 gs" d="M224 162q-12 18-4 38l7-2q-5-16 3-30z"/>' +
        '<circle class="c3" cx="237" cy="142" r="17"/><path class="ci" d="M219 146q-4-26 18-26 20 0 18 26-2-14-18-14-15 0-18 14z"/><circle class="ci" cx="252" cy="126" r="7"/><circle class="ci" cx="231" cy="144" r="1.8"/><circle class="ci" cx="243" cy="144" r="1.8"/><path class="gi" stroke-width="1.6" d="M233 151q4 3 8 0"/><circle class="c4" cx="226" cy="149" r="3" opacity=".5"/><circle class="c4" cx="248" cy="149" r="3" opacity=".5"/>' +
        '<g' + tr(214, 200) + '>' + daun(0, 0, 14, 130, 'c5') + daun(0, 0, 14, 60, 'c5') + kuncup(-4, -3, 5.5, 'c4') + kuncup(5, -4, 5, 'cp') + kuncup(0, 3, 4.5, 'c4') + '</g></g>';
      s += hati(118, 72, 1.1, 'c4') + hati(290, 58, .9, 'cp') + hati(330, 112, .7, 'c4') + hati(70, 118, .7, 'cp') + hati(202, 92, 1.4, 'c4 il-detak');
      return s;
    } };
    // 3. Tropis Senja — matahari = slot foto
    S.tropis = { h: 270, slot: [200, 124, 62], svg: function () {
      let s = '<circle class="c2" cx="200" cy="124" r="96" opacity=".5"/><circle class="c1" cx="200" cy="124" r="62"/>';
      s += '<path class="gi" stroke-width="1.8" opacity=".4" d="M276 52l7 5 7-5M300 70l5 4 5-4M96 46l6 4 6-4"/>';
      s += '<path class="c5" d="M0 196q50-14 100 0t100 0 100 0 100 0V270H0z" opacity=".9"/><path class="c5" d="M0 222q50-12 100 0t100 0 100 0 100 0V270H0z"/><path class="gw" stroke-width="2" opacity=".55" d="M30 210h40M150 236h50M260 212h46M320 246h40"/>';
      // pohon kelapa kiri
      s += '<path class="g4" stroke-width="9" d="M54 270q8-90 40-170"/><g' + tr(94, 100) + '><g class="il-goyang">' + [200, 235, 270, 305, 340, 15].map((a, i) => daun(0, 0, i % 2 ? 66 : 74, a, i % 2 ? 'c3' : 'c4')).join('') + '<circle class="ci" cx="-4" cy="6" r="5" opacity=".5"/><circle class="ci" cx="6" cy="8" r="5" opacity=".5"/></g></g>';
      // monstera kanan
      s += '<g' + tr(352, 270) + '><path class="c3" d="M0 0C-70-20-90-110-30-150 20-130 34-60 0 0Z"/><path class="gw" stroke-width="2" opacity=".6" d="M0 0Q-30-70-30-150M-12-40l-26-8M-20-80l-34-4M-26-115l-28 6"/>' +
        '<path class="c4" d="M8 0C40-50 90-70 60-130 10-120-10-60 8 0Z"/><path class="gw" stroke-width="2" opacity=".6" d="M8 0Q30-70 60-130M18-40l24-14M30-80l26-20"/></g>';
      s += daun(0, 262, 60, -40, 'c3') + daun(4, 270, 54, -10, 'c4');
      return s;
    } };
    // 4. Batik Pastel — cincin gunungan = slot foto
    S.batik = { h: 280, slot: [200, 138, 58], svg: function () {
      let s = '<rect class="c2" x="0" y="232" width="400" height="48"/>';
      for (let x = 20; x < 400; x += 40) s += kawung(x, 256, 18, 'c1', 'c3');
      s += '<rect class="c3" x="0" y="232" width="400" height="3"/><rect class="c3" x="0" y="277" width="400" height="3"/>';
      s += '<path class="c3" d="M200 18C262 70 286 150 270 230H130C114 150 138 70 200 18Z"/><path class="c2" d="M200 40C250 86 266 156 254 222H146C134 156 150 86 200 40Z"/>';
      for (let i = 0; i < 6; i++) s += daun(200, 214 - i * 26, 30 - i * 2, 200 + i * 4, 'c1') + daun(200, 214 - i * 26, 30 - i * 2, -20 - i * 4, 'c1');
      s += '<circle class="c3" cx="200" cy="138" r="66"/><circle class="c2" cx="200" cy="138" r="60"/><circle class="g1" stroke-width="2" cx="200" cy="138" r="52" stroke-dasharray="3 5"/>';
      [58, 102, 298, 342].forEach((x, k) => { const pj = [120, 78, 96, 132][k]; s += '<path class="g5" stroke-width="1.5" d="M' + x + ' 0v' + pj + '"/>'; for (let y = 12; y < pj; y += 14) s += '<circle class="cw" cx="' + x + '" cy="' + y + '" r="4.2"/>'; s += '<g class="il-goyang">' + melati(x, pj + 6, 13) + '</g>'; });
      s += daun(30, 232, 40, -50, 'c5') + daun(370, 232, 40, 230, 'c5') + daun(118, 232, 34, -70, 'c5') + daun(282, 232, 34, 250, 'c5');
      return s;
    } };
    // 5. Lentera Malam — bulan = slot foto
    S.lentera = { h: 280, slot: [200, 104, 56], svg: function () {
      let s = '';
      [[34, 30], [80, 120], [130, 44], [276, 30], [330, 92], [372, 40], [52, 186], [356, 170], [250, 56], [160, 150]].forEach((p, i) => { s += bintang(p[0], p[1], i % 3 ? 3.2 : 5, 'c4 il-kelip'); });
      s += '<circle class="c2" cx="200" cy="104" r="78" opacity=".18"/>' + sabit(200, 104, 56, 226, 88, 50, 'c1');
      [[70, 54], [118, 86], [282, 70], [330, 46]].forEach(p => { s += '<path class="g1" stroke-width="1.4" d="M' + p[0] + ' 0v' + p[1] + '"/><g' + tr(p[0], p[1]) + '><g class="il-goyang"><circle class="c2" cy="22" r="22" opacity=".28"/><path class="c2" d="M-7 0h14l3 6h-20z"/><path class="c1" d="M-11 6h22l4 16-4 16h-22l-4-16z"/><path class="cb" opacity=".35" d="M-4 10h8v24h-8z"/><path class="c2" d="M-7 38h14l-3 6h-8z"/></g></g>'; });
      s += '<path class="c5" d="M0 252q100-30 200-6t200-10V280H0z"/>';
      s += '<g class="c3"><rect x="120" y="198" width="160" height="60"/><path d="M150 200q50-80 100 0z"/><rect x="196" y="140" width="8" height="14"/><circle cx="200" cy="134" r="5"/><rect x="96" y="160" width="14" height="98"/><path d="M92 162h22l-11-24z"/><rect x="290" y="160" width="14" height="98"/><path d="M286 162h22l-11-24z"/></g>';
      s += '<g class="cb" opacity=".35"><path d="M188 258v-26q12-14 24 0v26z"/><path d="M140 230q8-10 16 0v14h-16zM244 230q8-10 16 0v14h-16z"/></g><path class="c5" d="M0 268q120-16 220-4t180-6V280H0z" opacity=".9"/>';
      return s;
    } };
    // 6. Desa Hijau — matahari = slot foto
    S.sawah = { h: 270, slot: [200, 92, 48], svg: function () {
      let s = '<path class="c3" d="M-10 196L96 76l70 70 54-56 100 106z" opacity=".75"/><path class="c3" d="M150 196l140-124 120 124z" opacity=".55"/>';
      for (let i = 0; i < 12; i++) { const a = Math.PI * 2 / 12 * i; s += '<path class="g4" stroke-width="3" d="M' + n(200 + 58 * Math.cos(a)) + ' ' + n(92 + 58 * Math.sin(a)) + 'L' + n(200 + 70 * Math.cos(a)) + ' ' + n(92 + 70 * Math.sin(a)) + '"/>'; }
      s += '<circle class="c4" cx="200" cy="92" r="48"/>' + awan(70, 50, 1) + awan(330, 64, .85) + awan(268, 30, .6);
      const pita = [[176, 'c2'], [198, 'c1'], [222, 'c2'], [248, 'c1']];
      pita.forEach((p, i) => { s += '<path class="' + p[1] + '" d="M0 ' + p[0] + 'q100 ' + (i % 2 ? -14 : 12) + ' 200 0t200 0V270H0z"/>'; });
      for (let x = 14; x < 400; x += 26) s += '<path class="g2" stroke-width="2" d="M' + x + ' 262v-12m4 12l3-10m-8 10l-3-10"/>';
      s += '<g' + tr(316, 170) + '><rect class="cw" x="-22" y="0" width="44" height="26"/><path class="c5" d="M-36 2l16-22h40l16 22z"/><path class="c5" d="M-14-20l14-12 14 12z"/><rect class="c5" x="-6" y="10" width="12" height="16"/></g>';
      s += '<g' + tr(70, 168) + '><rect class="c5" x="-3" y="0" width="6" height="20"/><circle class="c2" cy="-6" r="16"/></g><g' + tr(104, 176) + '><rect class="c5" x="-2.5" y="0" width="5" height="16"/><circle class="c2" cy="-4" r="12"/></g>';
      return s;
    } };
    // 7. Pesta Balon — balon besar = slot foto
    S.balon = { h: 290, slot: [200, 116, 62], svg: function () {
      let s = '<path class="gi" stroke-width="1.4" opacity=".4" d="M0 18q200 70 400 0"/>';
      for (let i = 0; i < 13; i++) { const x = 12 + i * 31, y = 18 + 70 * (1 - Math.pow((x - 200) / 200, 2)) * .5; s += '<path class="c' + (i % 5 + 1) + '" d="M' + n(x - 11) + ' ' + n(y - 2) + 'h22l-11 22z"/>'; }
      s += balon(92, 128, 30, 'c1', 1) + balon(128, 82, 26, 'c2', 1) + balon(306, 92, 28, 'c4', 1) + balon(334, 146, 24, 'c5', 1);
      s += '<path class="gi" stroke-width="1.2" opacity=".45" d="M200 190q-14 30 0 58"/><g class="il-goyang-pelan"><ellipse class="c3" cx="200" cy="116" rx="62" ry="73"/><path class="c3" d="M192 188h16l-8 9z"/></g>';
      s += '<g' + tr(200, 250) + '><rect class="ca" x="-58" y="0" width="116" height="34" rx="6"/><rect class="cp" x="-44" y="-26" width="88" height="30" rx="6"/><path class="cw" d="M-44-22h88v8q-7 8-14 0-8 8-15 0-7 8-15 0-7 8-15 0-7 8-15 0-7 8-14 0z"/>' +
        [-24, 0, 24].map(x => '<rect class="c' + (x ? 2 : 1) + '" x="' + (x - 3) + '" y="-44" width="6" height="18" rx="2"/><ellipse class="c2 il-api" cx="' + x + '" cy="-50" rx="4" ry="7"/>').join('') + '</g>';
      [[40, 210, 'c1', 20], [70, 250, 'c3', -30], [340, 220, 'c2', 40], [360, 260, 'c4', 10], [150, 40, 'c5', 30], [260, 54, 'c1', -20], [26, 80, 'c4', 50], [380, 70, 'c3', -40]].forEach(p => { s += '<rect class="' + p[2] + '" x="-5" y="-2" width="10" height="4" rx="1.5"' + tr(p[0], p[1], p[3]) + '/>'; });
      return s;
    } };
    // 8. Dunia Laut — gelembung besar = slot foto
    S.laut = { h: 290, slot: [200, 110, 58], svg: function () {
      let s = '<path class="c1" opacity=".22" d="M60 0l40 290h-40zM180 0l30 290h-50zM300 0l50 290h-40z"/>';
      s += '<circle class="c1" cx="200" cy="110" r="58" opacity=".3"/><circle class="gw" stroke-width="4" cx="200" cy="110" r="58"/><path class="gw" stroke-width="4" d="M168 82q10-14 26-16"/>';
      s += '<path class="ca" d="M0 262q100-20 200 0t200-4V290H0z"/>';
      [[40, 290], [70, 290], [330, 290], [356, 290]].forEach((p, i) => { s += '<path class="g5 il-goyang" stroke-width="6" d="M' + p[0] + ' ' + p[1] + 'q-14-24 0-44t0-44' + (i % 2 ? '' : 't0-30') + '"/>'; });
      s += '<g' + tr(300, 276) + '><path class="g4" stroke-width="7" d="M0 0v-46M0-24l-18-18M0-30l16-20M-18-42l-6-12M16-50l8-10"/></g><g' + tr(120, 280) + '><path class="g4" stroke-width="6" d="M0 0v-34M0-18l-14-14M0-22l12-14"/></g>';
      s += '<g' + tr(118, 196) + '><g class="il-goyang-pelan"><path class="c2" d="M-62 0C-62-34-20-46 18-40 44-36 62-18 66 0 44 22-30 26-62 0Z"/><path class="c2" d="M60-6l24-22 4 16-10 10 12 8-6 12z"/><path class="cw" opacity=".55" d="M-56 6Q0 30 56 8 30 24-18 22-42 20-56 6Z"/><circle class="ci" cx="-36" cy="-12" r="3.2"/><path class="gi" stroke-width="1.8" d="M-48-2q6 5 12 2"/><path class="g1" stroke-width="3" d="M-10-42q-6-18 4-24M-10-42q8-16 18-14"/></g></g>';
      s += ikan(300, 196, 1.2, 'c3', true) + ikan(334, 152, .9, 'c4', true) + ikan(270, 236, .8, 'c3', true) + ikan(56, 110, .8, 'c4');
      [[96, 60, 6], [110, 40, 4], [300, 70, 7], [318, 44, 4], [250, 30, 3], [150, 150, 4], [44, 160, 5]].forEach(p => { s += '<circle class="gw il-naik" stroke-width="1.6" cx="' + p[0] + '" cy="' + p[1] + '" r="' + p[2] + '"/>'; });
      return s;
    } };

    // Pemisah antarbagian (viewBox 0 0 160 28)
    const PM = {
      taman: () => '<path class="g4" stroke-width="1.4" d="M8 14h46M106 14h46"/>' + daun(80, 14, 24, 200, 'c5') + daun(80, 14, 24, -20, 'c4') + mawar(80, 14, 9) + kuncup(60, 14, 3) + kuncup(100, 14, 3),
      pasangan: () => '<path class="g4" stroke-width="1.4" d="M10 14h50M100 14h50"/>' + hati(80, 15, 1.1, 'c4') + hati(64, 15, .55, 'cp') + hati(96, 15, .55, 'cp'),
      tropis: () => '<path class="g5" stroke-width="1.4" d="M10 14h48M102 14h48"/>' + daun(80, 18, 26, 225, 'c3') + daun(80, 18, 26, -45, 'c4') + '<circle class="c1" cx="80" cy="18" r="4"/>',
      batik: () => kawung(52, 14, 13, 'c1', 'c3') + kawung(80, 14, 13, 'c3', 'c1') + kawung(108, 14, 13, 'c1', 'c3') + '<path class="g3" stroke-width="1.2" d="M6 14h28M126 14h28"/>',
      lentera: () => '<path class="g1" stroke-width="1.2" d="M10 14h50M100 14h50"/>' + sabit(80, 14, 9, 84, 11, 8, 'c1') + bintang(62, 14, 3, 'c4') + bintang(98, 14, 3, 'c4'),
      sawah: () => '<path class="g2" stroke-width="1.4" d="M10 22h140"/><path class="g2" stroke-width="2" d="M70 22q2-10 10-16M90 22q-2-10-10-16M80 22V4"/>' + daun(80, 8, 9, -70, 'c1') + daun(75, 12, 8, -130, 'c1') + daun(85, 12, 8, -50, 'c1'),
      balon: () => '<path class="gi" stroke-width="1" opacity=".4" d="M10 22h140"/>' + balon(64, 12, 7, 'c1') + balon(80, 9, 8, 'c3') + balon(96, 12, 7, 'c4'),
      laut: () => '<path class="g1" stroke-width="2" d="M6 16q10-8 20 0t20 0 20 0M94 16q10-8 20 0t20 0 20 0"/>' + ikan(80, 15, .6, 'c3')
    };
    // Pola latar (mask satu warna, 48×48)
    const POLA = {
      taman: '<circle cx="12" cy="12" r="3"/><circle cx="36" cy="36" r="2"/><path d="M36 8q4 4 0 8-4-4 0-8z"/>',
      pasangan: '<path d="M12 16c-5-5-5-9-2-10 2 0 2 2 2 3 0-1 0-3 2-3 3 1 3 5-2 10z"/><circle cx="36" cy="36" r="2"/>',
      tropis: '<path d="M8 30q10-14 22-6-10 10-22 6z"/><circle cx="38" cy="10" r="2"/>',
      batik: '<ellipse cx="24" cy="18" rx="4" ry="7"/><ellipse cx="24" cy="30" rx="4" ry="7"/><ellipse cx="18" cy="24" rx="7" ry="4"/><ellipse cx="30" cy="24" rx="7" ry="4"/>',
      lentera: '<path d="M12 6l1.5 4.5L18 12l-4.5 1.5L12 18l-1.5-4.5L6 12l4.5-1.5z"/><circle cx="36" cy="34" r="1.6"/>',
      sawah: '<circle cx="10" cy="10" r="1.6"/><circle cx="34" cy="22" r="1.6"/><circle cx="18" cy="38" r="1.6"/>',
      balon: '<rect x="8" y="10" width="8" height="3" rx="1" transform="rotate(30 12 11)"/><circle cx="36" cy="34" r="2.4"/><rect x="30" y="8" width="7" height="3" rx="1" transform="rotate(-40 33 9)"/>',
      laut: '<circle cx="12" cy="14" r="4" fill="none" stroke="#000" stroke-width="1.5"/><circle cx="34" cy="34" r="2.5" fill="none" stroke="#000" stroke-width="1.5"/>'
    };
    const polaUrl = k => 'url("data:image/svg+xml,' + encodeURIComponent('<svg xmlns="http://www.w3.org/2000/svg" width="48" height="48" viewBox="0 0 48 48">' + (POLA[k] || POLA.taman) + '</svg>') + '")';
    const scene = k => { const d = S[k] || S.taman; return '<svg class="ilu-svg il-scene-svg" viewBox="0 0 400 ' + d.h + '" preserveAspectRatio="xMidYMax meet" aria-hidden="true">' + d.svg() + '</svg>'; };
    const slotGaya = k => { const d = S[k] || S.taman, sl = d.slot; return sl ? '--fx:' + n(sl[0] / 4) + '%;--fy:' + n(sl[1] / d.h * 100) + '%;--fs:' + n(sl[2] / 2) + '%' : ''; };
    return { scene, slot: k => (S[k] || S.taman).slot, slotGaya, pm: k => '<svg class="ilu-svg" viewBox="0 0 160 28" aria-hidden="true">' + (PM[k] || PM.taman)() + '</svg>', pola: polaUrl, ada: k => !!S[k] };
  })();
  E.IL = IL;

  E.thumb = function (kode, pers) {
    const f = E.parse(kode); if (!f) return '';
    const c = E.palet(f), font = E.fontOf(f), st = E.vars(c, font), P = pers || {};
    const DF = !P.nama && TH_TEMA[f.tema] && !f.sig && !f.kon ? TH_TEMA[f.tema] : null;
    const tNama = P.nama ? esc(P.nama) : DF ? DF[1] : 'Rani &amp; Dimas', tTgl = P.nama ? esc(P.tgl || '') : '14 · 02 · 2027', tJudul = P.nama ? esc(P.judul || 'Undangan') : DF ? DF[0] : 'The Wedding of';
    const tInisial = P.nama ? esc(inisial(P.nama.replace(/&/g, ' '))) : DF ? DF[2] : 'R&amp;D';
    if (MW.untuk(f)) {
      const kn = (f.sg || f.kn).cocok[0], nk = NAMA_CONTOH[kn], bukan = !P.nama && kn !== 'pernikahan' && nk;
      return '<div class="th th-und th-mewah' + (gelap(c) ? ' th-gelap' : '') + '" style="' + st + '">' + MW.thumb(f, c, bukan ? Object.assign({ nama: nk[0][1] || nk[0][0] }, P) : P, bukan ? esc(E.naskahUnd(kn).judul) : tJudul, bukan ? esc(nk[0][1] || nk[0][0]) : tNama, tTgl) + '</div>';
    }
    if (f.sig) {
      return '<div class="th th-und th-sig th-sg' + f.S + ' th-c' + f.cover + ' th-tm-' + f.tema + (gelap(c) ? ' th-gelap' : '') + '" style="' + st + '"><i class="th-sg-latar th-pb-' + f.pembuka + '"></i>' + orn(f.O, 'tl') + orn(f.O, 'br') +
        '<span class="th-pita">✦ Signature</span><div class="th-isi"><svg class="th-lambang" viewBox="0 0 80 44">' + LAMBANG[{ mekar: 'bunga', daun: 'bunga', lentera: 'kubah', balon: 'balon', rasi: 'bintang', salju: 'bintang', neon: 'bintang', film: 'bintang' }[f.pembuka] || 'mahkota'] + '</svg><small>' + esc(f.sg.nama) + '</small><b>' + tNama + '</b><em>' + tTgl + '</em></div></div>';
    }
    if (f.ilu) {
      return '<div class="th th-und th-ilu th-il-' + f.kn.kunci + (gelap(c) ? ' th-gelap' : '') + '" style="' + st + '"><i class="th-il-pola" style="--pola:' + IL.pola(f.kn.kunci) + '"></i><span class="th-pita">🎨 Ilustrasi</span>' + IL.scene(f.kn.kunci) +
        '<div class="th-isi"><small>' + tJudul + '</small><b>' + tNama + '</b><em>' + tTgl + '</em></div></div>';
    }
    if (f.pus) {
      const kn = f.kn.cocok[0], nk = NAMA_CONTOH[kn], bukan = !P.nama && kn !== 'pernikahan' && nk;
      return '<div class="th th-und th-pus th-pk-' + f.kn.gaya + '" style="' + st + ';--pk-d:' + f.pal.n[0] + '">' + PK.thumb(f, c, bukan ? esc(E.naskahUnd(kn).judul) : tJudul, bukan ? esc(nk[0][1] || nk[0][0]) : tNama, tTgl) + '</div>';
    }
    if (f.s28) {
      const kn = f.kn.cocok[0], nk = NAMA_CONTOH[kn], bukan = !P.nama && kn !== 'pernikahan' && nk;
      return '<div class="th th-und th-s28 th-' + (f.aca ? 'aca aca-' : f.pet ? 'pet pet-' : 'pop pop-') + f.kn.kunci + (gelap(c) ? ' th-gelap' : '') + '" style="' + st + PG.vars(f) + '">' + PG.thumb(f, c, P, bukan ? esc(E.naskahUnd(kn).judul) : tJudul, bukan ? esc(nk[0][1] || nk[0][0]) : tNama, tTgl) + '</div>';
    }
    if (f.br) {
      const isi = f.sx.kunci !== 'majalah' || !P.untuk ? '<img class="th-mw" src="assets/kartu/' + kode + '.webp" onerror="Engine.kartuHidup(this,\'' + kode + '\')" alt="" loading="lazy" decoding="async">' : E.gambarBr(f, { penerima: P.untuk });
      return '<div class="th th-br th-br-' + (f.ku ? 'ku' : f.kb ? 'kb' : 'main') + (gelap(c) ? ' th-gelap' : '') + '" style="' + st + spVars(f) + '"><div class="th-br-g">' + isi + '</div>' + (f.ku || f.kb ? '' : '<div class="th-br-n"><small>🎮 Bisa dimainkan</small><b>' + esc(f.sx.nama) + '</b></div>') + (P.untuk && f.ku ? '<span class="th-untuk">Untuk ' + esc(P.untuk) + '</span>' : '') + '</div>';
    }
    if (f.sp) return '<div class="th th-sp th-sp-' + f.sx.kunci + (gelap(c) ? ' th-gelap' : '') + '" style="' + st + spVars(f) + '"><span class="th-pita">🎮 Bisa dimainkan</span>' + (window.TSDMain ? window.TSDMain.thumb(f.lini, f.sx.kunci, f.pal.n, c) : '') + '<div class="th-isi"><small>' + (P.untuk ? 'Untuk ' + esc(P.untuk) : f.lini === 'KADO' ? 'Kado untukmu' : 'Kalender Kejutan') + '</small><b>' + esc(f.sx.nama) + '</b></div></div>';
    if (f.luk) {
      const kn = f.kn.cocok[0], nk = NAMA_CONTOH[kn], bukan = !P.nama && kn !== 'pernikahan' && nk;
      return '<div class="th th-und th-luk' + (gelap(c) ? ' th-gelap' : '') + '" style="' + st + '">' + LK.thumb(f, c, P, bukan ? esc(E.naskahUnd(kn).judul) : tJudul, bukan ? esc(nk[0][1] || nk[0][0]) : tNama, tTgl) + '</div>';
    }
    if (f.kon) {
      const k = f.kn.kunci, pl = '<svg viewBox="0 0 24 24"><path fill="currentColor" d="M21.5 15.5v-2L13.5 8.5V3.8a1.5 1.5 0 0 0-3 0v4.7l-8 5v2l8-2.4v4.8L8.3 19.4V21l3.7-1 3.7 1v-1.6l-2.2-1.5v-4.8z"/></svg>';
      const isi = k === 'paspor' ? '<div class="tk tk-paspor"><small>PASPOR</small><i class="tk-glb"></i><b>' + tNama + '</b><em>' + tJudul + '</em></div>'
        : k === 'boarding' ? '<div class="tk tk-bp"><small>' + pl + ' BOARDING PASS</small><div class="tk-rute"><span class="tk-kota">HBS</span><i>' + pl + '</i><span class="tk-kota">' + esc((tInisial.replace(/[^A-Z]/g, '') + 'HB').slice(0, 3)) + '</span></div><b class="tk-nama">' + tNama + '</b><em>' + tTgl + '</em><span class="tk-bar"></span></div>'
        : k === 'playlist' ? '<div class="tk tk-player"><span class="tk-album">' + tInisial + '</span><b>' + tNama + '</b><em>' + tJudul + '</em><i class="tk-prog"></i><span class="tk-play">▶</span></div>'
        : k === 'award' ? '<div class="tk tk-award"><i class="tk-piala"></i><small>' + tJudul + '</small><b>' + tNama + '</b><em>' + tTgl + '</em></div>'
        : k === 'koran' ? '<div class="tk tk-koran"><small class="tk-mast">Kabar Bahagia</small><b>' + tNama + '</b><span class="tk-foto"></span><i class="tk-kolom"></i></div>'
        : '<div class="tk tk-konser"><small>LIVE</small><b>' + tNama + '</b><em>' + tTgl + '</em><span class="tk-bar"></span></div>';
      return '<div class="th th-und th-kon th-kn-' + k + (gelap(c) ? ' th-gelap' : '') + '" style="' + st + '"><span class="th-pita">◆ Konsep</span><div class="th-isi">' + isi + '</div></div>';
    }
    if (f.lini === 'UNDANGAN') {
      const cv = f.cover, foto = cv === 6 ? '' : '<div class="th-foto th-cv' + cv + '"><span>' + tInisial + '</span></div>';
      return '<div class="th th-und th-c' + cv + ' th-s' + f.seksi + ' th-tm-' + f.tema + ' th-o' + f.O + '" style="' + st + '">' + orn(f.O, 'tl') + orn(f.O, 'br') +
        '<div class="th-isi">' + foto + '<small>' + tJudul + '</small><b>' + tNama + '</b><em>' + tTgl + '</em></div></div>';
    }
    if (f.lini === 'KADO') {
      return '<div class="th th-kad th-w' + f.W + '" style="' + st + '"><div class="th-isi"><small>' + (P.untuk ? 'Untuk ' + esc(P.untuk) : 'Kado untukmu') + '</small>' + mini('kado', f.W) + '<b>' + esc(D.wadahKado[f.W - 1].nama) + '</b></div></div>';
    }
    return '<div class="th th-kal th-w' + f.W + ' th-g' + f.grid + '" style="' + st + '"><div class="th-isi"><small>' + (P.untuk ? 'Untuk ' + esc(P.untuk) : 'Kalender Kejutan') + '</small><div class="th-grid">' +
      Array.from({ length: 9 }, (_, i) => '<span class="mk mk' + f.W + '">' + (i + 1) + '</span>').join('') + '</div></div></div>';
  };
  function mini(jenis, W) {
    if (W === 1) return '<div class="mw mw-amplop"><i></i></div>';
    if (W === 2) return '<div class="mw mw-angpao"><i></i></div>';
    if (W === 3) return '<div class="mw mw-kotak"><i></i></div>';
    if (W === 4) return '<div class="mw mw-gosok"><i></i></div>';
    if (W === 6) return '<div class="mw mw-balon"><i></i><i></i><i></i></div>';
    if (W === 7) return '<div class="mw mw-lentera"><i></i></div>';
    if (W === 8) return '<div class="mw mw-medali"><i></i></div>';
    return '<div class="mw mw-misteri"><i></i><i></i><i></i></div>';
  }

  // ---------------- CSS render (dimuat sekali, disuntik ke shadow) ----------------
  E.css = function () {
    if (!E._css) E._css = fetch(E.cssUrl).then(r => r.text()).catch(() => '');
    return E._css;
  };

  // ---------------- Efek partikel ----------------
  function efek(canvas, jenis, c, durasi) {
    if (!canvas || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = canvas.getContext('2d'), dpr = Math.min(devicePixelRatio || 1, 2);
    const W = canvas.width = canvas.clientWidth * dpr, H = canvas.height = canvas.clientHeight * dpr;
    const warna = [c.pr, c.ac, '#F5C542', '#FFFFFF', c.ac];
    const jatuh = jenis === 'salju' || jenis === 'kelopak';
    const n = jatuh ? 70 : jenis === 'kembangapi' ? 160 : 110, ps = [];
    for (let i = 0; i < n; i++) ps.push({ x: W / 2 + (Math.random() - .5) * W * .3, y: H * .45, vx: (Math.random() - .5) * 14 * dpr, vy: (-Math.random() * 14 - 4) * dpr, r: (Math.random() * 6 + 4) * dpr, rot: Math.random() * 6, vr: (Math.random() - .5) * .3, col: warna[i % warna.length], tunda: 0 });
    if (jatuh) ps.forEach(p => { p.x = Math.random() * W; p.y = -Math.random() * H * .5; p.vx = (Math.random() - .5) * 1.5 * dpr; p.vy = (Math.random() * 2 + 1.5) * dpr; p.col = jenis === 'salju' ? '#FFFFFF' : [c.ac, '#F9C6D3', '#FFFFFF'][Math.floor(Math.random() * 3)]; p.ayun = Math.random() * 6; });
    if (jenis === 'kembangapi') {
      const ledak = [[.3, .28], [.7, .22], [.5, .4], [.22, .5], [.78, .46]];
      ps.forEach((p, i) => { const b = ledak[i % ledak.length], a = Math.random() * Math.PI * 2, v = (Math.random() * 4 + 2) * dpr; p.x = b[0] * W; p.y = b[1] * H; p.vx = Math.cos(a) * v; p.vy = Math.sin(a) * v; p.r = (Math.random() * 2 + 2) * dpr; p.tunda = (i % ledak.length) * 260; p.col = [c.ac, '#F5C542', '#FFFFFF', c.pr][i % 4]; });
    }
    const t0 = performance.now(); durasi = durasi || (jenis === 'kembangapi' ? 3200 : 2800);
    function bentuk(p) {
      ctx.save(); ctx.translate(p.x, p.y); ctx.rotate(p.rot); ctx.fillStyle = p.col;
      if (jenis === 'hati') { const s = p.r / 8; ctx.scale(s, s); ctx.beginPath(); ctx.moveTo(0, 3); ctx.bezierCurveTo(-8, -4, -4, -10, 0, -5); ctx.bezierCurveTo(4, -10, 8, -4, 0, 3); ctx.fill(); }
      else if (jenis === 'bintang') { ctx.beginPath(); for (let i = 0; i < 10; i++) { const a = i * Math.PI / 5, rr = i % 2 ? p.r * .45 : p.r; ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr); } ctx.closePath(); ctx.fill(); }
      else if (jenis === 'salju') { ctx.globalAlpha = .9; ctx.beginPath(); ctx.arc(0, 0, p.r * .45, 0, 7); ctx.fill(); }
      else if (jenis === 'kelopak') { ctx.beginPath(); ctx.ellipse(0, 0, p.r * .9, p.r * .45, 0, 0, 7); ctx.fill(); }
      else if (jenis === 'kembangapi') { ctx.beginPath(); ctx.arc(0, 0, p.r, 0, 7); ctx.fill(); ctx.globalAlpha *= .35; ctx.fillRect(-p.vx * 2, -p.vy * 2, p.r, p.r); }
      else ctx.fillRect(-p.r / 2, -p.r / 4, p.r, p.r / 2);
      ctx.restore();
    }
    (function step(t) {
      const k = (t - t0) / durasi;
      ctx.clearRect(0, 0, W, H);
      if (k >= 1) return;
      ctx.globalAlpha = Math.min(1, (1 - k) * 2);
      const dt = t - t0;
      ps.forEach(p => {
        if (dt < p.tunda) return;
        if (jenis === 'kembangapi') { p.x += p.vx; p.y += p.vy; p.vx *= .96; p.vy = p.vy * .96 + .06 * dpr; }
        else if (jenis === 'kelopak') { p.ayun += .05; p.x += p.vx + Math.sin(p.ayun) * 1.2 * dpr; p.y += p.vy; }
        else { p.x += p.vx; p.y += p.vy; if (jenis !== 'salju') { p.vy += .35 * dpr; p.vx *= .99; } }
        p.rot += p.vr; bentuk(p);
      });
      requestAnimationFrame(step);
    })(t0);
  }
  E.efek = efek;

  // ---------------- Util waktu ----------------
  const BLN = ['Januari', 'Februari', 'Maret', 'April', 'Mei', 'Juni', 'Juli', 'Agustus', 'September', 'Oktober', 'November', 'Desember'];
  const HARI = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const OFFSET = { WIB: '+07:00', WITA: '+08:00', WIT: '+09:00' };
  function tglPanjang(s) { if (!s) return ''; const d = new Date(s.slice(0, 10) + 'T12:00:00+07:00'); return HARI[d.getUTCDay()] + ', ' + d.getUTCDate() + ' ' + BLN[d.getUTCMonth()] + ' ' + d.getUTCFullYear(); }
  function tglPendek(s) { if (!s) return ''; const p = s.slice(0, 10).split('-'); return p[2] + ' · ' + p[1] + ' · ' + p[0]; }
  function waktuAcara(a) { return a && a.tanggal ? new Date(a.tanggal + 'T' + (a.mulai || '00:00') + ':00' + (OFFSET[a.zona] || '+07:00')) : null; }
  function sisa(ms) { if (ms < 0) ms = 0; const d = Math.floor(ms / 864e5), h = Math.floor(ms % 864e5 / 36e5), m = Math.floor(ms % 36e5 / 6e4), s = Math.floor(ms % 6e4 / 1e3); return { d, h, m, s }; }
  E.tglPanjang = tglPanjang;
  // ---------- Lagu Kami (v2.9): pemutar resmi YouTube / Spotify, dimuat hanya setelah diketuk ----------
  /** Kenali link lagu. Hasil: {jenis:'yt'|'sp', tipe, id, buka} atau null. */
  E.laguLink = function (u) {
    const s = String(u || '').trim(); let m = s.match(/(?:open\.spotify\.com\/(?:intl-[a-z-]+\/)?(?:embed\/)?|spotify:)(track|album|playlist|artist|episode)[\/:]([A-Za-z0-9]{22})/);
    if (m) return { jenis: 'sp', tipe: m[1], id: m[2], buka: 'https://open.spotify.com/' + m[1] + '/' + m[2] };
    if (/(?:youtube(?:-nocookie)?\.com|youtu\.be)\//i.test(s) && (m = ytId(s))) return { jenis: 'yt', tipe: 'video', id: m, buka: 'https://www.youtube.com/watch?v=' + m };
    return null;
  };
  const LG_NAMA = { yt: 'YouTube', sp: 'Spotify' };
  function laguKami(arr, contoh, kelas) {
    const L = (arr || []).filter(x => x && (x.url || x.judul)).map(x => ({ x, l: E.laguLink(x.url) })).filter(q => q.l || contoh).slice(0, 5);
    if (!L.length) return '';
    return '<div class="lagu-list' + (kelas ? ' ' + kelas : '') + '">' + L.map(q => { const n = q.l ? LG_NAMA[q.l.jenis] : 'YouTube / Spotify', j = q.x.judul || 'Lagu pilihan kami';
      return '<div class="lagu-k"' + (q.l ? ' data-lg="' + q.l.jenis + '|' + q.l.tipe + '|' + esc(q.l.id) + '"' : '') + ' data-j="' + esc(j) + '"><button type="button" class="lg-putar" aria-label="Putar ' + esc(j) + ' lewat ' + n + '"><span class="lg-piring" aria-hidden="true"><i></i></span><span class="lg-teks"><b>' + esc(j) + '</b>' + (q.x.cerita ? '<small>' + esc(q.x.cerita) + '</small>' : '') + '<em>▶ Putar lewat ' + n + '</em></span></button></div>'; }).join('') + '</div>';
  }
  function pasangLagu(st, w, berhalaman) {
    const kartu = [...w.querySelectorAll('.lagu-k')]; if (!kartu.length) return;
    const tutup = k => { if (k._asal) { k.innerHTML = k._asal; k._asal = ''; k.classList.remove('main'); pasang(k); } };
    const pasang = k => { k.querySelector('.lg-putar').onclick = e => {
      e.stopPropagation(); if (!k.dataset.lg) { const em = k.querySelector('em'); em.textContent = 'Contoh. Pemutar muncul setelah link lagu diisi.'; return; }
      kartu.forEach(x => x !== k && tutup(x)); if (st.audio && !st.audio.paused) { st.audio.pause(); const mb = w.querySelector('.musik'); if (mb) mb.classList.remove('main'); }
      const [jn, tp, id] = k.dataset.lg.split('|'), j = k.dataset.j; k._asal = k.innerHTML; k.classList.add('main');
      k.innerHTML = '<p class="lg-judul">' + esc(j) + '</p>' + (jn === 'yt' ? '<div class="lg-yt"><iframe title="' + esc(j) + ' di YouTube" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(id) + '?autoplay=1&playsinline=1&rel=0"></iframe></div>'
        : '<iframe class="lg-sp" title="' + esc(j) + ' di Spotify" height="' + (tp === 'track' || tp === 'episode' ? 152 : 352) + '" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy" src="https://open.spotify.com/embed/' + tp + '/' + encodeURIComponent(id) + '"></iframe>') +
        '<p class="lg-kaki"><a href="' + (jn === 'yt' ? 'https://www.youtube.com/watch?v=' + encodeURIComponent(id) : 'https://open.spotify.com/' + tp + '/' + encodeURIComponent(id)) + '" target="_blank" rel="noopener">Tidak bisa diputar? Buka di ' + LG_NAMA[jn] + '</a></p>';
    }; };
    kartu.forEach(pasang);
    // Mode Story & Aplikasi: pemutar berhenti saat halamannya ditinggalkan
    if (berhalaman) st.tutupLagu = () => kartu.forEach(k => { if (k._asal) tutup(k); });
  }

  function ytId(u) { const m = String(u || '').match(/(?:youtu\.be\/|v=|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : ''; }
  function driveId(u) { const m = String(u || '').match(/drive\.google\.com\/(?:file\/d\/|open\?id=|uc\?(?:export=\w+&)?id=)([-\w]{20,80})/); return m ? m[1] : ''; }
  /** Daftar video undangan (v2.3): YouTube atau Google Drive. Kompatibel dengan data lama (satu field `video`). */
  function daftarVideo(d) {
    const arr = Array.isArray(d.videos) && d.videos.length ? d.videos : (d.video ? [{ url: d.video, judul: '' }] : []);
    return arr.map(v => (typeof v === 'string' ? { url: v, judul: '' } : v || {})).map(v => ({ yt: ytId(v.url), dr: driveId(v.url), judul: v.judul || '' })).filter(v => v.yt || v.dr);
  }
  function kartuVideo(v) {
    const poster = v.yt ? 'https://i.ytimg.com/vi/' + esc(v.yt) + '/hqdefault.jpg' : esc(E.img(v.dr, 900));
    return '<figure class="video-item"><div class="video-bingkai"' + (v.yt ? ' data-yt="' + esc(v.yt) + '"' : ' data-dr="' + esc(v.dr) + '"') + '><img src="' + poster + '" alt="" loading="lazy" referrerpolicy="no-referrer"><button class="putar-video" aria-label="Putar video">▶</button></div>' + (v.judul ? '<figcaption>' + esc(v.judul) + '</figcaption>' : '') + '</figure>';
  }
  function inisial(n) { return String(n || '?').split(/\s+/).filter(Boolean).slice(0, 2).map(w => w[0].toUpperCase()).join(''); }
  function foto(id, nama, cls) {
    const u = E.img(id, 800);
    return u ? '<img class="' + (cls || '') + '" src="' + esc(u) + '" alt="' + esc(nama || '') + '" loading="lazy" referrerpolicy="no-referrer">' : '<span class="inisial ' + (cls || '') + '">' + esc(inisial(nama)) + '</span>';
  }

  // ================= MOUNT =================
  E.mount = function (host, o) {
    const f = E.parse(o.kode);
    if (!f) { host.textContent = 'Template tidak valid.'; return null; }
    const root = host.shadowRoot || host.attachShadow({ mode: 'open' });
    const c = E.palet(f), font = E.fontOf(f);
    E.muatFont([font.judul, font.isi]);
    const st = { o: o, f: f, fa: f, c: c, font: font, data: o.data || E.contoh(f.lini, o.kategori, f.tema, E.agamaDari(o.kategori, f)), timers: [], audio: null, root: root, wrap: null, alive: true };
    root.innerHTML = '<style class="tsd-awal">:host{display:block;height:100%}.r{opacity:0}</style><div class="r"></div>';
    st.wrap = root.querySelector('.r');
    E.css().then(css => {
      if (!st.alive) return;
      const s = document.createElement('style'); s.textContent = ':host{display:block;height:100%}' + css; root.insertBefore(s, root.firstChild);
      render(st);
      const awal = root.querySelector('.tsd-awal'); if (awal) awal.remove();
    });
    return {
      el: st.wrap,
      update: function (data, extra) { st.data = data; if (extra) Object.assign(st.o, extra); render(st, true); },
      setKode: function (kode) { const nf = E.parse(kode); if (!nf || nf.lini !== f.lini) return; st.fa = st.f = nf; st.c = E.palet(nf); st.font = E.fontOf(nf); E.muatFont([st.font.judul, st.font.isi]); render(st, true); },
      destroy: function () { st.alive = false; bersih(st); if (st.audio) st.audio.pause(); root.innerHTML = ''; }
    };
  };
  function bersih(st) { st.timers.forEach(t => { clearInterval(t); clearTimeout(t); }); st.timers = []; if (st.lepas) { st.lepas.forEach(fn => fn()); } st.lepas = []; }
  const formatOf = st => { const v = st.o.format || (st.data && st.data.format) || (st.f.kon ? st.f.kn.format : 'gulir'); return v === 'story' || v === 'aplikasi' ? v : 'gulir'; };
  function render(st, ulang) {
    bersih(st);
    st.f = E.warnai(st.fa, (st.data && st.data.warna) || (st.o.meta && st.o.meta.warna)); st.c = E.palet(st.f);
    const malam = PK.malamKini(st); if (st.f.pus) st.c = PK.palet(st.f, malam); st.pertama = !ulang;
    const f = st.f, c = st.c, w = st.wrap, scroll = ulang && w.querySelector('.scroller') ? w.querySelector('.scroller').scrollTop : 0;
    w.className = 'r ' + (st.o.mode === 'live' ? 'live tirai ' : st.o.putar ? 'preview tirai ' : 'preview ') + (gelap(c) ? 'gelap ' : '') +
      (f.lini === 'UNDANGAN' ? 'und' + (MW.untuk(f) ? MW.kelas(f) : ' cv-' + f.cover + ' sc-' + f.seksi) + ' or-' + f.O + ' tm-' + f.tema + (f.sig ? ' sig' + (MW.siap() ? '' : ' sg-' + f.S) + ' pb-' + f.pembuka + ' gr-' + f.sg.gerak + (f.sg.foil ? ' foil' : '') : '') + (f.krt ? ' krt krt-' + f.kn.seri + ' pb-' + f.pembuka : f.ilu ? ' ilu il-' + f.kn.kunci : f.luk ? ' luk lk-' + f.kn.kunci + ' bk-' + f.kn.bingkai : f.pus ? ' pus pk-' + (PK.sk(f) ? 'sketsa' : 'kain') + ' pk-t-' + f.kn.kunci + (malam ? ' pk-malam' : '') : f.s28 ? ' s28 ' + (f.aca ? 'aca aca-' : f.pet ? 'pet pet-' : 'pop pop-') + f.kn.kunci : f.kon ? ' kon kn-' + f.kn.kunci : '') + (formatOf(st) !== 'gulir' ? ' fmt-' + formatOf(st) : '') : f.sp ? (f.lini === 'KADO' ? 'kado' : 'kal') + ' sp sp-' + f.sx.kunci + ' ef-' + f.efek : f.lini === 'KADO' ? 'kado wd-' + f.W + ' rv-' + f.reveal + ' ef-' + f.efek : 'kal wd-' + f.W + ' gr-' + f.grid + ' ef-' + f.efek);
    w.setAttribute('style', E.vars(c, st.font) + (MW.untuk(f) ? MW.vars(f) : f.luk ? LK.vars(f) : f.pus ? PK.vars(f, malam) : f.s28 ? PG.vars(f) : f.sp ? spVars(f) : ''));
    if (f.lini === 'UNDANGAN') rUndangan(st); else if (f.lini === 'KADO') rKado(st); else rKalender(st);
    if (scroll && w.querySelector('.scroller')) w.querySelector('.scroller').scrollTop = scroll;
  }
  function musikTombol(st, url) {
    if (!url) return '';
    return '<button class="musik" aria-label="Putar/hentikan musik" data-musik="' + esc(url) + '"><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg></button>';
  }
  function pasangMusik(st, mulai) {
    const b = st.wrap.querySelector('.musik'); if (!b) return;
    if (!st.audio || st.audio.dataset.src !== b.dataset.musik) {
      if (st.audio) st.audio.pause();
      st.audio = new Audio(b.dataset.musik); st.audio.loop = true; st.audio.dataset.src = b.dataset.musik;
    }
    const sinkron = () => b.classList.toggle('main', !st.audio.paused);
    b.onclick = () => { st.audio.paused ? st.audio.play().catch(() => {}) : st.audio.pause(); setTimeout(sinkron, 50); };
    if (mulai) st.audio.play().then(sinkron).catch(() => {});
    sinkron();
  }
  function brand(st) {
    const b = st.o.branding; if (!b) return '';
    return '<footer class="brand"><a href="' + esc(st.o.linkToko || '#') + '" target="_blank" rel="noopener">' + esc(b) + '</a></footer>';
  }
  function salin(teks, tombol) {
    (navigator.clipboard ? navigator.clipboard.writeText(teks) : Promise.reject()).then(() => { const t = tombol.textContent; tombol.textContent = 'Tersalin ✓'; setTimeout(() => { tombol.textContent = t; }, 1600); }).catch(() => { prompt('Salin teks ini:', teks); });
  }

  const IKON_RUTE = {
    bus: '<rect x="4" y="4" width="16" height="13" rx="2.500"/><path d="M4 11h16M8 17v2M16 17v2M8 14h.01M16 14h.01"/>', mobil: '<path d="M3 16v-4l2-5h12l3 5v4zM3 12h17"/><circle cx="7.500" cy="16.500" r="1.800"/><circle cx="16" cy="16.500" r="1.800"/>',
    motor: '<circle cx="6" cy="16" r="3"/><circle cx="18" cy="16" r="3"/><path d="M9 16h5l3-7h-3M6 13l3-3h5"/>', parkir: '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M10 17V8h3a2.600 2.600 0 0 1 0 5.200h-3"/>'
  };
  // ================= SERI LUKISAN (v2.6) =================
  // Bunga cat air (assets/lukis/*.webp, dibuat sendiri dari kode) + karakter kartun orisinal (js/karakter.js).
  const LK = (function () {
    const KR = () => window.TSDKarakter;
    const url = n => 'url("' + new URL('assets/lukis/' + n + '.webp', document.baseURI).href + '")';
    const nama = f => f.kn.kunci + '-' + f.V;
    const warna = (f, c) => ({ wash: c.i[2], daun: c.i[3], c1: c.k[0], c2: c.k[1], em: c.ac, bg: c.bg, malam: gelap(c) });
    const PASANGAN = ['pernikahan', 'pertunangan', 'pemberkatan', 'tujuhbulanan'], BAYI = ['aqiqah', 'baptisan', 'tigabulanan', 'tedaksiten'];
    /** Tokoh yang digambar: pilihan pembeli (d.karakter) > jenis acara. */
    function tokoh(f, d, kat, nTokoh) {
      const k = (d && d.karakter) || {}, j = k.jenis || '', ag = (D.kategori.UNDANGAN.find(x => x.id === kat) || {}).agama || '';
      const busana = k.busana || (kat === 'mepandes' ? 'bali' : f.kn.busana), tanpaH = ['gaun', 'bali', 'batak'].indexOf(busana) > -1 || (ag && ag !== 'islam');
      const kr = { busana, hijab: k.hijab === 'ya' ? true : k.hijab === 'tidak' ? false : !tanpaH, kulit: k.kulitWanita || 'terang', kulitPria: k.kulitPria || k.kulitWanita || 'terang', c1: f.pal.k[0], c2: f.pal.k[1], em: gelap(f.pal.c) ? '#E0B04A' : '#D9A93F' };
      let jenis = j && j !== 'auto' ? j : PASANGAN.indexOf(kat) > -1 || (!kat && nTokoh !== 1) ? 'pasangan' : BAYI.indexOf(kat) > -1 ? 'bayi' : kat === 'khitanan' ? 'anakL' : kat === 'ultah' || kat === 'komuni' ? 'anakP' : kat === 'mepandes' ? 'wanita' : kat === 'wisuda' ? 'wisudaL' : 'mono';
      if (jenis === 'anakL' || jenis === 'anakP') { kr.kelamin = jenis.slice(-1); jenis = 'anak'; if (k.hijab !== 'ya') kr.hijab = false; }
      if (jenis === 'wisudaL' || jenis === 'wisudaP') { kr.kelamin = jenis.slice(-1); jenis = 'wisuda'; }
      if (jenis === 'tanpa') jenis = 'mono';
      return { jenis, kr };
    }
    const sudut = (...p) => p.map(x => '<i class="lk-s ' + x + '" aria-hidden="true"></i>').join('');
    const dan = t => esc(t).replace(/ &amp; /g, ' <i>&amp;</i> ');
    function bingkai(f, kc, pakaiFoto) {
      if (!KR()) return '';
      const tk = tokoh(f, kc.d, kc.kat, kc.tokoh.length), foto = pakaiFoto && kc.sampul;
      return '<div class="lk-bingkai jn-' + tk.jenis + '">' + KR().adegan({ bingkai: f.kn.bingkai, jenis: tk.jenis, mono: 1, kr: tk.kr, w: warna(f, kc.c), mega: f.kn.mega, foto: !!foto }) +
        (foto ? '<img class="lk-foto" style="--topeng:' + esc(KR().topeng(f.kn.bingkai)) + '" src="' + esc(kc.sampul) + '" alt="" referrerpolicy="no-referrer">' : tk.jenis === 'mono' ? '<span class="lk-mono">' + esc(inisial(kc.pendek.replace('&', ' '))) + '</span>' : '') + '<i class="lk-dasar" aria-hidden="true"></i></div>';
    }
    function hari(t) {
      if (!t) return '';
      const p = tglPanjang(t), a = p.split(', '), b = (a[1] || '').split(' ');
      return '<div class="lk-hari"><span>' + esc(a[0]) + '</span><b>' + esc(b[0]) + '</b><span>' + esc(b[1] || '') + '<br>' + esc(b[2] || '') + '</span></div>';
    }
    return {
      vars: f => ';--lk-s:' + url(nama(f) + '-s').replace(/"/g, "'") + ';--lk-d:' + url(nama(f) + '-d').replace(/"/g, "'") + ';--lk-r:' + url(nama(f) + '-r').replace(/"/g, "'"),
      pm: (f, c) => KR() ? '<div class="lk-pemisah">' + KR().pemisah(warna(f, c)) + '</div>' : '',
      hari, bingkai, tokoh,
      pembuka: (f, kc) => '<section class="pembuka lk-pembuka' + (kc.tirai ? ' tutup' : '') + '">' + sudut('tl', 'tr', 'bl', 'br') + '<div class="pb-isi"><p class="kecil lk-judul">' + esc(kc.judul) + '</p><h1 class="nama-besar">' + dan(kc.pendek) + '</h1>' + bingkai(f, kc) +
        '<p class="kecil lk-yth">Kepada Yth.</p><p class="tamu">' + kc.to + '</p><button class="btn utama buka-und">Buka Undangan</button></div></section>',
      hero: (f, kc) => '<section class="hero lk-hero" id="hero">' + sudut('tr', 'bl') + (kc.sampul ? '<div class="lk-dua">' + bingkai(f, kc, true) + '</div>' : bingkai(f, kc)) + '<div class="hero-teks"><p class="kecil lk-judul">' + esc(kc.judul) + '</p><h2 class="nama-besar">' + dan(kc.pendek) + '</h2>' + (kc.a0 ? hari(kc.a0.tanggal) : '') + (kc.hashtag ? '<p class="tag">' + esc(kc.hashtag) + '</p>' : '') + '</div></section>',
      /** Potret bundar berhias bunga; bila foto kosong tampil karakter. */
      potret: function (f, kc, t, i) {
        const u = E.img(t.foto, 700), tk = tokoh(f, kc.d, kc.kat, kc.tokoh.length), p = String(t.peran || '').toLowerCase();
        const siapa = tk.jenis === 'pasangan' ? (/pria|putra|laki|suami/.test(p) ? 'pria' : /wanita|putri|perempuan|istri/.test(p) ? 'wanita' : kc.tokoh.length === 2 ? (i ? 'pria' : 'wanita') : '') : tk.jenis === 'mono' ? '' : tk.jenis;
        const kr = siapa === 'pria' ? Object.assign({}, tk.kr, { kulit: tk.kr.kulitPria }) : tk.kr;
        return '<div class="lk-potret">' + (u ? '<img src="' + esc(u) + '" alt="' + esc(t.nama || '') + '" loading="lazy" referrerpolicy="no-referrer">' : siapa && KR() ? KR().avatar(siapa, kr) : '<span class="inisial">' + esc(inisial(t.nama)) + '</span>') + '</div>';
      },
      thumb: function (f, c, P, tJudul, tNama, tTgl) {
        const n = nama(f), kat = P.kat || (f.kn.cocok[0] === 'pernikahan' ? 'pernikahan' : f.kn.cocok[0]), tk = tokoh(f, null, kat, 2);
        return '<i class="th-lk-s" style="background-image:' + url(n + '-sk').replace(/"/g, "'") + '"></i><i class="th-lk-s br" style="background-image:' + url(n + '-sk').replace(/"/g, "'") + '"></i><span class="th-pita">🖌 Lukisan</span>' + (KR() ? KR().adegan({ bingkai: f.kn.bingkai, jenis: tk.jenis, mono: 1, kr: tk.kr, w: warna(f, c), mega: f.kn.mega }) : '') +
          '<div class="th-isi"><small>' + tJudul + '</small><b>' + tNama + '</b><em>' + tTgl + '</em></div>';
      }
    };
  })();
  // ================= SERI PUSAKA NUSANTARA (v2.7) =================
  // gaya 'sketsa' = bangunan krayon yang tergambar sendiri (siang/malam); gaya 'kain' = wastra yang tercelup lalu tersibak. Gambar: js/pusaka.js.
  const PK = (function () {
    const G = () => window.TSDPusaka, sk = f => f.kn.gaya === 'sketsa', satu = {};
    const butir = () => "url('" + new URL('assets/lukis/krayon.webp', document.baseURI).href + "')";
    const dan = t => esc(t).replace(/ &amp; /g, ' <i>&amp;</i> ');
    /** Palet malam diturunkan dari palet siang; kontras teks tetap tinggi. */
    function palet(f, malam) {
      const c = E.palet(f); if (!malam || !G()) return c;
      const m = G().campur, bg = m('#0F1730', c.pr, .14);
      return Object.assign({}, c, { bg, sf: m(bg, '#FFFFFF', .08), pr: '#F6CE74', ac: '#F0B84E', ink: '#FBF3E0', mut: '#CFCBDA', onpr: '#2A1C08' });
    }
    /** Pukul 18.00–05.00 di HP tamu = suasana malam. */
    const jamMalam = () => { const j = new Date().getHours(); return j >= 18 || j < 5; };
    const malamKini = st => !st.f.pus || !sk(st.f) ? false : st.malamPilih !== undefined ? st.malamPilih : st.data && st.data.suasana === 'malam' ? true : st.data && st.data.suasana === 'siang' ? false : st.o.mode === 'live' && jamMalam();
    const tegak = q => ({ svg: '<svg xmlns="http://www.w3.org/2000/svg" width="' + q.t + '" height="' + q.l + '" viewBox="0 0 ' + q.t + ' ' + q.l + '"><g transform="translate(' + q.t + ' 0) rotate(90)">' + q.svg.replace(/^<svg[^>]*>|<\/svg>$/g, '') + '</g></svg>' });
    function vars(f, malam) {
      if (!G()) return '';
      const n = f.pal.n, k = f.kode + (f.kw || '') + (malam ? 'm' : '');
      if (satu[k]) return satu[k];
      let s = ';--pk-d:' + n[0] + ';--pk-g:' + n[1] + ';--pk-a:' + n[2] + ';--pk-butir:' + butir();
      if (sk(f)) s += ';--pk-garis:' + (malam ? '#F3E4C4' : n[1]) + ';--pk-rumput:' + (malam ? G().campur('#0F1730', '#5C7A4A', .34) : G().campur('#6E8B4E', f.pal.c.bg, .5)) + ';--pk-jalan:' + (malam ? G().campur('#141B36', n[0], .24) : G().campur(n[0], f.pal.c.bg, .62)) + ';--pk-gelap:' + (malam ? '52%' : '0%') + ';--pk-bingkai:' + G().bingkaiKrayon(malam ? '#E9D6AE' : n[1], malam ? '#F0B84E' : f.pal.c.ac);
      else {
        const u = G().ubin(f.kn.kunci, n), p = G().ubin(f.kn.kunci, n, { polos: 1 }), t = G().tumpal(f.kn.kunci, n);
        s += ';--pk-ubin:' + G().uri(u.svg) + ';--pk-polos:' + G().uri(p.svg) + ';--pk-ul:' + u.l + 'px;--pk-tumpal:' + G().uri(t.svg) + ';--pk-tegak:' + G().uri(tegak(t).svg);
      }
      return (satu[k] = s);
    }
    const rumah = (f, kc, tulis) => G() ? G().rumah(f.kn.kunci, { n: f.pal.n, c: f.pal.c, tulis }) : '';
    const tombolSuasana = kc => '<button type="button" class="pk-suasana" aria-label="Ganti suasana siang atau malam" aria-pressed="' + !!kc.malam + '"><svg viewBox="0 0 24 24" class="ik-malam" aria-hidden="true"><path d="M20 14.500A8.500 8.500 0 0 1 9.500 4a8.500 8.500 0 1 0 10.500 10.500z"/></svg><svg viewBox="0 0 24 24" class="ik-siang" aria-hidden="true"><circle cx="12" cy="12" r="4.200"/><path d="M12 2.500v2.700M12 18.800v2.700M2.500 12h2.700M18.800 12h2.700M5.300 5.300l1.900 1.900M16.800 16.800l1.900 1.900M18.700 5.300l-1.900 1.900M7.200 16.800l-1.900 1.900"/></svg></button>';
    return {
      sk, vars, palet, malamKini, jamMalam,
      pm: f => !G() ? '' : sk(f) ? '<div class="pk-pm">' + G().pernik(f.kn.kunci, f.pal.n, f.pal.c) + '</div>' : '<i class="pk-tumpal" aria-hidden="true"></i>',
      pembuka: function (f, kc) {
        const buka = '<section class="pembuka pk-pembuka ' + (sk(f) ? 'pk-sk' : 'pk-kn') + (kc.tirai ? ' tutup' : '') + '">', yth = '<p class="kecil pk-yth">Kepada Yth.</p><p class="tamu">' + kc.to + '</p>', tb = '<button class="btn utama buka-und">Buka Undangan</button>';
        if (sk(f)) return buka + tombolSuasana(kc) + '<div class="pb-isi pk-atas"><p class="kecil pk-judul">' + esc(kc.judul) + '</p><h1 class="nama-besar">' + dan(kc.pendek) + '</h1></div><div class="pk-panggung">' + rumah(f, kc, kc.anim) + '</div><div class="pk-bawah">' + yth + tb + '</div></section>';
        return buka + '<i class="pk-daun kiri" aria-hidden="true"><b></b></i><i class="pk-daun kanan" aria-hidden="true"><b></b></i><div class="pb-isi pk-plakat">' + (G() ? G().lambang(f.kn.kunci, f.pal.n) : '') + '<p class="kecil pk-judul">' + esc(kc.judul) + '</p><h1 class="nama-besar">' + dan(kc.pendek) + '</h1>' + yth + tb + '</div></section>';
      },
      hero: function (f, kc) {
        const teks = '<div class="hero-teks"><p class="kecil pk-judul">' + esc(kc.judul) + '</p><h2 class="nama-besar">' + dan(kc.pendek) + '</h2>' + (kc.a0 ? LK.hari(kc.a0.tanggal) : '') + (kc.hashtag ? '<p class="tag">' + esc(kc.hashtag) + '</p>' : '') + '</div>';
        const ft = kc.sampul ? '<div class="pk-foto"><img src="' + esc(kc.sampul) + '" alt="" referrerpolicy="no-referrer"></div>' : '';
        if (sk(f)) return '<section class="hero pk-hero" id="hero">' + ft + teks + '<div class="pk-kaki">' + rumah(f, kc, false) + '</div></section>';
        return '<section class="hero pk-hero" id="hero"><i class="pk-kepala" aria-hidden="true"></i>' + (ft || '<div class="pk-medali">' + (G() ? G().lambang(f.kn.kunci, f.pal.n) : '') + '</div>') + teks + '</section>';
      },
      potret: (f, kc, t, i) => LK.potret(f, kc, t, i).replace('lk-potret', 'pk-potret'),
      makna: function (f, kc, pm) {
        if (kc.d.tampilMakna === false || !f.kn.makna) return '';
        return '<section class="sek makna">' + pm + '<h2 class="judul-sek">' + (sk(f) ? 'Cerita Rumah Ini' : 'Makna Kain Ini') + '</h2>' + (sk(f) ? '' : '<i class="pk-carik" aria-hidden="true"></i>') + '<p class="pk-nama-pusaka">' + esc(f.kn.nama) + '</p><p>' + esc(f.kn.makna) + '</p></section>';
      },
      /** Tombol siang/malam: hanya mengganti variabel warna, isi tidak digambar ulang. */
      pasang: function (st, w) {
        const b = w.querySelector('.pk-suasana'); if (!b) return;
        b.onclick = () => { st.malamPilih = !malamKini(st); st.c = palet(st.f, st.malamPilih); w.setAttribute('style', E.vars(st.c, st.font) + vars(st.f, st.malamPilih)); w.classList.toggle('pk-malam', st.malamPilih); w.classList.toggle('gelap', st.malamPilih); b.setAttribute('aria-pressed', st.malamPilih); };
      },
      thumb: function (f, c, tJudul, tNama, tTgl) {
        const n = f.pal.n, g = G(), isi = '<div class="th-isi"><small>' + tJudul + '</small><b>' + tNama + '</b><em>' + tTgl + '</em></div>', pita = '<span class="th-pita">❖ Pusaka</span>'; if (!g) return pita + isi;
        if (sk(f)) return pita + isi + '<div class="th-pk-rumah" style="--pk-garis:' + n[1] + ';--pk-gelap:0%">' + g.rumah(f.kn.kunci, { n, c, kecil: 1 }) + '</div>';
        const u = satu['t' + f.kode + (f.kw || '')] || (satu['t' + f.kode + (f.kw || '')] = (() => { const q = g.ubin(f.kn.kunci, n), t = g.tumpal(f.kn.kunci, n); return ['background-image:' + g.uri(q.svg) + ';background-size:' + Math.round(q.l * .56) + 'px', 'background-image:' + g.uri(t.svg)]; })());
        return '<i class="th-pk-latar" style="' + u[0] + '"></i><i class="th-pk-tumpal" style="' + u[1] + '"></i><i class="th-pk-tumpal bawah" style="' + u[1] + '"></i>' + pita + '<div class="th-pk-plakat">' + g.lambang(f.kn.kunci, n) + isi + '</div>';
      }
    };
  })();
  // ================= SERI ACARA · PETUALANGAN · BUKU POP-UP (v2.8) =================
  // Gambar: js/panggung.js (tokoh & pemandangan) dan js/kertas.js (latar acara & lapisan pop-up).
  const PG = (function () {
    const G = () => window.TSDPanggung, K = () => window.TSDKertas, KR = () => window.TSDKarakter;
    const TOMBOL = { siaga: 'Buka Pintu Markas', antariksa: 'Luncurkan Roket', samudra: 'Ayo Menyelam', dino: 'Masuk Lembah Dino', safari: 'Mulai Safari', peri: 'Buka Gerbang Istana', kereta: 'Naik Kereta', pasarmalam: 'Masuk Pasar Malam', pita: 'Gunting Pitanya', panggung: 'Buka Tirai' };
    const SAPA = { siaga: 'Panggilan untuk', antariksa: 'Kru undangan', samudra: 'Penyelam undangan', dino: 'Penjelajah undangan', safari: 'Pemandu undangan', peri: 'Tamu istana', kereta: 'Penumpang istimewa', pasarmalam: 'Tiket masuk untuk' };
    const GIM = { siaga: 'balon dan bintang', antariksa: 'bintang dan planet', samudra: 'gelembung', dino: 'telur dino', safari: 'balon dan teman hutan', peri: 'bintang dan hati', kereta: 'balon dan penumpang', pasarmalam: 'balon' };
    const dan = t => esc(t).replace(/ &amp; /g, ' <i>&amp;</i> '), tombol = f => '<button class="btn utama buka-und">' + (TOMBOL[f.kn.kunci] || 'Buka Undangan') + '</button>';
    const yth = (f, kc) => '<p class="kecil s8-yth">' + (SAPA[f.kn.kunci] || 'Kepada Yth.') + '</p><p class="tamu">' + kc.to + '</p>';
    const butirWarna = f => [f.pal.n[3], '#F2659B', '#5CC4C4', '#FFCB52', '#9A6BD0', '#7FBF5A'];
    const vars = f => { const n = f.pal.n; let s = n.map((x, i) => ';--n' + (i + 1) + ':' + x).join(''); if (f.pop && K()) { const h = K().halaman(E.palet(f)); s += ';--h1:' + h[0] + ';--h2:' + h[1]; } if (f.pet && G()) s += ';--tanah:' + G().redup(n[2], .07) + ';--tanah2:' + (G().lum(G().redup(n[2], .07)) < .19 ? '#FFFFFF' : G().redup(n[2], .84)); return s; };
    /** Nama dengan huruf empuk warna-warni. */
    function hurufNama(f, teks, tag) {
      const w = [f.pal.n[3], '#F2659B', '#2FA7A0', '#F08A2E', '#7B5FD0'], kata = String(teks).split(/\s+/).filter(Boolean); let i = 0; const pj = Math.max.apply(null, kata.map(k => k.length).concat(5));
      return '<' + tag + ' class="nama-besar pt-nama" style="--pj:' + pj + '" aria-label="' + esc(teks) + '">' + kata.map(k => '<span class="pt-kata" aria-hidden="true">' + [...k].map(h => '<b style="--k:' + i + ';--w:' + w[i++ % w.length] + '">' + esc(h) + '</b>').join('') + '</span>').join(' ') + '</' + tag + '>';
    }
    const adegan = (f, kc) => G() ? '<div class="pt-adegan">' + G().petualang(f.kn.kunci, f.pal.n, { teks: kc.pendek }) + '</div>' : '';
    /** Tabir pembuka tiap tema: menutup layar sebentar lalu terbuka ke halaman pertama. */
    function tabir(f) {
      const k = f.kn.kunci, g = G(), n = f.pal.n; if (!g) return '';
      const rimbun = '<svg viewBox="0 0 200 800" preserveAspectRatio="none">' + g.R(-40, -10, 190, 830, 0, g.redup(n[2], .16)) + [40, 130, 220, 310, 400, 490, 580, 670, 760, 840].map((y, i) => g.semak(132 + (i % 2) * 16, y + 40, 1.500, i % 2 ? n[2] : g.redup(n[2], .1))).join('') + '</svg>';
      const isi = { siaga: '<i class="tb-pintu"></i><i class="tb-sirene"></i>', antariksa: '<b>3</b><b>2</b><b>1</b><i class="tb-kilat"></i>', samudra: '<i class="tb-air"></i>' + '<i class="tb-gel"></i>'.repeat(12), dino: '<i class="tb-kiri">' + rimbun + '</i><i class="tb-kanan">' + rimbun + '</i>',
        safari: '<svg class="tb-teropong" viewBox="-500 -500 1000 1000"><path fill-rule="evenodd" fill="#17140F" d="M-9000-9000H9000V9000H-9000ZM-215 0A150 150 0 0 0 0 104 150 150 0 1 0 0-104 150 150 0 0 0-215 0Z"/></svg>', peri: '<i class="tb-kiri"><i></i></i><i class="tb-kanan"><i></i></i>', kereta: '<i class="tb-uap"></i>'.repeat(9), pasarmalam: '<i class="tb-kiri"></i><i class="tb-kanan"></i>' };
      return '<div class="pt-tabir" aria-hidden="true">' + (isi[k] || '') + '</div>';
    }
    // ---- Buku pop-up
    function tokohBuku(f, kc) {
      if (!KR()) return ''; const t = LK.tokoh(f, kc.d, kc.kat, kc.tokoh.length), j = t.jenis;
      return j === 'mono' ? '' : j === 'pasangan' ? KR().pasangan(t.kr) : j === 'bayi' ? '<g transform="translate(-6 -58) scale(1.150)">' + KR().tunggal('bayi', t.kr) + '</g>' : KR().tunggal(j, t.kr);
    }
    function panggungBuku(f, kc, tidur) {
      if (!K()) return ''; const c = kc.c;
      return '<div class="pp-buku' + (tidur ? ' tidur' : '') + '"><svg class="pp-alas" viewBox="-20 -6 400 372" aria-hidden="true"><path d="M-16 340L20 268H340L376 340Q280 330 180 350 80 330-16 340Z" fill="var(--pr)"/><path d="M-10 332L24 266H336L370 332Q276 322 180 342 84 322-10 332Z" fill="var(--h1)"/><path d="M180 342Q84 322-10 332L24 266H180Z" fill="var(--h2)" opacity=".5"/></svg><div class="pp-ruang">' + K().popup(f.kn.kunci, f.pal.n, c, tokohBuku(f, kc)).map(l => l.svg).join('') + '</div></div>';
    }
    // ---- Seri Acara
    const ringkas = kc => { const a = kc.a0 || {}; return '<div class="ac-ringkas">' + (a.tanggal ? '<div><svg viewBox="0 0 24 24" aria-hidden="true">' + IKON_TAB.kalender + '</svg><span>' + esc(tglPanjang(a.tanggal)) + '</span></div>' : '') + (a.mulai ? '<div><svg viewBox="0 0 24 24" aria-hidden="true"><circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/></svg><span>' + esc(a.mulai) + (a.selesai ? ' – ' + esc(a.selesai) : '') + ' ' + esc(a.zona || '') + '</span></div>' : '') + (a.tempat ? '<div><svg viewBox="0 0 24 24" aria-hidden="true">' + IKON_TAB.peta + '</svg><span>' + esc(a.tempat) + '</span></div>' : '') + '</div>'; };
    const PMA = { kaca: '<path d="M8 15h66M126 15h66"/><path d="M100 3l12 12-12 12-12-12z" fill="var(--n1)"/><path d="M80 9l6 6-6 6-6-6zM120 9l6 6-6 6-6-6z" fill="var(--n2)"/>', denyut: '<path d="M8 16h66l5-7 5 7h5l5-13 7 24 5-16h6l5 5h71" stroke-width="2.400"/>', panggung: '<path d="M8 15h52M140 15h52"/>' + [72, 86, 100, 114, 128].map((x, i) => '<circle cx="' + x + '" cy="15" r="' + (i === 2 ? 6 : 4) + '" fill="var(--pr)" stroke="none"/>').join(''), sirkuit: '<path d="M8 15h40l8-8h26M192 15h-40l-8 8h-26"/><circle cx="87" cy="7" r="4"/><circle cx="113" cy="23" r="4"/><path d="M100 8v14M93 15h14"/>', pita: '<path d="M8 15h70M122 15h70" stroke-width="5"/><path d="M100 15Q86 1 78 7q-3 8 3 13 10 2 19-5zM100 15q14-14 22-8 3 8-3 13-10 2-19-5z" fill="var(--n1)" stroke="none"/>', ide: '<circle cx="66" cy="15" r="9" fill="var(--n1)" stroke="none"/><path d="M90 24l10-18 10 18z" fill="var(--n2)" stroke="none"/><path d="M125 6h18v18h-18z" fill="var(--n3)" stroke="none"/><path d="M8 15q6-8 12 0t12 0 12 0M156 15q6-8 12 0t12 0 12 0"/>' };
    const acPembuka = (f, kc) => { const a = K() ? K().acara(f.kn.kunci, f.pal.n) : { hias: '', inti: '' }, a0 = kc.a0 || {}, tengah = f.kn.kunci === 'pita' || f.kn.kunci === 'denyut';
      return '<section class="pembuka ac-pembuka' + (kc.tirai ? ' tutup' : '') + '"><div class="ac-hias" aria-hidden="true">' + a.hias + '</div><div class="pb-isi">' + (tengah ? '' : a.inti) + '<p class="kecil ac-judul">' + esc(kc.judul) + '</p><h1 class="nama-besar">' + dan(kc.pendek) + '</h1>' + (a0.tanggal ? '<p class="tgl">' + esc(tglPanjang(a0.tanggal)) + '</p>' : '') + (tengah ? a.inti : '') + '<div class="ac-kartu">' + yth(f, kc) + tombol(f) + '</div></div></section>'; };
    const acHero = (f, kc) => { const a = K() ? K().acara(f.kn.kunci, f.pal.n) : { hias: '', inti: '' };
      return '<section class="hero ac-hero" id="hero"><div class="ac-hias" aria-hidden="true">' + a.hias + '</div>' + (kc.sampul ? '<div class="ac-foto"><img src="' + esc(kc.sampul) + '" alt="" referrerpolicy="no-referrer"></div>' : f.kn.kunci === 'pita' ? '' : '<div class="ac-inti">' + a.inti + '</div>') +
        '<div class="hero-teks"><p class="kecil ac-judul">' + esc(kc.judul) + '</p><h2 class="nama-besar">' + dan(kc.pendek) + '</h2>' + ringkas(kc) + (kc.hashtag ? '<p class="tag">' + esc(kc.hashtag) + '</p>' : '') + (((kc.d.kuota || {}).total || kc.d.tampilRsvp !== false) ? '<button type="button" class="btn utama ke-rsvp">Daftar sekarang</button>' : '') + '</div></section>'; };
    return {
      vars,
      pm: (f, i) => {
        if (f.aca) return '<div class="ac-pm"><svg viewBox="0 0 200 30" aria-hidden="true">' + (PMA[f.kn.kunci] || PMA.kaca) + '</svg></div>';
        if (f.pop) return K() ? '<div class="pp-pm">' + K().pernik(f.kn.kunci, f.pal.n) + '</div>' : '';
        if (!G()) return ''; const w = butirWarna(f); return '<div class="pt-pm" aria-hidden="true">' + [1, 0, 3].map((q, x) => '<i>' + G().butir(f.kn.kunci, w[(i + x) % 6], q + (i % 3) * 2 * (q % 2 ? 0 : 1)) + '</i>').join('') + '</div>';
      },
      pembuka: function (f, kc) {
        if (f.aca) return acPembuka(f, kc);
        const buka = kc.tirai ? ' tutup' : '';
        if (f.pet) return '<section class="pembuka pt-pembuka' + buka + '"><i class="pt-langit" aria-hidden="true"></i><div class="pt-atas"><p class="kecil pt-judul">' + esc(kc.judul) + '</p>' + hurufNama(f, kc.pendek, 'h1') + '</div>' + adegan(f, kc) + '<div class="pt-bawah">' + yth(f, kc) + tombol(f) + '</div>' + tabir(f) + '</section>';
        return '<section class="pembuka pp-pembuka' + buka + '"><div class="pp-meja">' + panggungBuku(f, kc, true) + '<div class="pp-sampul"><div class="pp-muka"><i class="pp-bingkai"></i>' + (K() ? K().intip(f.kn.kunci, f.pal.n, kc.c) : '') + '<p class="kecil">' + esc(kc.judul) + '</p><h1 class="nama-besar">' + dan(kc.pendek) + '</h1>' + (kc.a0 && kc.a0.tanggal ? '<p class="tgl">' + tglPendek(kc.a0.tanggal) + '</p>' : '') + '</div><div class="pp-balik"></div></div></div><div class="pp-bawah">' + yth(f, kc) + tombol(f) + '</div></section>';
      },
      hero: function (f, kc) {
        if (f.aca) return acHero(f, kc);
        const hari = kc.a0 ? LK.hari(kc.a0.tanggal) : '', tag = kc.hashtag ? '<p class="tag">' + esc(kc.hashtag) + '</p>' : '';
        if (f.pet) return '<section class="hero pt-hero" id="hero"><i class="pt-langit" aria-hidden="true"></i><div class="hero-teks"><p class="kecil pt-judul">' + esc(kc.judul) + '</p>' + hurufNama(f, kc.pendek, 'h2') + hari + tag + '</div>' + (kc.sampul ? '<div class="pt-foto"><img src="' + esc(kc.sampul) + '" alt="" referrerpolicy="no-referrer"></div>' : '') + adegan(f, kc) + '</section>';
        return '<section class="hero pp-hero" id="hero">' + panggungBuku(f, kc) + '<div class="hero-teks"><p class="kecil">' + esc(kc.judul) + '</p><h2 class="nama-besar">' + dan(kc.pendek) + '</h2>' + hari + tag + '</div>' + (kc.sampul ? '<div class="pp-foto"><img src="' + esc(kc.sampul) + '" alt="" referrerpolicy="no-referrer"></div>' : '') + '</section>';
      },
      potret: function (f, kc, t, i) {
        if (f.pop) return LK.potret(f, kc, t, i).replace('lk-potret', 'pp-potret');
        const u = E.img(t.foto, 700); if (f.pet) return '<div class="pt-potret">' + (u ? '<img src="' + esc(u) + '" alt="' + esc(t.nama || '') + '" loading="lazy" referrerpolicy="no-referrer">' : G() ? G().tokoh(f.kn.kunci, f.pal.n, 'pt-tokoh') : '') + '</div>';
        return '<div class="ac-potret">' + (u ? '<img src="' + esc(u) + '" alt="' + esc(t.nama || '') + '" loading="lazy" referrerpolicy="no-referrer">' : '<span class="inisial">' + esc(inisial(t.nama)) + '</span>') + '</div>';
      },
      gim: function (f, kc) {
        if (!G()) return '';
        return '<section class="sek gim"><h2 class="judul-sek">Main dulu, yuk!</h2><p class="mut">Ketuk 10 ' + GIM[f.kn.kunci] + ' dalam 20 detik.</p><div class="gim-area" data-nama="' + esc(kc.pendek) + '"><div class="gim-papan" hidden><span>⭐ <b class="gim-skor">0</b>/10</span><span>⏱ <b class="gim-waktu">20</b></span></div><div class="gim-lapang" aria-hidden="true"></div><div class="gim-pesan" role="status">' + G().tokoh(f.kn.kunci, f.pal.n, 'pt-tokoh') + '<p>Siap bermain?</p><button type="button" class="btn utama gim-mulai">Mulai main</button></div><canvas class="gim-efek" aria-hidden="true"></canvas></div></section>';
      },
      pasang: function (st, w) {
        const f = st.f;
        // Buku pop-up: lapisan ikut bergerak saat layar disentuh, digulir, atau HP dimiringkan
        if (f.pop) {
          const bk = [...w.querySelectorAll('.pp-buku')], atur = (x, y) => bk.forEach(b => { b.style.setProperty('--ry', (x * 13).toFixed(2) + 'deg'); b.style.setProperty('--rx', (-y * 7).toFixed(2) + 'deg'); });
          const gerak = e => { const r = w.getBoundingClientRect(); atur((e.clientX - r.left) / r.width - .5, (e.clientY - r.top) / r.height - .5); };
          w.addEventListener('pointermove', gerak, { passive: true }); st.lepas.push(() => w.removeEventListener('pointermove', gerak));
          if (st.o.mode === 'live') { let g0 = null; const miring = e => { if (e.gamma == null) return; if (g0 == null) g0 = e.beta || 0; atur(Math.max(-.6, Math.min(.6, e.gamma / 45)), Math.max(-.6, Math.min(.6, ((e.beta || 0) - g0) / 45))); }; window.addEventListener('deviceorientation', miring); st.lepas.push(() => window.removeEventListener('deviceorientation', miring)); }
        }
        const ar = w.querySelector('.gim-area'); if (!ar || !G()) return;
        const lp = ar.querySelector('.gim-lapang'), papan = ar.querySelector('.gim-papan'), pesan = ar.querySelector('.gim-pesan'), skor = ar.querySelector('.gim-skor'), wkt = ar.querySelector('.gim-waktu'), wr = butirWarna(f);
        let n = 0, sisaW = 0, tik = 0, muncul = 0, ke = 0;
        const selesai = menang => {
          clearInterval(tik); clearInterval(muncul); lp.innerHTML = ''; papan.hidden = true; pesan.hidden = false; ar.classList.remove('main');
          pesan.querySelector('p').innerHTML = menang ? '<b>Hebat' + (st.o.to ? ', ' + esc(st.o.to) : '') + '! 🎉</b><br>Kamu siap ke pesta ' + esc(ar.dataset.nama) + '.' : '<b>Dapat ' + n + ' dari 10!</b><br>Sedikit lagi. Coba sekali lagi?'; pesan.querySelector('button').textContent = 'Main lagi';
          if (menang) efek(ar.querySelector('.gim-efek'), 'confetti', st.c, 2600);
        };
        const satu = () => {
          const b = document.createElement('button'); b.type = 'button'; b.tabIndex = -1; b.className = 'gim-b'; const i = ke++;
          b.style.cssText = 'left:' + (6 + Math.random() * 74).toFixed(1) + '%;--lama:' + (3.2 + Math.random() * 1.6).toFixed(2) + 's;--geser:' + ((Math.random() - .5) * 60).toFixed(0) + 'px;--uk:' + (54 + Math.random() * 18).toFixed(0) + 'px';
          b.innerHTML = G().butir(f.kn.kunci, wr[i % 6], i % 6);
          b.addEventListener('animationend', e => { if (e.animationName !== 'gimNaik' && e.target === b || e.animationName === 'gimNaik') b.remove(); });
          b.addEventListener('pointerdown', e => { e.preventDefault(); e.stopPropagation(); if (b.classList.contains('pecah')) return; b.classList.add('pecah'); setTimeout(() => b.remove(), 320); skor.textContent = ++n; if (navigator.vibrate) try { navigator.vibrate(18); } catch (x) { } if (n >= 10) selesai(true); });
          lp.appendChild(b);
        };
        ar.querySelector('.gim-mulai').onclick = () => { n = 0; sisaW = 20; skor.textContent = 0; wkt.textContent = 20; papan.hidden = false; pesan.hidden = true; ar.classList.add('main'); clearInterval(tik); clearInterval(muncul); satu(); satu(); muncul = setInterval(satu, 620); tik = setInterval(() => { wkt.textContent = --sisaW; if (sisaW <= 0) selesai(false); }, 1000); st.timers.push(tik, muncul); };
      },
      thumb: function (f, c, P, tJudul, tNama, tTgl) {
        const isi = '<div class="th-isi"><small>' + tJudul + '</small><b>' + tNama + '</b><em>' + tTgl + '</em></div>', n = f.pal.n, pita = '<span class="th-pita">' + (f.aca ? '📣 Acara' : f.pet ? '🧭 Petualangan' : '📖 Pop-up 3D') + '</span>';
        if (!G() || !K()) return pita + isi;
        if (f.pet) return pita + isi + G().petualang(f.kn.kunci, n, { teks: 'PESTA' });
        if (f.pop) { const kn = f.kn.cocok[0], kr = tokohBuku(f, { d: {}, kat: P.kat || kn, tokoh: [1, 2] }); return pita + K().datar(f.kn.kunci, n, c, kr) + isi; }
        const a = K().acara(f.kn.kunci, n); return '<div class="ac-hias">' + a.hias + '</div>' + pita + '<div class="th-ac-inti">' + a.inti + '</div>' + isi;
      }
    };
  })();
  // ================= SERI SIGNATURE (v3.0) =================
  // Rangkaian bunga, bingkai, karakter, dan pola digambar oleh js/flora.js + js/mewah.js; di sini hanya susunan halamannya.
  const MW = (function () {
    const A = () => window.TSDMewah, KR = () => window.TSDKarakter, dan = t => esc(t).replace(/ &amp; /g, ' <i>&amp;</i> ');
    const img = (f, p, cls) => '<img class="' + cls + '" src="' + A().url(f, p) + '" alt="" aria-hidden="true">';
    const HEWAN = ['kelinci', 'kucing', 'beruang', 'pesta', 'istana'];
    /** Siapa yang digambar di jendela bingkai: pilihan pembeli (d.karakter) > jenis acara. */
    function tokoh(f, d, kat, n) {
      const T = A().resep(f), N = A().nada(f), c1 = N.f[0], c2 = N.f[1] === '#FFFFFF' || N.f[1] === '#FFF4F8' ? N.f[2] : N.f[1];
      const t = LK.tokoh({ kn: { busana: T.busana || 'modern' }, pal: { k: [c1, c2], c: f.pal.c } }, d, kat, n);
      if (T.hijab && !((d || {}).karakter || {}).hijab) t.kr.hijab = true;
      if (T.gb) { const k = (d || {}).karakter || {}; t.kr.hijab = k.hijab === 'ya'; t.gb = true; const kl = { papua: 'gelap', ntt: 'sawo', maluku: 'sawo' }[T.adat] || 'kuning'; t.kr.kulit = k.kulitWanita || k.kulitPria || kl; t.kr.kulitPria = k.kulitPria || k.kulitWanita || kl; if (k.jenis === 'tanpa') t.jenis = 'kosong'; if (/^(pria|wanita)$/.test(t.jenis) || kat !== 'mepandes') return t; t.jenis = 'wanita'; return t; }
      t.hewan = HEWAN.indexOf(T.tokoh) > -1; t.manusia = T.tokoh === 'manusia'; return t;
    }
    function isi(f, t) {
      if (t.gb) return { jenis: t.jenis === 'mono' ? 'umum' : t.jenis, kr: t.kr, mono: false };
      const o = { jenis: t.jenis === 'mono' ? 'umum' : t.jenis, mono: false, manusia: '' };
      if (t.manusia && KR() && t.jenis !== 'mono') o.manusia = t.jenis === 'pasangan' ? KR().pasangan(t.kr) : (t.jenis === 'bayi' ? '<g transform="translate(-6 -50) scale(1.150)">' : '<g>') + KR().tunggal(t.jenis, t.kr) + '</g>';
      o.mono = A().resep(f).tokoh === 'mono' || (t.manusia && !o.manusia); return o;
    }
    function bingkai(f, kc, pakaiFoto) {
      const t = tokoh(f, kc.d, kc.kat, kc.tokoh.length), o = isi(f, t), foto = pakaiFoto && kc.sampul;
      return '<div class="mw-bingkai bk-' + A().resep(f).bingkai + (foto ? ' berfoto' : '') + '"><div class="mw-jendela">' + (foto ? '<img src="' + esc(kc.sampul) + '" alt="" referrerpolicy="no-referrer">' : A().adegan(f, o)) + '</div>' + img(f, 'rangka', 'mw-rangka') + (foto && t.hewan ? A().teman(f, t.jenis) : '') + (!foto && o.mono ? '<span class="mw-mono">' + esc(inisial(kc.pendek.replace('&', ' '))) + '</span>' : '') + '</div>';
    }
    /** Lapisan pembuka khusus v3.0; pembuka lama tetap memakai sinema(). */
    const BUKA = {
      taman: () => '<i class="tm a"></i><i class="tm b"></i><i class="tm c"></i><i class="tm d"></i>' + Array.from({ length: 14 }, (_, k) => '<i class="ks" style="--k:' + k + '"></i>').join(''),
      bulan: () => '<i class="cc"></i>', riak: () => '<i class="cc"></i><i class="cc b"></i><i class="cc c"></i>',
      barisan: () => '<i class="br"></i><i class="br b"></i><i class="br c"></i><i class="br d"></i>',
      pita: f => '<i class="kd kiri"></i><i class="kd kanan"></i><i class="pv"></i><i class="ph"></i>',
      tirai: () => '<i class="tr kiri"></i><i class="tr kanan"></i><i class="tr-atas"></i>',
      awan: () => Array.from({ length: 8 }, (_, k) => '<i class="aw' + (k % 2 ? ' b' : '') + '" style="--k:' + k + '"></i>').join(''),
      sarang: () => Array.from({ length: 60 }, (_, k) => '<i class="hx" style="--x:' + k % 5 + ';--y:' + Math.floor(k / 5) + ';--g:' + Math.floor(k / 5) % 2 + ';--k:' + (k * 7 % 17) + '"></i>').join(''),
      merak: () => '<span class="kipas">' + Array.from({ length: 11 }, (_, k) => '<i style="--k:' + (k - 5) + '"></i>').join('') + '</span>',
      komik: () => '<i class="km a"></i><i class="km b"></i><i class="km c"></i><i class="km d"></i><i class="pow"></i>' + Array.from({ length: 14 }, (_, k) => '<i class="ks" style="--k:' + k + '"></i>').join(''),
      pintu: () => '<i class="pt kiri"><b></b></i><i class="pt kanan"><b></b></i><i class="cahaya"></i>'
    };
    const lapis = f => '<div class="mw-sn">' + (BUKA[f.pembuka] ? '<div class="sn mwn-' + f.pembuka + '" aria-hidden="true">' + BUKA[f.pembuka](f) + '</div>' : sinema(f)) + '</div>';
    const LENCANA = { acara: 'Save the Date', galeri: 'Momen Bahagia', rsvp: 'Kami Menantimu', cerita: 'Perjalanan Kami', hadiah: 'Terima Kasih', rundown: 'Hari Istimewa', video: 'Tayangan', dresscode: 'Warna Busana' };
    const PETA = [['sd', 'sudut'], ['kl', 'kalung'], ['kb', 'kebun'], ['pola', 'pola'], ['kt', 'kartu'], ['kk', 'kaki'], ['ktk', 'kotak'], ['cn', 'cincin'], ['tp', 'topeng'], ['b0', 'b0'], ['b1', 'b1'], ['b2', 'b2'], ['b3', 'b3']];
    /** Setelah tampil, gambar latar diganti versi bitmap: butir melayang dulu, lalu hiasan besar satu per satu. */
    function ringankan(st, w) {
      const r = w.querySelector('.r') || w, f = st.f; if (!A().bitmap || typeof document === 'undefined' || !document.createElement('canvas').toBlob) return;
      const kel = [['b0', 'b1', 'b2', 'b3'], ['pola', 'kt', 'ktk', 'kk'], ['sd'], ['kl'], ['kb'], ['cn']], nm = k => PETA.find(x => x[0] === k)[1], santai = g => window.requestIdleCallback ? requestIdleCallback(g, { timeout: 1500 }) : setTimeout(g, 120); let i = 0;
      const lanjut = () => { if (i >= kel.length || !r.isConnected) return; const g = kel[i++]; Promise.all(g.map(k => A().bitmap(f, nm(k)))).then(u => { if (r.isConnected) g.forEach((k, j) => r.style.setProperty('--mw-' + k, "url('" + u[j] + "')")); }).catch(() => {}).then(() => santai(lanjut)); };
      setTimeout(() => santai(lanjut), 350);
    }
    return {
      siap: () => !!A(),
      isiAdegan: (f, d, kat, n) => isi(f, tokoh(f, d, kat || (f.sg || f.kn).cocok[0], n)),
      /** Tema yang digambar oleh mesin ini: Signature, dan sejak v3.1 juga Kartun, Adat Ceria, serta Aneka Gaya. */
      untuk: f => !!A() && !!f && (f.sig || (f.krt && !!A().resep(f).gb)),
      vars: f => { const u = (k, p) => ';--mw-' + k + ":url('" + A().url(f, p) + "')", n = A().nada(f); return n.f.map((x, i) => ';--mw-f' + (i + 1) + ':' + x).join('') + n.s.map((x, i) => ';--mw-s' + (i + 1) + ':' + x).join('') + ';--mw-g:' + n.g + ';--mw-d:' + n.d[0] + (A().resep(f).gb ? ';--mw-t:' + (A().malam(f) ? 'color-mix(in srgb,' + n.f[0] + ' 62%,#fff)' : window.TSDCeria.tinta(n)) : '') + PETA.map(x => u(x[0], x[1])).join('') + ({ barisan: 'barisan', tirai: 'tirai', awan: 'awan', merak: 'bulu' }[f.pembuka] ? u('bk', 'buka-' + { barisan: 'barisan', tirai: 'tirai', awan: 'awan', merak: 'bulu' }[f.pembuka]) : ''); },
      kelas: f => ' mw mw-' + A().resep(f).kunci + (A().malam(f) ? ' mw-mlm' : '') + (A().resep(f).neon ? ' mw-neon' : '') + (A().resep(f).gb ? ' mw-krt' + (A().resep(f).halus ? ' mw-hls hls-' + A().resep(f).halus : '') + (A().resep(f).komik ? ' mw-komik' : '') : ''),
      pm: (f, i) => img(f, 'pm' + i % 3, 'mw-pm'),
      pembuka: (f, kc) => '<section class="pembuka mw-pembuka' + (kc.tirai ? ' tutup' : '') + '">' + lapis(f) + '<i class="mw-atas" aria-hidden="true"></i><i class="mw-bawah" aria-hidden="true"></i><div class="pb-isi mw-plakat">' + (['segel', 'rasi', 'mekar', 'salju'].indexOf(f.pembuka) > -1 ? puncak(f) : '') +
        (kc.judul ? '<span class="mw-lencana">' + esc(kc.judul) + '</span>' : '') + '<h1 class="nama-besar">' + dan(kc.pendek) + '</h1>' + (kc.a0 ? '<p class="tgl">' + tglPendek(kc.a0.tanggal) + '</p>' : '') + img(f, 'pm1', 'mw-pm kecil-pm') + '<p class="kecil">Kepada Yth.</p><p class="tamu">' + kc.to + '</p><button class="btn utama buka-und">Buka Undangan</button></div></section>',
      hero: (f, kc) => '<section class="hero mw-hero" id="hero"><i class="mw-atas" aria-hidden="true"></i>' + (kc.judul ? '<span class="mw-lencana">' + esc(kc.judul) + '</span>' : '') + bingkai(f, kc, true) + '<div class="hero-teks"><h2 class="nama-besar">' + dan(kc.pendek) + '</h2>' + (kc.a0 ? LK.hari(kc.a0.tanggal) : '') + (kc.hashtag ? '<p class="tag">' + esc(kc.hashtag) + '</p>' : '') + '</div><i class="mw-bawah" aria-hidden="true"></i></section>',
      potret: function (f, kc, t, i) {
        const u = E.img(t.foto, 700), tk = tokoh(f, kc.d, kc.kat, kc.tokoh.length), p = String(t.peran || '').toLowerCase();
        const siapa = tk.jenis === 'pasangan' ? (/pria|putra|laki|suami/.test(p) ? 'pria' : /wanita|putri|perempuan|istri/.test(p) ? 'wanita' : kc.tokoh.length === 2 ? (i ? 'pria' : 'wanita') : '') : tk.jenis === 'mono' ? '' : tk.jenis;
        const kr = siapa === 'pria' ? Object.assign({}, tk.kr, { kulit: tk.kr.kulitPria }) : tk.kr;
        return '<div class="mw-potret">' + (u ? '<img class="mw-foto" src="' + esc(u) + '" alt="' + esc(t.nama || '') + '" loading="lazy" referrerpolicy="no-referrer">' : tk.hewan ? A().potret(f, siapa) : tk.gb ? A().potret(f, siapa || (i ? 'pria' : 'wanita'), kr) : siapa && KR() ? KR().avatar(siapa, kr) : '<span class="inisial">' + esc(inisial(t.nama)) + '</span>') + '<i class="mw-cincin" aria-hidden="true"></i></div>';
      },
      /** Setelah dirakit: variasi panel, lencana bagian, tokoh yang bereaksi saat disentuh. */
      pasang: function (st, w) {
        ringankan(st, w);
        const f = st.f, dua = (st.data.tokoh || []).filter(x => x && (x.nama || x.panggilan)).length === 2;
        [...w.querySelectorAll('.sek')].forEach((s, i) => {
          s.classList.add('mv' + i % 4);
          const k = Object.keys(LENCANA).find(x => s.classList.contains(x)), j = s.querySelector('.judul-sek'); if (!k || !j || (k === 'cerita' && !dua)) return;
          const b = document.createElement('span'); b.className = 'mw-lencana mini'; b.textContent = LENCANA[k]; j.before(b);
        });
        w.querySelectorAll('.mw-bingkai .mw-tokoh').forEach(t => { t.addEventListener('click', () => {
          t.classList.remove('riang'); void t.getBoundingClientRect(); t.classList.add('riang'); setTimeout(() => t.classList.remove('riang'), 1000);
          const wd = t.closest('.mw-bingkai'); for (let i = 0; i < 7; i++) { const h = document.createElement('i'); h.className = 'mw-hati'; h.textContent = i % 3 ? '♥' : '★'; h.style.cssText = '--x:' + (Math.random() * 160 - 80).toFixed(0) + 'px;--t:' + (i * 60) + 'ms;color:var(--mw-f' + (i % 4 + 1) + ')'; wd.appendChild(h); setTimeout(() => h.remove(), 1700); }
        }); });
      },
      /** Gambar kartu katalog dalam bentuk SVG (sumber berkas assets/signature dan cadangan bila berkasnya belum ada). */
      kartu: f => A().url(f, 'mini', isi(f, tokoh(f, null, (f.sg || f.kn).cocok[0], 2))),
      thumb: function (f, c, P, tJudul, tNama, tTgl) {
        const co = (f.sg || f.kn).cocok[0], kat = P.kat || co, t = tokoh(f, null, kat, 2), o = isi(f, t);
        const kode = E.kode(f), siap = o.jenis === isi(f, tokoh(f, null, co, 2)).jenis && !f.kw, ltk = f.sig ? 'signature/' : 'kartu/';
        return '<img class="th-mw" src="' + (siap ? 'assets/' + ltk + kode + '.webp' : A().url(f, 'mini', o)) + '"' + (siap ? ' onerror="Engine.kartuCadang(this,\'' + kode + '\')"' : '') + ' alt="" loading="lazy" decoding="async"><span class="th-pita">' + (f.sig ? '✦ Signature' : { kartun: f.kn.kel === 'superhero' ? '⚡ Superhero' : '🎈 Kartun', ceria: '🏮 Adat Ceria', gaya: '🎨 Aneka Gaya' }[f.kn.seri]) + '</span>' + (o.mono ? '<span class="th-mw-mono">' + (P.nama ? esc(inisial(P.nama.replace(/&/g, ' '))) : 'RD') + '</span>' : '') + '<div class="th-isi"><small>' + tJudul + '</small><b>' + tNama + '</b><em>' + tTgl + '</em></div>';
      }
    };
  })();
  /** Bahan poster (kartu ucapan & konten medsos): bagian gambar tema beserta palet, dipakai poster.js. */
  E.bahanPoster = function (kode, d, kat) {
    const f = E.warnai(E.parse(kode), d && d.warna); if (!f) return null; const c = E.palet(f), o = { f, c, font: E.fontOf(f), gelap: gelap(c), mw: MW.untuk(f) };
    if (o.mw) { const A = window.TSDMewah, T = A.resep(f), n = A.nada(f); Object.assign(o, { n, krt: !!T.gb && !T.halus, halus: T.halus || 0, tinta: T.gb ? (A.malam(f) ? n.f[0] : window.TSDCeria.tinta(n)) : n.g, kalung: A.url(f, 'kalung'), kebun: A.url(f, 'kebun'), pola: A.url(f, 'pola'), jendela: A.url(f, 'jendela', MW.isiAdegan(f, d, kat, ((d && d.tokoh) || []).filter(t => t && t.nama).length || 1)) }); }
    else if (f.luk) { const u = x => new URL('assets/lukis/' + f.kn.kunci + '-' + f.V + '-' + x + '.webp', document.baseURI).href; o.lukis = { s: u('s'), r: u('r') }; }
    return o;
  };
  E.kartuSig = kode => { const f = E.parse(kode); return MW.untuk(f) ? MW.kartu(f) : ''; };
  E.kartuCadang = (im, kode) => { im.onerror = null; const u = E.kartuSig(kode); if (u) im.src = u; };
  // Lingkaran pembuka (gerbang bulan, riak air) dianimasikan lewat properti terdaftar.
  try { if (typeof CSS !== 'undefined' && CSS.registerProperty) CSS.registerProperty({ name: '--mw-r', syntax: '<length>', inherits: false, initialValue: '0px' }); } catch (e) { }
  /** Gambar langsung (SVG) desain v3.2: sampul kartu, adegan kado, atau halaman kalender. */
  E.gambarBr = (f, d) => f.ku ? (window.TSDKreasi ? window.TSDKreasi.sampul(f, d || {}) : '') : f.kb ? (window.TSDBulan ? window.TSDBulan.gambar(f) : '') : window.TSDKado32 ? window.TSDKado32.gambar(f, d || {}) : '';
  E.kartuHidup = (im, kode) => { const f = E.parse(kode), g = f && E.gambarBr(f), pr = im.parentNode; if (g && pr) { pr.innerHTML = g; if (E.muatFont) { const h = E.fontOf(f); E.muatFont([h.judul, h.isi]); } } };
  const spVars = f => f.pal.n.map((x, i) => ';--n' + (i + 1) + ':' + x).join('');
  // ================= UNDANGAN =================
  function rUndangan(st) {
    const d = st.data, f = st.f, c = st.c, O = f.O, o = st.o, live = o.mode === 'live', tirai = live || !!o.putar, story = formatOf(st) === 'story', aplikasi = formatOf(st) === 'aplikasi';
    let urutPm = 0;
    const mw = MW.untuk(f);
    const pm = () => mw ? MW.pm(f, urutPm++) : f.ilu ? '<div class="il-pm">' + IL.pm(f.kn.kunci) + '</div>' : f.luk ? LK.pm(f, c) : f.pus ? PK.pm(f) : f.s28 ? PG.pm(f, urutPm++) : f.kon ? pemisahKon(f.kn.kunci) : pemisah(O);
    const tokoh = (d.tokoh || []).filter(t => t.nama || t.panggilan);
    const pendek = tokoh.map(t => t.panggilan || String(t.nama).split(' ')[0]).join(' & ') || 'Nama Anda';
    const a0 = (d.acara || [])[0];
    const sampul = E.img(d.sampul || (tokoh[0] && tokoh[0].foto), 1400);
    const to = o.to ? esc(o.to) : 'Bapak/Ibu/Saudara/i';
    const kc = { d, c, to, pendek, a0, sampul, tirai, tokoh, judul: d.judul || '', kat: o.kategori || '', sapaan: d.sapaan || '', hashtag: d.hashtag || '', pengisi: (d.pengisi || []).filter(x => x && x.nama), anim: st.pertama && tirai, malam: PK.malamKini(st) };
    const pembuka = mw ? MW.pembuka(f, kc) : f.ilu ? iluPembuka(f, kc) : f.luk ? LK.pembuka(f, kc) : f.pus ? PK.pembuka(f, kc) : f.s28 ? PG.pembuka(f, kc) : f.kon ? konPembuka(f, kc) : '<section class="pembuka' + (tirai ? ' tutup' : '') + '">' + (f.sig ? sinema(f) : sudut(O)) +
      '<div class="pb-isi">' + (f.sig ? puncak(f) : '') + '<p class="kecil">Kepada Yth.</p><p class="tamu">' + to + '</p><div class="garis"></div><p class="kecil">' + esc(d.judul || '') + '</p>' +
      '<h1 class="nama-besar">' + esc(pendek) + '</h1>' + (a0 ? '<p class="tgl">' + tglPendek(a0.tanggal) + '</p>' : '') +
      '<button class="btn utama buka-und">Buka Undangan</button></div></section>';
    const hero = mw ? MW.hero(f, kc) : f.ilu ? iluHero(f, kc) : f.luk ? LK.hero(f, kc) : f.pus ? PK.hero(f, kc) : f.s28 ? PG.hero(f, kc) : f.kon ? konHero(f, kc) : '<section class="hero" id="hero">' + (f.sig ? '<i class="sg-dekor" aria-hidden="true">' + ORN[O] + '</i>' : '') + (f.cover === 1 || f.cover === 6 || f.cover === 7 ? sudut(O) : '') + (f.cover === 7 ? '<i class="gapura" aria-hidden="true"></i>' : '') +
      (f.cover !== 6 ? '<div class="hero-foto">' + (sampul ? '<img src="' + esc(sampul) + '" alt="" referrerpolicy="no-referrer">' : '<span class="inisial">' + esc(inisial(pendek.replace('&', ' '))) + '</span>') + '</div>' : '') +
      '<div class="hero-teks">' + (f.sig ? emblem(f) : '') + '<p class="kecil">' + esc(d.judul || '') + '</p><h2 class="nama-besar">' + esc(pendek) + '</h2>' +
      (a0 ? '<p class="tgl">' + esc(tglPanjang(a0.tanggal)) + '</p>' : '') + (d.hashtag ? '<p class="tag">' + esc(d.hashtag) + '</p>' : '') + '</div></section>';
    const sapaan = (d.sapaan || d.kutipan) ? '<section class="sek sapaan">' + pm() + (d.sapaan ? '<p class="lead">' + nl2br(d.sapaan) + '</p>' : '') +
      (d.kutipan ? '<blockquote>“' + nl2br(d.kutipan) + '”' + (d.kutipanSumber ? '<cite>— ' + esc(d.kutipanSumber) + '</cite>' : '') + '</blockquote>' : '') + '</section>' : '';
    const sTokoh = tokoh.length ? '<section class="sek tokoh">' + pm() + '<div class="tokoh-grid n' + tokoh.length + '">' + tokoh.map((t, i) =>
      (i > 0 && tokoh.length === 2 ? '<div class="dan">&amp;</div>' : '') + '<div class="kartu-tokoh">' + (mw ? MW.potret(f, kc, t, i) : f.luk ? LK.potret(f, kc, t, i) : f.pus ? PK.potret(f, kc, t, i) : f.s28 ? PG.potret(f, kc, t, i) : foto(t.foto, t.nama, 'foto-tokoh')) + '<p class="peran">' + esc(t.peran || '') + '</p><h3>' + esc(t.nama) + '</h3>' +
      (t.ortu ? '<p class="mut">' + nl2br(t.ortu) + '</p>' : '') + (t.ig ? '<a class="ig" href="https://instagram.com/' + esc(t.ig) + '" target="_blank" rel="noopener">@' + esc(t.ig) + '</a>' : '') + '</div>').join('') + '</div></section>' : '';
    const sMakna = f.pus ? PK.makna(f, kc, pm()) : '';
    const t0 = waktuAcara(a0);
    const hitung = d.tampilHitung !== false && t0 ? '<div class="hitung" data-t="' + t0.getTime() + '"><span><b>0</b>Hari</span><span><b>0</b>Jam</span><span><b>0</b>Menit</span><span><b>0</b>Detik</span></div>' : '';
    const sAcara = (d.acara || []).length ? '<section class="sek acara">' + pm() + '<h2 class="judul-sek">Waktu &amp; Tempat</h2>' + hitung + '<div class="acara-list">' + d.acara.map(a => {
      const w = waktuAcara(a), akhir = w ? new Date(w.getTime() + 2 * 36e5) : null;
      const gcal = w ? 'https://calendar.google.com/calendar/render?action=TEMPLATE&text=' + encodeURIComponent(a.nama + ' — ' + pendek) + '&dates=' + w.toISOString().replace(/[-:]|\.\d{3}/g, '') + '/' + akhir.toISOString().replace(/[-:]|\.\d{3}/g, '') + '&location=' + encodeURIComponent((a.tempat || '') + ' ' + (a.alamat || '')) : '';
      return '<div class="kartu-acara"><h3>' + esc(a.nama) + '</h3>' + (mw || f.luk || f.pus || f.s28 ? LK.hari(a.tanggal) : '<p class="tgl-acara">' + esc(tglPanjang(a.tanggal)) + '</p>') + '<p class="jam-acara">' + esc(a.mulai || '') + (a.selesai ? ' – ' + esc(a.selesai) : '') + ' ' + esc(a.zona || '') + '</p>' +
        (a.tempat ? '<p class="tempat">' + esc(a.tempat) + '</p>' : '') + (a.alamat ? '<p class="mut">' + nl2br(a.alamat) + '</p>' : '') +
        (d.tampilPeta !== false && (a.alamat || a.tempat) ? '<div class="peta" data-q="' + esc((a.tempat || '') + ' ' + (a.alamat || '')) + '"><button class="btn kecil garis muat-peta">' + '📍 Tampilkan peta' + '</button></div>' : '') +
        '<div class="aksi">' + (a.peta ? '<a class="btn kecil" href="' + esc(a.peta) + '" target="_blank" rel="noopener">Lihat peta</a>' : '') + (gcal ? '<a class="btn kecil garis" href="' + esc(gcal) + '" target="_blank" rel="noopener">Google Kalender</a><a class="btn kecil garis" href="' + esc(icsUrl(a, w, akhir, pendek)) + '" download="acara.ics">Kalender HP</a>' : '') + '</div></div>';
    }).join('') + '</div>' + (d.livestream ? '<a class="btn utama" href="' + esc(d.livestream) + '" target="_blank" rel="noopener">Tonton siaran langsung</a>' : '') + '</section>' : '';
    // v2.8: bagian untuk seminar, workshop, peresmian, dan gim kecil undangan anak
    const daftarIsi = x => (Array.isArray(x) ? x : String(x || '').split('\n')).map(v => String(v == null ? '' : v).trim()).filter(Boolean).slice(0, 12);
    const ms = d.masalah || {}, mf = d.manfaat || {}, fs = d.fasilitas || {}, so = d.sorotan || {}, ku = d.kuota || {};
    const lMs = daftarIsi(ms.item), lMf = daftarIsi(mf.item), lFs = (fs.item || []).filter(x => x && x.nama), lSo = (so.item || []).filter(x => x && x.nama);
    const sMasalah = lMs.length ? '<section class="sek masalah">' + pm() + '<h2 class="judul-sek">' + esc(ms.judul || 'Apakah Anda sering mengalami ini?') + '</h2><ul class="mslh-list">' + lMs.map((x, i) => '<li style="--k:' + i + '"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M7 7l10 10M17 7L7 17"/></svg></i><span>' + esc(x) + '</span></li>').join('') + '</ul>' + (ms.ajakan ? '<p class="mslh-ajak">' + esc(ms.ajakan) + '</p>' : '') + '</section>' : '';
    const sManfaat = lMf.length ? '<section class="sek manfaat">' + pm() + '<h2 class="judul-sek">' + esc(mf.judul || 'Yang akan Anda dapatkan') + '</h2><ol class="mnf-list">' + lMf.map((x, i) => '<li style="--k:' + i + '"><b>' + (i + 1) + '</b><span>' + esc(x) + '</span></li>').join('') + '</ol></section>' : '';
    const angka = v => Number(String(v == null ? '' : v).replace(/[^0-9]/g, '')) || 0, rp = v => 'Rp' + v.toLocaleString('id-ID'), totFs = lFs.reduce((a, x) => a + angka(x.nilai), 0);
    const sFasilitas = lFs.length ? '<section class="sek fasilitas">' + pm() + '<h2 class="judul-sek">' + esc(fs.judul || 'Fasilitas peserta') + '</h2><div class="fsl-list">' + lFs.map((x, i) => '<div class="kartu-fsl" style="--k:' + i + '"><i aria-hidden="true"><svg viewBox="0 0 24 24"><path d="M5 12.500l4.500 4.500L19 7.500"/></svg></i><span>' + esc(x.nama) + '</span>' + (angka(x.nilai) ? '<em>' + rp(angka(x.nilai)) + '</em>' : '') + '</div>').join('') + '</div>' +
      (totFs ? '<div class="fsl-total"><small>Total nilai</small><s>' + rp(totFs) + '</s><b>' + esc(fs.harga ? (angka(fs.harga) && !/[a-z]/i.test(String(fs.harga).replace(/rp/i, '')) ? rp(angka(fs.harga)) : fs.harga) : 'Gratis') + '</b></div>' : '') + '</section>' : '';
    const sSorotan = lSo.length ? '<section class="sek sorotan">' + pm() + '<h2 class="judul-sek">' + esc(so.judul || 'Sorotan acara') + '</h2><div class="srt-list">' + lSo.map((x, i) => '<div class="kartu-srt">' + (x.foto ? '<img src="' + esc(E.img(x.foto, 700)) + '" alt="' + esc(x.nama) + '" loading="lazy" referrerpolicy="no-referrer">' : '<span class="srt-no">' + pad(i + 1, 2) + '</span>') + '<div><b>' + esc(x.nama) + '</b>' + (x.ket ? '<p>' + nl2br(x.ket) + '</p>' : '') + '</div></div>').join('') + '</div></section>' : '';
    const kuT = angka(ku.total), kuI = Math.min(angka(ku.terisi), kuT), kuWa = String(ku.wa || '').replace(/\D/g, '').replace(/^0/, '62');
    const sKuota = kuT ? '<section class="sek kuota">' + pm() + '<h2 class="judul-sek">' + esc(ku.judul || 'Kuota terbatas') + '</h2><p class="kta-sisa"><b>' + (kuT - kuI) + '</b> dari ' + kuT + ' tempat tersisa</p><div class="kta-bar" role="img" aria-label="Terisi ' + Math.round(kuI / kuT * 100) + ' persen"><i style="--isi:' + (kuI / kuT * 100).toFixed(1) + '%"></i></div><p class="mut">' + kuI + ' orang sudah mendaftar' + (ku.batas ? ' · Tutup ' + esc(tglPanjang(ku.batas)) : '') + '</p>' + (ku.catatan ? '<p>' + nl2br(ku.catatan) + '</p>' : '') +
      (kuWa ? '<a class="btn utama kta-wa" href="https://wa.me/' + kuWa + '?text=' + encodeURIComponent('Halo, saya ' + (o.to || '(nama)') + ' ingin reservasi untuk ' + (d.judul ? d.judul + ' ' : '') + pendek + (a0 && a0.tanggal ? ', ' + tglPanjang(a0.tanggal) : '') + '.') + '" target="_blank" rel="noopener">' + esc(ku.label || 'Reservasi lewat WhatsApp') + '</a>' : d.tampilRsvp !== false ? '<button type="button" class="btn utama ke-rsvp">' + esc(ku.label || 'Daftar sekarang') + '</button>' : '') + '</section>' : '';
    const sMain = f.pet && d.tampilMain !== false ? PG.gim(f, kc) : '';
    // v2.6: rute per kendaraan, penginapan, tanya jawab, turut mengundang
    const ru = d.rute || {}, RUTE = [['umum', 'Kendaraan umum', 'bus'], ['mobil', 'Mobil', 'mobil'], ['motor', 'Sepeda motor', 'motor'], ['parkir', 'Parkir', 'parkir']].filter(x => ru[x[0]]);
    const sRute = RUTE.length || ru.tautan ? '<section class="sek rute">' + pm() + '<h2 class="judul-sek">Rute &amp; Akses</h2><div class="rute-list">' + RUTE.map(x => '<div class="kartu-rute"><i class="ik-rute" aria-hidden="true"><svg viewBox="0 0 24 24">' + IKON_RUTE[x[2]] + '</svg></i><div><b>' + x[1] + '</b><p>' + nl2br(ru[x[0]]) + '</p></div></div>').join('') + '</div>' +
      (ru.tautan ? '<a class="btn kecil" href="' + esc(ru.tautan) + '" target="_blank" rel="noopener">' + esc(ru.label || 'Buka rute yang disarankan') + '</a>' : '') + '</section>' : '';
    const inap = (d.inap || []).filter(x => x && x.nama);
    const sInap = inap.length ? '<section class="sek inap">' + pm() + '<h2 class="judul-sek">Penginapan Terdekat</h2><p class="mut">Untuk tamu dari luar kota.</p><div class="inap-list">' + inap.map(x => '<div class="kartu-inap"><div><b>' + esc(x.nama) + '</b>' + (x.ket ? '<small>' + esc(x.ket) + '</small>' : '') + '</div>' + (x.url ? '<a class="btn kecil garis" href="' + esc(x.url) + '" target="_blank" rel="noopener">Lihat</a>' : '') + '</div>').join('') + '</div></section>' : '';
    const tanya = (d.tanya || []).filter(x => x && x.t && x.j);
    const sTanya = tanya.length ? '<section class="sek tanya">' + pm() + '<h2 class="judul-sek">Tanya Jawab</h2><div class="tanya-list">' + tanya.map(x => '<details><summary>' + esc(x.t) + '</summary><p>' + nl2br(x.j) + '</p></details>').join('') + '</div></section>' : '';
    const turut = String(d.turut || '').split('\n').map(x => x.trim()).filter(Boolean);
    const sTurut = turut.length ? '<section class="sek turut">' + pm() + '<h2 class="judul-sek">Turut Mengundang</h2><ul class="turut-list">' + turut.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></section>' : '';
    const gal = (d.galeri || []).filter(Boolean);
    const sGaleri = gal.length ? '<section class="sek galeri">' + pm() + '<h2 class="judul-sek">Galeri</h2><div class="galeri-grid">' + gal.map((g, i) => '<button class="gal-item" data-i="' + i + '"><img src="' + esc(E.img(g, 800)) + '" alt="Foto ' + (i + 1) + '" loading="lazy" referrerpolicy="no-referrer"></button>').join('') + '</div></section>' : '';
    const sCerita = (d.cerita || []).length ? '<section class="sek cerita">' + pm() + '<h2 class="judul-sek">Cerita Kami</h2><div class="linimasa">' + d.cerita.map(x => '<div class="lm-item"><span class="lm-titik"></span><p class="lm-tgl">' + esc(x.tanggal) + '</p><h3>' + esc(x.judul) + '</h3><p>' + nl2br(x.isi) + '</p></div>').join('') + '</div></section>' : '';
    const sHadiah = ((d.hadiah || []).length || d.alamatKado || d.qris) ? '<section class="sek hadiah">' + pm() + '<h2 class="judul-sek">Tanda Kasih</h2><p class="mut">Doa restu Anda adalah hadiah terindah. Bila ingin memberi tanda kasih, dapat melalui:</p><div class="hadiah-list">' +
      (d.hadiah || []).map(h => '<div class="kartu-rek"><b>' + esc(h.bank) + '</b><p class="norek">' + esc(h.norek) + '</p><p class="mut">a.n. ' + esc(h.an) + '</p><button class="btn kecil salin" data-salin="' + esc(h.norek) + '">Salin nomor</button></div>').join('') +
      (d.qris ? '<div class="kartu-rek kartu-qris"><b>QRIS</b><img src="' + esc(E.img(d.qris, 700)) + '" alt="Kode QRIS" loading="lazy" referrerpolicy="no-referrer"><p class="mut">Pindai dengan aplikasi bank atau e-wallet.</p></div>' : '') +
      (d.alamatKado ? '<div class="kartu-rek"><b>Kirim kado</b><p class="mut">' + nl2br(d.alamatKado) + '</p><button class="btn kecil salin" data-salin="' + esc(d.alamatKado) + '">Salin alamat</button></div>' : '') + '</div></section>' : '';
    const ucapan = (o.rsvp || []);
    const sRsvp = d.tampilRsvp !== false ? '<section class="sek rsvp">' + pm() + '<h2 class="judul-sek">Konfirmasi Kehadiran</h2>' +
      '<form class="form-rsvp"><input name="nama" maxlength="60" placeholder="Nama Anda" value="' + (o.to ? esc(o.to) : '') + '" required><div class="pilih"><label><input type="radio" name="hadir" value="YA" required> Hadir</label><label><input type="radio" name="hadir" value="TIDAK"> Tidak hadir</label><label><input type="radio" name="hadir" value="RAGU"> Ragu</label></div>' +
      '<select name="jumlah"><option value="1">1 orang</option><option value="2">2 orang</option><option value="3">3 orang</option><option value="4">4 orang</option></select>' +
      (daftarMenu(d.menuMakan).length ? '<select name="menu" aria-label="Pilihan menu"><option value="">Pilih menu hidangan</option>' + daftarMenu(d.menuMakan).map(m => '<option>' + esc(m) + '</option>').join('') + '</select>' : '') +
      (d.tampilUcapan !== false ? '<textarea name="ucapan" maxlength="500" rows="3" placeholder="Tulis ucapan & doa"></textarea>' : '') + '<button class="btn utama" type="submit">Kirim</button><p class="pesan-form" role="status"></p></form>' +
      (d.tampilUcapan !== false ? '<div class="ucapan-list">' + ucapan.map(u => '<div class="ucapan"><b>' + esc(u.nama) + '</b> <span class="lbl ' + esc(u.hadir) + '">' + ({ YA: 'Hadir', TIDAK: 'Tidak hadir', RAGU: 'Ragu' }[u.hadir] || '') + '</span><p>' + nl2br(u.ucapan) + '</p></div>').join('') + '</div>' : '') + '</section>' : '';
    const rundown = (d.rundown || []).filter(x => x && x.kegiatan);
    const sRundown = rundown.length ? '<section class="sek rundown">' + pm() + '<h2 class="judul-sek">Susunan Acara</h2><ol class="rundown-list">' + rundown.map(x => '<li><b>' + esc(x.jam || '') + '</b><span>' + esc(x.kegiatan) + '</span></li>').join('') + '</ol></section>' : '';
    const info = (d.pengumuman || []).filter(x => x && (x.judul || x.isi));
    const sInfo = info.length ? '<section class="sek info">' + pm() + '<h2 class="judul-sek">Info Penting</h2><div class="info-list">' + info.map(x => '<div class="kartu-info">' + (x.judul ? '<h3>' + esc(x.judul) + '</h3>' : '') + (x.isi ? '<p>' + nl2br(x.isi) + '</p>' : '') + '</div>').join('') + '</div></section>' : '';
    const vids = daftarVideo(d);
    const sVideo = vids.length ? '<section class="sek video">' + pm() + '<h2 class="judul-sek">' + (vids.length > 1 ? 'Video Kami' : 'Video') + '</h2><div class="video-list n' + Math.min(vids.length, 3) + '">' + vids.map(kartuVideo).join('') + '</div></section>' : '';
    const tamu = o.tamu && d.tampilQr !== false ? o.tamu : null;
    const sQr = tamu ? '<section class="sek qr-tamu">' + pm() + '<h2 class="judul-sek">Kartu Tamu</h2><p class="mut">Tunjukkan kode ini ke penerima tamu saat tiba di lokasi.</p><div class="kartu-qr">' + qrSvg('AAD-' + tamu.kode) + '<b class="kode-qr">' + esc(tamu.kode) + '</b><small>' + esc(tamu.nama) + '</small></div></section>' : '';
    const pengisi = (d.pengisi || []).filter(x => x && x.nama);
    const sPengisi = pengisi.length ? '<section class="sek pengisi">' + pm() + '<h2 class="judul-sek">Pengisi Acara</h2><div class="pengisi-grid">' + pengisi.map(x => '<div class="kartu-pengisi"><small>' + esc(x.peran || '') + '</small><b>' + esc(x.nama) + '</b></div>').join('') + '</div></section>' : '';
    const dc = d.dresscode || {}, dcW = (dc.warna || []).filter(x => /^#[0-9a-f]{6}$/i.test(x || ''));
    const sDresscode = (dc.judul || dcW.length || dc.catatan) ? '<section class="sek dresscode">' + pm() + '<h2 class="judul-sek">Dresscode</h2>' + (dc.judul ? '<p class="dc-judul">' + esc(dc.judul) + '</p>' : '') +
      (dcW.length ? '<div class="dc-warna">' + dcW.map(x => '<i style="--w:' + x + '" title="' + x + '"></i>').join('') + '</div>' : '') + (dc.catatan ? '<p>' + nl2br(dc.catatan) + '</p>' : '') + (dc.hindari ? '<p class="dc-hindari"><b>Mohon hindari:</b> ' + esc(dc.hindari) + '</p>' : '') + '</section>' : '';
    const kontak = (d.kontak || []).filter(x => x && (x.nama || x.wa));
    const sKontak = kontak.length ? '<section class="sek kontak">' + pm() + '<h2 class="judul-sek">Narahubung</h2><p class="mut">Ada pertanyaan? Hubungi kami:</p><div class="kontak-list">' + kontak.map(x => '<div class="kartu-kontak"><div><b>' + esc(x.nama || 'Panitia') + '</b>' + (x.peran ? '<small>' + esc(x.peran) + '</small>' : '') + '</div>' +
      (x.wa ? '<a class="btn kecil" href="https://wa.me/' + esc(String(x.wa).replace(/^0/, '62').replace(/\D/g, '')) + '" target="_blank" rel="noopener">WhatsApp</a>' : '') + '</div>').join('') + '</div></section>' : '';
    const ket = String(d.ketentuan || '').split('\n').map(x => x.trim()).filter(Boolean);
    const sKetentuan = ket.length ? '<section class="sek ketentuan">' + pm() + '<h2 class="judul-sek">Ketentuan</h2><ul class="ket-list">' + ket.map(x => '<li>' + esc(x) + '</li>').join('') + '</ul></section>' : '';
    const lgk = laguKami(d.laguKami, !live), sLagu = lgk ? '<section class="sek lagu">' + pm() + '<h2 class="judul-sek">' + (tokoh.length === 2 ? 'Lagu Kami' : 'Lagu Pilihan') + '</h2>' + lgk + '</section>' : '';
    const sPenutup = '<section class="sek penutup">' + pm() + (d.penutup ? '<p class="lead">' + nl2br(d.penutup) + '</p>' : '') + '<p class="kecil">Kami yang berbahagia,</p><h2 class="nama-besar">' + esc(pendek) + '</h2>' + (d.hashtag ? '<p class="tag">' + esc(d.hashtag) + '</p>' : '') + (d.kreditMusik ? '<p class="kredit">♪ ' + esc(d.kreditMusik) + '</p>' : '') + '</section>';
    const ambien = f.sig || f.ilu || f.luk || f.pus || f.s28 || f.krt ? '<div class="ambien am-' + (f.sig ? f.sg.ambien : f.kn.partikel) + '" aria-hidden="true">' + '<i></i>'.repeat(mw ? 16 : 12) + '</div>' : '';
    const ekor = musikTombol(st, E.musikUrl(d.musik)) + '<div class="lightbox" hidden><button class="tutup-lb" aria-label="Tutup">×</button><img alt=""></div>';
    if (story) {
      // Mode Story: tiap bagian jadi satu layar penuh, maju otomatis seperti story media sosial
      const slides = [];
      if (!tirai) slides.push({ h: pembuka, dur: 0 });
      slides.push({ h: hero, dur: 5 });
      const peranJudul = tokoh.length === 2 ? 'Mempelai' : 'Profil';
      [[sapaan, 7, 'Salam'], [sTokoh, 6, peranJudul], [sMakna, 8, f.pus && PK.sk(f) ? 'Cerita rumah' : 'Makna kain'], [sMasalah, 8, 'Tantangan'], [sManfaat, 8, 'Manfaat'], [sSorotan, 8, 'Sorotan'], [sFasilitas, 8, 'Fasilitas'], [sAcara, 8, 'Waktu & tempat'], [sMain, 0, 'Main dulu'], [sKuota, 0, 'Kuota'], [sRute, 8, 'Rute & akses'], [sRundown, 7, 'Susunan acara'], [sPengisi, 7, 'Pengisi acara'], [sInfo, 7, 'Info penting'], [sDresscode, 6, 'Dresscode'], [sGaleri, 7, 'Galeri'], [sVideo, 0, 'Video'], [sCerita, 8, 'Cerita'], [sLagu, 0, tokoh.length === 2 ? 'Lagu kami' : 'Lagu pilihan'], [sHadiah, 0, 'Tanda kasih'], [sRsvp, 0, 'Konfirmasi'], [sQr, 0, 'Kartu tamu'], [sKetentuan, 0, 'Ketentuan'], [sTanya, 0, 'Tanya jawab'], [sInap, 0, 'Penginapan'], [sKontak, 0, 'Narahubung'], [sTurut, 7, 'Turut mengundang'], [sPenutup + brand(st), 0, 'Penutup']]
        .forEach(x => { if (x[0] && x[0] !== brand(st)) slides.push({ h: x[0], dur: x[1], j: x[2] }); });
      slides[tirai ? 0 : 1].j = 'Sampul'; if (!tirai) slides[0].j = 'Pembuka';
      st.wrap.innerHTML = (tirai ? pembuka : '') + '<div class="story' + (d.storyAuto === false ? ' manual' : '') + '" tabindex="0" aria-roledescription="story" aria-label="Undangan dalam mode story. Ketuk kanan untuk lanjut, kiri untuk kembali.">' +
        '<div class="st-bar">' + slides.map(x => '<i data-dur="' + x.dur + '"><b></b></i>').join('') + '</div>' +
        '<div class="st-alat"><button class="st-auto" aria-label="Putar otomatis" aria-pressed="' + (d.storyAuto !== false) + '"></button><button class="st-menu" aria-label="Daftar bagian">☰</button></div>' +
        '<nav class="st-daftar" hidden><b>Lompat ke</b>' + slides.map((x, i) => '<button data-ke="' + i + '"><i>' + (i + 1) + '</i>' + esc(x.j || '') + '</button>').join('') + '</nav>' +
        slides.map((x, i) => '<div class="st-slide" data-i="' + i + '" data-j="' + esc(x.j || '') + '">' + x.h + '</div>').join('') +
        '<button class="st-nav kiri" aria-label="Sebelumnya">‹</button><button class="st-nav kanan" aria-label="Berikutnya">›</button><p class="st-hint">Ketuk untuk lanjut ›</p></div>' + dok(d, sRsvp, sHadiah, tamu) + ambien + ekor;
    } else if (aplikasi) {
      // Mode Aplikasi: tiap bagian jadi halaman penuh, pindah lewat menu tab di bawah
      const hal = [];
      if (!tirai) hal.push({ h: pembuka, j: 'Sampul', ik: 'amplop' });
      hal.push({ h: hero, j: 'Beranda', ik: 'rumah' });
      [[sapaan, 'Salam', 'surat'], [sTokoh, tokoh.length === 2 ? 'Mempelai' : 'Profil', 'orang'], [sMakna, 'Makna', 'surat'], [sMasalah, 'Tantangan', 'tanya'], [sManfaat, 'Manfaat', 'centang'], [sSorotan, 'Sorotan', 'bintang'], [sFasilitas, 'Fasilitas', 'kado'], [sAcara, 'Acara', 'kalender'], [sMain, 'Main', 'gim'], [sKuota, 'Kuota', 'orang'], [sRute, 'Rute', 'peta'], [sRundown, 'Susunan', 'daftar'], [sPengisi, 'Pengisi', 'mic'], [sInfo, 'Info', 'info'], [sDresscode, 'Dresscode', 'baju'],
        [sGaleri, 'Galeri', 'foto'], [sVideo, 'Video', 'putar'], [sCerita, 'Cerita', 'hati'], [sLagu, 'Lagu', 'musik'], [sHadiah, 'Kado', 'kado'], [sRsvp, 'RSVP', 'pesan'], [sQr, 'QR Tamu', 'qr'], [sKetentuan, 'Ketentuan', 'centang'], [sTanya, 'Tanya', 'tanya'], [sInap, 'Inap', 'kasur'], [sKontak, 'Kontak', 'telepon'], [sTurut, 'Keluarga', 'orang'], [sPenutup + brand(st), 'Penutup', 'bintang']]
        .forEach(x => { if (x[0] && x[0] !== brand(st)) hal.push({ h: x[0], j: x[1], ik: x[2] }); });
      st.wrap.innerHTML = (tirai ? pembuka : '') + '<div class="app"><div class="app-hal">' + hal.map((x, i) => '<div class="ap-hal" data-i="' + i + '" data-j="' + esc(x.j) + '">' + x.h + '</div>').join('') + '</div>' +
        '<nav class="app-tab" aria-label="Menu undangan">' + hal.map((x, i) => '<button data-ke="' + i + '" aria-label="' + esc(x.j) + '"><svg viewBox="0 0 24 24" aria-hidden="true">' + (IKON_TAB[x.ik] || IKON_TAB.bintang) + '</svg><span>' + esc(x.j) + '</span></button>').join('') + '</nav></div>' + ambien + ekor;
    } else {
      st.wrap.innerHTML = '<div class="scroller">' + pembuka + '<main class="isi">' + hero + sapaan + sTokoh + sMakna + sMasalah + sManfaat + sSorotan + sFasilitas + sAcara + sMain + sKuota + sRute + sRundown + sPengisi + sInfo + sDresscode + sGaleri + sVideo + sCerita + sLagu + sHadiah + sRsvp + sQr + sKetentuan + sTanya + sInap + sKontak + sTurut + sPenutup + brand(st) + '</main></div>' + dok(d, sRsvp, sHadiah, tamu) + ambien + ekor;
    }
    const w = st.wrap;
    let ctl = null;
    pasangMusik(st, false);
    if (f.pus) PK.pasang(st, w);
    if (f.s28) PG.pasang(st, w, () => ctl);
    if (mw) MW.pasang(st, w);
    ctl = story ? pasangStory(st, w, live) : aplikasi ? pasangApp(st, w) : null;
    pasangDok(st, w, ctl, tamu);
    pasangLagu(st, w, story || aplikasi);
    w.querySelectorAll('.muat-peta').forEach(b => { b.onclick = () => { const p = b.parentNode; p.innerHTML = '<iframe title="Peta lokasi" loading="lazy" referrerpolicy="no-referrer-when-downgrade" src="https://maps.google.com/maps?q=' + encodeURIComponent(p.dataset.q) + '&z=15&output=embed"></iframe>'; }; });
    w.querySelectorAll('.putar-video').forEach(b => { b.onclick = () => { const v = b.parentNode; v.innerHTML = v.dataset.yt ? '<iframe title="Video" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media; picture-in-picture" allowfullscreen src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.dataset.yt) + '?autoplay=1&rel=0"></iframe>' : '<iframe title="Video" allow="autoplay; fullscreen" allowfullscreen src="https://drive.google.com/file/d/' + encodeURIComponent(v.dataset.dr) + '/preview"></iframe>'; if (st.audio && !st.audio.paused) { st.audio.pause(); const mb = w.querySelector('.musik'); if (mb) mb.classList.remove('main'); } }; });
    const btnBuka = w.querySelector('.buka-und');
    btnBuka.onclick = () => {
      const pb = w.querySelector('.pembuka');
      if (tirai) {
        const lama = f.sig || mw ? 2300 : f.pus ? 1650 : f.pop ? 3100 : f.pet ? 2100 : f.aca ? 1700 : 900;
        pb.classList.add('terbuka'); w.classList.add('dibuka');
        st.timers.push(setTimeout(() => { pb.remove(); w.classList.add('sudah'); if (o.putar) o.putar = false; if (ctl) ctl.mulai(); }, lama));
        if (ctl) ctl.siap();
      } else if (ctl) ctl.ke(1);
      else w.querySelector('#hero').scrollIntoView({ behavior: 'smooth' });
      if (st.audio) st.audio.play().then(() => w.querySelector('.musik').classList.add('main')).catch(() => {});
    };
    if (!tirai && ctl) ctl.mulai();
    const dkr = f.sig && !story && live ? [...w.querySelectorAll('.sg-dekor')] : [];
    if (dkr.length) {
      // parallax ringan untuk dekor tema Signature
      const sc = w.querySelector('.scroller'); let raf = 0;
      const gulir = () => { if (raf) return; raf = requestAnimationFrame(() => { raf = 0; dkr.forEach(e => e.style.setProperty('--sy', sc.scrollTop)); }); };
      sc.addEventListener('scroll', gulir, { passive: true });
    }
    const hb = w.querySelector('.hitung');
    if (hb) {
      const tick = () => { const s = sisa(+hb.dataset.t - Date.now()), b = hb.querySelectorAll('b'); [s.d, s.h, s.m, s.s].forEach((v, i) => { b[i].textContent = v; }); };
      tick(); st.timers.push(setInterval(tick, 1000));
    }
    w.querySelectorAll('.salin').forEach(b => { b.onclick = () => salin(b.dataset.salin, b); });
    w.querySelectorAll('.ke-rsvp').forEach(b => { b.onclick = () => { if (ctl) ctl.keBagian('.sek.rsvp'); else { const q = w.querySelector('.sek.rsvp'); if (q) q.scrollIntoView({ behavior: 'smooth' }); } }; });
    const lb = w.querySelector('.lightbox');
    w.querySelectorAll('.gal-item').forEach(b => { b.onclick = () => { lb.querySelector('img').src = E.img(gal[+b.dataset.i], 1600); lb.hidden = false; }; });
    lb.onclick = e => { if (e.target !== lb.querySelector('img')) lb.hidden = true; };
    const fm = w.querySelector('.form-rsvp');
    if (fm && fm.menu) { const sinkronMenu = () => { const h = fm.querySelector('input[name=hadir]:checked'); fm.menu.hidden = !h || h.value !== 'YA'; }; fm.addEventListener('change', sinkronMenu); sinkronMenu(); }
    if (fm) fm.onsubmit = e => {
      e.preventDefault();
      const fd = Object.fromEntries(new FormData(fm).entries()), msg = fm.querySelector('.pesan-form'), btn = fm.querySelector('button[type=submit]');
      if (!fd.nama || fd.nama.trim().length < 2) { msg.textContent = 'Nama wajib diisi.'; return; }
      if (!fd.hadir) { msg.textContent = 'Pilih konfirmasi kehadiran.'; return; }
      btn.disabled = true; msg.textContent = 'Mengirim…';
      const kirim = o.hooks && o.hooks.rsvp ? o.hooks.rsvp(fd) : Promise.resolve({ success: true, message: 'Pratinjau: ucapan tidak benar-benar dikirim.' });
      kirim.then(r => {
        btn.disabled = false; msg.textContent = r.message || (r.success ? 'Terima kasih!' : 'Gagal mengirim.');
        if (r.success) {
          fm.reset();
          if (fd.ucapan) { const l = w.querySelector('.ucapan-list'); if (l) l.insertAdjacentHTML('afterbegin', '<div class="ucapan baru"><b>' + esc(fd.nama) + '</b> <span class="lbl ' + esc(fd.hadir) + '">' + ({ YA: 'Hadir', TIDAK: 'Tidak hadir', RAGU: 'Ragu' }[fd.hadir]) + '</span><p>' + nl2br(fd.ucapan) + '</p></div>'); }
        }
      }).catch(() => { btn.disabled = false; msg.textContent = 'Koneksi bermasalah. Coba lagi.'; });
    };
    if (story || aplikasi) return;
    if (live && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(es => es.forEach(x => { if (x.isIntersecting) { x.target.classList.add('tampak'); io.unobserve(x.target); } }), { threshold: .12 });
      w.querySelectorAll('.sek').forEach(s => io.observe(s));
    } else w.querySelectorAll('.sek').forEach(s => s.classList.add('tampak'));
  }

  // ---------------- Mode Story ----------------
  function pasangStory(st, w, live) {
    const box = w.querySelector('.story'), slides = [...box.querySelectorAll('.st-slide')], bars = [...box.querySelectorAll('.st-bar i')];
    const n = slides.length, hint = box.querySelector('.st-hint'), daftar = box.querySelector('.st-daftar'), tAuto = box.querySelector('.st-auto');
    let i = Math.min(st.si || 0, n - 1), jalan = false, tahan = 0, otomatis = !box.classList.contains('manual');
    const tandai = () => {
      slides.forEach((s, k) => { s.classList.toggle('aktif', k === i); s.classList.toggle('lalu', k < i); s.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
      bars.forEach((b, k) => { b.className = k < i ? 'lalu' : ''; });
      const b = bars[i], dur = +b.dataset.dur;
      void b.offsetWidth;
      b.className = 'kini' + (dur && jalan && otomatis ? '' : ' tetap'); b.style.setProperty('--dur', (dur || 6) + 's');
      daftar.querySelectorAll('[data-ke]').forEach(x => x.classList.toggle('aktif', +x.dataset.ke === i));
      st.wrap.classList.toggle('di-sampul', !!slides[i].querySelector('.pembuka'));
      slides[i].querySelectorAll('.sek').forEach(x => x.classList.remove('tampak'));
      st.timers.push(setTimeout(() => slides[i].querySelectorAll('.sek').forEach(x => x.classList.add('tampak')), 40));
      box.classList.toggle('awal', i === 0); box.classList.toggle('akhir', i === n - 1);
      st.si = i;
    };
    const ke = k => { if (k < 0 || k >= n) return; if (k !== i && st.tutupLagu) st.tutupLagu(); i = k; box.classList.remove('jeda'); tandai(); if (k > 0 && hint) hint.classList.add('hilang'); };
    const maju = () => { if (i < n - 1) ke(i + 1); };
    bars.forEach(b => b.addEventListener('animationend', () => { if (b.classList.contains('kini') && jalan) maju(); }));
    const interaktif = t => t.closest('a,button,input,select,textarea,label,form,.gim-area,.gal-item,.kartu-rek,.lightbox,.st-daftar,.st-alat,iframe,.peta,.video-bingkai,.kartu-qr');
    let x0 = 0, y0 = 0, t0 = 0;
    box.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; t0 = Date.now(); if (!interaktif(e.target)) tahan = setTimeout(() => box.classList.add('jeda'), 220); });
    box.addEventListener('pointerup', e => {
      clearTimeout(tahan);
      const dx = e.clientX - x0, dy = e.clientY - y0, lama = Date.now() - t0;
      if (box.classList.contains('jeda') && lama > 220 && Math.abs(dx) < 12) { box.classList.remove('jeda'); return; }
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy) * 1.4) { dx < 0 ? maju() : ke(i - 1); return; }
      if (interaktif(e.target) || Math.abs(dy) > 12) return;
      const r = box.getBoundingClientRect();
      (e.clientX - r.left) < r.width * .3 ? ke(i - 1) : maju();
    });
    tAuto.addEventListener('pointerup', e => { e.stopPropagation(); otomatis = !otomatis; box.classList.toggle('manual', !otomatis); tAuto.setAttribute('aria-pressed', String(otomatis)); tandai(); });
    box.querySelector('.st-menu').addEventListener('pointerup', e => { e.stopPropagation(); daftar.hidden = !daftar.hidden; box.classList.toggle('jeda', !daftar.hidden); });
    daftar.addEventListener('pointerup', e => { e.stopPropagation(); const b = e.target.closest('[data-ke]'); if (b) { daftar.hidden = true; ke(+b.dataset.ke); } else if (e.target === daftar) { daftar.hidden = true; box.classList.remove('jeda'); } });
    box.querySelector('.st-nav.kiri').addEventListener('pointerup', e => { e.stopPropagation(); ke(i - 1); });
    box.querySelector('.st-nav.kanan').addEventListener('pointerup', e => { e.stopPropagation(); maju(); });
    box.addEventListener('keydown', e => { if (e.target !== box) return; if (e.key === 'ArrowRight' || e.key === ' ') { e.preventDefault(); maju(); } else if (e.key === 'ArrowLeft') { e.preventDefault(); ke(i - 1); } });
    box.addEventListener('focusin', e => { if (e.target.matches('input,textarea,select')) box.classList.add('jeda'); });
    slides.forEach(s => s.addEventListener('scroll', () => { if (s.scrollTop > 8) box.classList.add('jeda'); }, { passive: true }));
    const vis = () => { if (document.hidden) box.classList.add('jeda'); };
    document.addEventListener('visibilitychange', vis);
    st.lepas.push(() => document.removeEventListener('visibilitychange', vis));
    tandai();
    return {
      siap: () => {},
      mulai: () => { jalan = true; tandai(); },
      ke: k => { jalan = true; ke(k); },
      keBagian: sel => { const k = slides.findIndex(s => s.querySelector(sel)); if (k > -1) { jalan = true; ke(k); } return k > -1; }
    };
  }

  // ---------------- Mode Aplikasi: halaman penuh + menu tab bawah ----------------
  const IKON_TAB = {
    peta: '<path d="M12 21s7-6.2 7-11.5A7 7 0 0 0 5 9.500C5 14.800 12 21 12 21z"/><circle cx="12" cy="9.500" r="2.500"/>', tanya: '<circle cx="12" cy="12" r="9"/><path d="M9.500 9.500a2.500 2.500 0 1 1 3.600 2.200c-.8.4-1.100.9-1.100 1.800M12 16.500h.01"/>', kasur: '<path d="M3 18v-8M3 14h18v4M21 14a4 4 0 0 0-4-4h-6v4"/><circle cx="7" cy="11.500" r="1.600"/>',
    gim: '<rect x="2" y="7" width="20" height="11" rx="5.500"/><path d="M7 10.500v4M5 12.500h4M15.500 11.500h.01M18 14h.01"/>', amplop: '<path d="M3 7l9 6 9-6M3 7v10h18V7z"/>', rumah: '<path d="M3 11l9-7 9 7M5 10v10h14V10"/>', surat: '<path d="M4 5h16v14H4zM8 9h8M8 13h8M8 17h5"/>',
    orang: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1-4 4-6 8-6s7 2 8 6"/>', kalender: '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>',
    daftar: '<path d="M9 6h12M9 12h12M9 18h12M4 6h.01M4 12h.01M4 18h.01"/>', mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>',
    info: '<circle cx="12" cy="12" r="9"/><path d="M12 11v6M12 7.5h.01"/>', baju: '<path d="M8 3l4 3 4-3 5 4-3 4-2-1v11H8V10l-2 1-3-4z"/>', foto: '<rect x="3" y="5" width="18" height="15" rx="2"/><circle cx="9" cy="11" r="2"/><path d="M21 17l-6-6-9 9"/>',
    musik: '<path d="M9 18V5l11-2v13"/><circle cx="6.5" cy="18" r="2.5"/><circle cx="17.5" cy="16" r="2.5"/>',
    putar: '<circle cx="12" cy="12" r="9"/><path d="M10 8l6 4-6 4z"/>', hati: '<path d="M12 20s-7-4.5-9-9a5 5 0 0 1 9-3 5 5 0 0 1 9 3c-2 4.5-9 9-9 9z"/>', kado: '<rect x="3" y="9" width="18" height="12" rx="1"/><path d="M3 13h18M12 9v12M12 9c-2-4-7-4-6-1s6 1 6 1 5 2 6-1-4-3-6 1"/>',
    pesan: '<path d="M4 5h16v11H9l-5 4z"/>', qr: '<path d="M4 4h6v6H4zM14 4h6v6h-6zM4 14h6v6H4zM14 14h3v3h-3zM20 20h.01M17 20h.01M20 17h.01"/>', centang: '<rect x="4" y="3" width="16" height="18" rx="2"/><path d="M8 12l3 3 5-6"/>',
    telepon: '<path d="M5 4h4l2 5-3 2a11 11 0 0 0 5 5l2-3 5 2v4a2 2 0 0 1-2 2A17 17 0 0 1 3 6a2 2 0 0 1 2-2z"/>', bintang: '<path d="M12 3l2.8 5.8 6.2.9-4.5 4.4 1 6.2L12 17.4l-5.5 2.9 1-6.2L3 9.7l6.2-.9z"/>'
  };
  function pasangApp(st, w) {
    const box = w.querySelector('.app'), hal = [...box.querySelectorAll('.ap-hal')], tab = [...box.querySelectorAll('.app-tab [data-ke]')], nav = box.querySelector('.app-tab');
    let i = Math.min(st.ai || 0, hal.length - 1);
    const tandai = () => {
      hal.forEach((h, k) => { h.classList.toggle('aktif', k === i); h.classList.toggle('kiri', k < i); h.setAttribute('aria-hidden', k === i ? 'false' : 'true'); });
      tab.forEach((b, k) => { b.classList.toggle('aktif', k === i); b.setAttribute('aria-current', k === i ? 'page' : 'false'); });
      const b = tab[i]; if (b && nav.scrollTo) nav.scrollTo({ left: b.offsetLeft - nav.clientWidth / 2 + b.offsetWidth / 2, behavior: 'smooth' });
      hal[i].scrollTop = 0;
      hal[i].querySelectorAll('.sek').forEach(x => x.classList.remove('tampak'));
      st.timers.push(setTimeout(() => hal[i].querySelectorAll('.sek').forEach(x => x.classList.add('tampak')), 40));
      st.wrap.classList.toggle('di-sampul', !!hal[i].querySelector('.pembuka'));
      st.ai = i;
    };
    const ke = k => { if (k < 0 || k >= hal.length || k === i) return; if (st.tutupLagu) st.tutupLagu(); i = k; tandai(); };
    nav.addEventListener('click', e => { const b = e.target.closest('[data-ke]'); if (b) ke(+b.dataset.ke); });
    let x0 = 0, y0 = 0;
    box.addEventListener('pointerdown', e => { x0 = e.clientX; y0 = e.clientY; });
    box.addEventListener('pointerup', e => {
      if (e.target.closest('.app-tab,input,textarea,select,iframe,.lightbox,.galeri-grid,.gim-area.main')) return;
      const dx = e.clientX - x0, dy = e.clientY - y0;
      if (Math.abs(dx) > 60 && Math.abs(dx) > Math.abs(dy) * 1.5) ke(i + (dx < 0 ? 1 : -1));
    });
    tandai();
    return { siap: () => {}, mulai: () => {}, ke: ke, keBagian: sel => { const k = hal.findIndex(h => h.querySelector(sel)); if (k > -1) ke(k); return k > -1; } };
  }
  /** Tautan berkas kalender (.ics) untuk kalender HP (iPhone, Outlook, dll). */
  function icsUrl(a, mulai, akhir, judul) {
    const z = t => t.toISOString().replace(/[-:]|\.\d{3}/g, ''), x = t => String(t || '').replace(/[,;\\]/g, m => '\\' + m).replace(/\n/g, ' ');
    return 'data:text/calendar;charset=utf-8,' + encodeURIComponent(['BEGIN:VCALENDAR', 'VERSION:2.0', 'PRODID:-//AA_Digital//Undangan//ID', 'BEGIN:VEVENT', 'UID:' + mulai.getTime() + '-' + String(a.nama || '').length + '@aa-digital',
      'DTSTAMP:' + z(mulai), 'DTSTART:' + z(mulai), 'DTEND:' + z(akhir), 'SUMMARY:' + x((a.nama || 'Acara') + ' — ' + judul), 'LOCATION:' + x((a.tempat || '') + ' ' + (a.alamat || '')), 'END:VEVENT', 'END:VCALENDAR'].join('\r\n'));
  }

  // ---------------- Seri Konsep: paspor, boarding pass, playlist, penghargaan, koran, tiket konser ----------------
  const IKON_KN = {
    pesawat: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M21.5 15.5v-2L13.5 8.5V3.8a1.5 1.5 0 0 0-3 0v4.7l-8 5v2l8-2.4v4.8L8.3 19.4V21l3.7-1 3.7 1v-1.6l-2.2-1.5v-4.8z"/></svg>',
    bintang: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17.1l-5.9 3.2 1.3-6.5-4.9-4.5 6.6-.8z"/></svg>',
    putar: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M8 5.5v13l11-6.5z"/></svg>',
    mundur: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M6 5h2v14H6zM20 5v14L9 12z"/></svg>',
    maju: '<svg viewBox="0 0 24 24" aria-hidden="true"><path fill="currentColor" d="M16 5h2v14h-2zM4 5v14l11-7z"/></svg>',
    acak: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M3 6h3l11 12h4M3 18h3l3-3.4M14 9.4L17 6h4M18 3l3 3-3 3M18 15l3 3-3 3"/></svg>',
    ulang: '<svg viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><path d="M4 11V9a3 3 0 0 1 3-3h13M17 3l3 3-3 3M20 13v2a3 3 0 0 1-3 3H4M7 21l-3-3 3-3"/></svg>',
    piala: '<svg viewBox="0 0 64 64" aria-hidden="true"><path fill="currentColor" d="M18 6h28v14c0 11-6 18-14 20-8-2-14-9-14-20z"/><path fill="none" stroke="currentColor" stroke-width="3.5" d="M18 10H9c0 9 4 14 10 15M46 10h9c0 9-4 14-10 15"/><path fill="currentColor" d="M28 40h8v9h-8zM20 49h24v7H20z"/><path fill="var(--bg)" opacity=".55" d="M32 13l2.4 4.9 5.4.8-3.9 3.8.9 5.4-4.8-2.5-4.8 2.5.9-5.4-3.9-3.8 5.4-.8z"/></svg>',
    globe: '<svg viewBox="0 0 64 64" aria-hidden="true" fill="none" stroke="currentColor" stroke-width="2"><circle cx="32" cy="32" r="22"/><ellipse cx="32" cy="32" rx="10" ry="22"/><path d="M10 32h44M14 20h36M14 44h36"/><path fill="currentColor" stroke="none" d="M32 29c-2.5-4-9-2-7 3 1.5 3.5 7 6.5 7 6.5s5.5-3 7-6.5c2-5-4.5-7-7-3z"/><path d="M6 14l10 3M48 47l10 3" stroke-width="1.4"/></svg>'
  };
  const kodeBatang = (teks, n) => { let h = 7; String(teks).split('').forEach(c => { h = (h * 31 + c.charCodeAt(0)) >>> 0; }); return '<span class="kn-barcode" aria-hidden="true">' + Array.from({ length: n || 38 }, () => { h = (h * 1103515245 + 12345) >>> 0; return '<i style="width:' + (1 + (h >>> 16) % 3) + 'px"></i>'; }).join('') + '</span>'; };
  const huruf = t => String(t || '').toUpperCase().normalize('NFD').replace(/[^A-Z ]/g, '').trim();
  function mrz(kc) {
    const n = (kc.tokoh.map(t => huruf(t.panggilan || t.nama).replace(/\s+/g, '<')).join('<<') || huruf(kc.pendek).replace(/\s+/g, '<'));
    const tg = kc.a0 && kc.a0.tanggal ? kc.a0.tanggal.slice(2).replace(/-/g, '') : '000000';
    return [('P<IDN' + n + '<'.repeat(44)).slice(0, 44), ('AA' + tg + '<<HARI<BAHAGIA<<' + '<'.repeat(44)).slice(0, 44)].map(x => esc(x));
  }
  function pemisahKon(k) {
    if (k === 'paspor') return '<div class="pemisah kn-pm" aria-hidden="true"><span class="kn-pm-mrz">&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</span>' + IKON_KN.pesawat + '<span class="kn-pm-mrz">&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;&lt;</span></div>';
    if (k === 'boarding') return '<div class="pemisah kn-pm" aria-hidden="true"><span></span>' + IKON_KN.pesawat + '<span></span></div>';
    if (k === 'playlist') return '<div class="pemisah kn-pm kn-eq" aria-hidden="true">' + '<i></i>'.repeat(9) + '</div>';
    if (k === 'award') return '<div class="pemisah kn-pm" aria-hidden="true"><span></span>' + IKON_KN.bintang + IKON_KN.bintang + IKON_KN.bintang + '<span></span></div>';
    if (k === 'koran') return '<div class="pemisah kn-pm" aria-hidden="true"><span></span></div>';
    return '<div class="pemisah kn-pm" aria-hidden="true">' + kodeBatang(k, 26) + '</div>';
  }
  const fotoKon = (kc, cls) => '<div class="' + cls + '">' + (kc.sampul ? '<img src="' + esc(kc.sampul) + '" alt="" referrerpolicy="no-referrer">' : '<span class="inisial">' + esc(inisial(kc.pendek.replace('&', ' '))) + '</span>') + '</div>';
  const kotaDari = a0 => (String((a0 && a0.alamat) || '').split(',').pop().trim() || 'Jakarta').replace(/[^\w\s.-]/g, '').toUpperCase();
  function judulBerita(kc) {
    const n = esc(kc.pendek), k = kc.kat;
    if (k === 'pernikahan' || k === 'pemberkatan') return n + ' Resmi Menikah!';
    if (k === 'pertunangan') return n + ' Resmi Bertunangan!';
    if (k === 'ultah') return n + ' Berulang Tahun!';
    if (k === 'wisuda') return n + ' Resmi Diwisuda!';
    if (k === 'peresmian') return n + ' Resmi Dibuka!';
    return esc(kc.judul || 'Kabar Gembira') + ': ' + n;
  }
  function iluPembuka(f, kc) {
    const k = f.kn.kunci, a0 = kc.a0 || {};
    const mono = (k === 'taman' || k === 'batik') && IL.slot(k) ? '<span class="il-mono" style="' + IL.slotGaya(k) + '">' + esc(inisial(kc.pendek.replace('&', ' '))) + '</span>' : '';
    return '<section class="pembuka il-pembuka' + (kc.tirai ? ' tutup' : '') + '"><i class="il-pola" style="--pola:' + IL.pola(k) + '" aria-hidden="true"></i><div class="il-scene">' + IL.scene(k) + mono + '</div>' +
      '<div class="pb-isi"><p class="kecil">Kepada Yth.</p><p class="tamu">' + kc.to + '</p><p class="kecil il-judul">' + esc(kc.judul) + '</p><h1 class="nama-besar">' + esc(kc.pendek) + '</h1>' +
      (a0.tanggal ? '<p class="tgl">' + tglPendek(a0.tanggal) + '</p>' : '') + '<button class="btn utama buka-und">Buka Undangan</button></div></section>';
  }
  function iluHero(f, kc) {
    const k = f.kn.kunci, a0 = kc.a0 || {}, slot = IL.slot(k);
    const foto = kc.sampul ? '<div class="il-foto' + (slot ? '' : ' lepas') + '"' + (slot ? ' style="' + IL.slotGaya(k) + '"' : '') + '><img src="' + esc(kc.sampul) + '" alt="" referrerpolicy="no-referrer"></div>' : '';
    const mono = !kc.sampul && slot && ['taman', 'batik', 'balon', 'laut'].indexOf(k) > -1 ? '<span class="il-mono" style="' + IL.slotGaya(k) + '">' + esc(inisial(kc.pendek.replace('&', ' '))) + '</span>' : '';
    return '<section class="hero il-hero" id="hero"><i class="il-pola" style="--pola:' + IL.pola(k) + '" aria-hidden="true"></i>' + (slot ? '' : foto) + '<div class="il-scene">' + IL.scene(k) + (slot ? foto || mono : '') + '</div>' +
      '<div class="hero-teks"><p class="kecil">' + esc(kc.judul) + '</p><h2 class="nama-besar">' + esc(kc.pendek) + '</h2>' + (a0.tanggal ? '<p class="tgl">' + esc(tglPanjang(a0.tanggal)) + '</p>' : '') + (kc.hashtag ? '<p class="tag">' + esc(kc.hashtag) + '</p>' : '') + '</div></section>';
  }
  function konPembuka(f, kc) {
    const k = f.kn.kunci, a0 = kc.a0 || {}, tgl = a0.tanggal ? tglPendek(a0.tanggal) : '', jam = esc(a0.mulai || '19:00'), tempat = esc(a0.tempat || 'Lokasi acara');
    const buka = lbl => '<button class="btn utama buka-und">' + lbl + '</button>';
    let h;
    if (k === 'paspor') h = '<div class="kn-sampul"><p class="kn-atas">PASPOR · PASSPORT</p><p class="kn-negara">Republik Hari Bahagia</p><span class="kn-lambang">' + IKON_KN.globe + '</span><p class="kn-jenis">' + esc(kc.judul) + '</p><h1 class="nama-besar">' + esc(kc.pendek) + '</h1><i class="kn-chip" aria-hidden="true"></i></div>' +
      '<div class="pb-isi"><p class="kecil">Pemegang paspor tamu</p><p class="tamu">' + kc.to + '</p>' + buka('Buka Paspor') + '</div>';
    else if (k === 'boarding') {
      const dd = a0.tanggal ? a0.tanggal.slice(8, 10) + a0.tanggal.slice(5, 7) : '1402';
      h = '<div class="kn-tiket kn-bp"><div class="kn-bp-kepala"><span>' + IKON_KN.pesawat + ' BOARDING PASS</span><span>Kelas VIP</span></div>' +
        '<div class="kn-rute"><div><b>HBS</b><small>Hari Biasa</small></div><i>' + IKON_KN.pesawat + '</i><div><b>' + esc((inisial(kc.pendek.replace('&', ' ')) + 'HB').slice(0, 3)) + '</b><small>' + esc(kc.judul) + '</small></div></div>' +
        '<div class="kn-grid"><div class="lebar"><small>Penumpang</small><b class="tamu">' + kc.to + '</b></div><div><small>Tanggal</small><b>' + tgl + '</b></div><div><small>Boarding</small><b>' + jam + '</b></div><div><small>Gerbang</small><b>0' + (1 + (+dd % 9)) + '</b></div><div><small>Penerbangan</small><b>AA ' + dd + '</b></div><div><small>Kursi</small><b>1A</b></div></div>' +
        '<div class="kn-sobek" aria-hidden="true"></div><div class="kn-bp-ekor"><h1 class="nama-besar">' + esc(kc.pendek) + '</h1>' + kodeBatang(kc.pendek + tgl) + '</div></div><div class="pb-isi">' + buka('Check-in Sekarang') + '</div>';
    }
    else if (k === 'playlist') h = '<div class="kn-player"><p class="kn-label">Diputar khusus untuk</p><p class="tamu">' + kc.to + '</p>' + fotoKon(kc, 'kn-album') +
      '<div class="kn-lagu"><h1 class="nama-besar">' + esc(kc.pendek) + '</h1><p>' + esc(kc.judul) + (tgl ? ' · ' + tgl : '') + '</p></div><div class="kn-progres"><i></i></div><div class="kn-waktu"><span>0:00</span><span>' + jam.replace(':', '.') + '</span></div>' +
      '<div class="kn-kontrol"><i>' + IKON_KN.acak + '</i><i>' + IKON_KN.mundur + '</i><button class="buka-und kn-play" aria-label="Putar dan buka undangan">' + IKON_KN.putar + '</button><i>' + IKON_KN.maju + '</i><i>' + IKON_KN.ulang + '</i></div><p class="kn-hint">Ketuk ▶ untuk membuka undangan</p></div>';
    else if (k === 'award') h = '<div class="kn-panggung" aria-hidden="true"><i class="kn-sorot kiri"></i><i class="kn-sorot kanan"></i><i class="kn-karpet"></i></div><div class="pb-isi"><span class="kn-piala">' + IKON_KN.piala + '</span><p class="kn-label">' + esc(kc.judul) + '</p><h1 class="nama-besar">' + esc(kc.pendek) + '</h1>' + (a0.tanggal ? '<p class="tgl">' + esc(tglPanjang(a0.tanggal)) + '</p>' : '') +
      '<div class="kn-nominasi"><small>Tamu kehormatan</small><p class="tamu">' + kc.to + '</p></div>' + buka('Masuk ke Acara') + '</div>';
    else if (k === 'koran') h = '<div class="kn-halaman"><div class="kn-masthead"><span>Edisi Khusus</span><b>Kabar Bahagia</b><span>' + (a0.tanggal ? esc(tglPanjang(a0.tanggal)) : 'Hari ini') + ' · Harga: Doa Restu</span></div><h1 class="kn-headline">' + judulBerita(kc) + '</h1>' +
      fotoKon(kc, 'kn-foto-utama') + '<p class="kn-caption">' + esc(kc.pendek) + ' · dok. keluarga</p><p class="kn-lead"><b>' + esc(kotaDari(a0)) + ' —</b> ' + esc(String(kc.sapaan).replace(/\s+/g, ' ').slice(0, 150)) + '…</p>' +
      '<div class="pb-isi"><p class="kecil">Untuk pembaca setia</p><p class="tamu">' + kc.to + '</p>' + buka('Baca Selengkapnya') + '</div></div>';
    else h = '<div class="kn-tiket kn-tk"><div class="kn-tk-utama"><span class="kn-live">LIVE</span><h1 class="nama-besar">' + esc(kc.pendek) + '</h1><p class="kn-tour">' + esc(kc.judul) + '</p>' +
      '<div class="kn-grid"><div><small>Tanggal</small><b>' + tgl + '</b></div><div><small>Pintu dibuka</small><b>' + jam + '</b></div><div class="lebar"><small>Venue</small><b>' + tempat + '</b></div></div></div>' +
      '<div class="kn-sobek" aria-hidden="true"></div><div class="kn-tk-ekor"><small>ADMIT ONE · VIP</small><p class="tamu">' + kc.to + '</p>' + kodeBatang(kc.to + tgl, 30) + '</div></div><div class="pb-isi">' + buka('Masuk Venue') + '</div>';
    return '<section class="pembuka kn-pembuka' + (kc.tirai ? ' tutup' : '') + '">' + h + '</section>';
  }
  function konHero(f, kc) {
    const k = f.kn.kunci, a0 = kc.a0 || {}, tgl = a0.tanggal ? tglPendek(a0.tanggal) : '', tglP = a0.tanggal ? esc(tglPanjang(a0.tanggal)) : '', tempat = esc(a0.tempat || 'Lokasi acara'), tag = kc.hashtag ? '<p class="tag">' + esc(kc.hashtag) + '</p>' : '';
    let h;
    if (k === 'paspor') {
      const z = mrz(kc);
      h = '<div class="kn-kartu kn-data"><div class="kn-data-kepala"><b>PASPOR</b><span>Jenis P · Kode IDN</span></div><div class="kn-data-isi">' + fotoKon(kc, 'kn-foto') +
        '<dl><dt>Nama / Name</dt><dd class="nama-besar">' + esc(kc.pendek) + '</dd><dt>Acara / Event</dt><dd>' + esc(kc.judul) + '</dd><dt>Tanggal / Date</dt><dd>' + tglP + '</dd><dt>Tujuan / Destination</dt><dd>' + tempat + '</dd></dl></div>' +
        '<div class="kn-mrz"><span>' + z[0] + '</span><span>' + z[1] + '</span></div><i class="kn-cap" aria-hidden="true">DISETUJUI<small>' + tgl + '</small></i></div>' + tag;
    } else if (k === 'boarding') {
      const n = kc.tokoh.map(t => t.panggilan || String(t.nama).split(' ')[0]);
      h = '<p class="kn-label">Selamat datang di penerbangan</p><div class="kn-rute besar"><b class="nama-besar">' + esc(n[0] || kc.pendek) + '</b>' + (n[1] ? '<i>' + IKON_KN.pesawat + '</i><b class="nama-besar">' + esc(n[1]) + '</b>' : '') + '</div>' +
        '<p class="kn-sub">' + esc(kc.judul) + '</p><div class="kn-info-baris"><div><small>Tanggal</small><b>' + tgl + '</b></div><div><small>Boarding</small><b>' + esc(a0.mulai || '') + '</b></div><div><small>Terminal</small><b>' + tempat + '</b></div></div>' + tag;
    } else if (k === 'playlist') {
      h = '<p class="kn-label">Sedang diputar</p><div class="kn-eq besar" aria-hidden="true">' + '<i></i>'.repeat(14) + '</div><h2 class="nama-besar">' + esc(kc.pendek) + '</h2><p class="kn-sub">' + esc(kc.judul) + '</p>' +
        '<div class="kn-trek"><span>' + tglP + '</span><span>' + tempat + '</span></div>' + tag;
    } else if (k === 'award') {
      h = '<span class="kn-piala kecil">' + IKON_KN.piala + '</span><p class="kn-label">Dengan bangga mempersembahkan</p><h2 class="nama-besar">' + esc(kc.pendek) + '</h2><p class="kn-sub">' + esc(kc.judul) + '</p><div class="kn-bintang-baris" aria-hidden="true">' + IKON_KN.bintang.repeat(5) + '</div>' +
        '<p class="tgl">' + tglP + '</p><p class="kn-sub">' + tempat + '</p>' + (kc.pengisi.length ? '<p class="kn-lineup">' + kc.pengisi.slice(0, 4).map(x => esc(x.nama)).join(' · ') + '</p>' : '') + tag;
    } else if (k === 'koran') {
      h = '<div class="kn-artikel"><p class="kn-rubrik">Berita Utama</p><h2 class="kn-headline">' + judulBerita(kc) + '</h2><p class="kn-byline">Oleh Redaksi Kabar Bahagia · ' + tglP + '</p>' + fotoKon(kc, 'kn-foto-utama') +
        '<div class="kn-kolom"><p><b>' + esc(kotaDari(a0)) + ' —</b> ' + nl2br(kc.sapaan) + '</p></div></div>' + tag;
    } else {
      h = '<p class="kn-label">Live in concert</p><h2 class="nama-besar">' + esc(kc.pendek) + '</h2><p class="kn-tour">' + esc(kc.judul) + '</p>' + (kc.pengisi.length ? '<p class="kn-lineup">with ' + kc.pengisi.slice(0, 3).map(x => esc(x.nama)).join(' · ') + '</p>' : '') +
        '<div class="kn-info-baris"><div><small>Tanggal</small><b>' + tgl + '</b></div><div><small>Venue</small><b>' + tempat + '</b></div></div>' + tag;
    }
    return '<section class="hero kn-hero" id="hero">' + h + '</section>';
  }

  function daftarMenu(m) { return (Array.isArray(m) ? m : String(m || '').split(',')).map(x => String(x).trim()).filter(Boolean).slice(0, 8); }
  // ---------------- Tombol cepat (dok) & QR tamu ----------------
  function qrSvg(teks) { return window.QR ? window.QR.svg(teks, { ukuran: 188, warna: '#111', latar: '#fff', tepi: 3 }) : '<span class="mut">QR</span>'; }
  function dok(d, sRsvp, sHadiah, tamu) {
    if (d.tampilDok === false) return '';
    const b = [];
    if (sRsvp) b.push('<button data-dok="rsvp"><span>💬</span>Ucapan</button>');
    if (sHadiah) b.push('<button data-dok="hadiah"><span>🎁</span>Kado</button>');
    if (tamu) b.push('<button data-dok="qr"><span>▦</span>QR tamu</button>');
    return b.length ? '<nav class="dok" aria-label="Tombol cepat">' + b.join('') + '</nav>' : '';
  }
  function pasangDok(st, w, ctl, tamu) {
    const nav = w.querySelector('.dok'); if (!nav) return;
    if (!ctl) { const sc = w.querySelector('.scroller'), atur = () => nav.classList.toggle('muncul', sc.scrollTop > sc.clientHeight * .6); sc.addEventListener('scroll', atur, { passive: true }); atur(); }
    else nav.classList.add('muncul');
    nav.addEventListener('click', e => {
      const b = e.target.closest('[data-dok]'); if (!b) return;
      const k = b.dataset.dok;
      if (k === 'qr') {
        const m = document.createElement('div'); m.className = 'modal-qr';
        m.innerHTML = '<div class="kartu-qr besar">' + qrSvg('AAD-' + tamu.kode) + '<b class="kode-qr">' + esc(tamu.kode) + '</b><small>' + esc(tamu.nama) + '</small><p>Tunjukkan ke penerima tamu</p><button class="btn utama">Tutup</button></div>';
        m.onclick = ev => { if (ev.target === m || ev.target.closest('.btn')) m.remove(); };
        w.appendChild(m); return;
      }
      const sel = '.sek.' + k;
      if (ctl) ctl.keBagian(sel);
      else { const el = w.querySelector(sel); if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' }); }
    });
  }

  // ---------------- Seri Signature: pembuka sinematik & lambang ----------------
  /** Latar pembuka sinematik (bergerak saat tombol Buka ditekan). */
  function sinema(f) {
    const p = f.pembuka, i = (n, c) => Array.from({ length: n }, (_, k) => '<i class="' + (c || '') + '" style="--k:' + k + '"></i>').join('');
    let h = '';
    if (p === 'gerbang') h = '<i class="pintu kiri">' + ORN[f.O] + '</i><i class="pintu kanan">' + ORN[f.O] + '</i><i class="cahaya"></i>';
    else if (p === 'segel') h = '<i class="amp-badan"></i><i class="amp-tutup"></i>';
    else if (p === 'rasi') h = '<i class="langit-malam"></i>';
    else if (p === 'mekar') h = '<i class="kabut"></i>';
    else if (p === 'buku') h = '<i class="halaman"></i><i class="sampul"><b></b></i>';
    else if (p === 'daun') h = '<span class="rimbun kiri">' + i(4, 'daun') + '</span><span class="rimbun kanan">' + i(4, 'daun') + '</span>';
    else if (p === 'film') h = '<i class="grain"></i><span class="pita"><i class="jarum"></i><b>3</b><b>2</b><b>1</b></span><i class="kilat"></i>';
    else if (p === 'candi') h = '<i class="bentar kiri"></i><i class="bentar kanan"></i>';
    else if (p === 'lentera') h = '<span class="langit">' + i(7, 'fanous') + '</span>';
    else if (p === 'salju') h = '<i class="kabut"></i>';
    else if (p === 'neon') h = '<i class="kisi"></i><i class="bingkai-neon"></i>';
    else if (p === 'balon') h = '<span class="gugus">' + i(7, 'bln') + '</span>';
    return '<div class="sn sn-' + p + '" aria-hidden="true">' + h + '</div>';
  }
  /** Elemen di puncak isi pembuka (ikut beranimasi sendiri saat dibuka). */
  function puncak(f) {
    const p = f.pembuka, i = (n, c) => Array.from({ length: n }, (_, k) => '<i class="' + (c || '') + '" style="--k:' + k + '"></i>').join('');
    let h;
    if (p === 'segel') h = '<span class="lilin"><b></b><b></b><em>' + esc((f.sg.b || 'A')[0]) + '</em></span>';
    else if (p === 'rasi') h = '<svg class="rasi" viewBox="0 0 200 180"><path class="rasi-garis" pathLength="1" d="M100 160L40 100L36 62L60 36L92 42L100 62L108 42L140 36L164 62L160 100Z"/>' + [[100, 160], [40, 100], [36, 62], [60, 36], [92, 42], [100, 62], [108, 42], [140, 36], [164, 62], [160, 100]].map((q, k) => '<circle cx="' + q[0] + '" cy="' + q[1] + '" r="3.6" style="--k:' + k + '"/>').join('') + '</svg>';
    else if (p === 'mekar') h = '<span class="kuntum">' + i(10, 'kelopak') + '<b></b></span>';
    else if (p === 'salju') h = '<span class="globe"><i class="kubah">' + i(10, 'butir') + '</i><i class="alas"></i></span>';
    else h = emblem(f);
    return '<div class="puncak pk-' + p + '" aria-hidden="true">' + h + '</div>';
  }
  const LAMBANG = {
    mahkota: '<path d="M14 40h52M18 36l-4-20 14 10 12-18 12 18 14-10-4 20z"/><circle cx="40" cy="6" r="2.4"/><circle cx="14" cy="14" r="2"/><circle cx="66" cy="14" r="2"/>',
    bintang: '<path d="M40 4l5 13 14 1-11 9 4 14-12-8-12 8 4-14-11-9 14-1z"/><path d="M8 30h16M56 30h16"/>',
    bunga: '<path d="M40 22c-6-10-2-18 0-20 2 2 6 10 0 20zm0 0c10-6 18-2 20 0-2 2-10 6-20 0zm0 0c6 10 2 18 0 20-2-2-6-10 0-20zm0 0c-10 6-18 2-20 0 2-2 10-6 20 0z"/><path d="M4 22h12M64 22h12"/>',
    kubah: '<path d="M22 40V26c0-10 8-16 18-20 10 4 18 10 18 20v14M16 40h48"/><path d="M40 6V1"/><circle cx="40" cy="1" r="1.6"/>',
    balon: '<ellipse cx="30" cy="16" rx="9" ry="11"/><ellipse cx="50" cy="14" rx="9" ry="11"/><path d="M30 27q2 7-2 13M50 25q-2 8 2 15"/>'
  };
  function emblem(f) {
    const jenis = { gerbang: 'mahkota', segel: 'mahkota', buku: 'mahkota', candi: 'mahkota', rasi: 'bintang', salju: 'bintang', neon: 'bintang', film: 'bintang', mekar: 'bunga', daun: 'bunga', lentera: 'kubah', balon: 'balon' }[f.pembuka] || 'bintang';
    return '<svg class="lambang" viewBox="0 0 80 44" aria-hidden="true">' + LAMBANG[jenis] + '</svg>';
  }

  // ================= KADO =================
  function wadahKado(W, d) {
    if (W === 1) return '<div class="wd amplop"><div class="belakang"></div><div class="kartu-dlm"><b>' + esc(d.penerima || 'Untukmu') + '</b></div><div class="depan"><span>Untuk ' + esc(d.penerima || 'kamu') + '</span></div><div class="tutup-wd"></div><div class="segel">♥</div></div>';
    if (W === 2) return '<div class="wd angpao"><div class="badan"><div class="lingkar">福</div><span>' + esc(d.penerima || '') + '</span></div><div class="tutup-wd"></div><div class="kartu-dlm"><b>✦</b></div></div>';
    if (W === 3) return '<div class="wd kotak"><div class="tutup-wd"><i class="pita-h"></i><i class="pita-v"></i><i class="simpul"></i></div><div class="badan"><i class="pita-v"></i></div></div>';
    if (W === 4) return '<div class="wd gosok"><div class="hadiah-gosok"><b>🎁</b><span>Kado untukmu!</span></div><canvas class="lapis"></canvas><p class="hint">Gosok kartu ini</p></div>';
    if (W === 6) return '<div class="wd balon">' + [1, 2, 3].map(i => '<i class="bln b' + i + '"><i class="tali"></i></i>').join('') + '<div class="kartu-dlm"><b>🎁</b><span>Untuk ' + esc(d.penerima || 'kamu') + '</span></div></div>';
    if (W === 7) return '<div class="wd lentera"><i class="cahaya"></i><i class="rantai"></i><i class="atap"></i><div class="badan-l"><i class="jendela"></i></div><i class="kaki-l"></i></div>';
    if (W === 8) return '<div class="wd medali"><div class="pita"><i></i><i></i></div><div class="koin"><span>★</span></div></div>';
    return '<div class="wd misteri">' + [1, 2, 3].map(i => '<button class="kotak-m" data-i="' + i + '"><i class="tutup-m"></i><i class="badan-m">?</i></button>').join('') + '</div>';
  }
  /** Latar hidup di belakang wadah kado: sinar berputar dan bentuk yang melayang sesuai efek. */
  const hiasIsi = b => '<i class="kd-sinar"></i>' + Array.from({ length: 14 }, (_, i) => '<b class="kd-l' + (b ? '' : ' kotak') + '" style="--k:' + i + '">' + b + '</b>').join('');
  const hiasKado = f => '<div class="kd-hias" aria-hidden="true">' + hiasIsi({ hati: '♥', bintang: '★', salju: '❄', kelopak: '❀' }[f.efek] || '') + '</div>';
  function rKado(st) {
    const o = st.o, live = o.mode === 'live', f = st.f;
    const meta = live ? (o.meta || {}) : Object.assign({}, st.data, { tanya: st.data.kunci && st.data.kunci.tanya, terjadwal: !!(st.data.jadwal && new Date(st.data.jadwal + ':00+07:00') > new Date()) });
    const d = live ? meta : st.data;
    const hint = { 1: 'Ketuk amplop untuk membuka', 2: 'Ketuk angpao untuk membuka', 3: 'Ketuk kotak untuk membuka', 4: 'Gosok kartu untuk membuka', 5: 'Pilih satu kotak misteri', 6: 'Ketuk balon untuk meletuskan', 7: 'Ketuk lentera untuk menyalakan', 8: 'Ketuk medali untuk membalik' }[f.W] || (f.sp ? f.sx.hint : '');
    st.wrap.innerHTML = '<div class="scroller"><section class="tutup-kado">' + hiasKado(f) +
      '<p class="kecil">' + (f.ku ? 'Kartu ucapan untuk ' + esc(d.penerima || 'kamu') : 'Ada kado untukmu') + (d.pengirim ? ' dari' : '') + '</p>' + (d.pengirim ? '<h2 class="nama-besar">' + esc(d.pengirim) + '</h2>' : '') +
      (d.judul && !f.ku ? '<p class="judul-kado">' + esc(d.judul) + '</p>' : '') +
      '<div class="panggung">' + (f.br ? (window.TSDKado32 ? window.TSDKado32.kado(f, d) : '') : f.sp ? (window.TSDMain ? window.TSDMain.kado(f.sx.kunci, f.pal.n, st.c, d) : '') : wadahKado(f.W, d)) + '</div>' +
      (meta.terjadwal ? '<div class="jadwal"><p>' + (f.ku ? 'Kartu' : 'Kado') + ' ini baru bisa dibuka dalam</p><div class="hitung" data-t="' + new Date(meta.jadwal + ':00+07:00').getTime() + '"><span><b>0</b>Hari</span><span><b>0</b>Jam</span><span><b>0</b>Menit</span><span><b>0</b>Detik</span></div>' + (live ? '' : '<p class="mut">(Pratinjau: tetap bisa dibuka)</p>') + '</div>' : '') +
      (meta.tanya ? '<form class="form-kunci"><label>' + esc(meta.tanya) + '</label><input name="jawab" autocomplete="off" placeholder="Jawabanmu" required><button class="btn utama">Buka</button><p class="pesan-form" role="status"></p></form>' : '<p class="hint-buka">' + hint + '</p>') + (f.sp && !f.ku && !meta.tanya && !meta.terjadwal ? '<button type="button" class="lewati-main">Langsung buka saja</button>' : '') +
      '</section><section class="isi-kado" hidden></section>' + brand(st) + '</div>' + musikTombol(st, E.musikUrl(d.musik)) + '<canvas class="efek-c"></canvas>';
    const w = st.wrap;
    pasangMusik(st, false);
    const hb = w.querySelector('.hitung');
    if (hb) {
      const tick = () => { const ms = +hb.dataset.t - Date.now(), s = sisa(ms), b = hb.querySelectorAll('b'); [s.d, s.h, s.m, s.s].forEach((v, i) => { b[i].textContent = v; }); if (ms <= 0 && live) { bersih(st); o.meta.terjadwal = false; render(st, true); } };
      tick(); st.timers.push(setInterval(tick, 1000));
    }
    let membuka = false;
    const buka = (jawab) => {
      if (membuka) return; membuka = true;
      const msg = w.querySelector('.pesan-form');
      if (live && meta.terjadwal) { membuka = false; return; }
      const p = live && o.hooks && o.hooks.bukaKado ? o.hooks.bukaKado(jawab || '') : Promise.resolve({ success: true, data: st.data });
      if (msg) msg.textContent = 'Membuka…';
      p.then(r => {
        if (!r.success) { membuka = false; if (msg) msg.textContent = r.message; else alert(r.message); const wd = w.querySelector('.wd'); wd.classList.add('goyang'); setTimeout(() => wd.classList.remove('goyang'), 600); return; }
        animasiBuka(st, r.data);
      }).catch(() => { membuka = false; if (msg) msg.textContent = 'Koneksi bermasalah. Coba lagi.'; });
    };
    const fk = w.querySelector('.form-kunci');
    if (fk) fk.onsubmit = e => { e.preventDefault(); buka(new FormData(fk).get('jawab')); };
    const wd = w.querySelector('.wd');
    if (f.sp) {
      const lanjut = () => { if (fk) { const j = fk.querySelector('input'); j.focus(); const p = w.querySelector('.pesan-form'); if (p) p.textContent = 'Selesai! Sekarang jawab pertanyaannya untuk membuka hadiah.'; return; } buka(''); };
      if (f.br && window.TSDKado32 && !(live && meta.terjadwal)) window.TSDKado32.pasang(f, wd, { selesai: lanjut, d, st, senyap: () => !!(st.audio && !st.audio.paused) });
      else if (window.TSDMain && !(live && meta.terjadwal)) window.TSDMain.pasangKado(f.sx.kunci, wd, { selesai: lanjut, d, st, senyap: () => !!(st.audio && !st.audio.paused) });
      const lw = w.querySelector('.lewati-main'); if (lw) lw.onclick = () => buka('');
    } else if (f.W === 4) gosok(st, wd, () => { if (!fk) buka(''); });
    else if (f.W === 5) w.querySelectorAll('.kotak-m').forEach(b => { b.onclick = () => { if (fk && !live) { } if (fk && live) { fk.querySelector('input').focus(); return; } w.querySelectorAll('.kotak-m').forEach(x => x.classList.toggle('pudar', x !== b)); b.classList.add('pilih'); buka(''); }; });
    else wd.onclick = () => { if (fk) { fk.querySelector('input').focus(); return; } buka(''); };
  }
  function animasiBuka(st, isi) {
    const w = st.wrap, wd = w.querySelector('.wd');
    wd.classList.add('membuka');
    if (st.audio) st.audio.play().then(() => { const m = w.querySelector('.musik'); if (m) m.classList.add('main'); }).catch(() => {});
    setTimeout(() => {
      const sek = w.querySelector('.isi-kado');
      const fotos = (isi.foto || []).filter(Boolean), yt = ytId(isi.video);
      sek.innerHTML = '<div class="kartu-isi muncul' + (st.f.ku ? ' ku-isi' : st.f.br ? ' k3-isi' : '') + '">' + (st.f.ku && window.TSDKreasi ? '<div class="ku-hias" aria-hidden="true">' + window.TSDKreasi.untai(st.f) + '</div>' : '') + '<p class="kecil">Untuk ' + esc(isi.penerima || 'kamu') + '</p><h2 class="judul-isi">' + esc(isi.judul || (st.f.ku ? 'Untukmu' : 'Kado untukmu')) + '</h2>' +
        (isi.pesan ? '<p class="pesan-kado">' + nl2br(isi.pesan) + '</p>' : '') +
        (fotos.length ? '<div class="foto-kado n' + Math.min(fotos.length, 3) + '">' + fotos.map(x => '<img src="' + esc(E.img(x, 900)) + '" alt="" loading="lazy" referrerpolicy="no-referrer">').join('') + '</div>' : '') +
        (yt ? '<div class="video"><iframe src="https://www.youtube-nocookie.com/embed/' + yt + '" title="Video kado" referrerpolicy="strict-origin-when-cross-origin" allow="autoplay; encrypted-media" allowfullscreen loading="lazy"></iframe></div>' : '') +
        ((lg => lg ? '<div class="lagu-kado"><p class="kecil">Lagu untukmu</p>' + lg + '</div>' : '')(laguKami(isi.laguKami, st.o.mode !== 'live'))) +
        (isi.voice ? '<button class="btn garis putar-voice">▶ Putar voice note</button><audio class="voice" controls hidden></audio>' : '') +
        (isi.voucher && isi.voucher.kode ? '<div class="voucher"><small>' + esc(isi.voucher.ket || 'Kode hadiah') + '</small><b>' + esc(isi.voucher.kode) + '</b><button class="btn kecil salin" data-salin="' + esc(isi.voucher.kode) + '">Salin kode</button></div>' : '') +
        (isi.tautan && isi.tautan.url ? '<a class="btn utama" href="' + esc(isi.tautan.url) + '" target="_blank" rel="noopener">' + esc(isi.tautan.label || 'Buka hadiah') + '</a>' : '') +
        (isi.pengirim ? '<p class="dari">' + (isi.untuk === 'kerja' ? 'Salam hangat, ' : 'Dengan sayang, ') + '<b>' + esc(isi.pengirim) + '</b></p>' : '') +
        (isi.tampilBalas !== false && !isi.sudahBalas ? '<form class="form-balas"><textarea name="pesan" rows="2" maxlength="500" placeholder="Tulis ucapan terima kasih…" required></textarea><button class="btn utama">Kirim balasan</button><p class="pesan-form" role="status"></p></form>' : (isi.sudahBalas ? '<p class="mut">Kamu sudah membalas kado ini 💙</p>' : '')) + '</div>';
      sek.hidden = false;
      w.querySelector('.tutup-kado').classList.add('selesai');
      sek.scrollIntoView({ behavior: 'smooth', block: 'start' });
      efek(w.querySelector('.efek-c'), st.f.efek, st.c);
      pasangLagu(st, w, false);
      sek.querySelectorAll('.salin').forEach(b => { b.onclick = () => salin(b.dataset.salin, b); });
      const pv = sek.querySelector('.putar-voice');
      if (pv) pv.onclick = () => {
        const au = sek.querySelector('.voice');
        if (E.lokal[isi.voice]) { au.src = E.lokal[isi.voice]; au.hidden = false; au.play(); pv.remove(); return; }
        if (!st.o.hooks || !st.o.hooks.media) { pv.textContent = 'Voice note (pratinjau)'; return; }
        pv.textContent = 'Memuat…';
        st.o.hooks.media(isi.voice).then(r => { if (r.success) { au.src = 'data:' + r.data.mime + ';base64,' + r.data.b64; au.hidden = false; au.play(); pv.remove(); } else pv.textContent = r.message; });
      };
      const fb = sek.querySelector('.form-balas');
      if (fb) fb.onsubmit = e => {
        e.preventDefault();
        const msg = fb.querySelector('.pesan-form'), teks = new FormData(fb).get('pesan');
        const p = st.o.hooks && st.o.hooks.balas ? st.o.hooks.balas(teks) : Promise.resolve({ success: true, message: 'Pratinjau: balasan tidak dikirim.' });
        msg.textContent = 'Mengirim…';
        p.then(r => { msg.textContent = r.message; if (r.success) fb.querySelector('textarea').disabled = true; });
      };
    }, 950);
  }
  function gosok(st, wd, selesai) {
    const cv = wd.querySelector('.lapis'), ctx = cv.getContext('2d');
    const siap = () => {
      const r = cv.getBoundingClientRect(); if (!r.width) return setTimeout(siap, 100);
      cv.width = r.width; cv.height = r.height;
      ctx.fillStyle = st.c.ac; ctx.fillRect(0, 0, cv.width, cv.height);
      ctx.fillStyle = st.c.pr; for (let i = 0; i < 40; i++) { ctx.globalAlpha = .25; ctx.beginPath(); ctx.arc(Math.random() * cv.width, Math.random() * cv.height, Math.random() * 10 + 4, 0, 7); ctx.fill(); }
      ctx.globalAlpha = 1; ctx.fillStyle = st.c.onpr === '#FFFFFF' ? '#FFFFFF' : st.c.ink; ctx.font = 'bold 18px sans-serif'; ctx.textAlign = 'center'; ctx.fillText('GOSOK DI SINI', cv.width / 2, cv.height / 2 + 6);
      ctx.globalCompositeOperation = 'destination-out';
    };
    siap();
    let aktif = false, n = 0, beres = false;
    const pos = e => { const r = cv.getBoundingClientRect(), t = e.touches ? e.touches[0] : e; return [t.clientX - r.left, t.clientY - r.top]; };
    const hapus = e => {
      if (!aktif || beres) return; e.preventDefault();
      const [x, y] = pos(e); ctx.beginPath(); ctx.arc(x, y, 22, 0, 7); ctx.fill();
      if (++n % 12 === 0) {
        const dt = ctx.getImageData(0, 0, cv.width, cv.height).data; let kosong = 0;
        for (let i = 3; i < dt.length; i += 64) if (dt[i] === 0) kosong++;
        if (kosong / (dt.length / 64) > .5) { beres = true; cv.style.transition = 'opacity .5s'; cv.style.opacity = 0; selesai(); }
      }
    };
    cv.addEventListener('pointerdown', e => { aktif = true; hapus(e); });
    cv.addEventListener('pointermove', hapus);
    window.addEventListener('pointerup', () => { aktif = false; });
    cv.addEventListener('touchmove', hapus, { passive: false });
  }

  // ================= KALENDER KEJUTAN =================
  function rKalender(st) {
    const o = st.o, live = o.mode === 'live', f = st.f;
    if (f.kb) {
      if (!window.TSDBulan) return; const mt = live ? (o.meta || {}) : st.data;
      window.TSDBulan.render(st, { brand: brand(st), musik: musikTombol(st, E.musikUrl(mt.musik)), efek: () => efek(st.wrap.querySelector('.efek-c'), f.efek, st.c, 1100), sempit: () => st.wrap.clientWidth < 760 });
      pasangMusik(st, false); return;
    }
    const meta = live ? (o.meta || {}) : st.data;
    const jml = live ? (o.items || []).length : (st.data.jumlah || 7);
    const isiPreview = !live ? (o.kalender || E.contohKalender(jml, st.data.kategori || o.kategori)) : null;
    const hariIni = new Date(Date.now() + 7 * 36e5).toISOString().slice(0, 10);
    const items = live ? o.items : Array.from({ length: jml }, (_, i) => {
      const no = i + 1; let tgl = '';
      if (meta.mode === 'harian') tgl = addDays(meta.mulai || hariIni, i); else if (meta.mode === 'hariH') tgl = meta.hariH || hariIni;
      return { no, tanggal: tgl, terbuka: !tgl || tgl <= hariIni };
    });
    const klaim = {};
    (live ? (o.klaim || []) : []).forEach(k => { klaim[k.no] = k; });
    st.kal = { items, klaim, isiPreview };
    const aturan = { harian: 'Aturan main: 1 hari untuk 1 amplop', bebas: 'Semua amplop bisa langsung dibuka', hariH: 'Semua amplop terbuka di hari H' }[meta.mode] || '';
    const aturanT = f.sp ? aturan.replace('1 amplop', '1 kejutan').replace('Semua amplop', 'Semua kejutan') : aturan;
    st.wrap.innerHTML = '<div class="scroller">' +
      '<section class="pembuka-kal"><canvas class="jejak"></canvas>' + (f.sp && window.TSDMain ? '<div class="kl-sampul" aria-hidden="true">' + window.TSDMain.latarKal(f.sx.kunci, f.pal.n, st.c) + '</div>' : '<div class="kd-hias" aria-hidden="true">' + hiasIsi('') + '</div>') + '<div class="pk-isi">' +
      '<div class="foto-glow' + (f.sp && !meta.foto ? ' kosong' : '') + '">' + foto(meta.foto, meta.pengirim || meta.penerima, 'foto-bulat') + '</div>' +
      '<h1 class="judul-kal">' + esc(meta.judul || 'Ada Pesan Untukmu') + '</h1>' + (meta.sub ? '<p class="sub">' + nl2br(meta.sub) + '</p>' : '') +
      '<button class="btn utama buka-kal">Buka Kejutan' + (meta.pengirim ? ' dari ' + esc(meta.pengirim) : '') + '</button></div>' +
      '<div class="memuat" hidden><div class="spin">♥</div><p>' + esc(meta.loading || 'Menyiapkan kejutan…') + '</p></div></section>' +
      '<section class="area-kal" hidden><p class="aturan">' + esc(aturanT) + '</p><h2 class="judul-kal">' + jml + (f.sp ? ' Hari Kejutan</h2>' : ' Amplop Kejutan</h2>') + '<div class="kal-maju"><i></i><span></span></div>' +
      '<div class="tab-kal"><button class="aktif" data-tab="amplop">' + (f.sp ? 'Hari' : 'Amplop') + '</button><button data-tab="dompet">Dompet kado <span class="jml-dompet">0</span></button></div>' +
      (f.sp && window.TSDMain ? window.TSDMain.kal(f.sx.kunci, f.pal.n, st.c, items) : '<div class="grid-kal">' + items.map(it => '<button class="amp" data-no="' + it.no + '"><span class="amp-bentuk"></span><span class="amp-no">' + pad(it.no, 2) + '</span><span class="amp-status"></span></button>').join('') + '</div>') +
      '<div class="dompet" hidden></div>' + (lg => lg ? '<div class="lagu-kal"><h3>Lagu untukmu</h3>' + lg + '</div>' : '')(laguKami(meta.laguKami, !live)) + (meta.penutup ? '<p class="penutup-kal">' + nl2br(meta.penutup) + '</p>' : '') + '</section>' + brand(st) + '</div>' +
      musikTombol(st, E.musikUrl(meta.musik)) + '<canvas class="efek-c"></canvas>' +
      '<div class="modal-kal" hidden><div class="kartu-modal"><div class="ikon-m">👑</div><p class="lbl-m">Kado hari ini disahkan! 🎉</p><h3 class="judul-m"></h3><p class="no-m"></p><p class="desk-m"></p><div class="doa-m"></div><div class="media-m"></div><div class="kode-m"><small>Kode rahasia klaim</small><b></b></div><button class="btn utama klaim-m">Klaim &amp; simpan kado</button><button class="btn garis tutup-m">Tutup</button></div></div>';
    const w = st.wrap;
    pasangMusik(st, false);
    perbaruiStatusKal(st);
    jejakBintang(w.querySelector('.jejak'), st.c);
    pasangLagu(st, w, false);
    w.querySelector('.buka-kal').onclick = () => {
      w.querySelector('.pk-isi').hidden = true; w.querySelector('.memuat').hidden = false;
      if (st.audio) st.audio.play().then(() => w.querySelector('.musik').classList.add('main')).catch(() => {});
      setTimeout(() => { w.querySelector('.pembuka-kal').hidden = true; w.querySelector('.area-kal').hidden = false; w.querySelector('.area-kal').classList.add('muncul'); }, live ? 1400 : 500);
    };
    w.querySelectorAll('.tab-kal button').forEach(b => { b.onclick = () => { w.querySelectorAll('.tab-kal button').forEach(x => x.classList.toggle('aktif', x === b)); const dom = b.dataset.tab === 'dompet'; w.querySelector('.grid-kal').hidden = dom; w.querySelector('.dompet').hidden = !dom; if (dom) renderDompet(st); }; });
    w.querySelectorAll('.amp').forEach(b => { b.onclick = () => bukaAmplop(st, +b.dataset.no, b); });
    const md = w.querySelector('.modal-kal');
    md.querySelector('.tutup-m').onclick = () => { md.hidden = true; };
    md.onclick = e => { if (e.target === md) md.hidden = true; };
  }
  function addDays(tgl, n) { const d = new Date(tgl + 'T12:00:00+07:00'); d.setUTCDate(d.getUTCDate() + n); return d.toISOString().slice(0, 10); }
  function perbaruiStatusKal(st) {
    const w = st.wrap; let dompet = 0;
    st.kal.items.forEach(it => {
      const b = w.querySelector('.amp[data-no="' + it.no + '"]'); if (!b) return;
      const k = st.kal.klaim[it.no] || {};
      b.className = 'amp' + (!it.terbuka ? ' terkunci' : '') + (k.dibuka ? ' dibuka' : '') + (k.diklaim ? ' diklaim' : '');
      b.querySelector('.amp-status').textContent = k.diklaim ? 'Diklaim' : k.dibuka ? 'Dibuka' : !it.terbuka ? tglPendekKal(it.tanggal) : 'Siap dibuka';
      if (k.diklaim) dompet++;
    });
    w.querySelector('.jml-dompet').textContent = dompet;
    const nB = Object.values(st.kal.klaim).filter(k => k.dibuka).length, N = st.kal.items.length, mj = w.querySelector('.kal-maju');
    if (mj) { mj.querySelector('i').style.setProperty('--isi', (N ? nB / N * 100 : 0).toFixed(1) + '%'); mj.querySelector('span').textContent = N && nB >= N ? 'Semua kejutan sudah dibuka 🎉' : nB + ' dari ' + N + ' kejutan dibuka'; }
    const gk = w.querySelector('.grid-kal'); if (gk) { gk.classList.toggle('lengkap', N > 0 && nB >= N); if (st.f.sp && window.TSDMain) window.TSDMain.perbarui(st.f.sx.kunci, gk, st.kal.klaim, N); }
  }
  function tglPendekKal(s) { if (!s) return ''; const p = s.split('-'); return +p[2] + ' ' + BLN[+p[1] - 1].slice(0, 3); }
  function bukaAmplop(st, no, btn) {
    const it = st.kal.items.find(x => x.no === no), k = st.kal.klaim[no] || {}, live = st.o.mode === 'live';
    if (!it) return;
    if (!it.terbuka && live) { btn.classList.add('goyang'); setTimeout(() => btn.classList.remove('goyang'), 600); toastKal(st, 'Sabar ya! Amplop ' + no + ' terbuka ' + tglPanjang(it.tanggal) + '.'); return; }
    if (k.dibuka && k.isi) return tampilModal(st, no, k.isi, false);
    if (!live) { const x = st.kal.isiPreview[no - 1] || E.contohKalender(no)[no - 1]; st.kal.klaim[no] = { no, dibuka: true, isi: x }; perbaruiStatusKal(st); return tampilModal(st, no, x, true); }
    btn.classList.add('memuat-amp');
    st.o.hooks.bukaAmplop(no).then(r => {
      btn.classList.remove('memuat-amp');
      if (!r.success) { toastKal(st, r.message); return; }
      st.kal.klaim[no] = { no, dibuka: true, diklaim: r.data.diklaim, isi: r.data };
      perbaruiStatusKal(st); tampilModal(st, no, r.data, true);
    }).catch(() => { btn.classList.remove('memuat-amp'); toastKal(st, 'Koneksi bermasalah. Coba lagi.'); });
  }
  function tampilModal(st, no, isi, baru) {
    const w = st.wrap, md = w.querySelector('.modal-kal'), k = st.kal.klaim[no] || {};
    md.querySelector('.judul-m').textContent = isi.judul || 'Hadiah';
    md.querySelector('.no-m').textContent = 'Amplop rahasia no. ' + pad(no, 2);
    md.querySelector('.desk-m').textContent = isi.deskripsi || '';
    md.querySelector('.doa-m').innerHTML = isi.pesan ? '<small>Pesan untukmu</small><p>' + nl2br(isi.pesan) + '</p>' : '';
    md.querySelector('.doa-m').hidden = !isi.pesan;
    md.querySelector('.media-m').innerHTML = isi.media ? '<img src="' + esc(E.img(isi.media, 900)) + '" alt="" referrerpolicy="no-referrer">' : '';
    md.querySelector('.kode-m b').textContent = isi.kode || '-';
    const kb = md.querySelector('.klaim-m');
    kb.textContent = k.diklaim ? 'Sudah di dompet kado ✓' : 'Klaim & simpan kado'; kb.disabled = !!k.diklaim;
    kb.onclick = () => {
      const live = st.o.mode === 'live';
      const p = live ? st.o.hooks.klaim(no) : Promise.resolve({ success: true, message: 'Pratinjau: kado diklaim.' });
      kb.disabled = true; kb.textContent = 'Menyimpan…';
      p.then(r => { if (r.success) { st.kal.klaim[no].diklaim = true; perbaruiStatusKal(st); kb.textContent = 'Sudah di dompet kado ✓'; efek(w.querySelector('.efek-c'), 'bintang', st.c, 1800); } else { kb.disabled = false; kb.textContent = 'Klaim & simpan kado'; toastKal(st, r.message); } });
    };
    md.hidden = false;
    if (baru) efek(w.querySelector('.efek-c'), st.f.efek, st.c);
  }
  function renderDompet(st) {
    const list = Object.values(st.kal.klaim).filter(k => k.diklaim && k.isi);
    st.wrap.querySelector('.dompet').innerHTML = list.length ? list.sort((a, b) => a.no - b.no).map(k => '<div class="item-dompet"><span class="no-d">' + pad(k.no, 2) + '</span><div><b>' + esc(k.isi.judul) + '</b><p class="mut">' + esc(k.isi.deskripsi || '') + '</p></div><code>' + esc(k.isi.kode || '') + '</code></div>').join('') : '<p class="mut kosong">Belum ada kado yang diklaim. Buka amplop lalu klaim hadiahnya!</p>';
  }
  function toastKal(st, m) {
    let t = st.wrap.querySelector('.toast-kal');
    if (!t) { t = document.createElement('div'); t.className = 'toast-kal'; st.wrap.appendChild(t); }
    t.textContent = m; t.classList.add('on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('on'), 2600);
  }
  function jejakBintang(cv, c) {
    if (!cv || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const ctx = cv.getContext('2d'), ps = [];
    let jalan = false;
    const ukur = () => { cv.width = cv.clientWidth; cv.height = cv.clientHeight; };
    ukur();
    const tambah = e => {
      const r = cv.getBoundingClientRect(), t = e.touches ? e.touches[0] : e;
      for (let i = 0; i < 3; i++) ps.push({ x: t.clientX - r.left, y: t.clientY - r.top, vx: (Math.random() - .5) * 2, vy: (Math.random() - .5) * 2 - .5, a: 1, r: Math.random() * 3 + 2, col: i % 2 ? c.ac : '#F5C542' });
      if (!jalan) { jalan = true; requestAnimationFrame(step); }
    };
    function step() {
      if (cv.width !== cv.clientWidth) ukur();
      ctx.clearRect(0, 0, cv.width, cv.height);
      for (let i = ps.length - 1; i >= 0; i--) {
        const p = ps[i]; p.x += p.vx; p.y += p.vy; p.a -= .02;
        if (p.a <= 0) { ps.splice(i, 1); continue; }
        ctx.globalAlpha = p.a; ctx.fillStyle = p.col; ctx.beginPath();
        for (let k = 0; k < 8; k++) { const ang = k * Math.PI / 4, rr = k % 2 ? p.r * .4 : p.r; ctx.lineTo(p.x + Math.cos(ang) * rr, p.y + Math.sin(ang) * rr); }
        ctx.fill();
      }
      if (ps.length) requestAnimationFrame(step); else jalan = false;
    }
    cv.parentElement.addEventListener('pointermove', tambah);
    cv.parentElement.addEventListener('touchmove', tambah, { passive: true });
  }

  window.Engine = E;
})();
