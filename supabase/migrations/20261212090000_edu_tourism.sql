-- Modul Wisata Edukasi: paket program, rute (itinerary), jadwal keberangkatan, pendaftaran minat.
-- Memperluas tabel edu_programs yang sudah ada (belum berisi data saat migrasi ini dibuat).

-- ===== Enum =====
create type public.edu_program_kind as enum (
  'study_tour',          -- studi wisata umum
  'campus_visit',        -- kunjungan kampus / studi banding
  'heritage_tour',       -- jelajah situs sejarah & budaya
  'industry_visit',      -- kunjungan industri (halal, kopi, dsb.)
  'religious_education', -- pendidikan sejarah & studi Islam
  'exchange'             -- pertukaran pelajar / budaya
);
create type public.edu_audience as enum ('school', 'university', 'teacher', 'professional', 'family', 'general');
create type public.edu_departure_status as enum ('open', 'few_left', 'full', 'cancelled');

-- ===== Paket program (perluasan edu_programs) =====
-- listing_id = entri direktori penyelenggara/tujuan utama.
alter table public.edu_programs
  add column slug text,
  add column status public.listing_status not null default 'draft',
  add column kind public.edu_program_kind not null default 'study_tour',
  add column audiences public.edu_audience[] not null default '{}',
  add column origin_country public.country_code,
  add column destination_country public.country_code,
  add column summary jsonb not null default '{}',
  add column highlights jsonb not null default '[]',        -- [{"id": "...", "ar": "...", "en": "..."}]
  add column learning_outcomes jsonb not null default '[]', -- sama
  add column includes jsonb not null default '[]',          -- sama
  add column languages text[] not null default '{}',        -- bahasa pemandu: id / ar / en
  add column min_participants int check (min_participants is null or min_participants > 0),
  add column max_participants int check (max_participants is null or max_participants > 0),
  add column cover_url text,
  add column featured boolean not null default false,
  add column updated_at timestamptz not null default now();

alter table public.edu_programs alter column slug set not null;
alter table public.edu_programs add constraint edu_programs_slug_key unique (slug);
alter table public.edu_programs add constraint edu_programs_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
alter table public.edu_programs add constraint edu_programs_duration_check check (duration_days is null or duration_days between 1 and 365);
alter table public.edu_programs add constraint edu_programs_cover_https check (cover_url is null or cover_url ~ '^https://');

create index edu_programs_published_idx on public.edu_programs (origin_country, kind) where status = 'published';

create trigger edu_programs_touch before update on public.edu_programs
  for each row execute function public.touch_updated_at();

-- ===== Rute / itinerary: urutan perhentian per hari =====
create table public.edu_program_stops (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.edu_programs (id) on delete cascade,
  day int not null default 1 check (day between 1 and 365),
  sort int not null default 0,
  title jsonb not null,
  description jsonb not null default '{}',
  listing_id uuid references public.listings (id) on delete set null, -- opsional: tautkan ke entri direktori
  city text,
  country public.country_code,
  location extensions.geography (point, 4326), -- bila kosong, pakai lokasi listing
  created_at timestamptz not null default now()
);
create index edu_program_stops_program_idx on public.edu_program_stops (program_id, day, sort);
create index edu_program_stops_listing_idx on public.edu_program_stops (listing_id);

-- ===== Jadwal keberangkatan =====
create table public.edu_departures (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.edu_programs (id) on delete cascade,
  starts_on date not null,
  ends_on date,
  price numeric check (price is null or price >= 0),
  currency text not null default 'IDR' check (currency ~ '^[A-Z]{3}$'),
  seats_total int check (seats_total is null or seats_total > 0),
  status public.edu_departure_status not null default 'open',
  note jsonb not null default '{}',
  created_at timestamptz not null default now(),
  check (ends_on is null or ends_on >= starts_on)
);
create index edu_departures_program_idx on public.edu_departures (program_id, starts_on);

