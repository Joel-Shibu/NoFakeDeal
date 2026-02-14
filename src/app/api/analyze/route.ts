import { NextResponse } from 'next/server';
import { AmazonScraper } from '@/infrastructure/scrapers/AmazonScraper';
import { ScoringEngine } from '@/core/services/ScoringEngine';
import { AnalysisMapper } from './mapper';

export async function POST(request: Request) {
  try {
    const { url } = await request.json();

    if (!url) {
      return NextResponse.json({ error: 'URL is required' }, { status: 400 });
    }

    // 1. Select Scraper
    const scraper = new AmazonScraper();
    if (!scraper.canHandle(url)) {
      return NextResponse.json({ error: 'Unsupported URL. Currently supporting Amazon only.' }, { status: 400 });
    }

    // 2. Scrape Data (The "Eyes")
    console.log(`Analyzing: ${url}`);
    const rawData = await scraper.scrape(url);

    // 3. Analyze Data (The "Brain")
    const analysis = ScoringEngine.evaluate(rawData);

    // 4. Map to Domain Model (The "Translator")
    const responseData = AnalysisMapper.toDomain(url, rawData, analysis);

    // 5. Return Intelligence
    return NextResponse.json({
      success: true,
      data: responseData
    });

  } catch (error: any) {
    console.error('API Error:', error);
    return NextResponse.json({ 
      success: false, 
      error: error.message || 'Internal Server Error' 
    }, { status: 500 });
  }
}
