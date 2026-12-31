export type Exchange = 'NSE' | 'BSE';

export interface TickerQuote {
  symbol: string;
  name: string;
  price: number;
  change: number;
  changePct: number;
  currency?: 'INR' | 'USD' | 'PTS';
}

export interface TickerGroup {
  id: string;
  label: string;
  kind: 'index' | 'sector';
  quotes: TickerQuote[];
}

export interface IndexSummary {
  id: string;
  name: string;
  asOf: string;
  value: number;
  change: number;
  changePct: number;
}

export interface MarketTableRow {
  name: string;
  col1: string;
  col2: string;
  change: number;
  changePct: number;
}

export interface MarketTablesPayload {
  movers: Record<Exchange, { gainers: MarketTableRow[]; losers: MarketTableRow[] }>;
  week52: Record<Exchange, { highs: MarketTableRow[]; lows: MarketTableRow[] }>;
  indicesTable: { indian: MarketTableRow[]; global: MarketTableRow[] };
  activity: Record<Exchange, { volume: MarketTableRow[]; value: MarketTableRow[] }>;
}

export interface MarketSnapshotPayload {
  asOf: string;
  indices: IndexSummary[];
  tickerGroups: TickerGroup[];
  tables?: MarketTablesPayload;
}

export const defaultAsOfLabel = 'Sample · 28 Dec';

export const majorIndices: IndexSummary[] = [
  { id: 'nifty-50', name: 'Nifty 50', asOf: 'Sample', value: 24180.5, change: 142.3, changePct: 0.59 },
  { id: 'bse-sensex', name: 'BSE Sensex', asOf: 'Sample', value: 79485.2, change: 468.75, changePct: 0.59 },
  { id: 'bank-nifty', name: 'Bank Nifty', asOf: 'Sample', value: 52110.4, change: -184.2, changePct: -0.35 },
  { id: 'nifty-500', name: 'Nifty 500', asOf: 'Sample', value: 22490.8, change: 118.6, changePct: 0.53 },
];

