-- ============================================
-- TheGetNow - Supabase Database Schema
-- Run this in your Supabase SQL Editor
-- ============================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- ============================================
-- PAGES TABLE
-- ============================================
create table if not exists pages (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text not null unique,
  category text,
  layout_type text default 'grid' check (layout_type in ('story', 'grid', 'split', 'dark-ai', 'case-study', 'minimal')),
  content_json jsonb not null default '{}',
  meta_title text,
  meta_description text,
  created_at timestamptz default now() not null,
  updated_at timestamptz default now() not null
);

-- Index for fast slug lookups
create index if not exists idx_pages_slug on pages(slug);
create index if not exists idx_pages_category on pages(category);

-- Updated_at trigger
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = now();
  return new;
end;
$$ language plpgsql;

create trigger pages_updated_at before update on pages
  for each row execute procedure update_updated_at_column();

-- ============================================
-- BLOGS TABLE
-- ============================================
create table if not exists blogs (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text not null unique,
  content_json jsonb default '{}',
  excerpt text,
  category text,
  featured_image text,
  author text default 'TheGetNow Team',
  published boolean default true,
  created_at timestamptz default now() not null
);

create index if not exists idx_blogs_slug on blogs(slug);
create index if not exists idx_blogs_category on blogs(category);

-- ============================================
-- CONTACTS TABLE
-- ============================================
create table if not exists contacts (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  phone text,
  message text not null,
  status text default 'new' check (status in ('new', 'read', 'replied', 'archived')),
  created_at timestamptz default now() not null
);

create index if not exists idx_contacts_email on contacts(email);
create index if not exists idx_contacts_created_at on contacts(created_at desc);

-- ============================================
-- ROW LEVEL SECURITY (RLS)
-- ============================================

-- Pages: public read, admin write
alter table pages enable row level security;

create policy "Pages are publicly readable"
  on pages for select
  to anon, authenticated
  using (true);

create policy "Only authenticated users can insert pages"
  on pages for insert
  to authenticated
  with check (true);

create policy "Only authenticated users can update pages"
  on pages for update
  to authenticated
  using (true);

create policy "Only authenticated users can delete pages"
  on pages for delete
  to authenticated
  using (true);

-- Blogs: public read, admin write
alter table blogs enable row level security;

create policy "Blogs are publicly readable"
  on blogs for select
  to anon, authenticated
  using (published = true);

create policy "Authenticated users can manage blogs"
  on blogs for all
  to authenticated
  using (true)
  with check (true);

-- Contacts: write-only for anon, full access for authenticated
alter table contacts enable row level security;

create policy "Anyone can submit a contact"
  on contacts for insert
  to anon, authenticated
  with check (true);

create policy "Authenticated users can read contacts"
  on contacts for select
  to authenticated
  using (true);

create policy "Authenticated users can update contact status"
  on contacts for update
  to authenticated
  using (true);

-- ============================================
-- SERVICE ROLE POLICY (for admin operations)
-- ============================================
-- The service role key bypasses RLS by default.
-- No additional policies needed for service role.

-- ============================================
-- SAMPLE DATA (optional - for testing)
-- ============================================
-- insert into pages (title, slug, category, layout_type, content_json, meta_title, meta_description) values (
--   'Pay Per Call Marketing', 'pay-per-call', 'Digital Advertisement', 'story',
--   '{"meta":{"title":"Pay Per Call Marketing Services | TheGetNow","description":"Drive high-intent phone leads with our pay-per-call campaigns."},"layoutType":"story","sections":[]}',
--   'Pay Per Call Marketing Services | TheGetNow',
--   'Drive high-intent phone leads with our pay-per-call campaigns.'
-- );
