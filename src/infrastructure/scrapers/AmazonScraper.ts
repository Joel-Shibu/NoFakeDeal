import axios from 'axios';
import { load, type CheerioAPI, type Element } from 'cheerio';
import { Scraper } from './Scraper';
import { ScrapeResult } from '@/core/domain/types';

export class AmazonScraper implements Scraper {
  private readonly USER_AGENTS = [
    'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (Macintosh; Intel Mac OS X 10_15_7) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36',
    'Mozilla/5.0 (X11; Linux x86_64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36'
  ];

  canHandle(url: string): boolean {
    return url.includes('amazon') || url.includes('amzn');
  }

  async scrape(url: string): Promise<ScrapeResult> {
    try {
      const headers = {
        'User-Agent': this.getRandomUserAgent(),
        'Accept': 'text/html,application/xhtml+xml,application/xml;q=0.9,image/webp,*/*;q=0.8',
        'Accept-Language': 'en-US,en;q=0.5',
        'Referer': 'https://www.google.com/'
      };

      const response = await axios.get(url, { headers, timeout: 10000 });
      const $ = load(response.data);

      const title = this.extractTitle($);
      const { price, currency } = this.extractPrice($);
      const mrp = this.extractMRP($);
      const { name: sellerName, rating: sellerRating, count: sellerRatingCount } = this.extractSeller($);
      const urgencyText = this.extractUrgency($);

      return {
        title,
        price,
        mrp: mrp || price, // Fallback to current price if MRP missing (prevents div/0)
        currency,
        sellerName,
        sellerRating,
        sellerRatingCount,
        urgencyText,
        imageUrl: $('#landingImage').attr('src') || '',
        platform: 'amazon'
      };

    } catch (error) {
      console.error('Scraping failed:', error);
      throw new Error('Failed to fetch product data. Amazon might have blocked the request.');
    }
  }

  private getRandomUserAgent(): string {
    return this.USER_AGENTS[Math.floor(Math.random() * this.USER_AGENTS.length)];
  }

  private extractTitle($: CheerioAPI): string {
    return $('#productTitle').text().trim() || 'Unknown Product';
  }

  private extractPrice($: CheerioAPI): { price: number; currency: string } {
    // Try multiple selectors for price
    const priceText = $('.a-price .a-offscreen').first().text() || 
                      $('#price_inside_buybox').text() ||
                      $('.a-price-whole').first().text() ||
                      '0';

    return this.parsePrice(priceText);
  }

  private extractMRP($: CheerioAPI): number | null {
    const mrpText = $('.a-text-price .a-offscreen').first().text() || 
                    $('#listPrice').text();
    
    if (!mrpText) return null;
    return this.parsePrice(mrpText).price;
  }

  private extractSeller($: CheerioAPI): { name: string; rating?: number; count?: number } {
    const sellerName = $('#merchant-info a').first().text().trim() || 
                       $('#sellerProfileTriggerId').text().trim() || 
                       'Unknown Seller';
    
    // Attempt to find seller rating (often hard to get on product page, sometimes in sidebar)
    // This is a best-effort extraction
    const ratingText = $('#seller-rating-count').text(); // Hypothetical ID, usually dynamic
    
    return { name: sellerName };
  }

  private extractUrgency($: CheerioAPI): string[] {
    const texts: string[] = [];
    $('#availability span').each((_: number, el: Element) => {
      texts.push($(el).text().trim());
    });
    return texts;
  }

  private parsePrice(text: string): { price: number; currency: string } {
    const clean = text.replace(/[^0-9.,]/g, '').trim();
    const currency = text.includes('₹') ? 'INR' : 'USD'; // Simple detection
    
    // Handle "1,499.00" -> 1499.00
    let price = parseFloat(clean.replace(/,/g, ''));
    
    return { price: isNaN(price) ? 0 : price, currency };
  }
}