export const tickerGroups: TickerGroup[] = [
  {
    id: 'nifty-50',
    label: 'Nifty 50',
    kind: 'index',
    quotes: [
      { symbol: 'RELIANCE', name: 'Reliance Ind.', price: 1294.4, change: 18.6, changePct: 1.46 },
      { symbol: 'TCS', name: 'TCS', price: 4182.1, change: 52.4, changePct: 1.27 },
      { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1768.25, change: -11.35, changePct: -0.64 },
      { symbol: 'INFY', name: 'Infosys', price: 1924.8, change: 27.9, changePct: 1.47 },
      { symbol: 'ICICIBANK', name: 'ICICI Bank', price: 1312.6, change: 9.45, changePct: 0.73 },
      { symbol: 'BHARTIARTL', name: 'Bharti Airtel', price: 1642.0, change: -14.2, changePct: -0.86 },
      { symbol: 'ITC', name: 'ITC', price: 478.55, change: 5.15, changePct: 1.09 },
      { symbol: 'LT', name: 'Larsen & Toubro', price: 3684.9, change: 31.2, changePct: 0.85 },
      { symbol: 'SUNPHARMA', name: 'Sun Pharma', price: 1846.7, change: -8.9, changePct: -0.48 },
      { symbol: 'TITAN', name: 'Titan Company', price: 3428.3, change: 41.5, changePct: 1.23 },
    ],
  },
  {
    id: 'bank-nifty',
    label: 'Bank Nifty',
    kind: 'index',
    quotes: [
      { symbol: 'HDFCBANK', name: 'HDFC Bank', price: 1768.25, change: -11.35, changePct: -0.64 },
      { symbol: 'ICICIBANK', name: 'ICICI Bank', price: 1312.6, change: 9.45, changePct: 0.73 },
      { symbol: 'SBIN', name: 'State Bank', price: 842.15, change: 11.8, changePct: 1.42 },
      { symbol: 'KOTAKBANK', name: 'Kotak Bank', price: 1796.4, change: -19.6, changePct: -1.08 },
      { symbol: 'AXISBANK', name: 'Axis Bank', price: 1148.9, change: -6.25, changePct: -0.54 },
      { symbol: 'INDUSINDBK', name: 'IndusInd Bank', price: 984.3, change: 7.4, changePct: 0.76 },
    ],
  },
  {
    id: 'bse-sensex',
    label: 'BSE Sensex',
    kind: 'index',
    quotes: [
      { symbol: 'M&M', name: 'Mahindra & M.', price: 3042.5, change: 48.2, changePct: 1.61 },
      { symbol: 'MARUTI', name: 'Maruti Suzuki', price: 11386.0, change: 112.4, changePct: 1.0 },
      { symbol: 'NTPC', name: 'NTPC', price: 364.8, change: -3.15, changePct: -0.86 },
      { symbol: 'POWERGRID', name: 'Power Grid', price: 326.4, change: 2.9, changePct: 0.9 },
      { symbol: 'HCLTECH', name: 'HCL Tech', price: 1912.75, change: 24.6, changePct: 1.3 },
      { symbol: 'ASIANPAINT', name: 'Asian Paints', price: 2468.9, change: -28.4, changePct: -1.14 },
    ],
  },
  {
    id: 'nifty-next-50',
    label: 'Nifty Next 50',
    kind: 'index',
    quotes: [
      { symbol: 'TRENT', name: 'Trent', price: 7024.1, change: 118.4, changePct: 1.71 },
      { symbol: 'BEL', name: 'Bharat Elec.', price: 298.6, change: 6.2, changePct: 2.12 },
      { symbol: 'HAL', name: 'HAL', price: 4286.4, change: -32.8, changePct: -0.76 },
      { symbol: 'DMART', name: 'Avenue Super.', price: 3812.0, change: 19.5, changePct: 0.51 },
      { symbol: 'PIDILITIND', name: 'Pidilite Ind.', price: 3094.2, change: -12.4, changePct: -0.4 },
      { symbol: 'SIEMENS', name: 'Siemens', price: 6948.5, change: 84.3, changePct: 1.23 },
    ],
  },
  {
    id: 'sector-it',
    label: 'IT & Tech',
    kind: 'sector',
    quotes: [
      { symbol: 'TCS', name: 'TCS', price: 4182.1, change: 52.4, changePct: 1.27 },
      { symbol: 'INFY', name: 'Infosys', price: 1924.8, change: 27.9, changePct: 1.47 },
      { symbol: 'HCLTECH', name: 'HCL Tech', price: 1912.75, change: 24.6, changePct: 1.3 },
      { symbol: 'WIPRO', name: 'Wipro', price: 302.45, change: -2.1, changePct: -0.69 },
      { symbol: 'TECHM', name: 'Tech Mahindra', price: 1716.8, change: 14.35, changePct: 0.84 },
    ],
  },
  {
    id: 'sector-fmcg',
    label: 'FMCG',
    kind: 'sector',
    quotes: [
      { symbol: 'ITC', name: 'ITC', price: 478.55, change: 5.15, changePct: 1.09 },
      { symbol: 'HINDUNILVR', name: 'Hindustan Uni.', price: 2386.4, change: -18.2, changePct: -0.76 },
      { symbol: 'NESTLEIND', name: 'Nestle India', price: 2248.1, change: 16.4, changePct: 0.73 },
      { symbol: 'BRITANNIA', name: 'Britannia', price: 4892.3, change: -22.5, changePct: -0.46 },
      { symbol: 'TATACONSUM', name: 'Tata Consumer', price: 942.7, change: 12.1, changePct: 1.3 },
    ],
  },
  {
    id: 'sector-auto',
    label: 'Automobiles',
    kind: 'sector',
    quotes: [
      { symbol: 'M&M', name: 'Mahindra & M.', price: 3042.5, change: 48.2, changePct: 1.61 },
      { symbol: 'MARUTI', name: 'Maruti Suzuki', price: 11386.0, change: 112.4, changePct: 1.0 },
      { symbol: 'TATAMOTORS', name: 'Tata Motors', price: 786.4, change: -9.85, changePct: -1.24 },
      { symbol: 'BAJAJ-AUTO', name: 'Bajaj Auto', price: 9124.0, change: 68.5, changePct: 0.76 },
      { symbol: 'EICHERMOT', name: 'Eicher Motors', price: 4862.8, change: 34.1, changePct: 0.71 },
    ],
  },
];

