-- Enable UUID extension
create extension if not exists "pgcrypto";

-- 1. Multi-tenant shops table
create table if not exists public.shops (
  id uuid primary key default gen_random_uuid(),
  slug text unique not null,
  name_jp text not null,
  owner_email text not null,
  line_user_id text not null,
  blocked_dietary_ids jsonb not null default '[]'::jsonb,
  active_house_rule_ids jsonb not null default '[]'::jsonb,
  time_slots jsonb not null default '["17:30","18:00","18:30","19:00","19:30","20:00","20:30","21:00"]'::jsonb,
  created_at timestamptz not null default now()
);

-- 2. Reservations table
create table if not exists public.reservations (
  id uuid primary key default gen_random_uuid(),
  shop_id uuid not null references public.shops(id) on delete cascade,
  status text not null default 'pending' check (status in ('pending', 'approved', 'declined')),
  guest_name text not null,
  guest_email text not null,
  guest_phone text,
  guest_lang text not null check (guest_lang in ('ko', 'zh-TW', 'en', 'zh-CN')),
  visit_date date not null,
  visit_time text not null,
  party_size int not null check (party_size between 1 and 20),
  selected_allergens jsonb not null default '[]'::jsonb,
  selected_dietary jsonb not null default '[]'::jsonb,
  accepted_house_rules boolean not null default false,
  action_token text unique not null,
  reconfirmed_at timestamptz,
  reminded_at timestamptz,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create index if not exists idx_reservations_shop_date on public.reservations(shop_id, visit_date);
create index if not exists idx_reservations_status_date on public.reservations(status, visit_date);
create index if not exists idx_reservations_action_token on public.reservations(action_token);

-- Seed sample shop: enishi-gion
insert into public.shops (
  slug,
  name_jp,
  owner_email,
  line_user_id,
  blocked_dietary_ids,
  active_house_rule_ids,
  time_slots
) values (
  'enishi-gion',
  '炭火焼鳥 縁（ENISHI）京都・祇園',
  'owner@example.com',
  'Uxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxxx',
  '["vegan", "halal", "gluten_free", "veg_nodashi"]'::jsonb,
  '["otoshi", "one_drink", "cash_only", "two_hours"]'::jsonb,
  '["17:30", "18:00", "18:30", "19:00", "19:30", "20:00", "20:30", "21:00"]'::jsonb
) on conflict (slug) do nothing;


-- 3. Service leads table (LINE Official Account setup + AnshinYoyaku orders)
create table if not exists public.service_leads (
  id uuid primary key default gen_random_uuid(),
  plan_code text not null,
  shop_name text not null,
  industry text not null,
  contact_email text not null,
  sns_or_line text,
  hours_and_map text,
  menu_buttons jsonb not null default '[]'::jsonb,
  theme_preference text,
  notes text,
  created_at timestamptz not null default now()
);
