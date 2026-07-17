-- ================================
-- EXTENSIONS
-- ================================
create extension if not exists "pgcrypto" with schema extensions;

-- ================================
-- TABLE: projects
-- ================================
create table public.projects (
  id uuid primary key default gen_random_uuid(),
  title text not null,
  description text not null,
  tech_stack text[] not null default '{}',
  link_demo text,
  link_github text,
  image_url text,
  created_at timestamptz not null default now(),
  updated_at timestamptz not null default now()
);

-- ================================
-- TABLE: contact_messages
-- ================================
create table public.contact_messages (
  id uuid primary key default gen_random_uuid(),
  name text not null,
  email text not null,
  message text not null,
  is_read boolean not null default false,
  created_at timestamptz not null default now()
);

-- ================================
-- TRIGGER: auto update updated_at
-- ================================
create or replace function public.set_updated_at()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger trg_projects_updated_at
before update on public.projects
for each row execute function public.set_updated_at();

-- ================================
-- ROW LEVEL SECURITY
-- ================================
alter table public.projects enable row level security;
alter table public.contact_messages enable row level security;

-- Public: SELECT project (semua orang boleh lihat project)
create policy "public_select_projects"
on public.projects
for select
to anon, authenticated
using (true);

-- Authenticated (admin): INSERT/UPDATE/DELETE project
create policy "admin_insert_projects"
on public.projects
for insert
to authenticated
with check (true);

create policy "admin_update_projects"
on public.projects
for update
to authenticated
using (true)
with check (true);

create policy "admin_delete_projects"
on public.projects
for delete
to authenticated
using (true);

-- Public: INSERT contact message (siapa saja boleh kirim pesan)
create policy "public_insert_contact_messages"
on public.contact_messages
for insert
to anon, authenticated
with check (true);

-- Authenticated (admin): SELECT contact messages
create policy "admin_select_contact_messages"
on public.contact_messages
for select
to authenticated
using (true);

-- Authenticated (admin): UPDATE (mark as read)
create policy "admin_update_contact_messages"
on public.contact_messages
for update
to authenticated
using (true)
with check (true);