-- Supabase SQL for users_profile

create table if not exists public.users_profile (
  id uuid primary key,
  email text,
  name text,
  created_at timestamp with time zone default now(),
  age int,
  weight int,
  height int,
  goal text default '',
  experience text default '',
  injuries text default '',
  equipment text default '',
  schedule text default '',
  onboarding_completed boolean not null default false
);

alter table public.users_profile
  add column if not exists height int,
  add column if not exists experience text default '',
  add column if not exists injuries text default '',
  add column if not exists equipment text default '',
  add column if not exists schedule text default '',
  add column if not exists onboarding_completed boolean not null default false;

create or replace function public.handle_new_user()
returns trigger
language plpgsql
security definer set search_path = public
as $$
begin
  insert into public.users_profile (id, email, name, created_at, onboarding_completed)
  values (
    new.id,
    new.email,
    coalesce(new.raw_user_meta_data ->> 'name', split_part(new.email, '@', 1)),
    now(),
    false
  )
  on conflict (id) do nothing;

  return new;
end;
$$;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
after insert on auth.users
for each row execute function public.handle_new_user();

alter table public.users_profile enable row level security;

drop policy if exists "Users can view own profile" on public.users_profile;
create policy "Users can view own profile" on public.users_profile
for select using (auth.uid() = id);

drop policy if exists "Users can update own profile" on public.users_profile;
create policy "Users can update own profile" on public.users_profile
for update using (auth.uid() = id)
with check (auth.uid() = id);

drop policy if exists "Users can insert own profile" on public.users_profile;
create policy "Users can insert own profile" on public.users_profile
for insert with check (auth.uid() = id);