-- ===== Pendaftaran minat (calon peserta -> penyelenggara) =====
create table public.edu_registrations (
  id uuid primary key default gen_random_uuid(),
  program_id uuid not null references public.edu_programs (id) on delete cascade,
  departure_id uuid references public.edu_departures (id) on delete set null,
  name text not null check (char_length(name) between 1 and 120),
  email text not null check (char_length(email) between 3 and 200),
  phone text check (phone is null or char_length(phone) <= 40),
  organization text check (organization is null or char_length(organization) <= 160),
  participants int not null default 1 check (participants between 1 and 500),
  message text check (message is null or char_length(message) <= 2000),
  locale text check (locale is null or locale in ('id', 'ar', 'en')),
  user_id uuid references public.profiles (id) on delete set null,
  status public.inquiry_status not null default 'new',
  created_at timestamptz not null default now()
);
create index edu_registrations_program_idx on public.edu_registrations (program_id);
create index edu_registrations_departure_idx on public.edu_registrations (departure_id);
create index edu_registrations_user_idx on public.edu_registrations (user_id);

-- ===== View publik perhentian (lat/lng angka; lokasi listing sebagai cadangan) =====
create view public.edu_program_stops_public with (security_invoker = true) as
  select s.id, s.program_id, s.day, s.sort, s.title, s.description, s.city,
         coalesce(s.country, l.country) as country,
         l.slug as listing_slug, l.type as listing_type, l.name as listing_name,
         extensions.st_y(coalesce(s.location, l.location)::extensions.geometry) as lat,
         extensions.st_x(coalesce(s.location, l.location)::extensions.geometry) as lng
  from public.edu_program_stops s
  left join public.listings l on l.id = s.listing_id and l.status = 'published';

-- ===== Helper RLS =====
create or replace function private.can_read_edu_program(pid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.edu_programs p where p.id = pid
    and ((p.status = 'published' and private.can_read_listing(p.listing_id)) or private.can_edit_listing(p.listing_id)));
$$;
create or replace function private.can_edit_edu_program(pid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.edu_programs p where p.id = pid and private.can_edit_listing(p.listing_id));
$$;
create or replace function private.is_published_edu_program(pid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.edu_programs p join public.listings l on l.id = p.listing_id
    where p.id = pid and p.status = 'published' and l.status = 'published');
$$;
revoke execute on function private.can_read_edu_program(uuid) from public;
revoke execute on function private.can_edit_edu_program(uuid) from public;
revoke execute on function private.is_published_edu_program(uuid) from public;
grant execute on function private.can_read_edu_program(uuid) to anon, authenticated;
grant execute on function private.can_edit_edu_program(uuid) to anon, authenticated;
grant execute on function private.is_published_edu_program(uuid) to anon, authenticated;

-- ===== RLS =====
alter table public.edu_program_stops enable row level security;
alter table public.edu_departures enable row level security;
alter table public.edu_registrations enable row level security;

-- Program: publik hanya melihat yang terbit; pemilik listing mengelola draf, kurator/admin menerbitkan.
drop policy "program: baca" on public.edu_programs;
drop policy "program: kelola" on public.edu_programs;
create policy "program: baca" on public.edu_programs for select
  using ((status = 'published' and private.can_read_listing(listing_id)) or private.can_edit_listing(listing_id));
create policy "program: kelola" on public.edu_programs for all to authenticated
  using (private.can_edit_listing(listing_id))
  with check (private.can_edit_listing(listing_id)
    and (status in ('draft', 'pending') or private.has_role('{admin,curator}')));

create policy "rute: baca" on public.edu_program_stops for select using (private.can_read_edu_program(program_id));
create policy "rute: kelola" on public.edu_program_stops for all to authenticated
  using (private.can_edit_edu_program(program_id)) with check (private.can_edit_edu_program(program_id));

create policy "jadwal: baca" on public.edu_departures for select using (private.can_read_edu_program(program_id));
create policy "jadwal: kelola" on public.edu_departures for all to authenticated
  using (private.can_edit_edu_program(program_id)) with check (private.can_edit_edu_program(program_id));

-- Pendaftaran: siapa pun boleh kirim untuk program yang terbit; hanya pengirim & pengelola yang bisa baca.
create policy "daftar: kirim" on public.edu_registrations for insert
  with check (status = 'new' and (user_id is null or user_id = (select auth.uid()))
    and private.is_published_edu_program(program_id));
create policy "daftar: baca" on public.edu_registrations for select to authenticated
  using (user_id = (select auth.uid()) or private.can_edit_edu_program(program_id));
create policy "daftar: pengelola ubah status" on public.edu_registrations for update to authenticated
  using (private.can_edit_edu_program(program_id)) with check (private.can_edit_edu_program(program_id));
