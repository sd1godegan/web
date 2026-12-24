# sd1godegan-web v106

Paket aset publik Website SD Negeri 1 Godegan (GODEGAN BERSINAR) untuk repository GitHub `sd1godegan/web`.

## Isi Paket (Semua diselaraskan ke v106)
- `base-legacy.css` — gaya dasar kompatibilitas Blogger (`?v=106`)
- `theme.css` — gaya tema utama SD Negeri 1 Godegan (`?v=106`)
- `app.js` — logika dinamis Beranda & cache SWR `gd_home_v1` / `gd_banners_v1` (`?v=106`)
- `logo-sd1godegan.webp` — logo resmi sekolah
- `welcome.css` — gaya mandiri Layer 1 Welcome Page / Digital School Gateway (`?v=106`)
- `welcome.js` — logika sambutan dinamis, jam digital WIB, motivasi, dan navigasi layanan (`?v=106`)
- `welcome-preload.js` — silent preloader publik yang langsung mengisi cache `gd_home_v1` & `gd_banners_v1` (`?v=106`)

## Cara Menguji Ulang Welcome Page
Tambahkan `?welcome=1` atau `#welcome` pada halaman utama (`https://sd1godegan.sch.id/?welcome=1`).

- `home.json`: Snapshot statis opsional Beranda cepat (jalankan menu Sheets **WEBSITE SDN 1 GODEGAN → Ekspor home.json (Beranda Cepat)** lalu tempel isinya ke `home.json`).
