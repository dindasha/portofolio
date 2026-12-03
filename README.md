# Portfolio — Dinda Shaumi Salsabila

Aplikasi portofolio pribadi berbasis Next.js (App Router), Tailwind CSS, dan Supabase.

## Struktur Fitur

- Tampilan utama dengan animasi lanyard interaktif, dropdown bahasa (`id`, `en`, `ko`), tema terang/gelap, dan pratinjau CV ATS-friendly siap cetak (Save as PDF).
- Halaman detail proyek pada rute `/projects/[slug]`.
- Halaman `/admin` yang dilindungi Supabase Auth dan Row Level Security (RLS) dengan fitur CRUD untuk `profile`, `skills`, `projects`, `experience`, dan `certs`, unggah gambar ke Supabase Storage (`portfolio-media`), serta toggle `is_featured` pada proyek.

## Persiapan Lokal

1. Pasang dependensi:
   ```bash
   npm install
   ```
2. Salin `.env.example` menjadi `.env.local`:
   ```bash
   cp .env.example .env.local
   ```
3. Buat project baru di Supabase, lalu jalankan isi file `supabase/schema.sql` melalui menu **SQL Editor**.
4. Di Supabase Dashboard -> **Authentication -> Users**, buat akun admin (email dan password) untuk login ke `/admin/login`.
5. Isi `NEXT_PUBLIC_SUPABASE_URL` dan `NEXT_PUBLIC_SUPABASE_ANON_KEY` di `.env.local` dari **Project Settings -> API**.
6. Jalankan server lokal:
   ```bash
   npm run dev
   ```

## Deploy ke Vercel

1. Push repository ini ke GitHub.
2. Buka [Vercel](https://vercel.com), pilih **Add New Project**, lalu import repository GitHub Anda.
3. Pada bagian **Environment Variables**, tambahkan:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
4. Klik **Deploy**. Setelah selesai, buka `/admin/login` pada domain Vercel Anda untuk mengelola konten.
