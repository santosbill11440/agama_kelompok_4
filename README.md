# Etika Keagamaan dalam Pergaulan dan Aktivitas di Kampus

Situs presentasi makalah Kelompok 4, mata kuliah Agama, UIN Raden Mas Said Surakarta.
HTML, CSS, dan JavaScript murni. Tanpa build, tanpa server, tanpa Node. Langsung jalan di GitHub Pages.

## Menerbitkan lewat GitHub Pages

1. Buat repositori baru di GitHub (publik), misalnya `etika-kampus`.
2. Unggah **semua isi folder ini** ke repositori. Di halaman repositori: **Add file, lalu Upload files**, seret seluruh isi folder (bukan file zip-nya), lalu **Commit changes**.
   Pastikan `index.html` berada di **akar** repositori, bukan di dalam sub-folder.
3. Buka **Settings, lalu Pages**. Pada **Build and deployment**, pilih **Source: Deploy from a branch**, **Branch: main**, folder **/ (root)**, lalu **Save**.
4. Tunggu sekitar 1 menit. Alamat situs muncul di halaman yang sama: `https://<username>.github.io/etika-kampus/`.

Setiap kali kamu mengedit file di GitHub dan menyimpan (commit), situs diperbarui otomatis.
Berkas `.nojekyll` sengaja disertakan, jangan dihapus.

Mencoba di komputer sendiri: buka terminal di folder ini lalu jalankan `python3 -m http.server 8000`, kemudian buka `http://localhost:8000`.
Membuka `index.html` langsung dengan klik ganda tetap bisa, tetapi sebaiknya lewat server lokal.

## Cara memakai

| Tombol | Fungsi |
|---|---|
| `↓` atau `Page Down` | halaman berikutnya |
| `↑` atau `Page Up` | halaman sebelumnya |
| `Home` / `End` | halaman pertama / terakhir |
| `F` | masuk atau keluar layar penuh (`Esc` juga keluar) |

Tidak ada tombol di layar untuk kedua fitur itu. Halaman yang lebih tinggi dari layar digulir per layar dulu sebelum pindah halaman.
Tombol diabaikan bila `Ctrl`, `Alt`, atau `Cmd` ditekan. Di ponsel, situs berjalan sebagai halaman yang digulir biasa.
Petunjuk tombol muncul sebentar di awal (hanya di perangkat dengan keyboard atau mouse), lalu hilang.

## Mengedit teks

Semua isi ada di `index.html`. Nomor baris di bawah mengacu pada versi yang kamu terima.
Bila kamu menambah atau menghapus baris, nomornya bergeser. Cari teksnya dengan Ctrl+F (di GitHub, tekan `.` untuk membuka editor web).

| Yang diedit | Baris |
|---|---|
| Judul tab browser | 6 |
| Deskripsi untuk Google | 7 |
| Judul dan deskripsi saat tautan dibagikan | 10, 11 |
| Font (link Google Fonts) | 16 |
| Label di nav ("Kelompok 4") | 40 |
| Lencana hero ("Mata Kuliah Agama") | 65 |
| Judul hero | 66 |
| Nama kampus | 67 |
| Dosen pengampu, prodi, fakultas, tahun | 69, 70 |
| Temuan di halaman Latar belakang | 90, 91 |
| Tiga dasar pembahasan | 96 sampai 98 |
| Rumusan masalah dan tujuan | 112 sampai 126 |
| Konsep etika keagamaan | 139 sampai 149 |
| Pesan inti dan "Di kampus" tiap dalil | 167-168, 186-187, 205-206, 224-225 |
| Contoh pesan ke dosen | 289 sampai 293 |
| Kredit poster dan foto FEBI | 375 |
| Catatan aturan, dan sumber tabel manfaat | 419, 450 |
| Tabel manfaat, tantangan, solusi | 433 sampai 447 |
| Tiga poin kesimpulan | 463 sampai 465 |
| **Nama anggota kelompok** | **482** |
| **Nama dosen di penutup** | **485** |
| Daftar pustaka | 491 |

Awal setiap halaman: hero 54, latar 81, rumusan 105, konsep 132, dalil 154/173/192/211, pergaulan 231, mahasiswa 251, dosen 273, staf 300, adab 322, aktivitas 340, kasus 369, analisis 398, manfaat 424, kesimpulan 455, penutup 471.

**Teks Arab** ada di dalam `<p class="ayat">` pada halaman dalil. Disalin langsung dari makalah. Jangan diketik ulang, cukup salin dari sumber yang sama.
**Nomor hadis** (Bukhari 6018, Muslim 47) ada di halaman dalil keempat (baris 218). Hapus bila ingin sama persis dengan makalah, karena makalah tidak mencantumkan nomornya.

Dalam HTML, tulis `'` biasa untuk apostrof dan jangan memakai tanda `<` atau `>` di dalam teks (tulis `&lt;` dan `&gt;`).

## Mengganti warna dan font

- Warna: `css/tokens.css`, baris 3 sampai 17. Ubah kode hex-nya dan seluruh situs ikut berubah.
- Font: `index.html` baris 16, dan nama font di `css/tokens.css`. Font Arab memakai Amiri, dengan cadangan font sistem.

## Mengganti atau menghapus foto

Foto ada di folder `img/`. Ganti dengan nama berkas yang sama, atau ubah `src` di `index.html`.
Foto dokumentasi: `foto-salam`, `foto-salim-1`, `foto-presentasi`, `foto-kelas`, `foto-loket`, `foto-febi`, `poster-febi`.
**Foto yang memuat banyak orang** (`foto-kelas`, `foto-presentasi`, `foto-febi`) sebaiknya dipastikan dulu persetujuan orang-orang di dalamnya sebelum situs dibuka untuk umum.
Untuk menghapus satu foto, hapus blok `<figure>`-nya di `index.html`.

## Struktur

```
index.html         seluruh isi, 19 halaman
css/               tokens, base, layout, components, motion
js/                satu modul per fitur; main.js menjalankan semuanya
  pager.js         navigasi panah dan layar penuh
img/               foto dan ornamen yang sudah dioptimalkan
favicon.svg  .nojekyll  .gitignore
ANIMATION-MAP.md   pemetaan animasi ke referensi dan kode
```

## Keamanan

GitHub Pages tidak bisa mengatur header HTTP, jadi kebijakan keamanan konten (CSP) dipasang lewat tag `<meta>` di `index.html`.
Tidak ada skrip atau gaya inline, tidak ada formulir, dan tidak ada permintaan ke server mana pun selain Google Fonts.

## Yang perlu kamu lengkapi

1. **Hak pakai aset.** Ornamen emas 3D, stiker cat air, dan latar yang kamu kirim tidak diketahui lisensinya. Pastikan boleh dipakai untuk situs publik.
2. **Sumber foto.** Poster dan foto FEBI sudah diberi kredit ke SEMA FEBI. Periksa apakah perlu izin.
3. **Font.** Dimuat dari Google Fonts. Tanpa internet, situs memakai font sistem (tampilan sedikit berbeda, semua tetap terbaca).
