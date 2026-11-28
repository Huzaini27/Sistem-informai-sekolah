# Sistem Informasi Sekolah

Aplikasi web **Sistem Informasi Sekolah** untuk menampilkan informasi sekolah secara lebih terstruktur, modern, dan mudah diakses.

Aplikasi ini memiliki halaman publik untuk pengunjung serta halaman dashboard sebagai tampilan awal area pengguna.


## Fitur

- Halaman beranda
- Header dan navigasi publik
- Halaman login
- Dashboard sekolah
- Data siswa
- Jadwal sekolah
- Pengumuman sekolah
- Profil sekolah
- Halaman kontak
- Tampilan responsif untuk desktop dan perangkat mobile
- Ikon antarmuka menggunakan Lucide React

## Teknologi

Proyek ini dibuat menggunakan:

- [React](https://react.dev/)
- [Vite](https://vite.dev/)
- [Tailwind CSS](https://tailwindcss.com/)
- [TypeScript](https://www.typescriptlang.org/)
- [JavaScript](https://developer.mozilla.org/en-US/docs/Web/JavaScript)
- [Lucide React](https://lucide.dev/)

## Prasyarat

Pastikan perangkat Anda sudah memiliki:

- [Node.js](https://nodejs.org/) versi 18 atau lebih baru
- npm atau pnpm
- Git

Periksa instalasi dengan perintah berikut:

```bash
node --version
npm --version
git --version
```

## Instalasi dan Menjalankan Proyek

### 1. Clone repository

```bash
git clone https://github.com/Huzaini27/Sistem-informai-sekolah.git
```

> Jika nama repository GitHub Anda berbeda, ganti URL di atas dengan URL repository Anda sendiri.

### 2. Masuk ke folder proyek

```bash
cd Sistem-informai-sekolah
```

### 3. Install dependensi

Jika menggunakan npm:

```bash
npm install
```

Atau jika menggunakan pnpm:

```bash
pnpm install
```

### 4. Jalankan aplikasi

Dengan npm:

```bash
npm run dev
```

Atau dengan pnpm:

```bash
pnpm dev
```

Setelah itu, buka alamat yang ditampilkan di terminal. Biasanya:

```text
http://localhost:5173
```

## Perintah yang Tersedia

| Perintah | Keterangan |
| --- | --- |
| `npm run dev` | Menjalankan aplikasi dalam mode pengembangan |
| `npm run build` | Membuat versi produksi aplikasi |
| `npm run preview` | Menjalankan preview hasil build |
| `npm run format` | Merapikan format kode |

## Struktur Proyek

```text
Sistem-informai-sekolah/
├── public/
│   └── favicon.png
├── src/
│   ├── components/
│   │   ├── Brand.jsx
│   │   ├── PortalLayout.jsx
│   │   └── PublicHeader.jsx
│   ├── pages/
│   │   ├── AnnouncementsPage.jsx
│   │   ├── ContactPage.jsx
│   │   ├── DashboardPage.jsx
│   │   ├── HomePage.jsx
│   │   ├── LoginPage.jsx
│   │   ├── ProfilePage.jsx
│   │   ├── SchedulePage.jsx
│   │   └── StudentsPage.jsx
│   ├── App.tsx
│   ├── data.js
│   ├── index.css
│   └── main.tsx
├── index.html
├── package.json
├── tsconfig.json
└── vite.config.ts
```

## Catatan Pengembangan

- Folder `src/pages` berisi halaman-halaman aplikasi.
- Folder `src/components` berisi komponen yang dapat digunakan kembali.
- File `src/data.js` menyimpan data yang digunakan oleh tampilan aplikasi.
- File `src/App.tsx` adalah komponen utama aplikasi.
- Styling utama menggunakan Tailwind CSS dan CSS global pada `src/index.css`.
- Folder `node_modules` tidak perlu dan tidak boleh di-push ke GitHub.
- Jangan menyimpan API key, password, token, atau file `.env` yang berisi data rahasia di repository publik.

## Rencana Pengembangan Selanjutnya

- Menambahkan sistem autentikasi dengan backend
- Menambahkan database untuk data siswa, guru, dan jadwal
- Menambahkan fitur CRUD data siswa
- Menambahkan manajemen pengumuman
- Menambahkan panel admin
- Menambahkan role pengguna, misalnya admin, guru, siswa, dan orang tua
- Menambahkan pencarian dan filter data
- Menambahkan integrasi API

## Kontribusi

Kontribusi sangat terbuka. Untuk berkontribusi:

1. Fork repository ini.
2. Buat branch baru.

```bash
git checkout -b fitur-nama-fitur
```

3. Lakukan perubahan.
4. Commit perubahan.

```bash
git commit -m "Menambahkan fitur baru"
```

5. Push branch Anda.

```bash
git push origin fitur-nama-fitur
```

6. Buat Pull Request di GitHub.

## Lisensi

Proyek ini dibuat untuk keperluan pembelajaran dan pengembangan. Silakan gunakan serta modifikasi sesuai kebutuhan.

## Author

**Huzaini**

- GitHub: [@Huzaini27](https://github.com/Huzaini27)
