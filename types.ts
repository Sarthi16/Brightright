declare global {
  interface Window {
    process: {
      env: {
        API_KEY: string;
      };
    };
  }
}

export interface KeyQuote {
  quote: string;
  sentiment: 'Positive' | 'Negative' | 'Neutral';
}

export interface PriceRange {
  low: number | null;
  high: number | null;
  currency: string;
}

export interface AnalysisResult {
  priceRange: PriceRange;
  summary: string;
  keyQuotes: KeyQuote[];
  confidenceScore: number;
}
