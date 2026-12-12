import type { Locale } from '../i18n/ui';
import { supabase } from './supabase';
import { eduSamplePrograms } from './eduSample';

export const listingTypes = ['umkm', 'heritage_site', 'community', 'edu_tourism', 'trade_partner'] as const;
export type ListingType = (typeof listingTypes)[number];

/** Warna per jenis entri; sama dengan kelas .t-* di global.css. */
export const typeColors: Record<ListingType, string> = {
  umkm: '#0b6e4f', heritage_site: '#a35a17', community: '#1f5fa8', edu_tourism: '#7a3fa0', trade_partner: '#c8102e',
};

type I18n = Partial<Record<Locale, string>>;

export interface Listing {
  id: string;
  slug: string;
  type: ListingType;
  country: 'ID' | 'SA';
  city: string | null;
  region?: string | null;
  verified?: boolean;
  name: I18n;
  summary: I18n;
  lat: number;
  lng: number;
}

export interface Contact { phone?: string; whatsapp?: string; email?: string; website?: string; instagram?: string }

export interface ListingDetail extends Listing {
  description: I18n;
  address: string | null;
  contact: Contact;
  cover_url: string | null;
}

export interface Product {
  id: string; slug?: string; name: I18n; description: I18n; price_min: number | null; price_max: number | null;
  currency: string; moq: string | null; halal_certified: boolean; export_ready: boolean; image_url: string | null;
}
export interface EventItem { id: string; title: I18n; description: I18n; starts_at: string; ends_at: string | null; location_text: string | null }
export interface EduProgram { id: string; slug?: string; title: I18n; summary?: I18n; description: I18n; duration_days: number | null; price_indicative: number | null; currency: string }

export const pick = (v: Partial<Record<Locale, string>>, l: Locale) => v[l] || v.id || v.en || '';

const sample: ListingDetail[] = [
  { id: 's1', verified: true, region: 'Aceh', slug: 'kopi-gayo-aceh', type: 'umkm', country: 'ID', city: 'Takengon', lat: 4.6247, lng: 96.8486,
    name: { id: 'Kopi Gayo Takengon', ar: 'قهوة جايو تاكينجون', en: 'Gayo Coffee Takengon' },
    summary: { id: 'Eksportir kopi arabika Gayo bersertifikat halal.', en: 'Halal-certified Gayo arabica exporter.', ar: 'مُصدّر قهوة أرابيكا جايو حاصل على شهادة الحلال.' },
    description: { id: 'Koperasi petani kopi di dataran tinggi Gayo, Aceh Tengah. Memproduksi kopi arabika specialty dengan sertifikat halal dan organik, siap ekspor dalam bentuk green bean maupun roasted bean.', en: 'A cooperative of coffee farmers in the Gayo highlands of Central Aceh producing halal- and organic-certified specialty arabica, export-ready as green or roasted beans.', ar: 'تعاونية لمزارعي القهوة في مرتفعات جايو بآتشيه الوسطى، تنتج قهوة أرابيكا مختصة حاصلة على شهادتي الحلال والعضوية، وجاهزة للتصدير خضراء أو محمصة.' },
    address: 'Jl. Lebe Kader, Takengon, Aceh Tengah', contact: { whatsapp: '+6281200000000', email: 'info@contoh.id', website: 'https://contoh.id' }, cover_url: null },
  { id: 's2', verified: true, region: 'Jawa Tengah', slug: 'candi-borobudur', type: 'heritage_site', country: 'ID', city: 'Magelang', lat: -7.6079, lng: 110.2038,
    name: { id: 'Candi Borobudur', ar: 'معبد بوروبودور', en: 'Borobudur Temple' },
    summary: { id: 'Situs Warisan Dunia UNESCO di Jawa Tengah.', en: 'UNESCO World Heritage Site in Central Java.', ar: 'موقع تراث عالمي لليونسكو في جاوة الوسطى.' },
    description: { id: 'Candi Buddha terbesar di dunia yang dibangun pada abad ke-9 oleh Wangsa Syailendra. Terdiri dari sembilan teras dengan 2.672 panel relief dan 504 arca Buddha.', en: 'The world’s largest Buddhist temple, built in the 9th century under the Shailendra dynasty, with nine terraces, 2,672 relief panels and 504 Buddha statues.', ar: 'أكبر معبد بوذي في العالم، شُيّد في القرن التاسع في عهد سلالة شايليندرا، ويضم تسع شرفات و2672 لوحة نقش بارز و504 تماثيل.' },
    address: 'Jl. Badrawati, Borobudur, Magelang, Jawa Tengah', contact: { website: 'https://borobudurpark.com' }, cover_url: null },
  { id: 's3', slug: 'diaspora-jeddah', type: 'community', country: 'SA', city: 'Jeddah', lat: 21.5433, lng: 39.1728,
    name: { id: 'Komunitas Indonesia Jeddah', ar: 'الجالية الإندونيسية في جدة', en: 'Indonesian Community Jeddah' },
    summary: { id: 'Paguyuban warga Indonesia di Jeddah.', en: 'Association of Indonesians in Jeddah.', ar: 'رابطة الإندونيسيين في جدة.' },
    description: { id: 'Wadah silaturahmi warga Indonesia di Jeddah: pengajian, kegiatan budaya, dan pendampingan bagi pekerja migran serta pelajar.', en: 'A gathering place for Indonesians in Jeddah: study circles, cultural events and support for migrant workers and students.', ar: 'ملتقى للإندونيسيين في جدة: حلقات علم وفعاليات ثقافية ودعم للعمال المهاجرين والطلاب.' },
    address: null, contact: { instagram: 'contoh.jeddah' }, cover_url: null },
  { id: 's4', slug: 'al-ula', type: 'edu_tourism', country: 'SA', city: 'AlUla', lat: 26.6084, lng: 37.9232,
    name: { id: 'Wisata Edukasi AlUla', ar: 'العُلا', en: 'AlUla Heritage Tour' },
    summary: { id: 'Kunjungan situs arkeologi Hegra.', en: 'Visit to the Hegra archaeological site.', ar: 'زيارة إلى موقع الحِجر الأثري.' },
    description: { id: 'Program kunjungan edukatif ke Hegra (Mada’in Salih), situs Warisan Dunia UNESCO pertama di Arab Saudi, dengan makam-makam Nabath yang dipahat di tebing batu pasir.', en: 'An educational visit to Hegra (Mada’in Salih), Saudi Arabia’s first UNESCO World Heritage Site, with Nabataean tombs carved into sandstone outcrops.', ar: 'زيارة تعليمية إلى الحِجر (مدائن صالح)، أول موقع سعودي على قائمة التراث العالمي لليونسكو، بمقابرها النبطية المنحوتة في الصخور الرملية.' },
    address: 'AlUla, Al Madinah Province', contact: { website: 'https://www.experiencealula.com' }, cover_url: null },
  { id: 's5', slug: 'riyadh-food-importer', type: 'trade_partner', country: 'SA', city: 'Riyadh', lat: 24.7136, lng: 46.6753,
    name: { id: 'Importir Makanan Riyadh', ar: 'مستورد أغذية الرياض', en: 'Riyadh Food Importer' },
    summary: { id: 'Mencari pemasok rempah dan makanan olahan halal.', en: 'Seeking halal spice and processed food suppliers.', ar: 'يبحث عن موردي توابل وأغذية مصنعة حلال.' },
    description: { id: 'Distributor makanan di Riyadh yang mencari pemasok rempah (lada, cengkih, pala) dan makanan olahan halal dari Indonesia untuk pasar ritel Saudi.', en: 'A Riyadh food distributor seeking Indonesian suppliers of spices (pepper, clove, nutmeg) and halal processed foods for the Saudi retail market.', ar: 'موزع أغذية في الرياض يبحث عن موردين إندونيسيين للتوابل (الفلفل والقرنفل وجوزة الطيب) والأغذية المصنعة الحلال لسوق التجزئة السعودي.' },
    address: null, contact: { email: 'buyer@contoh.sa' }, cover_url: null },
];

