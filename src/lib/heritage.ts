import type { Locale } from '../i18n/ui';
import { supabase } from './supabase';
import { getListings, type Listing } from './listings';
import { heritageSample } from './heritage-sample';

export const heritageCategories = ['sejarah', 'tokoh', 'situs', 'seni', 'kuliner', 'bahasa', 'tradisi'] as const;
export type HeritageCategory = (typeof heritageCategories)[number];
export const isHeritageCategory = (v: unknown): v is HeritageCategory =>
  typeof v === 'string' && (heritageCategories as readonly string[]).includes(v);

type I18n = Partial<Record<Locale, string>>;

export interface GalleryItem { url: string; caption?: I18n; credit?: string }

export interface HeritageArticle {
  id: string;
  slug: string;
  category: HeritageCategory;
  countries: ('ID' | 'SA')[];
  featured: boolean;
  published_at: string | null;
  cover_url: string | null;
  title: I18n;
  summary: I18n;
}

export interface HeritageArticleFull extends HeritageArticle {
  body: I18n;
  sources: string[];
  cover_credit: string | null;
  gallery: GalleryItem[];
  /** Hanya di data contoh: slug entri direktori yang ditautkan. */
  listing_slugs?: string[];
}

export interface HeritagePage {
  article: HeritageArticleFull;
  sites: Listing[];
  related: HeritageArticle[];
  isSample: boolean;
}

export interface HeritageFilter { category?: HeritageCategory; country?: 'ID' | 'SA'; q?: string }

const listCols = 'id, slug, category, countries, featured, published_at, cover_url, title, summary';
const fullCols = `${listCols}, body, sources, cover_credit, gallery`;
const siteCols = 'id, slug, type, country, region, city, name, summary, verified, lat, lng';

