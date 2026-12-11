create index if not exists categories_parent_idx on public.categories (parent_id);
create index if not exists listing_categories_category_idx on public.listing_categories (category_id);
