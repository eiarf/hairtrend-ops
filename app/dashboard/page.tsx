import { Suspense } from "react";

import { AppShell } from "@/components/dashboard/app-shell";
import { StaticDashboard } from "@/components/dashboard/static-dashboard";
import type { UserRole } from "@/types/hairtrend";

async function DashboardContent({
  searchParams,
}: {
  searchParams: Promise<{ role?: string | string[] }>;
}) {
  const resolvedParams = await searchParams;
  const rawRole = Array.isArray(resolvedParams.role)
    ? resolvedParams.role[0]
    : resolvedParams.role;

  const role: UserRole =
    rawRole === "branch_manager" ? "branch_manager" : "admin";

  return (
    <AppShell role={role}>
      <StaticDashboard role={role} />
    </AppShell>
  );
}

export default function DashboardPage({
  searchParams,
}: {
  searchParams: Promise<{ role?: string | string[] }>;
}) {
  return (
    <Suspense
      fallback={
        <div className="flex min-h-screen items-center justify-center bg-muted/30 text-sm text-muted-foreground">
          Memuat dashboard HairTrend Ops...
        </div>
      }
    >
      <DashboardContent searchParams={searchParams} />
    </Suspense>
  );
}
