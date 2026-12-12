import type { Locale } from '../i18n/ui';
import { supabase } from './supabase';
import { cleanQuery } from './listings';
import { sampleProducts } from './umkmSample';

export { cleanQuery };

export const productCategories = ['food_beverage', 'coffee_spices', 'fashion_textile', 'craft_decor', 'beauty_health', 'other'] as const;
export type ProductCategory = (typeof productCategories)[number];
export const isCategory = (v: unknown): v is ProductCategory =>
  typeof v === 'string' && (productCategories as readonly string[]).includes(v);

type I18n = Partial<Record<Locale, string>>;

export interface Seller {
  id: string; slug: string; name: I18n; country: 'ID' | 'SA'; region: string | null; city: string | null; verified: boolean;
}

export interface CatalogProduct {
  id: string; slug: string; name: I18n; description: I18n; category: ProductCategory;
  price_min: number | null; price_max: number | null; currency: string; moq: string | null; unit: string | null;
  halal_certified: boolean; export_ready: boolean; image_url: string | null; featured: boolean; sort: number; created_at: string;
  seller: Seller;
}

export interface CatalogFilter { category?: ProductCategory; q?: string; halal?: boolean; exportReady?: boolean }

const cols =
  'id, slug, name, description, category, price_min, price_max, currency, moq, unit, halal_certified, export_ready, image_url, featured, sort, created_at, ' +
  'listing_id, listing_slug, listing_name, country, region, city, listing_verified';

interface Row extends Omit<CatalogProduct, 'seller'> {
  listing_id: string; listing_slug: string; listing_name: I18n; country: 'ID' | 'SA'; region: string | null; city: string | null; listing_verified: boolean;
}

const fromRow = ({ listing_id, listing_slug, listing_name, country, region, city, listing_verified, ...p }: Row): CatalogProduct => ({
  ...p,
  name: p.name ?? {},
  description: p.description ?? {},
  seller: { id: listing_id, slug: listing_slug, name: listing_name ?? {}, country, region, city, verified: listing_verified },
});

/** Urutan katalog: sorotan dulu, lalu urutan manual, lalu terbaru. */
const byCatalogOrder = (a: CatalogProduct, b: CatalogProduct) =>
  Number(b.featured) - Number(a.featured) || a.sort - b.sort || b.created_at.localeCompare(a.created_at);

const matches = (p: CatalogProduct, q: string) =>
  [...Object.values(p.name), ...Object.values(p.description), ...Object.values(p.seller.name), p.seller.city ?? '', p.seller.region ?? '']
    .join(' ').toLowerCase().includes(q.toLowerCase());

const applyFilter = (items: CatalogProduct[], f: CatalogFilter) =>
  items.filter((p) =>
    (!f.category || p.category === f.category) && (!f.halal || p.halal_certified) && (!f.exportReady || p.export_ready) && (!f.q || matches(p, f.q)));

export interface Catalog {
  items: CatalogProduct[];
  /** Jumlah produk per kategori (setelah filter kata kunci/halal/ekspor, sebelum filter kategori). */
  counts: Partial<Record<ProductCategory, number>>;
  total: number;
  isSample: boolean;
}

const tally = (items: CatalogProduct[]) => {
  const counts: Partial<Record<ProductCategory, number>> = {};
  for (const p of items) counts[p.category] = (counts[p.category] ?? 0) + 1;
  return counts;
};

const sampleCatalog = (f: CatalogFilter): Catalog => {
  const base = applyFilter(sampleProducts, { ...f, category: undefined }).sort(byCatalogOrder);
  return { items: f.category ? base.filter((p) => p.category === f.category) : base, counts: tally(base), total: base.length, isSample: true };
};

/** Katalog produk UMKM dari view products_public. Jatuh ke data contoh bila database tak terjangkau. */
export async function getCatalog(filter: CatalogFilter = {}): Promise<Catalog> {
  if (!supabase) return sampleCatalog(filter);
  let q = supabase.from('products_public').select(cols)
    .order('featured', { ascending: false }).order('sort').order('created_at', { ascending: false }).limit(500);
  if (filter.halal) q = q.eq('halal_certified', true);
  if (filter.exportReady) q = q.eq('export_ready', true);
  if (filter.q) {
    const k = `*${filter.q}*`;
    q = q.or(['name->>id', 'name->>ar', 'name->>en', 'description->>id', 'description->>en', 'listing_name->>id', 'listing_name->>en', 'city', 'region']
      .map((c) => `${c}.ilike.${k}`).join(','));
  }
  try {
    const { data, error } = await q;
    if (error) throw error;
    const base = ((data ?? []) as unknown as Row[]).map(fromRow);
    if (base.length === 0 && !filter.q && !filter.halal && !filter.exportReady) {
      // Database terhubung tapi katalog masih kosong: tampilkan contoh agar halaman tidak hampa.
      return sampleCatalog(filter);
    }
    return {
      items: filter.category ? base.filter((p) => p.category === filter.category) : base,
      counts: tally(base), total: base.length, isSample: false,
    };
  } catch (err) {
    console.error('getCatalog gagal', err);
    return sampleCatalog(filter);
  }
}

