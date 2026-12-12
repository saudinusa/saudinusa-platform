// Buat supabase/seed_heritage.sql dari src/lib/heritage-sample.ts.
// Jalankan: node scripts/gen-heritage-seed.mjs   (Node 22.18+ / 23.6+, membaca TypeScript langsung)
import { writeFileSync } from 'node:fs';
import { heritageSample } from '../src/lib/heritage-sample.ts';

const lit = (v) => (v == null ? 'null' : `'${String(v).replace(/'/g, "''")}'`);
const json = (v) => `${lit(JSON.stringify(v))}::jsonb`;
const arr = (xs, type) => `${lit(`{${xs.map((x) => `"${x.replace(/"/g, '\\"')}"`).join(',')}}`)}::${type}`;

let sql = `-- Kisah contoh modul Warisan Budaya. Dibuat oleh scripts/gen-heritage-seed.mjs; jangan diedit manual.
-- Aman dijalankan ulang: artikel diperbarui berdasarkan slug.
`;
for (const a of heritageSample) {
  sql += `
insert into public.heritage_articles (slug, status, category, countries, featured, published_at, cover_url, cover_credit, gallery, sources, title, summary, body)
values (${lit(a.slug)}, 'published', ${lit(a.category)}, ${arr(a.countries, 'public.country_code[]')}, ${a.featured}, ${lit(a.published_at)},
  ${lit(a.cover_url)}, ${lit(a.cover_credit)}, ${json(a.gallery)}, ${arr(a.sources, 'text[]')},
  ${json(a.title)},
  ${json(a.summary)},
  ${json(a.body)})
on conflict (slug) do update set status = excluded.status, category = excluded.category, countries = excluded.countries,
  featured = excluded.featured, published_at = excluded.published_at, cover_url = excluded.cover_url, cover_credit = excluded.cover_credit,
  gallery = excluded.gallery, sources = excluded.sources, title = excluded.title, summary = excluded.summary, body = excluded.body;
`;
  (a.listing_slugs ?? []).forEach((ls, i) => {
    sql += `insert into public.heritage_article_listings (article_id, listing_id, sort)
  select a.id, l.id, ${i} from public.heritage_articles a, public.listings l where a.slug = ${lit(a.slug)} and l.slug = ${lit(ls)}
  on conflict (article_id, listing_id) do update set sort = excluded.sort;
`;
  });
}
writeFileSync(new URL('../supabase/seed_heritage.sql', import.meta.url), sql);
console.log(`seed_heritage.sql: ${heritageSample.length} artikel`);
