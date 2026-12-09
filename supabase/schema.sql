-- HairTrend Ops — Day 2: Database Schema (Supabase / PostgreSQL)
-- ============================================================
-- Cara pakai: buka Supabase Dashboard > SQL Editor > New query,
-- paste isi file ini, lalu Run. Jalankan file ini DULU, baru
-- supabase/analytics_views.sql (view butuh tabelnya sudah ada).
--
-- 5 tabel: branches, profiles, hair_trends, creator_contents,
-- branch_demand_logs. Relasi lewat Foreign Key (FK), mirip
-- merge() di Pandas tapi dijaga langsung oleh database.
--
-- Catatan RLS: RLS diaktifkan di semua tabel di bawah, tapi
-- kebijakan (policy) baru dipasang di Day 3. SQL Editor di
-- Supabase jalan sebagai role postgres, jadi tidak terhalang RLS.

-- ============================================================
-- 1. branches — cabang barbershop
-- ============================================================
create table if not exists public.branches (
  id uuid primary key default gen_random_uuid(),
  name text not null unique,
  city text not null,
  capsters_count integer not null default 0 check (capsters_count >= 0),
  created_at timestamptz not null default now()
);

-- ============================================================
-- 2. profiles — profil user, 1 baris = 1 akun Supabase Auth
--    id-nya BUKAN dibuat sendiri: sama dengan id user di
--    auth.users. Jadi seed profiles TIDAK dilakukan di Day 2;
--    baris profiles baru dibuat di Day 3, setelah 2 akun demo
--    (admin@hairtrend.id & kemang@hairtrend.id) dibuat di Auth.
-- ============================================================
create table if not exists public.profiles (
  id uuid primary key references auth.users (id) on delete cascade,
  full_name text not null,
  email text not null unique,
  role text not null default 'branch_manager'
    check (role in ('admin', 'branch_manager')),
  branch_id uuid references public.branches (id) on delete set null,
  created_at timestamptz not null default now()
);

-- ============================================================
-- 3. hair_trends — katalog resmi gaya rambut (yang sudah approved)
-- ============================================================
create table if not exists public.hair_trends (
  id uuid primary key default gen_random_uuid(),
  style_name text not null unique,
  region text not null check (region in ('Indonesia', 'Global')),
  difficulty text not null check (difficulty in ('Mudah', 'Menengah', 'Sulit')),
  duration_min integer not null check (duration_min > 0),
  hair_type text not null,
  indonesia_score integer not null check (indonesia_score between 0 and 100),
  global_score integer not null check (global_score between 0 and 100),
  status text not null default 'pending'
    check (status in ('pending', 'approved', 'rejected')),
  created_at timestamptz not null default now()
);

-- ============================================================
-- 4. creator_contents — konten kreator + hasil ekstraksi AI
--    trend_id BOLEH null: konten masih 'pending' review, belum
--    tentu jadi tren resmi. ai_summary_json pakai JSONB supaya
--    struktur JSON hasil Gemini (style, difficulty, confidence,
--    rekomendasi) tersimpan utuh tapi tetap bisa di-query dan
--    divalidasi Postgres — beda dengan text biasa yang cuma string.
-- ============================================================
create table if not exists public.creator_contents (
  id uuid primary key default gen_random_uuid(),
  trend_id uuid references public.hair_trends (id) on delete set null,
  platform text not null
    check (platform in ('YouTube', 'YouTube Shorts', 'TikTok', 'Instagram Reels')),
  creator_name text not null,
  region text not null check (region in ('Indonesia', 'Global')),
  url text not null unique,
  raw_caption text not null,
  ai_summary_json jsonb not null,
  review_status text not null default 'pending'
    check (review_status in ('pending', 'approved', 'rejected')),
  ai_accuracy_score integer check (ai_accuracy_score between 1 and 5),
  review_note text not null default '',
  created_at timestamptz not null default now()
);

-- ============================================================
-- 5. branch_demand_logs — permintaan pelanggan per cabang/capster
--    branch_id & trend_id wajib ada (not null): satu log selalu
--    milik satu cabang dan satu tren. UNIQUE di bawah mencegah
--    log yang sama ter-input dua kali kalau schema.sql di-run ulang.
-- ============================================================
create table if not exists public.branch_demand_logs (
  id uuid primary key default gen_random_uuid(),
  branch_id uuid not null references public.branches (id) on delete cascade,
  trend_id uuid not null references public.hair_trends (id) on delete cascade,
  capster_name text not null,
  request_count integer not null default 0 check (request_count >= 0),
  estimated_revenue bigint not null default 0 check (estimated_revenue >= 0),
  logged_at date not null default current_date,
  created_at timestamptz not null default now(),
  unique (branch_id, trend_id, capster_name, logged_at)
);

-- Index untuk kolom yang sering di-JOIN / di-filter di dashboard
create index if not exists idx_creator_contents_trend_id
  on public.creator_contents (trend_id);
create index if not exists idx_creator_contents_review_status
  on public.creator_contents (review_status);
create index if not exists idx_branch_demand_logs_branch_id
  on public.branch_demand_logs (branch_id);
