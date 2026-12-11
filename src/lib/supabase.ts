import { createClient, type SupabaseClient } from '@supabase/supabase-js';

const url = import.meta.env.PUBLIC_SUPABASE_URL;
const key = import.meta.env.PUBLIC_SUPABASE_PUBLISHABLE_KEY;

/** Klien Supabase untuk data publik. Null bila env belum diisi. */
export const supabase: SupabaseClient | null = url && key ? createClient(url, key) : null;
