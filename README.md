# Amirul Ichsandina | Personal Portfolio

Website portofolio pribadi untuk menampilkan profil, keterampilan, pengalaman, proyek, pencapaian, aktivitas, dan kontak Amirul Ichsandina. Aplikasi dibuat dengan React dan TypeScript, menggunakan Supabase untuk data konten yang dikelola melalui panel admin.

## Fitur

- Halaman portofolio dengan bagian Home, About, Skills, Experience, Projects, Achievements, Activities, dan Contact.
- Tema gelap dan terang. Pilihan tema disimpan di browser.
- Experience, Projects, Achievements, dan Activities ditampilkan dalam carousel. Detail konten dan gambar dapat dibuka dari kartu.
- Panel admin untuk menambah, melihat, mengubah, dan menghapus konten.
- Dashboard admin menampilkan jumlah data untuk setiap kategori.
- Foto profil dan aset lokal disimpan di `public/images/`; foto yang diunggah dari admin menggunakan Supabase Storage.
- Layout menyesuaikan layar desktop, tablet, dan ponsel.

## Teknologi

- React 19 dan TypeScript
- Vite 8
- Tailwind CSS 4
- Supabase JavaScript client untuk database, autentikasi, dan Storage
- pnpm

Versi Node.js dan pnpm proyek ditetapkan di `.mise.toml` (Node.js 22 dan pnpm 10.34.3).

## Menjalankan secara lokal

Pastikan Node.js dan pnpm tersedia, lalu jalankan dari root proyek:

```bash
pnpm install
```

Buat `.env.local` dengan variabel berikut:

```env
VITE_SUPABASE_URL=https://<project-ref>.supabase.co
VITE_SUPABASE_PUBLISHABLE_KEY=<supabase-publishable-key>
```

Jalankan development server:

```bash
pnpm dev
```

Buka `http://localhost:5173`. Vite dikonfigurasi untuk memakai port 5173 secara ketat, sehingga server akan gagal mulai jika port tersebut sedang digunakan.

Variabel dengan awalan `VITE_` tersedia di browser. Gunakan publishable key Supabase, bukan `service_role` key atau kredensial rahasia. File `.env*` sudah dikecualikan dari Git.

## Supabase

Aplikasi memerlukan project Supabase dan kedua variabel environment di atas. Buat tabel berikut agar section publik dan dashboard admin dapat memuat konten:

| Tabel | Konten |
| --- | --- |
| `experiences` | Pengalaman |
| `projects` | Proyek |
| `achievements` | Pencapaian |
| `activities` | Aktivitas |

Komponen publik membaca data dari tabel tersebut. Panel admin menggunakan Supabase Auth untuk login dan Supabase Storage bucket bernama `portfolio` untuk foto. Siapkan skema, Row Level Security (RLS), policy akses admin, dan bucket Storage sesuai kebutuhan proyek sebelum menggunakan fitur admin. Contoh struktur tabel dan policy tersedia di [BACKEND.md](BACKEND.md).

Buka `/admin` untuk panel admin. Pengguna harus masuk dengan akun yang diizinkan oleh konfigurasi admin aplikasi dan policy Supabase. Data profil, kontak, dan keterampilan tetap dikelola di `src/data/portfolio.ts`.

## Build dan pemeriksaan

Buat build produksi:

```bash
pnpm build
```

Hasil build tersedia di `dist/`. Untuk menjalankan pemeriksaan tipe TypeScript:

```bash
pnpm exec tsc --noEmit
```

Perintah lain yang tersedia:

```bash
pnpm preview
pnpm format
```

## Struktur proyek

```text
src/
├── admin/                 # Login, dashboard, dan pengelola konten admin
│   ├── entity-manager/    # Form, penyimpanan, dan repository konten
│   ├── experiences/
│   ├── projects/
│   ├── achievements/
│   └── activities/
├── components/            # Bagian halaman portofolio dan komponen detail
│   └── projects/
├── data/
│   └── portfolio.ts       # Profil, kontak, keterampilan, dan tipe data
├── hooks/                 # Hook tema dan visibilitas elemen
├── lib/
│   └── supabase.ts        # Inisialisasi klien Supabase
├── styling/               # Token, komponen, admin, dan responsive styles
├── utils/                 # Utilitas rentang tanggal dan layout grid
├── App.tsx                # Pemilih halaman portofolio atau admin
├── index.css              # Impor stylesheet
└── main.tsx               # Entry point React

public/
└── images/                # Aset lokal yang disajikan langsung
```

## Sumber data

- Profil, informasi kontak, dan keterampilan berasal dari `src/data/portfolio.ts`.
- Experience, Projects, Achievements, dan Activities berasal dari Supabase. Mengubah array dengan tipe yang sama di `portfolio.ts` tidak mengubah data yang ditampilkan pada empat section tersebut.
- Foto profil Hero dan About ditentukan di komponen masing-masing. Aset lokal yang digunakan harus berada di bawah `public/`.
- Data pada empat tabel Supabase dapat dikelola dari `/admin` setelah konfigurasi Supabase selesai.
