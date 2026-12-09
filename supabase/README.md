# Supabase — HairTrend Ops (Day 2)

- `schema.sql` — 5 tabel PostgreSQL (`branches`, `profiles`, `hair_trends`,
  `creator_contents`, `branch_demand_logs`) + PK/FK, seed data, dan RLS
  diaktifkan. Jalankan file ini dulu di SQL Editor Supabase.
- `analytics_views.sql` — 5 view analitik (`v_branch_demand_summary`,
  `v_branch_totals`, `v_trend_adoption`, `v_ai_accuracy_summary`,
  `v_trend_region_comparison`) memakai INNER JOIN + GROUP BY.
  Jalankan setelah `schema.sql`.

Policy RLS menyusul di Day 3 (`feat/auth-rbac`). Seed `profiles` juga
baru di Day 3, setelah 2 akun demo dibuat di Supabase Auth.
