
export interface LocationState {
  lat: number;
  lng: number;
  city?: string;
  country?: string;
  language?: string;
  placeName?: string; // e.g. "Nagpur, Maharashtra"
  region?: string;    // e.g. "Vidarbha Region"
}

export interface TranscriptionItem {
  text: string;
  role: 'user' | 'model';
  timestamp: number;
}

export interface MarketData {
  commodity: string;
  price: string;
  trend: 'up' | 'down' | 'stable';
}

export interface NewsItem {
  title: string;
  source: string;
  snippet: string;
  url: string;
}
