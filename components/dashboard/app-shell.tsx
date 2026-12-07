"use client";

import { useState } from "react";
import Link from "next/link";
import {
  CheckSquare,
  LayoutDashboard,
  LogOut,
  Menu,
  Scissors,
  Sparkles,
  Store,
  X,
} from "lucide-react";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import type { UserRole } from "@/types/hairtrend";

interface AppShellProps {
  role: UserRole;
  children: React.ReactNode;
}

const NAV_ITEMS = [
  {
    id: "dashboard",
    label: "Dashboard Analitik",
    href: "/dashboard",
    icon: LayoutDashboard,
    adminOnly: false,
  },
  {
    id: "analyzer",
    label: "AI Trend Analyzer",
    href: "/dashboard#analyzer",
    icon: Sparkles,
    adminOnly: true,
  },
  {
    id: "review",
    label: "AI Quality Review",
    href: "/dashboard#review",
    icon: CheckSquare,
    adminOnly: true,
  },
  {
    id: "branch",
    label: "Log Cabang",
    href: "/dashboard#branch-logs",
    icon: Store,
    adminOnly: false,
  },
] as const;

function buildNavHref(href: string, role: UserRole): string {
  const [pathname, hash] = href.split("#");
  return hash ? `${pathname}?role=${role}#${hash}` : `${pathname}?role=${role}`;
}

export function AppShell({ role, children }: AppShellProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const isAdmin = role === "admin";
  const alternateRole: UserRole = isAdmin ? "branch_manager" : "admin";

  return (
    <div className="min-h-screen bg-muted/30 text-foreground">
      <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
        <div className="mx-auto flex h-14 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex size-8 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <Scissors className="size-4" aria-hidden="true" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <span className="text-sm font-bold tracking-tight">
                  HairTrend Ops
                </span>
                <Badge variant="secondary">Static Shell</Badge>
              </div>
              <p className="hidden text-xs text-muted-foreground sm:block">
                Portal Intelijen Tren Rambut &amp; Adopsi Multi-Cabang
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Badge variant={isAdmin ? "default" : "outline"}>
              {isAdmin ? "Role: Admin HQ" : "Role: Manager Kemang"}
            </Badge>
            <Link
              href={`/dashboard?role=${alternateRole}`}
              className="hidden rounded-md border px-2.5 py-1 text-xs font-medium hover:bg-muted sm:inline-flex"
            >
              Simulasi {isAdmin ? "Manager" : "Admin"}
            </Link>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              className="md:hidden"
              aria-expanded={mobileMenuOpen}
              aria-controls="mobile-nav"
              aria-label={mobileMenuOpen ? "Tutup menu" : "Buka menu"}
              onClick={() => setMobileMenuOpen((prev) => !prev)}
            >
              {mobileMenuOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </Button>
          </div>
        </div>

        {mobileMenuOpen ? (
          <nav
            id="mobile-nav"
            aria-label="Navigasi Mobile"
            className="border-t bg-background px-4 py-3 md:hidden"
          >
            <ul className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isCurrent = item.id === "dashboard";
                return (
                  <li key={item.id}>
                    <Link
                      href={buildNavHref(item.href, role)}
                      aria-current={isCurrent ? "page" : undefined}
                      onClick={() => setMobileMenuOpen(false)}
                      className={`flex items-center justify-between rounded-lg px-3 py-2 text-sm ${
                        isCurrent
                          ? "bg-primary/10 font-semibold text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      }`}
                    >
                      <span className="flex items-center gap-2">
                        <Icon className="size-4" aria-hidden="true" />
                        <span>{item.label}</span>
                      </span>
                      {item.adminOnly && !isAdmin ? (
                        <Badge variant="outline">HQ Only</Badge>
                      ) : null}
                    </Link>
                  </li>
                );
              })}
              <li className="pt-2">
                <Link
                  href="/"
                  className="flex items-center gap-2 rounded-lg px-3 py-2 text-sm text-muted-foreground hover:bg-muted hover:text-foreground"
                >
                  <LogOut className="size-4" aria-hidden="true" />
                  <span>Keluar ke Login</span>
                </Link>
              </li>
            </ul>
          </nav>
        ) : null}
      </header>

      <div className="mx-auto flex max-w-7xl flex-col gap-6 px-4 py-6 sm:px-6 md:flex-row">
        <aside className="hidden w-60 shrink-0 md:block">
          <div className="sticky top-20 space-y-4">
            <div className="rounded-xl border bg-card p-3.5">
              <div className="text-xs font-semibold">
                {isAdmin ? "Angger (Admin HQ)" : "Raka (Manager Kemang)"}
              </div>
              <div className="mt-0.5 text-xs text-muted-foreground">
                {isAdmin
                  ? "Akses penuh 4 cabang & AI Queue"
                  : "Akses khusus Cabang Kemang"}
              </div>
            </div>

            <nav aria-label="Navigasi Utama" className="space-y-1">
              {NAV_ITEMS.map((item) => {
                const Icon = item.icon;
                const isCurrent = item.id === "dashboard";
                return (
                  <Link
                    key={item.id}
                    href={buildNavHref(item.href, role)}
                    aria-current={isCurrent ? "page" : undefined}
                    className={`flex items-center justify-between rounded-lg px-3 py-2 text-xs font-medium transition-colors ${
                      isCurrent
                        ? "bg-primary/10 font-semibold text-primary"
                        : "text-muted-foreground hover:bg-muted hover:text-foreground"
                    }`}
                  >
                    <span className="flex items-center gap-2">
                      <Icon className="size-4" aria-hidden="true" />
                      <span>{item.label}</span>
                    </span>
                    {item.adminOnly && !isAdmin ? (
                      <Badge variant="outline">403</Badge>
                    ) : null}
                  </Link>
                );
              })}
            </nav>

            <div className="border-t pt-3">
              <Link
                href="/"
                className="flex items-center gap-2 rounded-lg px-3 py-2 text-xs font-medium text-muted-foreground hover:bg-muted hover:text-foreground"
              >
                <LogOut className="size-4" aria-hidden="true" />
                <span>Kembali ke Halaman Login</span>
              </Link>
            </div>
          </div>
        </aside>

        <main className="min-w-0 flex-1 space-y-6">{children}</main>
      </div>
    </div>
  );
}
