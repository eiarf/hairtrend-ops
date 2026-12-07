import { CheckCircle2, Clock, Globe2, Scissors, TrendingUp } from "lucide-react";

import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCaption,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import {
  formatRupiah,
  getBranchName,
  getTrendName,
  MOCK_BRANCH_LOGS,
  MOCK_PENDING_REVIEWS,
  MOCK_TRENDS,
} from "@/lib/mock-data";
import type { UserRole } from "@/types/hairtrend";

interface StaticDashboardProps {
  role: UserRole;
}

export function StaticDashboard({ role }: StaticDashboardProps) {
  const isBranchManager = role === "branch_manager";

  const visibleLogs = isBranchManager
    ? MOCK_BRANCH_LOGS.filter((log) => log.branchId === "branch-kemang")
    : MOCK_BRANCH_LOGS;

  const totalRequests = visibleLogs.reduce(
    (sum, item) => sum + item.requestCount,
    0
  );
  const totalRevenue = visibleLogs.reduce(
    (sum, item) => sum + item.estimatedRevenue,
    0
  );

  return (
    <div className="space-y-6">
      <section aria-labelledby="dashboard-title">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h1 id="dashboard-title" className="text-xl font-bold tracking-tight">
              Dashboard Analitik HairTrend Ops
            </h1>
            <p className="text-sm text-muted-foreground">
              {isBranchManager
                ? "Tampilan simulasi Manager Cabang Kemang (data terfilter per cabang)."
                : "Tampilan simulasi Admin HQ (ringkasan tren Global vs Indonesia dan seluruh cabang)."}
            </p>
          </div>
          <Badge variant="secondary">Data Dummy Statis • Hari 1</Badge>
        </div>
      </section>

      {/* KPI GRID */}
      <section
        aria-label="Ringkasan KPI"
        className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4"
      >
        <Card>
          <CardHeader className="pb-1">
            <CardDescription className="flex items-center justify-between">
              <span>Katalog Tren Resmi</span>
              <Scissors className="size-4 text-muted-foreground" aria-hidden="true" />
            </CardDescription>
            <CardTitle className="text-2xl font-bold tabular-nums">
              {MOCK_TRENDS.length} Gaya
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Sudah lolos kurasi &amp; siap pakai capster
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardDescription className="flex items-center justify-between">
              <span>Antrean AI Review</span>
              <Clock className="size-4 text-muted-foreground" aria-hidden="true" />
            </CardDescription>
            <CardTitle className="text-2xl font-bold tabular-nums">
              {MOCK_PENDING_REVIEWS.length} Konten
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Menunggu verifikasi Admin HQ
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardDescription className="flex items-center justify-between">
              <span>Total Permintaan</span>
              <TrendingUp className="size-4 text-muted-foreground" aria-hidden="true" />
            </CardDescription>
            <CardTitle className="text-2xl font-bold tabular-nums">
              {totalRequests} Request
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              Est. omzet: {formatRupiah(totalRevenue)}
            </p>
          </CardContent>
        </Card>

        <Card>
          <CardHeader className="pb-1">
            <CardDescription className="flex items-center justify-between">
              <span>Akurasi Ekstraksi AI</span>
              <CheckCircle2 className="size-4 text-muted-foreground" aria-hidden="true" />
            </CardDescription>
            <CardTitle className="text-2xl font-bold tabular-nums">
              89.4%
            </CardTitle>
          </CardHeader>
          <CardContent>
            <p className="text-xs text-muted-foreground">
              42 dari 47 review tanpa koreksi
            </p>
          </CardContent>
        </Card>
      </section>

      {/* TREN INDONESIA VS GLOBAL + PREVIEW AI QUALITY REVIEW */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-2">
        <Card id="analyzer">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base font-semibold">
                Perbandingan Tren Indonesia vs Global
              </CardTitle>
              <Globe2 className="size-4 text-muted-foreground" aria-hidden="true" />
            </div>
            <CardDescription>
              Gaya rambut yang sudah disetujui masuk katalog resmi barbershop.
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-4">
            {MOCK_TRENDS.map((trend) => (
              <div key={trend.id} className="space-y-1.5">
                <div className="flex flex-wrap items-center justify-between gap-2 text-xs">
                  <span className="font-semibold">{trend.styleName}</span>
                  <div className="flex items-center gap-1.5">
                    <Badge variant="outline">{trend.difficulty}</Badge>
                    <Badge variant="secondary">{trend.durationMin} mnt</Badge>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-2 text-xs text-muted-foreground">
                  <div>
                    <div className="mb-1 flex justify-between">
                      <span>Indonesia</span>
                      <span className="font-mono font-medium text-foreground">
                        {trend.indonesiaScore}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-primary"
                        style={{ width: `${trend.indonesiaScore}%` }}
                      />
                    </div>
                  </div>
                  <div>
                    <div className="mb-1 flex justify-between">
                      <span>Global</span>
                      <span className="font-mono font-medium text-foreground">
                        {trend.globalScore}
                      </span>
                    </div>
                    <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                      <div
                        className="h-full rounded-full bg-chart-2"
                        style={{ width: `${trend.globalScore}%` }}
                      />
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </CardContent>
        </Card>

        <Card id="review">
          <CardHeader>
            <div className="flex items-center justify-between gap-2">
              <CardTitle className="text-base font-semibold">
                Antrean AI Quality Review
              </CardTitle>
              <Badge variant="outline">Human-in-the-Loop</Badge>
            </div>
            <CardDescription>
              {isBranchManager
                ? "Fitur khusus Admin HQ (pada tahap RBAC, Manager cabang akan menerima 403 Forbidden)."
                : "Admin memverifikasi output Gemini AI sebelum gaya masuk katalog resmi."}
            </CardDescription>
          </CardHeader>
          <CardContent className="space-y-3">
            {MOCK_PENDING_REVIEWS.map((item) => (
              <div
                key={item.id}
                className="space-y-2 rounded-lg border bg-muted/30 p-3 text-xs"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex items-center gap-1.5">
                    <Badge variant="secondary">{item.platform}</Badge>
                    <span className="font-semibold">{item.creatorName}</span>
                  </div>
                  <Badge
                    variant={
                      item.aiSummary.confidence < 0.75
                        ? "destructive"
                        : "default"
                    }
                  >
                    Confidence {Math.round(item.aiSummary.confidence * 100)}%
                  </Badge>
                </div>
                <p className="text-muted-foreground">&ldquo;{item.rawCaption}&rdquo;</p>
                <div className="rounded-md border bg-background p-2">
                  <div className="font-semibold">
                    Ekstraksi AI: {item.aiSummary.styleName}
                  </div>
                  <div className="mt-0.5 text-muted-foreground">
                    {item.aiSummary.businessRecommendation}
                  </div>
                </div>
                {item.reviewNote ? (
                  <p className="text-destructive">Catatan: {item.reviewNote}</p>
                ) : null}
              </div>
            ))}
          </CardContent>
        </Card>
      </div>

      {/* TABEL LOG CABANG */}
      <Card id="branch-logs">
        <CardHeader>
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div>
              <CardTitle id="branch-logs-heading" className="text-base font-semibold">
                Log Permintaan Gaya Rambut per Cabang
              </CardTitle>
              <CardDescription>
                Simulasi hasil JOIN antara tabel cabang, katalog tren, dan log
                permintaan capster.
              </CardDescription>
            </div>
            <Badge variant="outline">
              {isBranchManager ? "Filter: Cabang Kemang" : "Semua Cabang"}
            </Badge>
          </div>
        </CardHeader>
        <CardContent>
          <div
            tabIndex={0}
            role="region"
            aria-labelledby="branch-logs-heading"
            className="focus-visible:outline-2 focus-visible:outline-ring"
          >
            <Table>
              <TableCaption>
                Data statis placeholder sebelum dihubungkan ke Supabase
                PostgreSQL.
              </TableCaption>
              <TableHeader>
                <TableRow>
                  <TableHead scope="col">Cabang</TableHead>
                  <TableHead scope="col">Gaya Rambut</TableHead>
                  <TableHead scope="col">Capster</TableHead>
                  <TableHead scope="col" className="text-right">
                    Jumlah Request
                  </TableHead>
                  <TableHead scope="col" className="text-right">
                    Estimasi Omzet
                  </TableHead>
                  <TableHead scope="col" className="text-right">
                    Tanggal
                  </TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {visibleLogs.map((log) => (
                  <TableRow key={log.id}>
                    <TableCell className="font-medium">
                      {getBranchName(log.branchId)}
                    </TableCell>
                    <TableCell>{getTrendName(log.trendId)}</TableCell>
                    <TableCell className="text-muted-foreground">
                      {log.capsterName}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {log.requestCount}
                    </TableCell>
                    <TableCell className="text-right font-mono tabular-nums">
                      {formatRupiah(log.estimatedRevenue)}
                    </TableCell>
                    <TableCell className="text-right text-muted-foreground">
                      {log.loggedAt}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