export interface ProductPage { product: CatalogProduct; fromSeller: CatalogProduct[]; similar: CatalogProduct[]; isSample: boolean }

/** Satu produk + produk lain dari penjual yang sama + produk sekategori. Null bila tidak ada. */
export async function getProduct(slug: string): Promise<ProductPage | null> {
  const fromSample = (): ProductPage | null => {
    const product = sampleProducts.find((p) => p.slug === slug);
    if (!product) return null;
    const others = sampleProducts.filter((p) => p.id !== product.id);
    return {
      product,
      fromSeller: others.filter((p) => p.seller.id === product.seller.id).slice(0, 6),
      similar: others.filter((p) => p.seller.id !== product.seller.id && p.category === product.category).slice(0, 4),
      isSample: true,
    };
  };
  if (!supabase) return fromSample();
  const db = supabase;
  try {
    const { data, error } = await db.from('products_public').select(cols).eq('slug', slug).maybeSingle();
    if (error) throw error;
    if (!data) return fromSample(); // slug contoh tetap bisa dibuka selama katalog masih memakai data contoh
    const product = fromRow(data as unknown as Row);
    const [own, sim] = await Promise.all([
      db.from('products_public').select(cols).eq('listing_id', product.seller.id).neq('id', product.id).order('sort').limit(6),
      db.from('products_public').select(cols).eq('category', product.category).neq('listing_id', product.seller.id)
        .order('featured', { ascending: false }).limit(4),
    ]);
    return {
      product,
      fromSeller: ((own.data ?? []) as unknown as Row[]).map(fromRow),
      similar: ((sim.data ?? []) as unknown as Row[]).map(fromRow),
      isSample: false,
    };
  } catch (err) {
    console.error('getProduct gagal', err);
    return fromSample();
  }
}

/** Permintaan penawaran untuk satu produk: masuk ke tabel inquiries (dengan product_id). */
export async function sendQuoteRequest(input: { listingId: string; productId: string; name: string; email: string; message: string }) {
  if (!supabase) return { ok: false as const };
  const { error } = await supabase.from('inquiries').insert({
    listing_id: input.listingId, product_id: input.productId, name: input.name, email: input.email, message: input.message,
  });
  if (error) {
    console.error('sendQuoteRequest gagal', error);
    return { ok: false as const };
  }
  return { ok: true as const };
}

const intlLocale: Record<Locale, string> = { id: 'id-ID', ar: 'ar-SA', en: 'en-GB' };

/** Rentang harga terformat, mis. "Rp95.000 – Rp120.000". Null bila tak ada harga. */
export function formatPrice(p: Pick<CatalogProduct, 'price_min' | 'price_max' | 'currency'>, lang: Locale) {
  const fmt = (n: number) => {
    try { return new Intl.NumberFormat(intlLocale[lang], { style: 'currency', currency: p.currency, maximumFractionDigits: 0 }).format(n); }
    catch { return `${p.currency} ${n}`; }
  };
  const { price_min: min, price_max: max } = p;
  if (min != null && max != null && max !== min) return `${fmt(min)} – ${fmt(max)}`;
  if (min != null) return fmt(min);
  if (max != null) return fmt(max);
  return null;
}

/** Warna & ikon per kategori untuk kartu tanpa foto. */
export const categoryStyle: Record<ProductCategory, { color: string; bg: string; icon: 'cup' | 'leaf' | 'shirt' | 'basket' | 'sparkle' | 'box' }> = {
  food_beverage: { color: '#b4421b', bg: '#fbeee6', icon: 'cup' },
  coffee_spices: { color: '#7a4a1f', bg: '#f4ebe1', icon: 'leaf' },
  fashion_textile: { color: '#1f5fa8', bg: '#e5eef8', icon: 'shirt' },
  craft_decor: { color: '#a8841c', bg: '#f8f1dc', icon: 'basket' },
  beauty_health: { color: '#9a3a6b', bg: '#f7e8f0', icon: 'sparkle' },
  other: { color: '#0b6e4f', bg: '#e6f3ed', icon: 'box' },
};