export const moversData: Record<Exchange, { gainers: MarketTableRow[]; losers: MarketTableRow[] }> = {
  NSE: {
    gainers: [
      { name: 'Bharat Electronics', col1: '₹298.60', col2: '1.84 Cr', change: 6.2, changePct: 2.12 },
      { name: 'Trent Ltd.', col1: '₹7,024.10', col2: '18.2 L', change: 118.4, changePct: 1.71 },
      { name: 'Mahindra & Mahindra', col1: '₹3,042.50', col2: '29.5 L', change: 48.2, changePct: 1.61 },
      { name: 'Infosys', col1: '₹1,924.80', col2: '64.1 L', change: 27.9, changePct: 1.47 },
      { name: 'Reliance Industries', col1: '₹1,294.40', col2: '1.12 Cr', change: 18.6, changePct: 1.46 },
    ],
    losers: [
      { name: 'Tata Motors', col1: '₹786.40', col2: '94.6 L', change: -9.85, changePct: -1.24 },
      { name: 'Asian Paints', col1: '₹2,468.90', col2: '15.8 L', change: -28.4, changePct: -1.14 },
      { name: 'Kotak Mahindra Bank', col1: '₹1,796.40', col2: '41.3 L', change: -19.6, changePct: -1.08 },
      { name: 'Bharti Airtel', col1: '₹1,642.00', col2: '52.0 L', change: -14.2, changePct: -0.86 },
      { name: 'NTPC', col1: '₹364.80', col2: '1.08 Cr', change: -3.15, changePct: -0.86 },
    ],
  },
  BSE: {
    gainers: [
      { name: 'Bharat Electronics', col1: '₹298.80', col2: '21.4 L', change: 6.3, changePct: 2.15 },
      { name: 'Mahindra & Mahindra', col1: '₹3,041.20', col2: '2.9 L', change: 46.8, changePct: 1.56 },
      { name: 'Infosys', col1: '₹1,925.40', col2: '5.1 L', change: 28.4, changePct: 1.5 },
      { name: 'Reliance Industries', col1: '₹1,293.90', col2: '8.7 L', change: 18.1, changePct: 1.42 },
      { name: 'State Bank of India', col1: '₹842.05', col2: '11.2 L', change: 11.6, changePct: 1.4 },
    ],
    losers: [
      { name: 'Tata Motors', col1: '₹786.10', col2: '6.8 L', change: -10.1, changePct: -1.27 },
      { name: 'Asian Paints', col1: '₹2,469.50', col2: '1.2 L', change: -27.8, changePct: -1.11 },
      { name: 'Kotak Mahindra Bank', col1: '₹1,797.00', col2: '2.7 L', change: -18.9, changePct: -1.04 },
      { name: 'Hindustan Unilever', col1: '₹2,386.10', col2: '1.9 L', change: -18.5, changePct: -0.77 },
      { name: 'HDFC Bank', col1: '₹1,768.10', col2: '7.4 L', change: -11.5, changePct: -0.65 },
    ],
  },
};

export const week52Data: Record<Exchange, { highs: MarketTableRow[]; lows: MarketTableRow[] }> = {
  NSE: {
    highs: [
      { name: 'Trent Ltd.', col1: '₹7,024.10', col2: '₹7,050.00', change: 118.4, changePct: 1.71 },
      { name: 'HCL Technologies', col1: '₹1,912.75', col2: '₹1,918.00', change: 24.6, changePct: 1.3 },
      { name: 'Mahindra & Mahindra', col1: '₹3,042.50', col2: '₹3,060.00', change: 48.2, changePct: 1.61 },
      { name: 'ICICI Bank', col1: '₹1,312.60', col2: '₹1,320.00', change: 9.45, changePct: 0.73 },
      { name: 'Sun Pharma', col1: '₹1,846.70', col2: '₹1,868.00', change: -8.9, changePct: -0.48 },
    ],
    lows: [
      { name: 'Asian Paints', col1: '₹2,468.90', col2: '₹2,420.00', change: -28.4, changePct: -1.14 },
      { name: 'IndusInd Bank', col1: '₹984.30', col2: '₹962.00', change: 7.4, changePct: 0.76 },
      { name: 'Nestle India', col1: '₹2,248.10', col2: '₹2,204.00', change: 16.4, changePct: 0.73 },
      { name: 'Tata Consumer', col1: '₹942.70', col2: '₹915.00', change: 12.1, changePct: 1.3 },
      { name: 'Hindustan Unilever', col1: '₹2,386.40', col2: '₹2,320.00', change: -18.2, changePct: -0.76 },
    ],
  },
  BSE: {
    highs: [
      { name: 'Trent Ltd.', col1: '₹7,023.80', col2: '₹7,049.50', change: 117.9, changePct: 1.71 },
      { name: 'HCL Technologies', col1: '₹1,913.10', col2: '₹1,918.20', change: 24.9, changePct: 1.32 },
      { name: 'Infosys', col1: '₹1,925.40', col2: '₹1,932.00', change: 28.4, changePct: 1.5 },
      { name: 'Bharti Airtel', col1: '₹1,641.80', col2: '₹1,678.00', change: -14.4, changePct: -0.87 },
      { name: 'ICICI Bank', col1: '₹1,312.20', col2: '₹1,319.80', change: 9.2, changePct: 0.71 },
    ],
    lows: [
      { name: 'Asian Paints', col1: '₹2,469.50', col2: '₹2,421.00', change: -27.8, changePct: -1.11 },
      { name: 'IndusInd Bank', col1: '₹984.90', col2: '₹963.10', change: 7.9, changePct: 0.81 },
      { name: 'Tata Motors', col1: '₹786.10', col2: '₹760.00', change: -10.1, changePct: -1.27 },
      { name: 'Britannia Ind.', col1: '₹4,891.80', col2: '₹4,812.00', change: -22.9, changePct: -0.47 },
      { name: 'Hindustan Unilever', col1: '₹2,386.10', col2: '₹2,322.00', change: -18.5, changePct: -0.77 },
    ],
  },
};

