-- IGOR ULYCH® portfolio — initial database schema
create extension if not exists pgcrypto;

create table if not exists public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  slug text not null unique,
  category text not null,
  summary text not null default '',
  description text not null default '',
  cover_url text,
  live_url text,
  featured boolean not null default false,
  published boolean not null default false,
  sort_order integer not null default 0,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

create table if not exists public.services (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null default '',
  icon text,
  sort_order integer not null default 0,
  active boolean not null default true,
  created_at timestamptz not null default now()
);

create table if not exists public.inquiries (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  project_type text,
  budget text,
  message text not null,
  status text not null default 'new' check (status in ('new','in_progress','done','archived')),
  created_at timestamptz not null default now()
);

alter table public.projects enable row level security;
alter table public.services enable row level security;
alter table public.inquiries enable row level security;

create policy "Published projects are public" on public.projects
  for select using (published = true);
create policy "Active services are public" on public.services
  for select using (active = true);

-- No public read policy for inquiries. Writes will be handled through a validated server route.