create index if not exists idx_branch_demand_logs_trend_id
  on public.branch_demand_logs (trend_id);
create index if not exists idx_profiles_branch_id
  on public.profiles (branch_id);

-- Row Level Security: diaktifkan sekarang, policy menyusul di Day 3
alter table public.branches enable row level security;
alter table public.profiles enable row level security;
alter table public.hair_trends enable row level security;
alter table public.creator_contents enable row level security;
alter table public.branch_demand_logs enable row level security;

-- ============================================================
-- Seed data — sama dengan data dummy di lib/mock-data.ts,
-- supaya dashboard Day 1 dan database Day 2 ceritanya nyambung.
-- ON CONFLICT DO NOTHING: aman di-run ulang, tidak duplikat.
-- ============================================================

-- Cabang: Kemang & Senopati (wajib kurikulum) + Riau & Darmo (mock)
insert into public.branches (name, city, capsters_count) values
  ('Cabang Kemang', 'Jakarta Selatan', 8),
  ('Cabang Senopati', 'Jakarta Selatan', 10),
  ('Cabang Riau', 'Bandung', 6),
  ('Cabang Darmo', 'Surabaya', 7)
on conflict (name) do nothing;

-- Katalog tren resmi (status approved)
insert into public.hair_trends
  (style_name, region, difficulty, duration_min, hair_type, indonesia_score, global_score, status) values
  ('Burst Fade Textured Crop', 'Indonesia', 'Menengah', 45, 'Lurus / Bergelombang', 94, 86, 'approved'),
  ('Two-Block Modern Mullet', 'Indonesia', 'Sulit', 50, 'Tebal / Lurus', 89, 78, 'approved'),
  ('Low Taper Fluffy Fringe', 'Global', 'Menengah', 40, 'Bergelombang / Ikal', 81, 95, 'approved'),
  ('French Crop Skin Fade', 'Indonesia', 'Mudah', 35, 'Semua Tipe', 85, 72, 'approved')
on conflict (style_name) do nothing;

-- Antrean review AI (trend_id null = belum diputuskan jadi tren resmi)
insert into public.creator_contents
  (platform, creator_name, region, url, raw_caption, ai_summary_json, review_status, ai_accuracy_score, review_note) values
  (
    'YouTube Shorts',
    '@hairobsessed_id',
    'Indonesia',
    'https://youtube.com/shorts/burst-fade-indo-2026',
    'Potongan paling banyak diminta anak kuliahan Jaksel bulan ini! Sampingnya melengkung clean ikut bentuk telinga, atasnya tetap bertekstur natural pakai sea salt spray.',
    '{"style_name": "Burst Fade Textured Crop", "difficulty": "Menengah", "hair_type": "Lurus / Bergelombang", "duration_min": 45, "confidence": 0.93, "business_recommendation": "Layak masuk katalog resmi & materi training capster; cocok bundling sea salt spray."}'::jsonb,
    'pending',
    null,
    ''
  ),
  (
    'TikTok',
    '@barbercraft_uk',
    'Global',
    'https://tiktok.com/@barbercraft_uk/video/7482910',
    'Clean low taper on the sideburns & nape, keeping heavy messy volume on top. No harsh disconnect.',
    '{"style_name": "High Skin Fade", "difficulty": "Mudah", "hair_type": "Ikal", "duration_min": 30, "confidence": 0.64, "business_recommendation": "Gaya potongan pendek samping tipis tinggi untuk tampilan rapi."}'::jsonb,
    'pending',
    2,
    'Indikasi salah deteksi: caption menyebut low taper, bukan high skin fade.'
  )
on conflict (url) do nothing;

-- Log permintaan cabang: branch & tren dicari lewat nama (subquery),
-- jadi tidak perlu hafal UUID yang di-generate otomatis.
insert into public.branch_demand_logs
  (branch_id, trend_id, capster_name, request_count, estimated_revenue, logged_at) values
  (
    (select id from public.branches where name = 'Cabang Kemang'),
    (select id from public.hair_trends where style_name = 'Burst Fade Textured Crop'),
    'Raka', 48, 4560000, '2026-12-07'
  ),
  (
    (select id from public.branches where name = 'Cabang Senopati'),
    (select id from public.hair_trends where style_name = 'Burst Fade Textured Crop'),
    'Bima', 62, 6510000, '2026-12-07'
  ),
  (
    (select id from public.branches where name = 'Cabang Kemang'),
    (select id from public.hair_trends where style_name = 'Low Taper Fluffy Fringe'),
    'Dimas', 31, 2945000, '2026-12-07'
  ),
  (
    (select id from public.branches where name = 'Cabang Riau'),
    (select id from public.hair_trends where style_name = 'French Crop Skin Fade'),
    'Aldi', 54, 4050000, '2026-12-06'
  ),
  (
    (select id from public.branches where name = 'Cabang Darmo'),
    (select id from public.hair_trends where style_name = 'Two-Block Modern Mullet'),
    'Yusuf', 37, 3145000, '2026-12-06'
  )
on conflict (branch_id, trend_id, capster_name, logged_at) do nothing;
