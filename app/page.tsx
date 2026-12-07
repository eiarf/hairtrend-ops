import Link from "next/link";
import { ArrowRight, CheckCircle2, ShieldCheck, Sparkles } from "lucide-react";

import { LoginForm } from "@/components/auth/login-form";
import { Badge } from "@/components/ui/badge";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-muted/30">
      <header className="border-b bg-background">
        <div className="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="text-sm font-bold tracking-tight">
              HairTrend Ops
            </span>
            <Badge variant="secondary">MVP v0.1</Badge>
          </div>
          <Link
            href="/dashboard"
            className="inline-flex items-center gap-1.5 text-xs font-medium text-primary hover:underline"
          >
            <span>Lihat Dashboard Statis</span>
            <ArrowRight className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </header>

      <main className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-10 px-4 py-12 sm:px-6 lg:grid-cols-2 lg:py-20">
        <section className="space-y-6">
          <Badge variant="outline">
            Multi-Branch Barbershop Trend Intelligence
          </Badge>
          <div className="space-y-3">
            <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
              Ubah Tren Rambut Viral Jadi Standar Layanan Cabang
            </h1>
            <p className="text-base leading-relaxed text-muted-foreground">
              Portal internal untuk merangkum tren gaya rambut kreator global
              &amp; Indonesia dengan AI, memverifikasi akurasinya lewat antrean
              review manusia, lalu melacak permintaan pelanggan di tiap cabang.
            </p>
          </div>

          <ul className="space-y-2.5 text-sm text-muted-foreground">
            <li className="flex items-start gap-2.5">
              <Sparkles
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>
                <strong className="text-foreground">AI Trend Analyzer:</strong>{" "}
                Ekstraksi gaya rambut, kesulitan capster, dan estimasi durasi.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <CheckCircle2
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>
                <strong className="text-foreground">AI Quality Review:</strong>{" "}
                Human-in-the-loop review sebelum masuk katalog resmi.
              </span>
            </li>
            <li className="flex items-start gap-2.5">
              <ShieldCheck
                className="mt-0.5 size-4 shrink-0 text-primary"
                aria-hidden="true"
              />
              <span>
                <strong className="text-foreground">Isolasi Cabang RLS:</strong>{" "}
                Hak akses terpisah antara Admin HQ dan Manager Cabang.
              </span>
            </li>
          </ul>
        </section>

        <section className="flex justify-center lg:justify-end">
          <LoginForm />
        </section>
      </main>
    </div>
  );
}
