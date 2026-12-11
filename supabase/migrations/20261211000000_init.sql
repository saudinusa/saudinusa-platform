-- Saudinusa: skema awal MVP
-- Teks multibahasa disimpan sebagai jsonb: {"id": "...", "ar": "...", "en": "..."}

create extension if not exists postgis with schema extensions;

-- ===== Enum =====
create type public.user_role as enum ('member', 'umkm_owner', 'community_admin', 'curator', 'admin');
create type public.listing_type as enum ('umkm', 'heritage_site', 'community', 'edu_tourism', 'trade_partner');
create type public.listing_status as enum ('draft', 'pending', 'published', 'rejected');
create type public.country_code as enum ('ID', 'SA');
create type public.trade_direction as enum ('buy', 'sell');
create type public.inquiry_status as enum ('new', 'in_review', 'matched', 'closed');

-- ===== Profil pengguna =====
create table public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text,
  avatar_url text,
  role public.user_role not null default 'member',
  preferred_locale text not null default 'id' check (preferred_locale in ('id', 'ar', 'en')),
  country public.country_code,
  created_at timestamptz not null default now()
);

create or replace function public.handle_new_user()
returns trigger language plpgsql security definer set search_path = '' as $$
begin
  insert into public.profiles (id, full_name, avatar_url)
  values (new.id, new.raw_user_meta_data ->> 'full_name', new.raw_user_meta_data ->> 'avatar_url');
  return new;
end $$;

create trigger on_auth_user_created after insert on auth.users
  for each row execute function public.handle_new_user();

-- Helper peran (security definer agar tidak rekursif di RLS)
create or replace function public.has_role(roles public.user_role[])
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.profiles p where p.id = (select auth.uid()) and p.role = any (roles));
$$;

-- ===== Kategori =====
create table public.categories (
  id bigint generated always as identity primary key,
  parent_id bigint references public.categories (id) on delete set null,
  slug text not null unique,
  name jsonb not null,
  applies_to public.listing_type[] not null default '{}'
);

