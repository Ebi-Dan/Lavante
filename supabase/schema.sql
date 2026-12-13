-- Lavante e-commerce Supabase schema
create extension if not exists "pgcrypto";

create table if not exists public.categories (id uuid primary key default gen_random_uuid(), name text not null, department text not null check(department in ('footwear','cosmetics')), slug text unique not null, created_at timestamptz default now());
create table if not exists public.products (id uuid primary key default gen_random_uuid(), name text not null, slug text unique not null, description text, images text[] default '{}', price numeric(12,2) not null, sale_price numeric(12,2), department text not null check(department in ('footwear','cosmetics')), subcategory text not null, brand text, stock_count int default 0, status text default 'draft' check(status in ('active','draft','out_of_stock')), footwear_sizes text[], color text, volume text, skin_hair_tags text[], ingredients text, created_at timestamptz default now());
create table if not exists public.customers (id uuid primary key references auth.users(id) on delete cascade, full_name text, phone text, email text, addresses jsonb default '[]', created_at timestamptz default now());
create table if not exists public.orders (id uuid primary key default gen_random_uuid(), customer_id uuid references public.customers(id), order_number text unique not null, status text default 'awaiting_confirmation' check(status in ('awaiting_confirmation','payment_confirmed','shipped','delivered')), payment_method text not null, total numeric(12,2) not null, delivery_fee numeric(12,2) default 0, contact jsonb not null, delivery jsonb not null, created_at timestamptz default now());
create table if not exists public.order_items (id uuid primary key default gen_random_uuid(), order_id uuid not null references public.orders(id) on delete cascade, product_id uuid references public.products(id), name text not null, price numeric(12,2) not null, quantity int not null default 1, variant text);
create table if not exists public.wishlists (customer_id uuid references public.customers(id) on delete cascade, product_id uuid references public.products(id) on delete cascade, created_at timestamptz default now(), primary key(customer_id,product_id));
create table if not exists public.coupons (id uuid primary key default gen_random_uuid(), code text unique not null, type text check(type in ('percent','fixed')), value numeric(12,2) not null, active boolean default true, expires_at timestamptz);
create table if not exists public.settings (id int primary key default 1, announcement text, whatsapp_number text, delivery_fees jsonb default '{}', bank_details jsonb default '{}');

alter table public.products enable row level security; alter table public.categories enable row level security; alter table public.orders enable row level security; alter table public.order_items enable row level security; alter table public.customers enable row level security; alter table public.wishlists enable row level security; alter table public.coupons enable row level security; alter table public.settings enable row level security;

drop policy if exists "public read active products" on public.products;
drop policy if exists "public read categories" on public.categories;
drop policy if exists "public read settings" on public.settings;
drop policy if exists "public read coupons" on public.coupons;
drop policy if exists "owner read profile" on public.customers;
drop policy if exists "owner update profile" on public.customers;
drop policy if exists "owner read wishlist" on public.wishlists;
drop policy if exists "owner read orders" on public.orders;
drop policy if exists "owner read order items" on public.order_items;
drop policy if exists "admin manage products" on public.products;
drop policy if exists "admin manage categories" on public.categories;
drop policy if exists "admin manage orders" on public.orders;
drop policy if exists "admin manage coupons" on public.coupons;
drop policy if exists "admin manage settings" on public.settings;

create policy "public read active products" on public.products for select using (status='active');
grant select on table public.products to anon, authenticated;
create policy "public read categories" on public.categories for select using (true);
create policy "public read settings" on public.settings for select using (true);
create policy "public read coupons" on public.coupons for select using (active=true);
create policy "owner read profile" on public.customers for select using (auth.uid()=id);
create policy "owner update profile" on public.customers for update using (auth.uid()=id);
create policy "owner read wishlist" on public.wishlists for all using (auth.uid()=customer_id) with check (auth.uid()=customer_id);
create policy "owner read orders" on public.orders for select using (auth.uid()=customer_id);
create policy "owner read order items" on public.order_items for select using (exists(select 1 from public.orders o where o.id=order_id and o.customer_id=auth.uid()));

create or replace function public.is_admin() returns boolean language sql security definer set search_path = public as $$
  select coalesce((auth.jwt()->>'email') = 'owner@example.com', false);
$$;
create policy "admin manage products" on public.products for all using(public.is_admin()) with check(public.is_admin());
create policy "admin manage categories" on public.categories for all using(public.is_admin()) with check(public.is_admin());
create policy "admin manage orders" on public.orders for all using(public.is_admin()) with check(public.is_admin());
create policy "admin manage coupons" on public.coupons for all using(public.is_admin()) with check(public.is_admin());
create policy "admin manage settings" on public.settings for all using(public.is_admin()) with check(public.is_admin());

insert into public.settings(id,announcement,whatsapp_number,delivery_fees) values (1,'Pay on Delivery — Lagos Only | Nationwide Delivery | Easy Returns','2348021622848','{"lagos":2500,"other_states":5000}') on conflict(id) do nothing;

insert into public.categories (name, department, slug) values
('Sneakers','footwear','sneakers'),
('Loafers & Slip-Ons','footwear','loafers-slip-ons'),
('Casual Shoes','footwear','casual-shoes'),
('Sandals','footwear','sandals'),
('Boots','footwear','boots'),
('Trainers','footwear','trainers'),
('Beard Care','cosmetics','beard-care'),
('Skincare','cosmetics','skincare'),
('Body Care','cosmetics','body-care'),
('Hair Care','cosmetics','hair-care'),
('Fragrance','cosmetics','fragrance')
on conflict (slug) do update set name=excluded.name, department=excluded.department;

