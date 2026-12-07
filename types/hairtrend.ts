export type UserRole = "admin" | "branch_manager";

export type TrendRegion = "Indonesia" | "Global";

export type TrendDifficulty = "Mudah" | "Menengah" | "Sulit";

export type ReviewStatus = "pending" | "approved" | "rejected";

export type ContentPlatform =
  | "YouTube"
  | "YouTube Shorts"
  | "TikTok"
  | "Instagram Reels";

export interface Branch {
  id: string;
  name: string;
  city: string;
  capstersCount: number;
}

export interface Profile {
  id: string;
  fullName: string;
  email: string;
  role: UserRole;
  branchId: string | null;
}

export interface HairTrend {
  id: string;
  styleName: string;
  region: TrendRegion;
  difficulty: TrendDifficulty;
  durationMin: number;
  hairType: string;
  indonesiaScore: number;
  globalScore: number;
  status: ReviewStatus;
}

export interface AiTrendSummary {
  styleName: string;
  difficulty: TrendDifficulty;
  hairType: string;
  durationMin: number;
  confidence: number;
  businessRecommendation: string;
}

export interface CreatorContent {
  id: string;
  trendId: string | null;
  platform: ContentPlatform;
  creatorName: string;
  region: TrendRegion;
  url: string;
  rawCaption: string;
  aiSummary: AiTrendSummary;
  reviewStatus: ReviewStatus;
  aiAccuracyScore: number | null;
  reviewNote: string;
}

export interface BranchDemandLog {
  id: string;
  branchId: string;
  trendId: string;
  capsterName: string;
  requestCount: number;
  estimatedRevenue: number;
  loggedAt: string;
}
