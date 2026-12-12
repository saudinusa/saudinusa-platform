import type { Locale } from '../i18n/ui';
import type { ListingType } from './listings';
import { supabase } from './supabase';
import { eduSamplePrograms } from './eduSample';

type I18n = Partial<Record<Locale, string>>;
type Country = 'ID' | 'SA';

export const eduKinds = ['study_tour', 'campus_visit', 'heritage_tour', 'industry_visit', 'religious_education', 'exchange'] as const;
export type EduKind = (typeof eduKinds)[number];
export const eduAudiences = ['school', 'university', 'teacher', 'professional', 'family', 'general'] as const;
export type EduAudience = (typeof eduAudiences)[number];
export const eduDirections = ['ID-SA', 'SA-ID'] as const;
export type EduDirection = (typeof eduDirections)[number];
export type DepartureStatus = 'open' | 'few_left' | 'full' | 'cancelled';

export interface EduProvider { slug: string; type: ListingType; country: Country; city: string | null; name: I18n }
export interface EduStop {
  day: number; title: I18n; description: I18n; city: string | null; country: Country | null;
  lat: number | null; lng: number | null; listing_slug?: string | null; listing_type?: ListingType | null;
}
export interface EduDeparture {
  id?: string; starts_on: string; ends_on: string | null; price: number | null; currency: string;
  seats_total: number | null; status: DepartureStatus;
}

export interface EduProgramCard {
  id: string; slug: string; kind: EduKind;
  origin_country: Country | null; destination_country: Country | null;
  audiences: EduAudience[]; languages: string[];
  duration_days: number | null; price_indicative: number | null; currency: string;
  title: I18n; summary: I18n; cover_url: string | null; featured: boolean;
  provider: EduProvider | null;
}
export interface EduProgramFull extends EduProgramCard {
  description: I18n; highlights: I18n[]; learning_outcomes: I18n[]; includes: I18n[];
  min_participants: number | null; max_participants: number | null;
  stops: EduStop[]; departures: EduDeparture[];
}
export interface EduListItem extends EduProgramCard { next: EduDeparture | null }

export interface EduFilter { kind?: EduKind; audience?: EduAudience; direction?: EduDirection }

const today = () => new Date().toISOString().slice(0, 10);
/** Keberangkatan yang masih bisa dipilih, urut tanggal. */
export const upcoming = (deps: EduDeparture[]) =>
  deps.filter((d) => d.starts_on >= today() && d.status !== 'cancelled').sort((a, b) => a.starts_on.localeCompare(b.starts_on));

const dirOf = (p: { origin_country: Country | null; destination_country: Country | null }): EduDirection | null =>
  p.origin_country && p.destination_country && p.origin_country !== p.destination_country
    ? (`${p.origin_country}-${p.destination_country}` as EduDirection) : null;

const matchFilter = (p: EduProgramCard, f: EduFilter) =>
  (!f.kind || p.kind === f.kind) && (!f.audience || p.audiences.includes(f.audience)) && (!f.direction || dirOf(p) === f.direction);

const toListItem = (p: EduProgramCard & { departures: EduDeparture[] }): EduListItem => {
  const { departures, ...rest } = p;
  return { ...rest, next: upcoming(departures)[0] ?? null };
};

const sampleList = (f: EduFilter) => eduSamplePrograms.filter((p) => matchFilter(p, f)).map(toListItem);

const cardCols = `id, slug, kind, origin_country, destination_country, audiences, languages, duration_days,
  price_indicative, currency, title, summary, cover_url, featured,
  provider:listings(slug, type, country, city, name)`;
const depCols = 'id, starts_on, ends_on, price, currency, seats_total, status';

type Row = Record<string, unknown>;
const normCard = (r: Row) => ({
  ...(r as unknown as EduProgramCard),
  audiences: (r.audiences as EduAudience[]) ?? [],
  languages: (r.languages as string[]) ?? [],
  summary: (r.summary as I18n) ?? {},
  provider: (r.provider as EduProvider | null) ?? null,
});