/** Hanya URL https yang dipakai sebagai gambar/tautan (data dari database). */
export const safeUrl = (u: string | null | undefined) => (u && /^https:\/\/[^\s"'<>]+$/.test(u) ? u : null);

const toList = ({ body, sources, cover_credit, gallery, listing_slugs, ...a }: HeritageArticleFull): HeritageArticle => a;

const matches = (a: HeritageArticleFull, q: string) =>
  [...Object.values(a.title), ...Object.values(a.summary)].join(' ').toLowerCase().includes(q.toLowerCase());

const filterSample = (f: HeritageFilter) =>
  heritageSample.filter(
    (a) => (!f.category || a.category === f.category) && (!f.country || a.countries.includes(f.country)) && (!f.q || matches(a, f.q)),
  );

export async function getHeritageArticles(filter: HeritageFilter = {}) {
  const fromSample = () => ({ isSample: true, items: filterSample(filter).map(toList) });
  if (!supabase) return fromSample();
  let q = supabase
    .from('heritage_articles')
    .select(listCols)
    .eq('status', 'published')
    .order('featured', { ascending: false })
    .order('published_at', { ascending: false })
    .limit(200);
  if (filter.category) q = q.eq('category', filter.category);
  if (filter.country) q = q.contains('countries', [filter.country]);
  if (filter.q) {
    const k = `*${filter.q}*`;
    q = q.or(['title->>id', 'title->>ar', 'title->>en', 'summary->>id', 'summary->>ar', 'summary->>en'].map((c) => `${c}.ilike.${k}`).join(','));
  }
  try {
    const { data, error } = await q;
    if (error) throw error;
    // Database terhubung tetapi belum ada artikel sama sekali: tampilkan contoh agar halaman tidak kosong.
    if (!data?.length && !filter.category && !filter.country && !filter.q) return fromSample();
    return { isSample: false, items: (data ?? []) as HeritageArticle[] };
  } catch (err) {
    console.error('getHeritageArticles gagal', err);
    return fromSample();
  }
}

const sampleRelated = (a: HeritageArticleFull) =>
  heritageSample.filter((s) => s.id !== a.id).sort((x, y) => Number(y.category === a.category) - Number(x.category === a.category)).slice(0, 3).map(toList);

async function samplePage(slug: string): Promise<HeritagePage | null> {
  const a = heritageSample.find((s) => s.slug === slug);
  if (!a) return null;
  const { items } = await getListings();
  const sites = (a.listing_slugs ?? []).map((s) => items.find((i) => i.slug === s)).filter((x): x is Listing => !!x);
  return { article: a, sites, related: sampleRelated(a), isSample: true };
}

/** Satu artikel lengkap beserta situs tertaut dan artikel terkait. Null bila tidak ada / belum terbit. */
export async function getHeritageArticle(slug: string): Promise<HeritagePage | null> {
  if (!supabase) return samplePage(slug);
  const db = supabase;
  try {
    const { data, error } = await db.from('heritage_articles').select(fullCols).eq('slug', slug).eq('status', 'published').maybeSingle();
    if (error) throw error;
    if (!data) return heritageSample.some((s) => s.slug === slug) ? samplePage(slug) : null;
    const article = data as HeritageArticleFull;
    article.gallery = Array.isArray(article.gallery) ? article.gallery : [];
    article.sources ??= [];

    const [links, related] = await Promise.all([
      db.from('heritage_article_listings').select('listing_id, sort').eq('article_id', article.id).order('sort'),
      db.from('heritage_articles').select(listCols).eq('status', 'published').neq('id', article.id)
        .eq('category', article.category).order('published_at', { ascending: false }).limit(3),
    ]);
    if (links.error) throw links.error;
    const ids = (links.data ?? []).map((l) => l.listing_id as string);
    let sites: Listing[] = [];
    if (ids.length) {
      const res = await db.from('listings_public').select(siteCols).in('id', ids);
      if (res.error) throw res.error;
      const byId = new Map((res.data as Listing[]).map((s) => [s.id, s]));
      sites = ids.map((id) => byId.get(id)).filter((x): x is Listing => !!x);
    }
    let rel = (related.data ?? []) as HeritageArticle[];
    if (rel.length < 3) {
      const more = await db.from('heritage_articles').select(listCols).eq('status', 'published')
        .not('id', 'in', `(${[article.id, ...rel.map((r) => r.id)].join(',')})`).order('published_at', { ascending: false }).limit(3 - rel.length);
      rel = rel.concat((more.data ?? []) as HeritageArticle[]);
    }
    return { article, sites, related: rel, isSample: false };
  } catch (err) {
    console.error('getHeritageArticle gagal', err);
    return samplePage(slug);
  }
}

/** Artikel yang menautkan satu entri direktori (untuk halaman detail situs). */
export async function getArticlesForListing(listing: { id: string; slug: string }, isSample: boolean): Promise<HeritageArticle[]> {
  const fromSample = () => heritageSample.filter((a) => a.listing_slugs?.includes(listing.slug)).map(toList);
  if (!supabase || isSample) return fromSample();
  try {
    const links = await supabase.from('heritage_article_listings').select('article_id').eq('listing_id', listing.id).limit(12);
    if (links.error) throw links.error;
    const ids = (links.data ?? []).map((l) => l.article_id as string);
    if (!ids.length) return [];
    const { data, error } = await supabase.from('heritage_articles').select(listCols).in('id', ids).eq('status', 'published')
      .order('published_at', { ascending: false });
    if (error) throw error;
    return (data ?? []) as HeritageArticle[];
  } catch (err) {
    console.error('getArticlesForListing gagal', err);
    return [];
  }
}

export type Block = { kind: 'p' | 'h2' | 'quote'; text: string };

/** Ubah teks artikel menjadi blok: paragraf dipisah baris kosong, "## " subjudul, "> " kutipan. */
export function parseBody(text: string): Block[] {
  return text
    .split(/\n{2,}/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => {
      if (p.startsWith('## ')) return { kind: 'h2' as const, text: p.slice(3).trim() };
      if (p.startsWith('> ')) return { kind: 'quote' as const, text: p.replace(/^>\s?/gm, '').trim() };
      return { kind: 'p' as const, text: p.replace(/\s*\n\s*/g, ' ') };
    });
}

/** Perkiraan waktu baca (menit), ±200 kata per menit. */
export const readingMinutes = (text: string) => Math.max(1, Math.round(text.split(/\s+/).filter(Boolean).length / 200));
