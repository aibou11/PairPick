-- PairPick schema (from 要件定義)
create extension if not exists pgcrypto;

create or replace function set_updated_at()
returns trigger language plpgsql as $$
begin
  new.updated_at = now();
  return new;
end;$$;

create table if not exists public.pairs (
  id uuid primary key default gen_random_uuid(),
  name text,
  owner_id uuid references auth.users(id) on delete set null,
  invite_token text unique not null default encode(gen_random_bytes(18), 'hex'),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create trigger trg_pairs_updated before update on public.pairs
for each row execute function set_updated_at();

create table if not exists public.pair_members (
  pair_id uuid references public.pairs(id) on delete cascade,
  user_id uuid references auth.users(id) on delete cascade,
  role text not null check (role in ('owner','partner')),
  joined_at timestamptz default now(),
  primary key (pair_id, user_id)
);

create table if not exists public.restaurants (
  id uuid primary key default gen_random_uuid(),
  pair_id uuid references public.pairs(id) on delete cascade,
  status text not null check (status in ('wish','visited')),
  title text not null,
  url text,
  image_url text,
  tags text[] default '{}',
  budget text,
  address text,
  lat double precision,
  lng double precision,
  visited_at date,
  rating int check (rating between 1 and 5),
  note text,
  order_key numeric default 1,
  created_by uuid references auth.users(id),
  updated_by uuid references auth.users(id),
  created_at timestamptz default now(),
  updated_at timestamptz default now()
);
create trigger trg_restaurants_updated before update on public.restaurants
for each row execute function set_updated_at();

create unique index if not exists uniq_restaurants_pair_url
  on public.restaurants(pair_id, url)
  where url is not null;

create table if not exists public.comments (
  id uuid primary key default gen_random_uuid(),
  pair_id uuid references public.pairs(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  author_id uuid references auth.users(id) on delete set null,
  content text not null,
  created_at timestamptz default now()
);

create table if not exists public.photos (
  id uuid primary key default gen_random_uuid(),
  pair_id uuid references public.pairs(id) on delete cascade,
  restaurant_id uuid references public.restaurants(id) on delete cascade,
  file_path text not null,
  uploaded_by uuid references auth.users(id),
  created_at timestamptz default now()
);

alter table public.pairs enable row level security;
alter table public.pair_members enable row level security;
alter table public.restaurants enable row level security;
alter table public.comments enable row level security;
alter table public.photos enable row level security;

create or replace function is_pair_member(target_pair uuid)
returns boolean language sql stable as $$
  select exists(
    select 1 from public.pair_members pm
    where pm.pair_id = target_pair and pm.user_id = auth.uid()
  );
$$;

create policy pairs_select on public.pairs
  for select using (is_pair_member(id));
create policy pairs_insert on public.pairs
  for insert with check (owner_id = auth.uid());
create policy pairs_update on public.pairs
  for update using (is_pair_member(id)) with check (is_pair_member(id));
create policy pairs_delete on public.pairs
  for delete using (owner_id = auth.uid());

create policy pair_members_select on public.pair_members
  for select using (is_pair_member(pair_id));
create policy pair_members_insert on public.pair_members
  for insert with check (
    exists(select 1 from public.pairs p where p.id = pair_id and p.owner_id = auth.uid())
  );
create policy pair_members_delete on public.pair_members
  for delete using (
    exists(select 1 from public.pairs p where p.id = pair_id and p.owner_id = auth.uid())
  );

create policy restaurants_cudr on public.restaurants
  for all using (is_pair_member(pair_id)) with check (is_pair_member(pair_id));
create policy comments_cudr on public.comments
  for all using (is_pair_member(pair_id)) with check (is_pair_member(pair_id));
create policy photos_cudr on public.photos
  for all using (is_pair_member(pair_id)) with check (is_pair_member(pair_id));

