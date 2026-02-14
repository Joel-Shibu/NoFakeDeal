import { ScoringEngine } from './ScoringEngine';
import { ScrapeResult } from '../domain/types';

describe('ScoringEngine', () => {
  const baseResult: ScrapeResult = {
    title: 'Test Product',
    price: 100,
    mrp: 120,
    currency: 'USD',
    sellerName: 'Test Seller',
    platform: 'amazon',
    imageUrl: '',
    sellerRating: 4.5,
    sellerRatingCount: 1000,
    urgencyText: []
  };

  test('should return safe verdict for good deal', () => {
    const analysis = ScoringEngine.evaluate(baseResult);
    expect(analysis.score).toBe(100);
    expect(analysis.verdict).toBe('safe');
    expect(analysis.risks).toHaveLength(0);
  });

  test('should detect extreme discount', () => {
    const result = { ...baseResult, price: 10, mrp: 100 }; // 90% discount
    const analysis = ScoringEngine.evaluate(result);
    
    expect(analysis.score).toBeLessThan(100);
    expect(analysis.risks).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'extreme_discount' })
      ])
    );
  });

  test('should detect inflated MRP', () => {
    const result = { ...baseResult, price: 100, mrp: 500 }; // 5x MRP
    const analysis = ScoringEngine.evaluate(result);

    expect(analysis.score).toBeLessThan(100);
    expect(analysis.risks).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'inflated_mrp' })
      ])
    );
  });

  test('should detect low rated seller', () => {
    const result = { ...baseResult, sellerRating: 3.0 };
    const analysis = ScoringEngine.evaluate(result);

    expect(analysis.score).toBeLessThan(100);
    expect(analysis.risks).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'low_rated_seller' })
      ])
    );
  });

  test('should detect new seller', () => {
    const result = { ...baseResult, sellerRatingCount: 5 };
    const analysis = ScoringEngine.evaluate(result);

    expect(analysis.score).toBeLessThan(100);
    expect(analysis.risks).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'new_seller' })
      ])
    );
  });

  test('should detect urgency tactics', () => {
    const result = { ...baseResult, urgencyText: ['Hurry, only 2 left!'] };
    const analysis = ScoringEngine.evaluate(result);

    expect(analysis.score).toBeLessThan(100);
    expect(analysis.risks).toEqual(
      expect.arrayContaining([
        expect.objectContaining({ id: 'pressure_tactics' })
      ])
    );
  });
});
