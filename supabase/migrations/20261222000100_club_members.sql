begin;

create table public.memberships (
  user_id uuid primary key references auth.users(id) on delete cascade,
  activated_at timestamptz
);

create table public.profiles (
  user_id uuid primary key references auth.users(id) on delete cascade,
  display_name text not null check (length(trim(display_name)) between 1 and 80),
  car text,
  home_track text,
  hpde_experience text,
  directory_opt_in boolean not null default false
);

alter table public.memberships enable row level security;
alter table public.profiles enable row level security;
revoke all on public.memberships, public.profiles from public, anon, authenticated;
grant select on public.memberships to authenticated;
grant select, insert, update on public.profiles to authenticated;

create policy read_own_membership on public.memberships for select to authenticated
using (user_id = (select auth.uid()));

create policy create_own_profile on public.profiles for insert to authenticated
with check (user_id = (select auth.uid()));

create policy edit_own_profile on public.profiles for update to authenticated
using (user_id = (select auth.uid())) with check (user_id = (select auth.uid()));

-- Keep other members' payment status private when checking directory eligibility.
create schema if not exists ttcc_private;
revoke all on schema ttcc_private from public;
grant usage on schema ttcc_private to authenticated;
create function ttcc_private.is_active_member(member_id uuid)
returns boolean language sql stable security definer set search_path = ''
as $$
  select exists (select 1 from public.memberships
                 where user_id = member_id and activated_at is not null);
$$;
revoke all on function ttcc_private.is_active_member(uuid) from public;
grant execute on function ttcc_private.is_active_member(uuid) to authenticated;

create policy read_profile on public.profiles for select to authenticated
using (user_id = (select auth.uid()) or
       (directory_opt_in and ttcc_private.is_active_member(user_id)
        and (select ttcc_private.is_active_member(auth.uid()))));

commit;
