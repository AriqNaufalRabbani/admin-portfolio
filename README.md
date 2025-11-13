# Certificate & Projects CRUD (Next.js + TypeScript + Tailwind + DaisyUI + Supabase)

## Setup
1. Copy `.env.local.example` to `.env.local` and fill your Supabase credentials.
2. `npm install`
3. `npm run dev`

## Supabase setup
- Create tables `certificates` and `projects`.

Suggested SQL for `certificates`:
```sql
create table certificates (
  id uuid default gen_random_uuid() primary key,
  title text,
  desc text,
  year int,
  tag text,
  image text
);
```

Suggested SQL for `projects`:
```sql
create table projects (
  id uuid default gen_random_uuid() primary key,
  title text,
  desc text,
  tags jsonb,
  github_url text,
  images jsonb
);
```

- Create two buckets: `certificates` and `projects` (public) for image uploads.