-- ===== Entri berlokasi (inti direktori & peta) =====
create table public.listings (
  id uuid primary key default gen_random_uuid(),
  slug text not null unique,
  type public.listing_type not null,
  status public.listing_status not null default 'draft',
  owner_id uuid references public.profiles (id) on delete set null,
  name jsonb not null,
  summary jsonb not null default '{}',
  description jsonb not null default '{}',
  country public.country_code not null,
  region text,
  city text,
  address text,
  location extensions.geography (point, 4326),
  contact jsonb not null default '{}', -- {phone, whatsapp, email, website, instagram}
  cover_url text,
  verified boolean not null default false,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
create index listings_location_idx on public.listings using gist (location);
create index listings_type_country_idx on public.listings (type, country) where status = 'published';
create index listings_owner_idx on public.listings (owner_id);

create table public.listing_categories (
  listing_id uuid references public.listings (id) on delete cascade,
  category_id bigint references public.categories (id) on delete cascade,
  primary key (listing_id, category_id)
);

-- ===== Media =====
create table public.media (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references public.listings (id) on delete cascade,
  storage_path text not null,
  kind text not null default 'image' check (kind in ('image', 'video', 'document')),
  caption jsonb not null default '{}',
  sort int not null default 0,
  created_at timestamptz not null default now()
);
create index media_listing_idx on public.media (listing_id);

-- ===== Dokumentasi warisan budaya =====
create table public.heritage_articles (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references public.listings (id) on delete set null,
  slug text not null unique,
  title jsonb not null,
  body jsonb not null default '{}',
  sources text[] not null default '{}',
  author_id uuid references public.profiles (id) on delete set null,
  status public.listing_status not null default 'draft',
  published_at timestamptz,
  created_at timestamptz not null default now()
);
create index heritage_articles_listing_idx on public.heritage_articles (listing_id);
create index heritage_articles_author_idx on public.heritage_articles (author_id);

-- ===== Produk UMKM =====
create table public.products (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  name jsonb not null,
  description jsonb not null default '{}',
  price_min numeric,
  price_max numeric,
  currency text not null default 'IDR',
  moq text,
  halal_certified boolean not null default false,
  export_ready boolean not null default false,
  image_url text,
  created_at timestamptz not null default now()
);
create index products_listing_idx on public.products (listing_id);

-- ===== Komunitas =====
create table public.community_members (
  listing_id uuid references public.listings (id) on delete cascade,
  user_id uuid references public.profiles (id) on delete cascade,
  role text not null default 'member' check (role in ('member', 'admin')),
  joined_at timestamptz not null default now(),
  primary key (listing_id, user_id)
);
create index community_members_user_idx on public.community_members (user_id);

create table public.events (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid references public.listings (id) on delete cascade,
  title jsonb not null,
  description jsonb not null default '{}',
  starts_at timestamptz not null,
  ends_at timestamptz,
  location_text text,
  created_at timestamptz not null default now()
);
create index events_listing_idx on public.events (listing_id);

-- ===== Wisata edukasi =====
create table public.edu_programs (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  title jsonb not null,
  description jsonb not null default '{}',
  duration_days int,
  price_indicative numeric,
  currency text not null default 'IDR',
  created_at timestamptz not null default now()
);
create index edu_programs_listing_idx on public.edu_programs (listing_id);

-- ===== Permintaan dagang & permintaan info =====
create table public.trade_inquiries (
  id uuid primary key default gen_random_uuid(),
  direction public.trade_direction not null,
  product text not null,
  volume text,
  target_country public.country_code not null,
  company text,
  contact_name text not null,
  contact_email text not null,
  contact_phone text,
  message text,
  user_id uuid references public.profiles (id) on delete set null,
  status public.inquiry_status not null default 'new',
  created_at timestamptz not null default now()
);
create index trade_inquiries_user_idx on public.trade_inquiries (user_id);

create table public.inquiries (
  id uuid primary key default gen_random_uuid(),
  listing_id uuid not null references public.listings (id) on delete cascade,
  name text not null,
  email text not null,
  message text not null,
  user_id uuid references public.profiles (id) on delete set null,
  status public.inquiry_status not null default 'new',
  created_at timestamptz not null default now()
);
create index inquiries_listing_idx on public.inquiries (listing_id);
create index inquiries_user_idx on public.inquiries (user_id);

-- ===== View publik untuk peta (lat/lng sebagai angka) =====
create view public.listings_public with (security_invoker = true) as
  select id, slug, type, country, region, city, name, summary, cover_url, verified, created_at,
         extensions.st_y(location::extensions.geometry) as lat,
         extensions.st_x(location::extensions.geometry) as lng
  from public.listings
  where status = 'published' and location is not null;

-- ===== Row Level Security =====
alter table public.profiles enable row level security;
alter table public.categories enable row level security;
alter table public.listings enable row level security;
alter table public.listing_categories enable row level security;
alter table public.media enable row level security;
alter table public.heritage_articles enable row level security;
alter table public.products enable row level security;
alter table public.community_members enable row level security;
alter table public.events enable row level security;
alter table public.edu_programs enable row level security;
alter table public.trade_inquiries enable row level security;
alter table public.inquiries enable row level security;

-- Profil
create policy "profil: baca sendiri atau admin" on public.profiles for select to authenticated
  using (id = (select auth.uid()) or public.has_role('{admin}'));
create policy "profil: ubah sendiri" on public.profiles for update to authenticated
  using (id = (select auth.uid())) with check (id = (select auth.uid()));
create policy "profil: admin ubah" on public.profiles for update to authenticated
  using (public.has_role('{admin}'));

-- Hanya admin yang boleh mengubah peran (dicek trigger, bukan policy, agar tidak rekursif)
create or replace function public.guard_profile_role()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.role is distinct from old.role and not public.has_role('{admin}')
     and current_user in ('anon', 'authenticated') then
    raise exception 'Hanya admin yang dapat mengubah peran';
  end if;
  return new;
end $$;
create trigger profiles_guard_role before update on public.profiles
  for each row execute function public.guard_profile_role();

-- Kategori
create policy "kategori: publik baca" on public.categories for select using (true);
create policy "kategori: admin kelola" on public.categories for all to authenticated
  using (public.has_role('{admin}')) with check (public.has_role('{admin}'));

-- Listings
create policy "listing: publik baca yang terbit" on public.listings for select
  using (status = 'published' or owner_id = (select auth.uid()) or public.has_role('{admin,curator}'));
create policy "listing: pemilik buat" on public.listings for insert to authenticated
  with check (owner_id = (select auth.uid()) and status in ('draft', 'pending') and verified = false);
create policy "listing: pemilik ubah draf" on public.listings for update to authenticated
  using (owner_id = (select auth.uid()))
  with check (owner_id = (select auth.uid()) and status in ('draft', 'pending') and verified = false);
create policy "listing: admin kelola" on public.listings for all to authenticated
  using (public.has_role('{admin,curator}')) with check (public.has_role('{admin,curator}'));

-- Tabel anak: ikut status listing induk
create or replace function public.can_read_listing(lid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.listings l where l.id = lid
    and (l.status = 'published' or l.owner_id = (select auth.uid()) or public.has_role('{admin,curator}')));
$$;
create or replace function public.can_edit_listing(lid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.listings l where l.id = lid
    and (l.owner_id = (select auth.uid()) or public.has_role('{admin,curator}')));
$$;

create policy "kat-listing: baca" on public.listing_categories for select using (public.can_read_listing(listing_id));
create policy "kat-listing: kelola" on public.listing_categories for all to authenticated
  using (public.can_edit_listing(listing_id)) with check (public.can_edit_listing(listing_id));
create policy "media: baca" on public.media for select using (public.can_read_listing(listing_id));
create policy "media: kelola" on public.media for all to authenticated
  using (public.can_edit_listing(listing_id)) with check (public.can_edit_listing(listing_id));
create policy "produk: baca" on public.products for select using (public.can_read_listing(listing_id));
create policy "produk: kelola" on public.products for all to authenticated
  using (public.can_edit_listing(listing_id)) with check (public.can_edit_listing(listing_id));
create policy "acara: baca" on public.events for select using (public.can_read_listing(listing_id));
create policy "acara: kelola" on public.events for all to authenticated
  using (public.can_edit_listing(listing_id)) with check (public.can_edit_listing(listing_id));
create policy "program: baca" on public.edu_programs for select using (public.can_read_listing(listing_id));
create policy "program: kelola" on public.edu_programs for all to authenticated
  using (public.can_edit_listing(listing_id)) with check (public.can_edit_listing(listing_id));

-- Artikel budaya
create policy "artikel: publik baca yang terbit" on public.heritage_articles for select
  using (status = 'published' or author_id = (select auth.uid()) or public.has_role('{admin,curator}'));
create policy "artikel: kurator kelola" on public.heritage_articles for all to authenticated
  using (public.has_role('{admin,curator}')) with check (public.has_role('{admin,curator}'));

-- Anggota komunitas
create policy "anggota: baca" on public.community_members for select using (public.can_read_listing(listing_id));
create policy "anggota: gabung sendiri" on public.community_members for insert to authenticated
  with check (user_id = (select auth.uid()) and role = 'member');
create policy "anggota: keluar sendiri" on public.community_members for delete to authenticated
  using (user_id = (select auth.uid()) or public.can_edit_listing(listing_id));

-- Permintaan dagang: siapa pun boleh kirim, hanya admin & pengirim yang bisa baca
create policy "dagang: kirim" on public.trade_inquiries for insert
  with check (status = 'new' and (user_id is null or user_id = (select auth.uid())));
create policy "dagang: baca" on public.trade_inquiries for select to authenticated
  using (user_id = (select auth.uid()) or public.has_role('{admin}'));
create policy "dagang: admin ubah" on public.trade_inquiries for update to authenticated
  using (public.has_role('{admin}'));

-- Permintaan info ke pemilik listing
create policy "info: kirim" on public.inquiries for insert
  with check (status = 'new' and (user_id is null or user_id = (select auth.uid())));
create policy "info: baca" on public.inquiries for select to authenticated
  using (user_id = (select auth.uid()) or public.can_edit_listing(listing_id));
create policy "info: pemilik ubah status" on public.inquiries for update to authenticated
  using (public.can_edit_listing(listing_id));

-- updated_at otomatis
create or replace function public.touch_updated_at()
returns trigger language plpgsql set search_path = '' as $$
begin new.updated_at = now(); return new; end $$;
create trigger listings_touch before update on public.listings
  for each row execute function public.touch_updated_at();
