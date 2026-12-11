# Saudinusa

Platform digital yang menghubungkan direktori, peta, dokumentasi warisan budaya, jaringan komunitas, promosi UMKM, wisata edukasi, dan konektivitas perdagangan Indonesia – Arab Saudi.

## Teknologi

- **Frontend:** [Astro](https://astro.build) + komponen React, dijalankan di **Cloudflare Workers**
- **Backend:** **Supabase** (Postgres + PostGIS, Auth, Storage, Row Level Security)
- **Peta:** MapLibre GL JS dengan tile gratis OpenFreeMap
- **Bahasa:** Indonesia (`/id`), Arab (`/ar`, kanan-ke-kiri), Inggris (`/en`)

## Menjalankan secara lokal

```bash
npm install
cp .env.example .env   # isi PUBLIC_SUPABASE_PUBLISHABLE_KEY
npm run dev            # http://localhost:4321
```

Tanpa `.env`, halaman direktori memakai data contoh.

## Database

Migrasi ada di `supabase/migrations/`, data contoh di `supabase/seed.sql`.

```bash
npx supabase link --project-ref tsafjwjpcmvnzucgmqyp
npx supabase db push
```

Tabel inti: `listings` (semua entri berlokasi, dibedakan lewat kolom `type`: umkm, heritage_site, community, edu_tourism, trade_partner). Tabel lain (`products`, `heritage_articles`, `events`, `edu_programs`, `community_members`, `media`) menempel ke listing. `trade_inquiries` dan `inquiries` menampung formulir dari pengunjung.

## Deploy

```bash
npx wrangler login
npm run deploy
```

Variabel `PUBLIC_SUPABASE_URL` dan `PUBLIC_SUPABASE_PUBLISHABLE_KEY` dibaca saat build.

## Struktur

```
src/
  i18n/ui.ts            teks 3 bahasa
  layouts/Base.astro    kerangka halaman, arah RTL untuk bahasa Arab
  pages/[lang]/         halaman per bahasa
  components/           komponen React (peta)
  lib/                  klien Supabase & akses data
supabase/               migrasi SQL & seed
```
