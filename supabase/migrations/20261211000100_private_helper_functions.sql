-- Pindahkan fungsi helper RLS ke schema private (tidak diekspos lewat API)
create schema if not exists private;
grant usage on schema private to anon, authenticated;

alter function public.has_role(public.user_role[]) set schema private;
alter function public.can_read_listing(uuid) set schema private;
alter function public.can_edit_listing(uuid) set schema private;
alter function public.handle_new_user() set schema private;

create or replace function private.can_read_listing(lid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.listings l where l.id = lid
    and (l.status = 'published' or l.owner_id = (select auth.uid()) or private.has_role('{admin,curator}')));
$$;
create or replace function private.can_edit_listing(lid uuid)
returns boolean language sql stable security definer set search_path = '' as $$
  select exists (select 1 from public.listings l where l.id = lid
    and (l.owner_id = (select auth.uid()) or private.has_role('{admin,curator}')));
$$;
create or replace function public.guard_profile_role()
returns trigger language plpgsql set search_path = '' as $$
begin
  if new.role is distinct from old.role and not private.has_role('{admin}')
     and current_user in ('anon', 'authenticated') then
    raise exception 'Hanya admin yang dapat mengubah peran';
  end if;
  return new;
end $$;

revoke execute on function private.handle_new_user() from public, anon, authenticated;
revoke execute on function public.guard_profile_role() from public, anon, authenticated;
revoke execute on function public.touch_updated_at() from public, anon, authenticated;
