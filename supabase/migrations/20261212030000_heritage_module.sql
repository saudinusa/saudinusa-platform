-- Modul Warisan Budaya: perluas heritage_articles, tautan banyak-ke-banyak ke situs (listings),
-- dan bucket Storage publik untuk foto artikel.

-- ===== Kolom tambahan artikel =====
alter table public.heritage_articles
  add column if not exists summary jsonb not null default '{}',
  add column if not exists category text not null default 'sejarah'
    check (category in ('sejarah', 'tokoh', 'situs', 'seni', 'kuliner', 'bahasa', 'tradisi')),
  add column if not exists countries public.country_code[] not null default '{ID,SA}',
  add column if not exists cover_url text,
  add column if not exists cover_credit text,
  -- Galeri: [{"url": "...", "caption": {"id": "...", "ar": "...", "en": "..."}, "credit": "..."}]
  add column if not exists gallery jsonb not null default '[]' check (jsonb_typeof(gallery) = 'array'),
  add column if not exists featured boolean not null default false,
  add column if not exists updated_at timestamptz not null default now();

comment on column public.heritage_articles.body is
  'Teks per bahasa. Paragraf dipisah baris kosong; baris diawali "## " = subjudul, "> " = kutipan.';
comment on column public.heritage_articles.listing_id is
  'Usang: pakai tabel heritage_article_listings. Dibiarkan agar data lama tidak hilang.';

create index if not exists heritage_articles_published_idx
  on public.heritage_articles (published_at desc) where status = 'published';
create index if not exists heritage_articles_category_idx
  on public.heritage_articles (category) where status = 'published';

-- Artikel terbit wajib punya tanggal terbit.
create or replace function private.heritage_set_published_at()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.status = 'published' and new.published_at is null then
    new.published_at = now();
  end if;
  new.updated_at = now();
  return new;
end $$;
revoke execute on function private.heritage_set_published_at() from public, anon, authenticated;

drop trigger if exists heritage_articles_touch on public.heritage_articles;
create trigger heritage_articles_touch before insert or update on public.heritage_articles
  for each row execute function private.heritage_set_published_at();

-- ===== Tautan artikel ↔ situs/entri direktori =====
create table if not exists public.heritage_article_listings (
  article_id uuid not null references public.heritage_articles (id) on delete cascade,
  listing_id uuid not null references public.listings (id) on delete cascade,
  sort int not null default 0,
  primary key (article_id, listing_id)
);
create index if not exists heritage_article_listings_listing_idx on public.heritage_article_listings (listing_id);

-- Pindahkan tautan lama (kolom listing_id) ke tabel baru.
insert into public.heritage_article_listings (article_id, listing_id)
  select id, listing_id from public.heritage_articles where listing_id is not null
  on conflict do nothing;

alter table public.heritage_article_listings enable row level security;

-- Tautan terlihat bila artikel DAN entri boleh dibaca pengunjung.
create policy "tautan-artikel: baca" on public.heritage_article_listings for select
  using (
    private.can_read_listing(listing_id)
    and exists (
      select 1 from public.heritage_articles a where a.id = article_id
        and (a.status = 'published' or a.author_id = (select auth.uid()) or private.has_role('{admin,curator}'))
    )
  );
create policy "tautan-artikel: kurator kelola" on public.heritage_article_listings for all to authenticated
  using (private.has_role('{admin,curator}')) with check (private.has_role('{admin,curator}'));

-- Kebijakan artikel lama memanggil public.has_role yang sudah dipindah ke private;
-- tulis ulang agar eksplisit.
drop policy if exists "artikel: publik baca yang terbit" on public.heritage_articles;
drop policy if exists "artikel: kurator kelola" on public.heritage_articles;
create policy "artikel: publik baca yang terbit" on public.heritage_articles for select
  using (status = 'published' or author_id = (select auth.uid()) or private.has_role('{admin,curator}'));
create policy "artikel: kurator kelola" on public.heritage_articles for all to authenticated
  using (private.has_role('{admin,curator}')) with check (private.has_role('{admin,curator}'));

-- ===== Storage: foto artikel warisan =====
insert into storage.buckets (id, name, public, file_size_limit, allowed_mime_types)
values ('heritage', 'heritage', true, 5242880, array['image/jpeg', 'image/png', 'image/webp', 'image/avif'])
on conflict (id) do nothing;

-- Bucket publik: file bisa diambil lewat URL publik tanpa policy select.
-- Hanya kurator/admin yang boleh mengunggah, mengganti, dan menghapus.
create policy "warisan: kurator unggah" on storage.objects for insert to authenticated
  with check (bucket_id = 'heritage' and private.has_role('{admin,curator}'));
create policy "warisan: kurator ubah" on storage.objects for update to authenticated
  using (bucket_id = 'heritage' and private.has_role('{admin,curator}'));
create policy "warisan: kurator hapus" on storage.objects for delete to authenticated
  using (bucket_id = 'heritage' and private.has_role('{admin,curator}'));
