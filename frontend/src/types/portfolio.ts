
export interface Stock {
  id: number;
  name: string;
  nseCode: string; 
  sector: string;
  purchasePrice: number;
  qty: number;
  investment: number; 
  portfolioPercent: number; 
  cmp: number | null; 
  presentValue: number | null; 
  gainLoss: number | null;
  gainLossPercent: number | null; 
  pe: number | null; 
  latestEarnings: number | null; 
}


export interface SectorSummary {
  sector: string;
  totalInvestment: number;
  totalPresentValue: number;
  totalGainLoss: number;
}

export interface PortfolioResponse {
  success: boolean;
  lastUpdated: string;
  totalInvestment: number;
  stocks: Stock[];
  sectors: SectorSummary[];
  message?: string;
}
