import type {
  Branch,
  BranchDemandLog,
  CreatorContent,
  HairTrend,
  Profile,
} from "@/types/hairtrend";

export const MOCK_DEMO_ACCOUNTS: Profile[] = [
  {
    id: "user-admin-hq",
    fullName: "Angger (Admin HQ)",
    email: "admin@hairtrend.id",
    role: "admin",
    branchId: null,
  },
  {
    id: "user-mgr-kemang",
    fullName: "Raka (Manager Kemang)",
    email: "kemang@hairtrend.id",
    role: "branch_manager",
    branchId: "branch-kemang",
  },
];

export const MOCK_BRANCHES: Branch[] = [
  {
    id: "branch-kemang",
    name: "Cabang Kemang",
    city: "Jakarta Selatan",
    capstersCount: 8,
  },
  {
    id: "branch-senopati",
    name: "Cabang Senopati",
    city: "Jakarta Selatan",
    capstersCount: 10,
  },
  {
    id: "branch-riau",
    name: "Cabang Riau",
    city: "Bandung",
    capstersCount: 6,
  },
  {
    id: "branch-darmo",
    name: "Cabang Darmo",
    city: "Surabaya",
    capstersCount: 7,
  },
];

export const MOCK_TRENDS: HairTrend[] = [
  {
    id: "trend-1",
    styleName: "Burst Fade Textured Crop",
    region: "Indonesia",
    difficulty: "Menengah",
    durationMin: 45,
    hairType: "Lurus / Bergelombang",
    indonesiaScore: 94,
    globalScore: 86,
    status: "approved",
  },
  {
    id: "trend-2",
    styleName: "Two-Block Modern Mullet",
    region: "Indonesia",
    difficulty: "Sulit",
    durationMin: 50,
    hairType: "Tebal / Lurus",
    indonesiaScore: 89,
    globalScore: 78,
    status: "approved",
  },
  {
    id: "trend-3",
    styleName: "Low Taper Fluffy Fringe",
    region: "Global",
    difficulty: "Menengah",
    durationMin: 40,
    hairType: "Bergelombang / Ikal",
    indonesiaScore: 81,
    globalScore: 95,
    status: "approved",
  },
  {
    id: "trend-4",
    styleName: "French Crop Skin Fade",
    region: "Indonesia",
    difficulty: "Mudah",
    durationMin: 35,
    hairType: "Semua Tipe",
    indonesiaScore: 85,
    globalScore: 72,
    status: "approved",
  },
];

export const MOCK_PENDING_REVIEWS: CreatorContent[] = [
  {
    id: "content-1",
    trendId: null,
    platform: "YouTube Shorts",
    creatorName: "@hairobsessed_id",
    region: "Indonesia",
    url: "https://youtube.com/shorts/burst-fade-indo-2026",
    rawCaption:
      "Potongan paling banyak diminta anak kuliahan Jaksel bulan ini! Sampingnya melengkung clean ikut bentuk telinga, atasnya tetap bertekstur natural pakai sea salt spray.",
    aiSummary: {
      styleName: "Burst Fade Textured Crop",
      difficulty: "Menengah",
      hairType: "Lurus / Bergelombang",
      durationMin: 45,
      confidence: 0.93,
      businessRecommendation:
        "Layak masuk katalog resmi & materi training capster; cocok bundling sea salt spray.",
    },
    reviewStatus: "pending",
    aiAccuracyScore: null,
    reviewNote: "",
  },
  {
    id: "content-2",
    trendId: null,
    platform: "TikTok",
    creatorName: "@barbercraft_uk",
    region: "Global",
    url: "https://tiktok.com/@barbercraft_uk/video/7482910",
    rawCaption:
      "Clean low taper on the sideburns & nape, keeping heavy messy volume on top. No harsh disconnect.",
    aiSummary: {
      styleName: "High Skin Fade",
      difficulty: "Mudah",
      hairType: "Ikal",
      durationMin: 30,
      confidence: 0.64,
      businessRecommendation:
        "Gaya potongan pendek samping tipis tinggi untuk tampilan rapi.",
    },
    reviewStatus: "pending",
    aiAccuracyScore: 2,
    reviewNote: "Indikasi salah deteksi: caption menyebut low taper, bukan high skin fade.",
  },
];

export const MOCK_BRANCH_LOGS: BranchDemandLog[] = [
  {
    id: "log-1",
    branchId: "branch-kemang",
    trendId: "trend-1",
    capsterName: "Raka",
    requestCount: 48,
    estimatedRevenue: 4560000,
    loggedAt: "2026-12-07",
  },
  {
    id: "log-2",
    branchId: "branch-senopati",
    trendId: "trend-1",
    capsterName: "Bima",
    requestCount: 62,
    estimatedRevenue: 6510000,
    loggedAt: "2026-12-07",
  },
  {
    id: "log-3",
    branchId: "branch-kemang",
    trendId: "trend-3",
    capsterName: "Dimas",
    requestCount: 31,
    estimatedRevenue: 2945000,
    loggedAt: "2026-12-07",
  },
  {
    id: "log-4",
    branchId: "branch-riau",
    trendId: "trend-4",
    capsterName: "Aldi",
    requestCount: 54,
    estimatedRevenue: 4050000,
    loggedAt: "2026-12-06",
  },
  {
    id: "log-5",
    branchId: "branch-darmo",
    trendId: "trend-2",
    capsterName: "Yusuf",
    requestCount: 37,
    estimatedRevenue: 3145000,
    loggedAt: "2026-12-06",
  },
];

export function formatRupiah(amount: number): string {
  return new Intl.NumberFormat("id-ID", {
    style: "currency",
    currency: "IDR",
    maximumFractionDigits: 0,
  }).format(amount);
}

export function getBranchName(branchId: string): string {
  return (
    MOCK_BRANCHES.find((branch) => branch.id === branchId)?.name ?? branchId
  );
}

export function getTrendName(trendId: string): string {
  return (
    MOCK_TRENDS.find((trend) => trend.id === trendId)?.styleName ?? trendId
  );
}
