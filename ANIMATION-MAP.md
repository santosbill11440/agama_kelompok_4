# Peta animasi

Animasi memakai ulang mesin dari situs Pancasila (`engine.js`, `reveal.js`, `starfield.js`, `scrolly.js`), dengan tambahan navigasi keyboard.

## Referensi dan yang diambil

| Referensi | Yang diambil | Wujud di situs |
|---|---|---|
| Situs Pancasila sebelumnya | Muncul saat terlihat, paralaks hero, kata raksasa di belakang, bintang emas, linimasa yang terisi | `data-reveal`, `data-parallax`, `.hero__giant`, `data-starfield`, `data-timeline` |
| Wireframe landing page | Urutan: nav, hero, fitur, FAQ, penutup | Nav bar atas, hero, panel berkartu, halaman penutup |
| Papan "Antariksa" | Panel hijau teal yang tersusun dengan sudut bulat tak simetris, label pil, tombol lengkung "Skrol" | `.panel`, `.panel__tab`, `.panel--notch`, `.cue` |
| Template Astronomy | Judul serif besar, banyak ruang kosong, halaman gelap yang tenang | Tipografi Cormorant, halaman `page--teal` dan `page--deep` |
| Video 1 dan 2 | Perpindahan antarbagian yang halus, kedalaman berlapis | Pindah halaman dengan gulir halus, lapisan hero |
| Gambar "space-inspired" | Langit berbintang | Medan bintang emas di halaman gelap |

## Per halaman

| Halaman | Animasi | Pemicu |
|---|---|---|
| Hero | Lencana, judul, dan meta masuk berurutan. Bingkai lengkung membesar dari 0.93. Kata ETIKA bergerak lebih lambat dari gulir. Hiasan bulan dan bintang bergantung dan berayun. Bintang berkedip. | Muat halaman, gulir |
| Semua halaman | Elemen naik 18 px sambil memudar, atau masuk dari kiri/kanan 30 px. Jeda antaritem 90 ms. | Masuk viewport |
| Dalil | Panel ayat membesar, tiga kotak di bawahnya menyusul. Transliterasi terbuka dengan tinggi beranimasi. | Masuk viewport, klik |
| Latar belakang | Kartu dasar bergeser 6 px saat ditunjuk | Hover |
| Studi kasus | Garis linimasa terisi, titik menyala saat terlewati | Gulir |
| Manfaat, tantangan, solusi | Satu baris menyala bergantian tiap 2,6 detik | Halaman terlihat |
| Kesimpulan | Tiga panel naik 44 px | Masuk viewport |
| Penunjuk halaman | Bilah progres bergeser | Pindah halaman |
| Petunjuk tombol | Muncul 7 detik di awal lalu memudar, hilang bila tombol ditekan | Muat halaman |

## Navigasi keyboard (`js/pager.js`)

- `↓`/`Page Down`: bila halaman masih ada di bawah layar, gulir 85% tinggi layar. Bila tidak, pindah ke halaman berikutnya.
- `↑`/`Page Up`: kebalikannya. Ke halaman tinggi sebelumnya, mendarat di layar terakhirnya.
- `Home`/`End`: halaman pertama dan terakhir. `F`: layar penuh.
- Dikunci 750 ms selama gulir halus supaya tombol yang ditahan tidak melompati halaman.
- Diabaikan saat mengetik di kolom isian atau saat `Ctrl`/`Alt`/`Cmd` ditekan.

## Aturan

- Hanya `transform`, `opacity`, dan `translate` yang dianimasikan. Tidak ada `transition: all`.
- Satu pendengar scroll untuk semua animasi berbasis gulir, dipanggil sekali per frame.
- Setelah selesai masuk, jeda urutan dihapus (`is-done`) supaya hover tidak terasa tertunda.
- `prefers-reduced-motion`: semua elemen langsung tampil, hiasan tidak bergerak, gulir tanpa animasi, bintang digambar statis.
- Tanpa JavaScript: kelas `no-js` membuat semua isi tetap terlihat.
