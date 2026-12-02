# Portofolio Fikry Fathurrahman

Website portofolio pribadi yang menampilkan profil, pengalaman, pendidikan, sertifikat, teknologi, dan proyek Fikry Fathurrahman.

## Web Preview

| Halaman | URL |
| --- | --- |
| Portofolio utama | Belum dicantumkan |
| Semua proyek | `/portfolio` |
| Teknologi | `/technologies` |

Kolom URL publik portofolio bisa diperbarui setelah deployment Vercel tersedia.

## Daftar Proyek

| Proyek | Teknologi | Web Preview | Source Code |
| --- | --- | --- | --- |
| pabrik-laravel | Blade / Laravel | Belum tersedia | [GitHub](https://github.com/fikryfathurr/pabrik-laravel) |
| media_keyframe | Python | Belum tersedia | [GitHub](https://github.com/fikryfathurr/media_keyframe) |
| Downloader-Kitsu | Python | Belum tersedia | [GitHub](https://github.com/fikryfathurr/Downloader-Kitsu) |
| snapbox-kios | HTML | Belum tersedia | [GitHub](https://github.com/fikryfathurr/snapbox-kios) |
| bengkelml-web | HTML | [Buka preview](https://bengkelml-web.vercel.app) | [GitHub](https://github.com/fikryfathurr/bengkelml-web) |
| coffee-pos | PHP | [Buka preview](https://coffee-pos-iota.vercel.app) | [GitHub](https://github.com/fikryfathurr/coffee-pos) |
| aqi-mapreduce | HTML | [Buka preview](https://aqi-mapreduce.vercel.app) | [GitHub](https://github.com/fikryfathurr/aqi-mapreduce) |
| Wardrobe-prev | HTML | [Buka preview](https://wardrobewebsite.vercel.app) | [GitHub](https://github.com/fikryfathurr/Wardrobe-prev) |
| MapReduce-Transaksi-E-Commerce | HTML | [Buka preview](https://mapreduce-transaksi-e-commerce.vercel.app) | [GitHub](https://github.com/fikryfathurr/MapReduce-Transaksi-E-Commerce) |
| wa-rag-assistent | Python | Belum tersedia | [GitHub](https://github.com/fikryfathurr/wa-rag-assistent) |
| springsecurity-app | Java | Belum tersedia | [GitHub](https://github.com/fikryfathurr/springsecurity-app) |
| fikryfathurr | Other | Belum tersedia | [GitHub](https://github.com/fikryfathurr/fikryfathurr) |

## Teknologi

- React 18
- Vite
- JavaScript
- CSS

## Menjalankan Secara Lokal

Pastikan Node.js dan npm sudah terpasang, lalu jalankan:

```bash
npm ci
npm run dev
```

Vite akan menampilkan alamat lokal di terminal.

## Perintah Proyek

```bash
npm run build
npm test
npm run preview
```

## Deployment ke Vercel

Hubungkan repository ini ke Vercel dan gunakan pengaturan proyek Vite:

- Build command: `npm run build`
- Output directory: `dist`

`vercel.json` mengarahkan permintaan langsung ke `/portfolio` dan `/technologies` ke aplikasi React agar halaman tetap dapat dibuka atau di-refresh setelah deployment.
