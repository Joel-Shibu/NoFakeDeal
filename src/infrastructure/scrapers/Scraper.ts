import { ScrapeResult } from "@/core/domain/types";

export interface Scraper {
  canHandle(url: string): boolean;
  scrape(url: string): Promise<ScrapeResult>;
}