/** Daftar program terbit. Bila database tak terjangkau (atau migrasi belum diterapkan), pakai data contoh. */
export async function getEduPrograms(filter: EduFilter = {}): Promise<{ items: EduListItem[]; isSample: boolean }> {
  if (!supabase) return { items: sampleList(filter), isSample: true };
  let q = supabase
    .from('edu_programs')
    .select(`${cardCols}, edu_departures(${depCols})`)
    .eq('status', 'published')
    .order('featured', { ascending: false })
    .order('created_at', { ascending: false })
    .limit(100);
  if (filter.kind) q = q.eq('kind', filter.kind);
  if (filter.audience) q = q.contains('audiences', [filter.audience]);
  if (filter.direction) {
    const [o, d] = filter.direction.split('-');
    q = q.eq('origin_country', o).eq('destination_country', d);
  }
  try {
    const { data, error } = await q;
    if (error) throw error;
    const items = (data ?? []).map((r: Row) =>
      toListItem({ ...normCard(r), departures: (r.edu_departures as EduDeparture[]) ?? [] }));
    return { items, isSample: false };
  } catch (err) {
    console.error('getEduPrograms gagal', err);
    return { items: sampleList(filter), isSample: true };
  }
}

/** Satu program lengkap (rute, jadwal). Null bila tidak ada / belum terbit. */
export async function getEduProgram(slug: string): Promise<{ program: EduProgramFull; isSample: boolean } | null> {
  const fromSample = () => {
    const p = eduSamplePrograms.find((s) => s.slug === slug);
    return p ? { program: { ...p, departures: upcoming(p.departures) }, isSample: true } : null;
  };
  if (!supabase) return fromSample();
  const db = supabase;
  try {
    const { data, error } = await db
      .from('edu_programs')
      .select(`${cardCols}, description, highlights, learning_outcomes, includes, min_participants, max_participants,
        edu_departures(${depCols})`)
      .eq('slug', slug)
      .eq('status', 'published')
      .maybeSingle();
    if (error) throw error;
    if (!data) return null;
    const r = data as Row;
    const stops = await db
      .from('edu_program_stops_public')
      .select('day, sort, title, description, city, country, lat, lng, listing_slug, listing_type')
      .eq('program_id', r.id as string)
      .order('day')
      .order('sort');
    if (stops.error) throw stops.error;
    const program: EduProgramFull = {
      ...normCard(r),
      description: (r.description as I18n) ?? {},
      highlights: (r.highlights as I18n[]) ?? [],
      learning_outcomes: (r.learning_outcomes as I18n[]) ?? [],
      includes: (r.includes as I18n[]) ?? [],
      min_participants: (r.min_participants as number | null) ?? null,
      max_participants: (r.max_participants as number | null) ?? null,
      stops: (stops.data ?? []) as EduStop[],
      departures: upcoming((r.edu_departures as EduDeparture[]) ?? []),
    };
    return { program, isSample: false };
  } catch (err) {
    console.error('getEduProgram gagal', err);
    return fromSample();
  }
}

export interface EduRegistrationInput {
  programId: string; departureId: string | null; name: string; email: string; phone: string | null;
  organization: string | null; participants: number; message: string | null; locale: Locale;
}

/** Simpan pendaftaran minat (RLS: siapa pun boleh kirim untuk program yang terbit). */
export async function sendEduRegistration(i: EduRegistrationInput) {
  if (!supabase) return { ok: false as const };
  const { error } = await supabase.from('edu_registrations').insert({
    program_id: i.programId, departure_id: i.departureId, name: i.name, email: i.email, phone: i.phone,
    organization: i.organization, participants: i.participants, message: i.message, locale: i.locale,
  });
  if (error) {
    console.error('sendEduRegistration gagal', error);
    return { ok: false as const };
  }
  return { ok: true as const };
}
