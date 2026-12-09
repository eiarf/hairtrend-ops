-- HairTrend Ops — Day 2: Analytics Views (Supabase / PostgreSQL)
-- ============================================================
-- Cara pakai: jalankan SETELAH supabase/schema.sql, di Supabase
-- Dashboard > SQL Editor. Semua view di bawah memakai
-- INNER JOIN + GROUP BY — pola yang sama dipakai dashboard Day 6.
--
-- Verifikasi cepat setelah Run (di SQL Editor yang sama):
--   select * from public.v_branch_demand_summary;
--   select * from public.v_trend_adoption;
--   select * from public.v_ai_accuracy_summary;
--   select * from public.v_trend_region_comparison;

-- ============================================================
-- 1. v_branch_demand_summary — permintaan per cabang PER tren
--    INNER JOIN: hanya log yang cabangnya & trennya ketemu yang
--    tampil. Kalau ada branch_id/trend_id yatim, barisnya hilang
--    dari view ini — itu sinyal ada data rusak, bukan bug view.
-- ============================================================
create or replace view public.v_branch_demand_summary as
select
  b.id as branch_id,
  b.name as branch_name,
  b.city,
  ht.id as trend_id,
  ht.style_name,
  ht.region,
  sum(bdl.request_count) as total_requests,
  sum(bdl.estimated_revenue) as total_revenue,
  count(bdl.id) as log_count
from public.branch_demand_logs bdl
inner join public.branches b
  on b.id = bdl.branch_id
inner join public.hair_trends ht
  on ht.id = bdl.trend_id
group by b.id, b.name, b.city, ht.id, ht.style_name, ht.region
order by b.name, total_requests desc;

-- ============================================================
-- 2. v_branch_totals — total per cabang (dipakai KPI dashboard)
-- ============================================================
create or replace view public.v_branch_totals as
select
  b.id as branch_id,
  b.name as branch_name,
  b.city,
  b.capsters_count,
  coalesce(sum(bdl.request_count), 0) as total_requests,
  coalesce(sum(bdl.estimated_revenue), 0) as total_revenue
from public.branches b
left join public.branch_demand_logs bdl
  on bdl.branch_id = b.id
group by b.id, b.name, b.city, b.capsters_count
order by total_revenue desc;

-- ============================================================
-- 3. v_trend_adoption — adopsi per tren (Indonesia vs Global)
--    LEFT JOIN di sini sengaja: tren yang belum ada log-nya tetap
--    tampil dengan total 0, supaya katalog tidak "hilang" dari
--    dashboard hanya karena belum ada yang minta.
-- ============================================================
create or replace view public.v_trend_adoption as
select
  ht.id as trend_id,
  ht.style_name,
  ht.region,
  ht.difficulty,
  ht.indonesia_score,
  ht.global_score,
  ht.status,
  coalesce(sum(bdl.request_count), 0) as total_requests,
  coalesce(sum(bdl.estimated_revenue), 0) as total_revenue,
  count(bdl.id) as log_count
from public.hair_trends ht
left join public.branch_demand_logs bdl
  on bdl.trend_id = ht.id
group by
  ht.id, ht.style_name, ht.region, ht.difficulty,
  ht.indonesia_score, ht.global_score, ht.status
order by total_requests desc;

-- ============================================================
-- 4. v_ai_accuracy_summary — metrik akurasi AI per status review
--    avg(ai_accuracy_score) hanya terhitung dari konten yang
--    sudah diberi skor (NULL di-skip otomatis oleh avg()).
-- ============================================================
create or replace view public.v_ai_accuracy_summary as
select
  review_status,
  count(*) as content_count,
  round(avg(ai_accuracy_score), 2) as avg_accuracy_score,
  count(ai_accuracy_score) as scored_count
from public.creator_contents
group by review_status
order by review_status;

-- ============================================================
-- 5. v_trend_region_comparison — rata-rata skor ID vs Global
-- ============================================================
create or replace view public.v_trend_region_comparison as
select
  region,
  count(*) as trend_count,
  round(avg(indonesia_score), 1) as avg_indonesia_score,
  round(avg(global_score), 1) as avg_global_score
from public.hair_trends
group by region
order by region;
