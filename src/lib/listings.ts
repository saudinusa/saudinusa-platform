import type { Locale } from '../i18n/ui';
import { supabase } from './supabase';

export const listingTypes = ['umkm', 'heritage_site', 'community', 'edu_tourism', 'trade_partner'] as const;
export type ListingType = (typeof listingTypes)[number];

/** Warna per jenis entri; sama dengan kelas .t-* di global.css. */
export const typeColors: Record<ListingType, string> = {
  umkm: '#0b6e4f', heritage_site: '#a35a17', community: '#1f5fa8', edu_tourism: '#7a3fa0', trade_partner: '#c8102e',
};

export interface Listing {
  id: string;
  slug: string;
  type: ListingType;
  country: 'ID' | 'SA';
  city: string | null;
  name: Partial<Record<Locale, string>>;
  summary: Partial<Record<Locale, string>>;
  lat: number;
  lng: number;
}

export const pick = (v: Partial<Record<Locale, string>>, l: Locale) => v[l] || v.id || v.en || '';

const sample: Listing[] = [
  { id: 's1', slug: 'kopi-gayo-aceh', type: 'umkm', country: 'ID', city: 'Takengon', lat: 4.6247, lng: 96.8486,
    name: { id: 'Kopi Gayo Takengon', ar: 'قهوة جايو تاكينجون', en: 'Gayo Coffee Takengon' },
    summary: { id: 'Eksportir kopi arabika Gayo bersertifikat halal.', en: 'Halal-certified Gayo arabica exporter.' } },
  { id: 's2', slug: 'candi-borobudur', type: 'heritage_site', country: 'ID', city: 'Magelang', lat: -7.6079, lng: 110.2038,
    name: { id: 'Candi Borobudur', ar: 'معبد بوروبودور', en: 'Borobudur Temple' },
    summary: { id: 'Situs Warisan Dunia UNESCO di Jawa Tengah.', en: 'UNESCO World Heritage Site in Central Java.' } },
  { id: 's3', slug: 'diaspora-jeddah', type: 'community', country: 'SA', city: 'Jeddah', lat: 21.5433, lng: 39.1728,
    name: { id: 'Komunitas Indonesia Jeddah', ar: 'الجالية الإندونيسية في جدة', en: 'Indonesian Community Jeddah' },
    summary: { id: 'Paguyuban warga Indonesia di Jeddah.', en: 'Association of Indonesians in Jeddah.' } },
  { id: 's4', slug: 'al-ula', type: 'edu_tourism', country: 'SA', city: 'AlUla', lat: 26.6084, lng: 37.9232,
    name: { id: 'Wisata Edukasi AlUla', ar: 'العُلا', en: 'AlUla Heritage Tour' },
    summary: { id: 'Kunjungan situs arkeologi Hegra.', en: 'Visit to the Hegra archaeological site.' } },
  { id: 's5', slug: 'riyadh-food-importer', type: 'trade_partner', country: 'SA', city: 'Riyadh', lat: 24.7136, lng: 46.6753,
    name: { id: 'Importir Makanan Riyadh', ar: 'مستورد أغذية الرياض', en: 'Riyadh Food Importer' },
    summary: { id: 'Mencari pemasok rempah dan makanan olahan halal.', en: 'Seeking halal spice and processed food suppliers.' } },
];

const filterSample = (f: { type?: ListingType; country?: 'ID' | 'SA' }) =>
  sample.filter((s) => (!f.type || s.type === f.type) && (!f.country || s.country === f.country));

export async function getListings(filter: { type?: ListingType; country?: 'ID' | 'SA' } = {}) {
  if (!supabase) {
    return { isSample: true, items: filterSample(filter) };
  }
  let q = supabase
    .from('listings_public')
    .select('id, slug, type, country, city, name, summary, lat, lng')
    .order('created_at', { ascending: false })
    .limit(500);
  if (filter.type) q = q.eq('type', filter.type);
  if (filter.country) q = q.eq('country', filter.country);
  try {
    const { data, error } = await q;
    if (error) throw error;
    return { isSample: false, items: (data ?? []) as Listing[] };
  } catch (err) {
    // Database tidak terjangkau: tampilkan data contoh agar halaman tetap jalan.
    console.error('getListings gagal', err);
    return { isSample: true, items: filterSample(filter) };
  }
}
