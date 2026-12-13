-- ABU RAIYAN starter database schema for Supabase
create extension if not exists pgcrypto;

create table if not exists public.products (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  category text not null check (category in ('Men','Women','Kids','Accessories')),
  price numeric(10,2) not null check (price >= 0),
  image text,
  description text,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.orders (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  address text not null,
  note text,
  items jsonb not null,
  total numeric(10,2) not null,
  payment_method text not null default 'Cash on Delivery',
  status text not null default 'New',
  created_at timestamptz not null default now()
);

alter table public.products enable row level security;
alter table public.orders enable row level security;

-- Public visitors can see active products only.
create policy "Public can read active products" on public.products
for select using (active = true);

-- Only authenticated admins can manage products.
create policy "Admins manage products" on public.products
for all to authenticated using (true) with check (true);

-- Visitors can place COD orders. For production, add anti-spam/rate limiting.
create policy "Visitors can create orders" on public.orders
for insert to anon, authenticated with check (true);

-- Only authenticated admins can read/update/delete orders.
create policy "Admins manage orders" on public.orders
for all to authenticated using (true) with check (true);

-- Add sample products manually through the Admin panel after first admin login.
