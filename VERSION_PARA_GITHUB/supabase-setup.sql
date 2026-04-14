-- ============================================================
-- Mi Liz Real Estate — Supabase Setup SQL
-- Ejecutar completo en: Supabase Dashboard > SQL Editor
-- ============================================================

-- 1. ENUMS
create type property_type as enum (
  'apartamento', 'casa', 'villa', 'penthouse', 'loft',
  'local_comercial', 'terreno', 'oficina', 'otro'
);
create type operation_type as enum ('venta', 'alquiler');
create type property_status as enum ('activo', 'vendido', 'alquilado', 'oculto');
create type property_condition as enum ('nuevo', 'usado', 'remodelado');
create type furnished_status as enum ('amueblado', 'semi_amueblado', 'sin_amueblar');
create type currency_type as enum ('USD', 'VES', 'EUR');
create type user_role as enum ('admin', 'superadmin');

-- 2. PROFILES TABLE
create table profiles (
  id uuid references auth.users(id) on delete cascade primary key,
  email text not null,
  full_name text,
  role user_role not null default 'admin',
  invited_by uuid references profiles(id),
  created_at timestamptz not null default now()
);
alter table profiles enable row level security;

-- 3. PROPERTIES TABLE
create table properties (
  id uuid primary key default gen_random_uuid(),
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now(),

  -- Básica
  title text not null,
  slug text not null unique,
  description text not null,
  operation_type operation_type not null,
  property_type property_type not null default 'apartamento',
  status property_status not null default 'activo',
  featured boolean not null default false,

  -- Precio
  price numeric not null,
  currency currency_type not null default 'USD',
  maintenance_fee numeric,

  -- Ubicación
  sector text not null,
  city text not null default 'San Cristóbal',
  state text not null default 'Táchira',
  address text,

  -- Características físicas
  bedrooms integer not null default 0,
  bathrooms integer not null default 0,
  half_bathrooms integer not null default 0,
  parking integer not null default 0,
  area_m2 numeric not null,
  plot_area_m2 numeric,
  floor integer,
  total_floors integer,
  year_built integer,

  -- Estado
  condition property_condition,
  furnished furnished_status,

  -- Listas
  amenities text[] not null default '{}',
  features text[] not null default '{}',

  -- Imágenes
  main_image_url text not null,
  gallery_urls text[] not null default '{}',

  -- Meta
  created_by uuid references profiles(id)
);
alter table properties enable row level security;

-- 4. AUTO-UPDATE updated_at
create or replace function update_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger properties_updated_at
  before update on properties
  for each row execute function update_updated_at();

-- 5. RLS POLICIES — Profiles
create policy "Admins can view all profiles"
  on profiles for select to authenticated using (true);

create policy "Superadmins can insert profiles"
  on profiles for insert to authenticated
  with check (
    exists (select 1 from profiles where id = auth.uid() and role = 'superadmin')
  );

create policy "Superadmins can update profiles"
  on profiles for update to authenticated
  using (
    exists (select 1 from profiles where id = auth.uid() and role = 'superadmin')
  );

create policy "Superadmins can delete profiles"
  on profiles for delete to authenticated
  using (
    exists (select 1 from profiles where id = auth.uid() and role = 'superadmin')
    and id != auth.uid()
  );

-- 6. RLS POLICIES — Properties
create policy "Public can view active properties"
  on properties for select to anon
  using (status in ('activo', 'vendido', 'alquilado'));

create policy "Admins can view all properties"
  on properties for select to authenticated
  using (exists (select 1 from profiles where id = auth.uid()));

create policy "Admins can insert properties"
  on properties for insert to authenticated
  with check (exists (select 1 from profiles where id = auth.uid()));

create policy "Admins can update properties"
  on properties for update to authenticated
  using (exists (select 1 from profiles where id = auth.uid()));

create policy "Admins can delete properties"
  on properties for delete to authenticated
  using (exists (select 1 from profiles where id = auth.uid()));

-- 7. STORAGE BUCKET
insert into storage.buckets (id, name, public)
values ('property-images', 'property-images', true)
on conflict do nothing;

create policy "Public can view property images"
  on storage.objects for select to anon, authenticated
  using (bucket_id = 'property-images');

create policy "Admins can upload property images"
  on storage.objects for insert to authenticated
  with check (
    bucket_id = 'property-images' and
    exists (select 1 from profiles where id = auth.uid())
  );

create policy "Admins can delete property images"
  on storage.objects for delete to authenticated
  using (
    bucket_id = 'property-images' and
    exists (select 1 from profiles where id = auth.uid())
  );

-- ============================================================
-- 8. CREAR TU CUENTA SUPERADMIN (ejecutar DESPUÉS de crear tu
--    usuario en: Supabase > Authentication > Users > Add user)
--    Reemplaza el UUID con el tuyo real.
-- ============================================================

-- insert into profiles (id, email, full_name, role)
-- values (
--   'PEGA-TU-UUID-AQUI',
--   'tu@email.com',
--   'Tu Nombre Completo',
--   'superadmin'
-- );
