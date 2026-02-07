-- =====================================================
-- SUPABASE DATABASE SCHEMA FOR PORTFOLIO
-- Run this SQL in your Supabase SQL Editor
-- =====================================================

-- Enable UUID extension
create extension if not exists "uuid-ossp";

-- =====================================================
-- BLOGS TABLE
-- =====================================================
create table if not exists public.blogs (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text unique not null,
  excerpt text,
  content text not null,
  cover_image text,
  author_id text not null,
  published boolean default false,
  tags text[],
  read_time integer,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- =====================================================
-- PROJECTS TABLE
-- =====================================================
create table if not exists public.projects (
  id uuid default uuid_generate_v4() primary key,
  title text not null,
  slug text unique not null,
  description text not null,
  long_description text,
  cover_image text,
  images text[],
  technologies text[],
  live_url text,
  github_url text,
  featured boolean default false,
  category text,
  completed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null,
  updated_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- =====================================================
-- CLIENTS TABLE
-- =====================================================
create table if not exists public.clients (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  company text,
  project_title text not null,
  description text,
  testimonial text,
  rating integer check (rating >= 1 and rating <= 5),
  avatar text,
  completed_at timestamp with time zone,
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- =====================================================
-- CONTACT MESSAGES TABLE
-- =====================================================
create table if not exists public.contact_messages (
  id uuid default uuid_generate_v4() primary key,
  name text not null,
  email text not null,
  subject text,
  message text not null,
  status text default 'unread',
  created_at timestamp with time zone default timezone('utc'::text, now()) not null
);

-- =====================================================
-- ROW LEVEL SECURITY (RLS)
-- =====================================================
alter table public.blogs enable row level security;
alter table public.projects enable row level security;
alter table public.clients enable row level security;
alter table public.contact_messages enable row level security;

-- =====================================================
-- POLICIES - BLOGS
-- =====================================================

-- Public can read published blogs
create policy "Published blogs are viewable by everyone"
  on public.blogs for select
  using (published = true);

-- Authenticated users can manage their blogs
create policy "Users can manage their own blogs"
  on public.blogs for all
  using (auth.uid()::text = author_id);

-- =====================================================
-- POLICIES - PROJECTS
-- =====================================================

-- Public can read all projects
create policy "Projects are viewable by everyone"
  on public.projects for select
  using (true);

-- Authenticated users can manage projects
create policy "Authenticated users can manage projects"
  on public.projects for all
  using (auth.jwt() is not null);

-- =====================================================
-- POLICIES - CLIENTS
-- =====================================================

-- Public can read all clients
create policy "Clients are viewable by everyone"
  on public.clients for select
  using (true);

-- Authenticated users can manage clients
create policy "Authenticated users can manage clients"
  on public.clients for all
  using (auth.jwt() is not null);

-- =====================================================
-- POLICIES - CONTACT MESSAGES
-- =====================================================

-- Anyone can submit contact messages
create policy "Anyone can submit contact messages"
  on public.contact_messages for insert
  with check (true);

-- Authenticated users can read contact messages
create policy "Authenticated users can read contact messages"
  on public.contact_messages for select
  using (auth.jwt() is not null);

-- =====================================================
-- INDEXES FOR PERFORMANCE
-- =====================================================

-- Blogs indexes
create index blogs_slug_idx on public.blogs(slug);
create index blogs_published_idx on public.blogs(published);
create index blogs_created_at_idx on public.blogs(created_at desc);
create index blogs_tags_idx on public.blogs using gin(tags);

-- Projects indexes
create index projects_slug_idx on public.projects(slug);
create index projects_featured_idx on public.projects(featured);
create index projects_created_at_idx on public.projects(created_at desc);
create index projects_technologies_idx on public.projects using gin(technologies);

-- Contact messages indexes
create index contact_messages_status_idx on public.contact_messages(status);
create index contact_messages_created_at_idx on public.contact_messages(created_at desc);

-- =====================================================
-- STORAGE BUCKETS
-- =====================================================

-- Create storage buckets for images
insert into storage.buckets (id, name, public)
values 
  ('blog-images', 'blog-images', true),
  ('project-images', 'project-images', true),
  ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- =====================================================
-- STORAGE POLICIES
-- =====================================================

-- Public images are accessible
create policy "Public images are accessible"
  on storage.objects for select
  using ( bucket_id in ('blog-images', 'project-images', 'avatars') );

-- Authenticated users can upload images
create policy "Authenticated users can upload images"
  on storage.objects for insert
  with check ( 
    bucket_id in ('blog-images', 'project-images', 'avatars')
    and auth.role() = 'authenticated' 
  );

-- Authenticated users can update their images
create policy "Authenticated users can update images"
  on storage.objects for update
  using ( 
    bucket_id in ('blog-images', 'project-images', 'avatars')
    and auth.role() = 'authenticated' 
  );

-- Authenticated users can delete images
create policy "Authenticated users can delete images"
  on storage.objects for delete
  using ( 
    bucket_id in ('blog-images', 'project-images', 'avatars')
    and auth.role() = 'authenticated' 
  );

-- =====================================================
-- FUNCTIONS (OPTIONAL - FOR ADVANCED FEATURES)
-- =====================================================

-- Function to update updated_at timestamp
create or replace function update_updated_at_column()
returns trigger as $$
begin
  new.updated_at = timezone('utc'::text, now());
  return new;
end;
$$ language plpgsql;

-- Triggers to auto-update updated_at
create trigger update_blogs_updated_at
  before update on public.blogs
  for each row
  execute function update_updated_at_column();

create trigger update_projects_updated_at
  before update on public.projects
  for each row
  execute function update_updated_at_column();

-- =====================================================
-- SEED DATA (OPTIONAL)
-- =====================================================

-- You can add sample data here for testing
-- Example:
-- insert into public.projects (title, slug, description, technologies, featured, category)
-- values (
--   'Sample Project',
--   'sample-project',
--   'This is a sample project',
--   ARRAY['Next.js', 'TypeScript', 'Tailwind CSS'],
--   true,
--   'Web Development'
-- );
