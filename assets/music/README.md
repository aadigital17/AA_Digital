# Musik latar undangan

Folder ini berisi musik pilihan yang muncul di editor klien (tab **Isi → Musik**).

## Cara menambah lagu
1. Siapkan file MP3 berukuran kecil (disarankan 1–3 MB, 128 kbps).
2. Beri nama file tanpa spasi, misalnya `piano-romantis.mp3`, lalu taruh di folder ini.
3. Daftarkan di `list.json`:

```json
[
  { "id": "piano-romantis", "judul": "Piano Romantis", "lisensi": "CC0 — sumber: nama situs" },
  { "id": "akustik-ceria", "judul": "Akustik Ceria", "lisensi": "Royalty-free — sumber: nama situs" }
]
```

`id` harus sama dengan nama file tanpa `.mp3`.

4. Kirim ke GitHub dengan `git pull --rebase`, `git add .`, `git commit -m "Tambah musik"`, lalu `git push`.

## Penting soal lisensi
Gunakan **hanya** musik berlisensi bebas (CC0 / royalty-free / milik sendiri) karena undangan dipakai untuk dijual. Lagu populer berhak cipta tidak boleh disertakan.

Klien juga bisa menempel link MP3 miliknya sendiri di editor.
