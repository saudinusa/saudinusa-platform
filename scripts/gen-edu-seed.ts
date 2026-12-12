// Buat supabase/seed-edu-tourism.sql dari data contoh di src/lib/eduSample.ts.
// Jalankan: node --experimental-strip-types scripts/gen-edu-seed.ts > supabase/seed-edu-tourism.sql
import { eduSampleNewListing as L, eduSamplePrograms } from '../src/lib/eduSample.ts';

const q = (v: unknown) => (v == null ? 'null' : `'${String(v).replace(/'/g, "''")}'`);
const j = (v: unknown) => `${q(JSON.stringify(v))}::jsonb`;
const arr = (v: string[], type: string) => `'{${v.join(',')}}'::${type}`;
const pt = (lat: number | null, lng: number | null) => (lat == null || lng == null ? 'null' : `'SRID=4326;POINT(${lng} ${lat})'`);

const out: string[] = [
  '-- Data contoh modul Wisata Edukasi (dibuat oleh scripts/gen-edu-seed.ts; jangan diubah manual).',
  '-- Aman dijalankan ulang: program contoh dihapus lalu dibuat lagi.',
  'begin;',
  `insert into public.listings (slug, type, status, name, summary, description, country, region, city, location, verified)
values (${q(L.slug)}, ${q(L.type)}, 'published', ${j(L.name)}, ${j(L.summary)}, ${j(L.description)}, ${q(L.country)}, ${q(L.region)}, ${q(L.city)}, ${pt(L.lat, L.lng)}, false)
on conflict (slug) do nothing;`,
  `delete from public.edu_programs where slug in (${eduSamplePrograms.map((p) => q(p.slug)).join(', ')});`,
];

for (const p of eduSamplePrograms) {
  out.push(`
with prog as (
  insert into public.edu_programs (listing_id, slug, status, kind, audiences, origin_country, destination_country, title, summary, description,
    highlights, learning_outcomes, includes, languages, duration_days, price_indicative, currency, min_participants, max_participants, featured)
  select l.id, ${q(p.slug)}, 'published', ${q(p.kind)}, ${arr(p.audiences, 'public.edu_audience[]')}, ${q(p.origin_country)}, ${q(p.destination_country)},
    ${j(p.title)}, ${j(p.summary)}, ${j(p.description)}, ${j(p.highlights)}, ${j(p.learning_outcomes)}, ${j(p.includes)},
    ${arr(p.languages, 'text[]')}, ${p.duration_days ?? 'null'}, ${p.price_indicative ?? 'null'}, ${q(p.currency)},
    ${p.min_participants ?? 'null'}, ${p.max_participants ?? 'null'}, ${p.featured}
  from public.listings l where l.slug = ${q(p.provider!.slug)}
  returning id
), stops as (
  insert into public.edu_program_stops (program_id, day, sort, title, description, listing_id, city, country, location)
  select prog.id, s.day, s.sort, s.title, s.description, (select id from public.listings where slug = s.listing_slug), s.city, s.country::public.country_code, s.location::extensions.geography
  from prog, (values
${p.stops.map((s, i) => `    (${s.day}, ${i}, ${j(s.title)}, ${j(s.description)}, ${q(s.listing_slug ?? null)}, ${q(s.city)}, ${q(s.country)}, ${pt(s.lat, s.lng)})`).join(',\n')}
  ) as s(day, sort, title, description, listing_slug, city, country, location)
  returning 1
)
insert into public.edu_departures (program_id, starts_on, ends_on, price, currency, seats_total, status)
select prog.id, d.starts_on::date, d.ends_on::date, d.price, d.currency, d.seats_total, d.status::public.edu_departure_status
from prog, (values
${p.departures.map((d) => `  (${q(d.starts_on)}, ${q(d.ends_on)}, ${d.price ?? 'null'}, ${q(d.currency)}, ${d.seats_total ?? 'null'}, ${q(d.status)})`).join(',\n')}
) as d(starts_on, ends_on, price, currency, seats_total, status);`);
}
out.push('commit;', '');
process.stdout.write(out.join('\n'));
