import { DealAnalysis, ScrapeResult, RiskFactor } from "@/core/domain/types";

export class AnalysisMapper {
  static toDomain(
    url: string,
    scrapeResult: ScrapeResult,
    analysisResult: { score: number; risks: RiskFactor[]; verdict: 'safe' | 'caution' | 'avoid' }
  ): DealAnalysis {
    return {
      id: Buffer.from(url).toString('base64'), // Simple hash for ID
      timestamp: new Date().toISOString(),
      productTitle: scrapeResult.title,
      platform: scrapeResult.platform,
      price: {
        currentPrice: scrapeResult.price,
        mrp: scrapeResult.mrp,
        currency: scrapeResult.currency,
        discountPercentage: this.calculateDiscount(scrapeResult.price, scrapeResult.mrp),
      },
      seller: {
        name: scrapeResult.sellerName,
        rating: scrapeResult.sellerRating,
        ratingCount: scrapeResult.sellerRatingCount,
        isTrusted: this.isSellerTrusted(scrapeResult.sellerRating, scrapeResult.sellerRatingCount),
      },
      confidenceScore: analysisResult.score,
      verdict: analysisResult.verdict,
      riskFactors: analysisResult.risks,
      originalUrl: url,
      imageUrl: scrapeResult.imageUrl,
    };
  }

  private static calculateDiscount(price: number, mrp: number): number {
    if (mrp <= price || mrp === 0) return 0;
    return Math.round(((mrp - price) / mrp) * 100);
  }

  private static isSellerTrusted(rating?: number, count?: number): boolean {
    if (!rating || !count) return false;
    return rating >= 4.0 && count >= 100;
  }
}
