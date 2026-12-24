-- GUITAR WORLD PostgreSQL foundation. Apply through Supabase migrations.
create extension if not exists pgcrypto;
create type public.product_category as enum ('electric','acoustic','bass','amplifier','pedal','pickup','accessory');
create type public.app_role as enum ('customer','editor','admin');
create table public.profiles (
  id uuid primary key references auth.users(id) on delete cascade,
  username text unique check (char_length(username) between 3 and 32),
  display_name text,
  created_at timestamptz not null default now()
);
create table public.user_roles (
  user_id uuid not null references auth.users(id) on delete cascade,
  role public.app_role not null default 'customer',
  primary key(user_id,role)
);
create table public.brands (id uuid primary key default gen_random_uuid(), name text not null unique, slug text not null unique, description text);
create table public.categories (id uuid primary key default gen_random_uuid(), name text not null, slug text not null unique);
create table public.products (
  id uuid primary key default gen_random_uuid(),
  brand_id uuid references public.brands(id),
  category_id uuid references public.categories(id),
  name text not null,
  slug text not null unique,
  description text,
  price_cents integer check(price_cents >= 0),
  currency char(3) not null default 'EUR',
  is_demo boolean not null default true,
  published boolean not null default false,
  created_at timestamptz not null default now()
);
create index products_brand_idx on public.products(brand_id);
create index products_category_idx on public.products(category_id);
create index products_published_idx on public.products(published) where published=true;
create table public.product_specs (
  product_id uuid not null references public.products(id) on delete cascade,
  spec_key text not null,
  spec_value text not null,
  verified_source text,
  primary key(product_id,spec_key)
);
create table public.product_images (
  id uuid primary key default gen_random_uuid(),
  product_id uuid not null references public.products(id) on delete cascade,
  storage_path text not null,
  alt_text text not null,
  sort_order integer not null default 0,
  is_verified boolean not null default false
);
create table public.favorites (
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  created_at timestamptz not null default now(),
  primary key(user_id,product_id)
);
create table public.reviews (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  product_id uuid not null references public.products(id) on delete cascade,
  rating smallint not null check(rating between 1 and 5),
  body text not null check(char_length(body) between 10 and 5000),
  approved boolean not null default false,
  created_at timestamptz not null default now(),
  unique(user_id,product_id)
);
create table public.carts (
  id uuid primary key default gen_random_uuid(),
  user_id uuid unique references auth.users(id) on delete cascade,
  created_at timestamptz not null default now()
);
create table public.cart_items (
  cart_id uuid not null references public.carts(id) on delete cascade,
  product_id uuid not null references public.products(id),
  quantity integer not null check(quantity between 1 and 20),
  primary key(cart_id,product_id)
);
create table public.orders (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id),
  status text not null default 'pending' check(status in ('pending','paid','processing','shipped','cancelled','refunded')),
  currency char(3) not null default 'EUR',
  subtotal_cents integer not null check(subtotal_cents >= 0),
  tax_cents integer not null check(tax_cents >= 0),
  shipping_cents integer not null check(shipping_cents >= 0),
  created_at timestamptz not null default now()
);
create table public.order_items (
  id uuid primary key default gen_random_uuid(),
  order_id uuid not null references public.orders(id) on delete cascade,
  product_id uuid references public.products(id),
  product_name_snapshot text not null,
  unit_price_cents integer not null check(unit_price_cents >= 0),
  quantity integer not null check(quantity between 1 and 20)
);
create table public.builder_projects (
  id uuid primary key default gen_random_uuid(),
  user_id uuid not null references auth.users(id) on delete cascade,
  name text not null check(char_length(name) between 1 and 100),
  config jsonb not null default '{}'::jsonb,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);
-- RLS is mandatory: enable on every user-owned or commerce table.
alter table public.profiles enable row level security;
alter table public.user_roles enable row level security;
alter table public.favorites enable row level security;
alter table public.reviews enable row level security;
alter table public.carts enable row level security;
alter table public.cart_items enable row level security;
alter table public.orders enable row level security;
alter table public.order_items enable row level security;
alter table public.builder_projects enable row level security;
alter table public.products enable row level security;
alter table public.brands enable row level security;
alter table public.categories enable row level security;
alter table public.product_specs enable row level security;
alter table public.product_images enable row level security;
create policy "published products are public" on public.products for select using (published=true);
create policy "brands are public" on public.brands for select using (true);
create policy "categories are public" on public.categories for select using (true);
create policy "specs for published products" on public.product_specs for select using (exists(select 1 from public.products p where p.id=product_id and p.published=true));
create policy "images for published products" on public.product_images for select using (exists(select 1 from public.products p where p.id=product_id and p.published=true));
create policy "profile owner reads own" on public.profiles for select using (auth.uid()=id);
create policy "profile owner updates own" on public.profiles for update using (auth.uid()=id) with check (auth.uid()=id);
create policy "owner manages favorites" on public.favorites for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "owner reads own reviews" on public.reviews for select using (auth.uid()=user_id or approved=true);
create policy "owner creates reviews" on public.reviews for insert with check (auth.uid()=user_id);
create policy "owner manages cart" on public.carts for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
create policy "owner manages cart items" on public.cart_items for all using (exists(select 1 from public.carts c where c.id=cart_id and c.user_id=auth.uid())) with check (exists(select 1 from public.carts c where c.id=cart_id and c.user_id=auth.uid()));
create policy "owner reads orders" on public.orders for select using (auth.uid()=user_id);
create policy "owner reads order items" on public.order_items for select using (exists(select 1 from public.orders o where o.id=order_id and o.user_id=auth.uid()));
create policy "owner manages builder projects" on public.builder_projects for all using (auth.uid()=user_id) with check (auth.uid()=user_id);
-- No client-side role escalation. Admin/editor writes must be implemented in trusted server routes
-- after checking a role from a protected source; never trust a role sent by the browser.
