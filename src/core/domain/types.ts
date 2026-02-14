export type Platform = 'amazon' | 'flipkart' | 'unknown';

export interface PriceInfo {
  currentPrice: number;
  mrp: number;
  currency: string;
  discountPercentage: number; // Calculated by us, not the site
}

export interface SellerInfo {
  name: string;
  rating?: number;
  ratingCount?: number;
  isTrusted?: boolean;
}

export type RiskLevel = 'low' | 'medium' | 'high';

export interface RiskFactor {
  id: string;
  description: string;
  severity: RiskLevel;
  scoreDeduction: number;
}

export interface DealAnalysis {
  id: string; // Hashed URL
  timestamp: string;
  productTitle: string;
  platform: Platform;
  price: PriceInfo;
  seller: SellerInfo;
  
  // Intelligence Output
  confidenceScore: number; // 0-100
  verdict: 'safe' | 'caution' | 'avoid';
  riskFactors: RiskFactor[];
  
  // Metadata
  originalUrl: string;
  imageUrl?: string;
}

export interface ScrapeResult {
  title: string;
  price: number;
  mrp: number;
  currency: string;
  sellerName: string;
  sellerRating?: number;
  sellerRatingCount?: number;
  urgencyText?: string[]; // "Hurry", "Only 2 left"
  imageUrl?: string;
  platform: Platform;
}
