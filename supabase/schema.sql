-- Pack Your Bags: user-owned trip plans and wishlist
-- Run this in the Supabase SQL Editor.

create table if not exists public.user_trips (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null,
  place text not null,
  people integer not null default 1 check (people between 1 and 30),
  travel_date date,
  budget numeric,
  notes text,
  created_at timestamptz not null default now()
);

create table if not exists public.user_wishlist (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  destination_id text not null,
  created_at timestamptz not null default now(),
  unique (user_id, destination_id)
);

alter table public.user_trips enable row level security;
alter table public.user_wishlist enable row level security;

drop policy if exists "Users can view their own trips" on public.user_trips;
create policy "Users can view their own trips" on public.user_trips
  for select using (auth.uid() = user_id);
drop policy if exists "Users can create their own trips" on public.user_trips;
create policy "Users can create their own trips" on public.user_trips
  for insert with check (auth.uid() = user_id);
drop policy if exists "Users can update their own trips" on public.user_trips;
create policy "Users can update their own trips" on public.user_trips
  for update using (auth.uid() = user_id) with check (auth.uid() = user_id);
drop policy if exists "Users can delete their own trips" on public.user_trips;
create policy "Users can delete their own trips" on public.user_trips
  for delete using (auth.uid() = user_id);

drop policy if exists "Users can view their own wishlist" on public.user_wishlist;
create policy "Users can view their own wishlist" on public.user_wishlist
  for select using (auth.uid() = user_id);
drop policy if exists "Users can add to their own wishlist" on public.user_wishlist;
create policy "Users can add to their own wishlist" on public.user_wishlist
  for insert with check (auth.uid() = user_id);
drop policy if exists "Users can remove from their own wishlist" on public.user_wishlist;
create policy "Users can remove from their own wishlist" on public.user_wishlist
  for delete using (auth.uid() = user_id);
