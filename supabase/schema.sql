-- Perfil único por defecto (sin pantalla de login)
create table if not exists public.user_palette_pigments (
  id uuid primary key default gen_random_uuid(),
  profile_key text not null default 'default-artist',
  catalog_pigment_id text,
  brand text not null,
  line text not null default '',
  name text not null,
  spanish_name text not null,
  pigment_codes text[] not null default '{}',
  masstone_hex text not null,
  wash_hex text not null,
  opacity text not null default 'transparent',
  staining text not null default 'low',
  granulation boolean not null default false,
  temperature text not null default 'neutral',
  tinting_strength numeric(3,2) not null default 0.70,
  beginner_tip text not null default '',
  is_active_for_mixing boolean not null default true,
  sort_order integer not null default 0,
  created_at timestamptz not null default now()
);

create table if not exists public.saved_recipes (
  id uuid primary key default gen_random_uuid(),
  profile_key text not null default 'default-artist',
  title text not null,
  category text not null default 'General',
  target_hex text not null,
  predicted_hex text not null,
  water_level text not null,
  ingredients jsonb not null,
  notes text not null default '',
  created_at timestamptz not null default now()
);

create table if not exists public.learning_progress (
  id uuid primary key default gen_random_uuid(),
  profile_key text not null default 'default-artist',
  item_type text not null check (item_type in ('lesson', 'reference')),
  item_slug text not null,
  completed boolean not null default false,
  notes text not null default '',
  updated_at timestamptz not null default now(),
  unique(profile_key, item_type, item_slug)
);

create index if not exists idx_palette_profile on public.user_palette_pigments(profile_key);
create index if not exists idx_recipes_profile on public.saved_recipes(profile_key);
create index if not exists idx_progress_profile on public.learning_progress(profile_key);
