# Musik latar undangan

Sejak v2.9.0 folder ini sudah berisi **152 lagu siap pakai**: komposisi asli bungsaini.digital dan melodi klasik/tradisional bebas hak cipta yang diaransemen dan direkam sendiri. Boleh dipakai di undangan, kado, dan kalender yang Anda jual.

Folder ini berisi musik pilihan toko yang muncul di editor klien (bagian **Musik latar**).
Sejak v2.3.1, klien paket **Premium, Signature, dan Lifetime** juga bisa **mengunggah lagu sendiri** (MP3/M4A maks 8 MB) atau menempel link MP3. Paket Basic hanya bisa memilih dari daftar ini.

## Cara menambah lagu toko
1. Siapkan file MP3 kecil (disarankan 1–3 MB, 128 kbps).
2. Beri nama file tanpa spasi, misalnya `piano-romantis.mp3`, lalu taruh di folder ini.
3. Daftarkan di `list.json`:

```json
[
  { "id": "piano-romantis", "judul": "Piano Romantis", "artis": "Nama komposer", "sub": "Instrumen Piano", "lini": ["UNDANGAN"], "lisensi": "CC0 — sumber: nama situs" },
  { "id": "akustik-ceria", "judul": "Akustik Ceria", "sub": "Ulang Tahun", "lini": ["KADO", "KALENDER"], "lisensi": "Royalty-free — sumber: nama situs" }
]
```

- `id` harus sama dengan nama file tanpa `.mp3`.
- `sub` (opsional) mengelompokkan lagu di pilihan editor.
- `lini` (opsional) membatasi lagu ke UNDANGAN, KADO, atau KALENDER. Kosong = tampil di semua.
- `mood` (opsional), `dur` (detik), dan `kategori` (id acara, mis. `pernikahan`, `ultah`) dipakai untuk pencarian dan saran lagu.
- `lisensi` hanya catatan untuk Anda (tidak ditampilkan).

4. Kirim ke GitHub dengan `git pull --rebase`, `git add .`, `git commit -m "Tambah musik"`, lalu `git push`.

## Penting soal lisensi
Lagu di folder ini dipakai di produk yang Anda jual, jadi gunakan **hanya** musik berlisensi bebas (CC0 / royalty-free dengan izin komersial / milik sendiri). Lagu populer berhak cipta (pop Indonesia & internasional, OST film) tidak boleh dimasukkan ke daftar toko. Pembeli yang menginginkan lagu populer bisa memakai bagian **Lagu Kami** di editor: lagunya diputar lewat pemutar resmi YouTube atau Spotify, tanpa menyimpan berkasnya di sini.

Komposisi klasik yang sudah domain publik (mis. Canon in D, Clair de Lune, Gymnopédie No. 1) boleh dipakai, **asal rekamannya juga bebas** (mis. rekaman berlisensi CC0/Public Domain). Rekaman orkestra/pianis komersial tetap berhak cipta.

Lagu yang diunggah klien sendiri menjadi tanggung jawab klien (S&K bagian 6).
