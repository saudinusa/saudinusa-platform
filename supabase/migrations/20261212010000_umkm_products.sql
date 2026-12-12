-- Modul Promosi UMKM: katalog produk lintas UMKM
-- Tabel products sudah ada sejak init; di sini ditambah slug (URL produk), kategori,
-- satuan, sorotan, urutan, serta view publik yang menggabungkan data penjual.

create type public.product_category as enum (
  'food_beverage',   -- makanan & minuman olahan
  'coffee_spices',   -- kopi, teh, rempah
  'fashion_textile', -- busana muslim, batik, tenun
  'craft_decor',     -- kerajinan & dekorasi
  'beauty_health',   -- kosmetik halal, herbal
  'other'
);

alter table public.products
  add column slug text,
  add column category public.product_category not null default 'other',
  add column unit text,                         -- mis. "kg", "pcs", "lusin"
  add column featured boolean not null default false,
  add column sort int not null default 0,
  add column updated_at timestamptz not null default now();

-- Tabel masih kosong saat migrasi ini dibuat; isi slug untuk baris lama (jika ada) lalu wajibkan.
update public.products set slug = 'produk-' || left(id::text, 8) where slug is null;
alter table public.products alter column slug set not null;
alter table public.products add constraint products_slug_key unique (slug);
alter table public.products add constraint products_slug_format check (slug ~ '^[a-z0-9]+(-[a-z0-9]+)*$');
alter table public.products add constraint products_price_range check (price_min is null or price_max is null or price_min <= price_max);

create index products_category_idx on public.products (category);
create index products_featured_idx on public.products (featured) where featured;

create trigger products_touch before update on public.products
  for each row execute function public.touch_updated_at();

-- Pertanyaan/permintaan penawaran bisa merujuk produk tertentu
alter table public.inquiries add column product_id uuid references public.products (id) on delete set null;
create index inquiries_product_idx on public.inquiries (product_id);

-- Pastikan product_id (bila diisi) memang milik listing yang sama
create or replace function public.check_inquiry_product()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.product_id is not null and not exists (
    select 1 from public.products p where p.id = new.product_id and p.listing_id = new.listing_id
  ) then
    raise exception 'Produk tidak sesuai dengan entri';
  end if;
  return new;
end $$;
revoke execute on function public.check_inquiry_product() from public, anon, authenticated;
create trigger inquiries_check_product before insert or update on public.inquiries
  for each row execute function public.check_inquiry_product();

-- View publik katalog: produk dari UMKM yang sudah terbit, lengkap dengan data penjual.
-- security_invoker: RLS tabel products & listings tetap berlaku untuk pemanggil.
create view public.products_public with (security_invoker = true) as
  select p.id, p.slug, p.name, p.description, p.category, p.price_min, p.price_max, p.currency,
         p.moq, p.unit, p.halal_certified, p.export_ready, p.image_url, p.featured, p.sort, p.created_at,
         l.id as listing_id, l.slug as listing_slug, l.name as listing_name, l.type as listing_type,
         l.country, l.region, l.city, l.verified as listing_verified
  from public.products p
  join public.listings l on l.id = p.listing_id
  where l.status = 'published';

grant select on public.products_public to anon, authenticated;