export interface ListingFilter { type?: ListingType; country?: 'ID' | 'SA'; q?: string }

/** Rapikan kata kunci: buang karakter yang punya arti khusus di filter PostgREST. */
export const cleanQuery = (q: string | null | undefined) =>
  (q ?? '').replace(/[%*,()\\:."']/g, ' ').replace(/\s+/g, ' ').trim().slice(0, 60);

const matches = (s: Listing, q: string) => {
  const hay = [...Object.values(s.name), ...Object.values(s.summary), s.city ?? '', s.region ?? ''].join(' ').toLowerCase();
  return hay.includes(q.toLowerCase());
};

const filterSample = (f: ListingFilter) =>
  sample.filter((s) => (!f.type || s.type === f.type) && (!f.country || s.country === f.country) && (!f.q || matches(s, f.q)));

const listCols = 'id, slug, type, country, region, city, name, summary, verified, lat, lng';

export async function getListings(filter: ListingFilter = {}) {
  if (!supabase) {
    return { isSample: true, items: filterSample(filter) as Listing[] };
  }
  let q = supabase
    .from('listings_public')
    .select(listCols)
    .order('created_at', { ascending: false })
    .limit(500);
  if (filter.type) q = q.eq('type', filter.type);
  if (filter.country) q = q.eq('country', filter.country);
  if (filter.q) {
    const k = `*${filter.q}*`;
    q = q.or(
      ['name->>id', 'name->>ar', 'name->>en', 'summary->>id', 'summary->>ar', 'summary->>en', 'city', 'region']
        .map((c) => `${c}.ilike.${k}`)
        .join(','),
    );
  }
  try {
    const { data, error } = await q;
    if (error) throw error;
    return { isSample: false, items: (data ?? []) as Listing[] };
  } catch (err) {
    // Database tidak terjangkau: tampilkan data contoh agar halaman tetap jalan.
    console.error('getListings gagal', err);
    return { isSample: true, items: filterSample(filter) as Listing[] };
  }
}

export interface ListingPage {
  listing: ListingDetail;
  products: Product[];
  events: EventItem[];
  programs: EduProgram[];
  related: Listing[];
  isSample: boolean;
}

const sampleRelated = (l: Listing) => sample.filter((s) => s.id !== l.id && (s.type === l.type || s.country === l.country)).slice(0, 3);

/** Satu entri lengkap untuk halaman detail. Null bila tidak ada / belum terbit. */
export async function getListing(slug: string): Promise<ListingPage | null> {
  const fromSample = (): ListingPage | null => {
    const l = sample.find((s) => s.slug === slug);
    const programs = eduSamplePrograms.filter((p) => p.provider?.slug === slug) as EduProgram[];
    return l ? { listing: l, products: [], events: [], programs, related: sampleRelated(l), isSample: true } : null;
  };
  if (!supabase) return fromSample();
  const db = supabase;

  try {
    const [pub, full] = await Promise.all([
      db.from('listings_public').select(listCols).eq('slug', slug).maybeSingle(),
      db.from('listings').select('id, description, address, contact, cover_url').eq('slug', slug).eq('status', 'published').maybeSingle(),
    ]);
    if (pub.error) throw pub.error;
    if (full.error) throw full.error;
    if (!pub.data || !full.data) return null;
    const listing = { ...(pub.data as Listing), ...(full.data as Omit<ListingDetail, keyof Listing>) } as ListingDetail;
    listing.contact ??= {};
    listing.description ??= {};

    const none = { data: [] as never[], error: null };
    const [products, events, programs, related] = await Promise.all([
      listing.type === 'umkm' || listing.type === 'trade_partner'
        ? db.from('products').select('id, slug, name, description, price_min, price_max, currency, moq, halal_certified, export_ready, image_url')
            .eq('listing_id', listing.id).order('created_at').limit(24)
        : none,
      listing.type === 'community' || listing.type === 'heritage_site'
        ? db.from('events').select('id, title, description, starts_at, ends_at, location_text')
            .eq('listing_id', listing.id).gte('starts_at', new Date(Date.now() - 864e5).toISOString()).order('starts_at').limit(10)
        : none,
      // Program wisata edukasi bisa dimiliki listing jenis apa pun (mis. UMKM yang membuka kunjungan industri).
      db.from('edu_programs').select('id, slug, title, summary, description, duration_days, price_indicative, currency')
        .eq('listing_id', listing.id).eq('status', 'published').order('created_at').limit(12),
      db.from('listings_public').select(listCols).eq('type', listing.type).neq('id', listing.id).limit(3),
    ]);
    return {
      listing,
      products: (products.data ?? []) as Product[],
      events: (events.data ?? []) as EventItem[],
      programs: (programs.error ? [] : programs.data ?? []) as EduProgram[],
      related: (related.data ?? []) as Listing[],
      isSample: false,
    };
  } catch (err) {
    console.error('getListing gagal', err);
    return fromSample();
  }
}

/** Kirim pertanyaan pengunjung ke pemilik entri (tabel inquiries, RLS: siapa pun boleh kirim). */
export async function sendInquiry(input: { listingId: string; name: string; email: string; message: string }) {
  if (!supabase) return { ok: false as const, reason: 'offline' as const };
  const { error } = await supabase.from('inquiries').insert({
    listing_id: input.listingId, name: input.name, email: input.email, message: input.message,
  });
  if (error) {
    console.error('sendInquiry gagal', error);
    return { ok: false as const, reason: 'error' as const };
  }
  return { ok: true as const };
}

/** Tautan kontak yang aman dipakai di href. */
export function contactLinks(c: Contact) {
  const out: { kind: 'whatsapp' | 'phone' | 'email' | 'website' | 'instagram'; href: string; label: string }[] = [];
  const digits = (v: string) => v.replace(/[^\d+]/g, '');
  if (c.whatsapp && digits(c.whatsapp).replace('+', '').length >= 8)
    out.push({ kind: 'whatsapp', href: `https://wa.me/${digits(c.whatsapp).replace('+', '')}`, label: c.whatsapp });
  if (c.phone && digits(c.phone).length >= 6) out.push({ kind: 'phone', href: `tel:${digits(c.phone)}`, label: c.phone });
  if (c.email && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(c.email)) out.push({ kind: 'email', href: `mailto:${c.email}`, label: c.email });
  if (c.website && /^https?:\/\//i.test(c.website)) {
    try { out.push({ kind: 'website', href: new URL(c.website).href, label: new URL(c.website).host.replace(/^www\./, '') }); } catch {}
  }
  if (c.instagram) {
    const h = c.instagram.replace(/^@/, '').replace(/^https?:\/\/(www\.)?instagram\.com\//i, '').replace(/\/.*$/, '');
    if (/^[\w.]{1,30}$/.test(h)) out.push({ kind: 'instagram', href: `https://instagram.com/${h}`, label: `@${h}` });
  }
  return out;
}
