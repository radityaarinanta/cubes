# Cubes: Rumus Rubik 3x3

Kumpulan rumus Rubik 3x3 dari metode pemula sampai CFOP. Setiap rumus dilengkapi diagram, animasi 3D, dan timer latihan. Tersedia dalam bahasa Indonesia dan Inggris.

**Coba langsung:** https://cubes-kappa.vercel.app

## Fitur

- **Notasi**: arti setiap huruf (R, U, F, M, x, dll.) dengan gambar hasil putarannya, plus kotak "Coba sendiri" untuk mengetik rumus dan melihatnya di cube 3D.
- **Metode Pemula**: 7 langkah dari silang putih sampai sisi kuning, masing-masing dengan tujuan, cara, dan rumusnya.
- **CFOP**:
  - **Cross**: tips dan 9 contoh memasang satu sisi silang.
  - **F2L**: 41 kasus.
  - **OLL**: 57 kasus.
  - **PLL**: 21 kasus, dengan panah yang menunjukkan perpindahan potongan.
- **Animasi 3D**: klik kartu rumus mana saja untuk memutar animasinya. Potongan yang tidak penting di tahap itu diberi warna abu-abu.
- **Timer**:
  - Acakan resmi (random-state, sama seperti lomba WCA) beserta gambarnya.
  - Cara pakai: tahan spasi lalu lepas untuk mulai. Di HP, sentuh dan tahan angka timer.
  - Penalti +2 dan DNF, statistik terbaik, rata-rata, ao5 dan ao12 dengan aturan WCA, serta riwayat yang tersimpan di browser.
  - Layar HP tetap menyala selama halaman timer terbuka.
- **Tema terang dan gelap**, serta tampilan yang dirapikan untuk HP.

Semua rumus dibaca dengan cube dipegang **kuning di atas dan hijau di depan**.

## Teknologi

| Bagian | Yang dipakai |
|---|---|
| Kerangka | [React 19](https://react.dev), [TypeScript](https://www.typescriptlang.org), [Vite](https://vite.dev) |
| Tampilan | [Tailwind CSS 4](https://tailwindcss.com), font [Nunito](https://fontsource.org/fonts/nunito) |
| Navigasi | [React Router](https://reactrouter.com) |
| Animasi 3D dan acakan | [cubing.js](https://js.cubing.net/cubing/) |
| Tes dan lint | [Vitest](https://vitest.dev), [Oxlint](https://oxc.rs) |
| Hosting | [Vercel](https://vercel.com) |

Diagram 2D digambar sendiri dengan SVG, dari simulator cube kecil di [src/lib/cube.ts](src/lib/cube.ts).

## Menjalankan di komputer

Butuh [Node.js](https://nodejs.org) 22.18 atau lebih baru.

```bash
npm install
npm run dev
```

Lalu buka http://localhost:5173.

Untuk mencoba dari HP di jaringan Wi-Fi yang sama, jalankan `npm run dev -- --host` dan buka alamat "Network" yang muncul.

### Perintah lain

| Perintah | Fungsi |
|---|---|
| `npm run build` | Cek tipe TypeScript lalu buat versi produksi di `dist/` |
| `npm run preview` | Jalankan hasil build di komputer |
| `npm test` | Jalankan semua tes (mode watch; pakai `npx vitest run` untuk sekali jalan) |
| `npm run lint` | Periksa kode dengan Oxlint |
| `node scripts/gen-f2l.ts` | Buat ulang daftar rumus F2L di `src/data/f2l.ts` |

## Struktur folder

```
src/
├── pages/        Halaman: beranda, notasi, pemula, CFOP, timer
├── components/   Kartu rumus, diagram SVG, pemutar 3D, navigasi
├── data/         Rumus setiap tahap beserta tesnya
├── lib/          Simulator cube, logika diagram, timer, acakan
└── i18n/         Teks bahasa Indonesia (id.ts) dan Inggris (en.ts)
scripts/
└── gen-f2l.ts    Pencari rumus F2L terpendek
```

## Bagaimana rumusnya dicek

Setiap rumus diuji otomatis (`npm test`) dengan simulator cube di `src/lib/cube.ts`. Simulator itu sendiri sudah dicocokkan dengan cubing.js. Contohnya:

- **OLL**: tidak merusak dua lapisan bawah, dan pola kuningnya cocok dengan grupnya (bentuk T, ikan, dll.).
- **PLL**: hanya menukar potongan lapisan atas tanpa memutarnya, dan pola tukarnya sesuai jenisnya (misalnya U-perm menukar 3 sisi).
- **F2L**: hanya mengubah pasangan depan-kanan dan lapisan atas.
- **Cross**: memasang sisi putih-hijau tanpa merusak tiga sisi silang lainnya.
- Tidak ada dua kasus yang sama dalam satu daftar.

Rumus F2L dan contoh Cross dicari otomatis: dipilih yang terpendek dan paling nyaman dijalankan.

**Catatan:** penomoran F2L dibuat sendiri oleh situs ini. Nomor OLL dan nama PLL mengikuti penamaan yang umum dipakai, tapi bagian ini tidak bisa diuji otomatis.

## Menambah atau mengubah konten

- **Teks tampilan**: ubah di `src/i18n/id.ts` dan `src/i18n/en.ts`. Bentuk keduanya harus sama, dan TypeScript akan memberi tahu kalau ada yang kurang. Gunakan kata sehari-hari yang mudah dipahami.
- **Rumus**: ubah di `src/data/`, lalu jalankan `npx vitest run` untuk memastikan rumusnya benar.

## Deploy

Repo ini terhubung ke Vercel. Setiap push ke branch `main` otomatis dipasang ke https://cubes-kappa.vercel.app dalam beberapa detik. Pengaturan build memakai bawaan Vite (`npm run build`, folder `dist`). File `vercel.json` memastikan alamat seperti `/cfop/oll` tetap bisa dibuka langsung.
