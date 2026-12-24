# sd1godegan-web v119

Paket aset publik Website SD Negeri 1 Godegan (GODEGAN BERSINAR) untuk repository GitHub `sd1godegan/web`.

## Isi Paket (Pembaruan terarah v119 (perapian FAB); modul lain tetap pada versi fungsional v118)
- `base-legacy.css` — gaya dasar kompatibilitas Blogger (`?v=118`)
- `theme.css` — gaya tema utama SD Negeri 1 Godegan (`?v=118`)
- `app.js` — logika dinamis Beranda & cache SWR `gd_home_v1` / `gd_banners_v1` (`?v=118`)
- `slide-1.webp` — foto utama Slide 1 Beranda (WebP 1024×576, `?v=118`)
- `logo-sd1godegan.webp` — logo resmi sekolah
- `welcome.css` — gaya mandiri Layer 1 Welcome Page / Digital School Gateway (`?v=118`)
- `welcome.js` — logika sambutan dinamis, jam digital WIB, motivasi, dan navigasi layanan (`?v=118`)
- `welcome-preload.js` — silent preloader publik yang langsung mengisi cache `gd_home_v1` & `gd_banners_v1` (`?v=118`)

## Cara Menguji Ulang Welcome Page
Tambahkan `?welcome=1` atau `#welcome` pada halaman utama (`https://sd1godegan.sch.id/?welcome=1`).

- `home.json`: Snapshot statis opsional Beranda cepat (jalankan menu Sheets **WEBSITE SDN 1 GODEGAN → Ekspor home.json (Beranda Cepat)** lalu tempel isinya ke `home.json`).


## Perubahan v119
- Perbaikan tombol floating `Hubungi Kami`: kapsul desktop satu baris, tombol ikon bulat di HP, posisi aman, dan batas lebar label diperkuat agar tidak terbungkus vertikal.
- `app.js` dan modul lain tetap menggunakan v118; hanya `theme.css` yang diperbarui. Tema Blogger perlu memanggil `theme.css?v=119`.
