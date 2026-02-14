import { RiskFactor, ScrapeResult, RiskLevel } from "../domain/types";

export class ScoringEngine {
  private static readonly MAX_SCORE = 100;

  /**
   * Main entry point to analyze a deal
   */
  public static evaluate(data: ScrapeResult): { score: number; risks: RiskFactor[]; verdict: 'safe' | 'caution' | 'avoid' } {
    let score = this.MAX_SCORE;
    const risks: RiskFactor[] = [];

    // 1. Analyze Discount Realism
    const discountCheck = this.checkDiscount(data.price, data.mrp);
    if (discountCheck) {
      score -= discountCheck.scoreDeduction;
      risks.push(discountCheck);
    }

    // 2. Analyze MRP Inflation
    const inflationCheck = this.checkMRPInflation(data.price, data.mrp);
    if (inflationCheck) {
      score -= inflationCheck.scoreDeduction;
      risks.push(inflationCheck);
    }

    // 3. Analyze Seller Credibility
    const sellerChecks = this.checkSeller(data.sellerRating, data.sellerRatingCount);
    sellerChecks.forEach(risk => {
      score -= risk.scoreDeduction;
      risks.push(risk);
    });

    // 4. Analyze Urgency Tactics
    const urgencyCheck = this.checkUrgency(data.urgencyText || []);
    if (urgencyCheck) {
      score -= urgencyCheck.scoreDeduction;
      risks.push(urgencyCheck);
    }

    // Clamp score to 0-100
    score = Math.max(0, Math.min(100, score));

    return {
      score,
      risks,
      verdict: this.getVerdict(score)
    };
  }

  // --- INTERNAL DETECTORS ---

  private static checkDiscount(price: number, mrp: number): RiskFactor | null {
    if (mrp <= price) return null; // No discount or invalid MRP
    
    const discount = ((mrp - price) / mrp) * 100;

    if (discount > 80) {
      return {
        id: 'extreme_discount',
        description: `Suspiciously high discount of ${discount.toFixed(0)}%. Often used to bait users.`,
        severity: 'high',
        scoreDeduction: 20
      };
    }
    
    if (discount > 60) {
      return {
        id: 'high_discount',
        description: `Discount of ${discount.toFixed(0)}% is statistically unlikely for genuine stock.`,
        severity: 'medium',
        scoreDeduction: 10
      };
    }

    return null;
  }

  private static checkMRPInflation(price: number, mrp: number): RiskFactor | null {
    if (mrp > price * 4) {
      return {
        id: 'inflated_mrp',
        description: 'List Price (MRP) appears artificially inflated to exaggerate savings.',
        severity: 'high',
        scoreDeduction: 25
      };
    }
    return null;
  }

  private static checkSeller(rating?: number, count?: number): RiskFactor[] {
    const risks: RiskFactor[] = [];

    if (rating !== undefined) {
      if (rating < 3.5) {
        risks.push({
          id: 'low_rated_seller',
          description: `Seller rating is low (${rating}/5). High risk of poor service or fake items.`,
          severity: 'high',
          scoreDeduction: 15
        });
      } else if (rating < 4.0) {
        risks.push({
          id: 'mediocre_seller',
          description: `Seller rating is average (${rating}/5).`,
          severity: 'medium',
          scoreDeduction: 5
        });
      }
    }

    if (count !== undefined && count < 20) {
      risks.push({
        id: 'new_seller',
        description: 'Seller has very few ratings. Could be a new account used for scams.',
        severity: 'medium',
        scoreDeduction: 15
      });
    }

    return risks;
  }

  private static checkUrgency(texts: string[]): RiskFactor | null {
    const panicKeywords = ['hurry', 'only', 'left', 'ending', 'expires'];
    const hasPanic = texts.some(t => panicKeywords.some(k => t.toLowerCase().includes(k)));

    if (hasPanic) {
      return {
        id: 'pressure_tactics',
        description: 'Page uses urgency language ("Hurry", "Only X left") to pressure you.',
        severity: 'low',
        scoreDeduction: 5
      };
    }
    return null;
  }

  private static getVerdict(score: number): 'safe' | 'caution' | 'avoid' {
    if (score >= 80) return 'safe';
    if (score >= 50) return 'caution';
    return 'avoid';
  }
}