export const indicesTableData: { indian: MarketTableRow[]; global: MarketTableRow[] } = {
  indian: [
    { name: 'Nifty 50', col1: '24,180.50', col2: '24,038.20', change: 142.3, changePct: 0.59 },
    { name: 'BSE Sensex', col1: '79,485.20', col2: '79,016.45', change: 468.75, changePct: 0.59 },
    { name: 'Bank Nifty', col1: '52,110.40', col2: '52,294.60', change: -184.2, changePct: -0.35 },
    { name: 'Nifty Midcap 100', col1: '56,842.15', col2: '56,410.90', change: 431.25, changePct: 0.76 },
    { name: 'Nifty IT', col1: '43,628.80', col2: '43,054.10', change: 574.7, changePct: 1.33 },
  ],
  global: [
    { name: 'S&P 500 (US)', col1: '5,982.40', col2: '5,961.10', change: 21.3, changePct: 0.36 },
    { name: 'Nasdaq 100 (US)', col1: '21,340.60', col2: '21,218.20', change: 122.4, changePct: 0.58 },
    { name: 'FTSE 100 (UK)', col1: '8,194.20', col2: '8,210.50', change: -16.3, changePct: -0.2 },
    { name: 'Nikkei 225 (JP)', col1: '39,280.10', col2: '38,940.00', change: 340.1, changePct: 0.87 },
    { name: 'GIFT Nifty', col1: '24,235.00', col2: '24,180.50', change: 54.5, changePct: 0.23 },
  ],
};

export const activityData: Record<Exchange, { volume: MarketTableRow[]; value: MarketTableRow[] }> = {
  NSE: {
    volume: [
      { name: 'Bharat Electronics', col1: '₹298.60', col2: '1.84 Cr', change: 6.2, changePct: 2.12 },
      { name: 'Reliance Industries', col1: '₹1,294.40', col2: '1.12 Cr', change: 18.6, changePct: 1.46 },
      { name: 'NTPC', col1: '₹364.80', col2: '1.08 Cr', change: -3.15, changePct: -0.86 },
      { name: 'ITC', col1: '₹478.55', col2: '98.4 L', change: 5.15, changePct: 1.09 },
      { name: 'Tata Motors', col1: '₹786.40', col2: '94.6 L', change: -9.85, changePct: -1.24 },
    ],
    value: [
      { name: 'HDFC Bank', col1: '₹1,768.25', col2: '₹1,842 Cr', change: -11.35, changePct: -0.64 },
      { name: 'Reliance Industries', col1: '₹1,294.40', col2: '₹1,450 Cr', change: 18.6, changePct: 1.46 },
      { name: 'TCS', col1: '₹4,182.10', col2: '₹1,286 Cr', change: 52.4, changePct: 1.27 },
      { name: 'Infosys', col1: '₹1,924.80', col2: '₹1,234 Cr', change: 27.9, changePct: 1.47 },
      { name: 'ICICI Bank', col1: '₹1,312.60', col2: '₹1,110 Cr', change: 9.45, changePct: 0.73 },
    ],
  },
  BSE: {
    volume: [
      { name: 'Bharat Electronics', col1: '₹298.80', col2: '21.4 L', change: 6.3, changePct: 2.15 },
      { name: 'State Bank of India', col1: '₹842.05', col2: '11.2 L', change: 11.6, changePct: 1.4 },
      { name: 'Reliance Industries', col1: '₹1,293.90', col2: '8.7 L', change: 18.1, changePct: 1.42 },
      { name: 'HDFC Bank', col1: '₹1,768.10', col2: '7.4 L', change: -11.5, changePct: -0.65 },
      { name: 'Tata Motors', col1: '₹786.10', col2: '6.8 L', change: -10.1, changePct: -1.27 },
    ],
    value: [
      { name: 'HDFC Bank', col1: '₹1,768.10', col2: '₹131 Cr', change: -11.5, changePct: -0.65 },
      { name: 'Reliance Industries', col1: '₹1,293.90', col2: '₹113 Cr', change: 18.1, changePct: 1.42 },
      { name: 'Infosys', col1: '₹1,925.40', col2: '₹98 Cr', change: 28.4, changePct: 1.5 },
      { name: 'State Bank of India', col1: '₹842.05', col2: '₹94 Cr', change: 11.6, changePct: 1.4 },
      { name: 'Mahindra & Mahindra', col1: '₹3,041.20', col2: '₹88 Cr', change: 46.8, changePct: 1.56 },
    ],
  },
};