insert into public.products (name,slug,description,images,price,sale_price,department,subcategory,brand,stock_count,status,footwear_sizes,color,volume,skin_hair_tags,ingredients) values
('Premium Court Sneaker','premium-court-sneaker','Clean everyday sneaker with a premium low-profile silhouette.','{"https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=1200&q=85"}',48000,null,'footwear','Sneakers','Lavante',20,'active','{"40","41","42","43","44","45","46"}','Red',null,null,null),
('Black Executive Loafers','black-executive-loafers','Polished slip-on loafers for modern formal and occasion wear.','{"https://images.unsplash.com/photo-1614252369475-531eba835eb1?auto=format&fit=crop&w=1200&q=85"}',46500,52000,'footwear','Loafers & Slip-Ons','Lavante',18,'active','{"40","41","42","43","44","45","46"}','Black',null,null,null),
('Urban Chelsea Boots','urban-chelsea-boots','Structured ankle boots with a durable sole and refined finish.','{"https://images.unsplash.com/photo-1520639888713-7851133b1ed0?auto=format&fit=crop&w=1200&q=85"}',65000,null,'footwear','Boots','Lavante',12,'active','{"40","41","42","43","44","45","46"}','Brown',null,null,null),
('Leather Weekend Sandals','leather-weekend-sandals','Minimal leather sandals designed for relaxed warm-weather wear.','{"https://images.unsplash.com/photo-1603487742131-4160ec999306?auto=format&fit=crop&w=1200&q=85"}',35000,null,'footwear','Sandals','Lavante',14,'active','{"40","41","42","43","44","45","46"}','Tan',null,null,null),
('Street Runner Trainers','street-runner-trainers','Supportive performance-inspired trainers with street-ready styling.','{"https://images.unsplash.com/photo-1608231387042-66d1773070a5?auto=format&fit=crop&w=1200&q=85"}',56000,null,'footwear','Trainers','Apex',16,'active','{"40","41","42","43","44","45","46"}','White',null,null,null),
('Minimal Suede Shoes','minimal-suede-shoes','Soft suede casual shoes with a clean contemporary profile.','{"https://images.unsplash.com/photo-1533867617858-e7b97e060509?auto=format&fit=crop&w=1200&q=85"}',44500,null,'footwear','Casual Shoes','Urban Edit',15,'active','{"40","41","42","43","44","45","46"}','Sand',null,null,null),
('Retro Everyday Sneakers','retro-everyday-sneakers','Retro-inspired everyday sneakers with cushioned comfort.','{"https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=1200&q=85"}',52000,null,'footwear','Sneakers','Urban Edit',21,'active','{"40","41","42","43","44","45","46"}','Grey',null,null,null),
('Midnight Leather Boots','midnight-leather-boots','Confident midnight boots crafted for evening and everyday style.','{"https://images.unsplash.com/photo-1608256246200-53e635b5b65f?auto=format&fit=crop&w=1200&q=85"}',57500,null,'footwear','Boots','Apex',9,'active','{"40","41","42","43","44","45","46"}','Black',null,null,null),
('Nourishing Beard Oil','nourishing-beard-oil','Softens facial hair and conditions the skin beneath it.','{"https://images.unsplash.com/photo-1621607512214-68297480165e?auto=format&fit=crop&w=1200&q=85"}',16000,null,'cosmetics','Beard Care','Lavante Groom',32,'active',null,null,'50ml','{"Dry","Normal"}','Argan oil, jojoba oil'),
('Daily Cleanser','daily-cleanser','A gentle daily facial cleanser that removes buildup without over-drying.','{"https://images.unsplash.com/photo-1556228578-8c89e6adf883?auto=format&fit=crop&w=1200&q=85"}',15000,18000,'cosmetics','Skincare','Lavante Groom',26,'active',null,null,'150ml','{"All skin types"}','Aloe vera, glycerin'),
('Hydrating Face Moisturiser','hydrating-face-moisturiser','Lightweight hydration for a smooth, balanced complexion.','{"https://images.unsplash.com/photo-1571781926291-c477ebfd024b?auto=format&fit=crop&w=1200&q=85"}',22000,null,'cosmetics','Skincare','Lavante Groom',19,'active',null,null,'60ml','{"Dry","Combination","Sensitive"}','Hyaluronic acid, shea butter'),
('Noir Reserve Eau de Parfum','noir-reserve-eau-de-parfum','A confident woody fragrance with amber, cedar and smoked spice.','{"https://images.unsplash.com/photo-1547887537-6158d64c35b3?auto=format&fit=crop&w=1200&q=85"}',35000,null,'cosmetics','Fragrance','Lavante Parfums',8,'active',null,null,'100ml','{"Woody","Amber","Evening"}','Cedar, amber, spice')
on conflict (slug) do update set
name=excluded.name, description=excluded.description, images=excluded.images, price=excluded.price,
sale_price=excluded.sale_price, department=excluded.department, subcategory=excluded.subcategory,
brand=excluded.brand, stock_count=excluded.stock_count, status=excluded.status,
footwear_sizes=excluded.footwear_sizes, color=excluded.color, volume=excluded.volume,
skin_hair_tags=excluded.skin_hair_tags, ingredients=excluded.ingredients;
