# SD Negeri 1 Godegan Web Assets (`v172`)

- **Updated:** 2027-01-01
- **Companion Packages:** `Theme_Blogger_SD_Negeri_1_Godegan_v190.xml`, `Halaman_Blogger_SD_Negeri_1_Godegan_v81.zip`, `Code_gs-SDN1Godegan-v1_2_59.gs`

## Files
- `sd-ui.css?v=172` — Unified stylesheet for all Blogger pages.
- `sd-spa.css?v=172` — Unified modern white–mint SPA stylesheet for *Pelayanan Publik*, *SPMB*, and *SKM*.
- `theme.css?v=172`, `base-legacy.css`, `app.js` — Main Blogger theme styling and dynamic behaviors.
- `welcome.css`, `welcome.js`, `welcome-preload.js` — Layer 1 bright white–mint landing gateway.
- `inovasi.css`, `inovasi.js` — Inovasi page assets.
- `logo-sd1godegan.webp`, `slide-1.webp` — School logo & hero background image.

## Deployment Order
1. Upload all files in `sd1godegan-web-v172.zip` to GitHub Pages `web/`.
2. Deploy `Code_gs-SDN1Godegan-v1_2_59.gs` sebagai **New version** di Apps Script Website, lalu jalankan `syncWebPagesFirebase(true)` satu kali.

## v172 (2027-01-01)
- Memperbaiki dropdown navigasi desktop (`Akademik`, `Informasi`, `Profil`, `Pelayanan`) di `theme.css` agar tidak pernah menumpuk dua menu sekaligus saat satu menu diklik lalu menu lain di-hover.
- Sinkronisasi versi dengan `Code_gs-SDN1Godegan-v1_2_59.gs` (fix `intrakurikuler`, `kokurikuler`, dan `pembiasaan` pada `WEB_PUBLIC_FIELDS` dan `WEB_PUBLIC_LIST_CONFIG`).
