export type ProductCategory =
  | 'all'
  | 'core-investments'
  | 'fixed-income'
  | 'uhni-global'
  | 'planning-protection'
  | 'loans';

export type ProductGroupCategory = Exclude<ProductCategory, 'all'>;

export type ProductIconKey =
  | 'shield-check'
  | 'pie-chart'
  | 'landmark'
  | 'building'
  | 'globe'
  | 'trending-up'
  | 'repeat'
  | 'banknote';

export interface ProductGroupTheme {
  accent: string;
  stripe: string;
  cardBg: string;
  cardBorder: string;
  iconBg: string;
  iconColor: string;
  pillBg: string;
  pillText: string;
  dotColor: string;
  isDark?: boolean;
}

export interface ProductItem {
  id: string;
  name: string;
  category: ProductGroupCategory;
  categoryLabel: string;
  icon: ProductIconKey;
  shortTagline: string;
  summary: string;
  whoItSuits: string;
  liquidity: string;
  horizon: string;
  regulator: string;
  keyPoints: string[];
  taxNote: string;
  minimumIndicative: string;
  actionLabel?: string;
  actionUrl?: string;
  jumpSection?: 'calculators' | 'contact';
}

export const productGroupThemes: Record<ProductGroupCategory, ProductGroupTheme> = {
  'core-investments': {
    accent: '#3b49d8',
    stripe: '#4e5df0',
    cardBg: '#f5f6ff',
    cardBorder: 'rgba(78, 93, 240, 0.22)',
    iconBg: 'rgba(78, 93, 240, 0.12)',
    iconColor: '#242b6e',
    pillBg: 'rgba(78, 93, 240, 0.11)',
    pillText: '#242b6e',
    dotColor: '#4e5df0',
  },
  'fixed-income': {
    accent: '#0158a7',
    stripe: '#0158a7',
    cardBg: '#f2f7fc',
    cardBorder: 'rgba(1, 88, 167, 0.22)',
    iconBg: 'rgba(1, 88, 167, 0.11)',
    iconColor: '#0158a7',
    pillBg: 'rgba(1, 88, 167, 0.1)',
    pillText: '#0158a7',
    dotColor: '#0158a7',
  },
  'uhni-global': {
    accent: '#b7c2ff',
    stripe: '#4e5df0',
    cardBg: '#000652',
    cardBorder: 'rgba(183, 194, 255, 0.24)',
    iconBg: 'rgba(183, 194, 255, 0.14)',
    iconColor: '#b7c2ff',
    pillBg: 'rgba(183, 194, 255, 0.16)',
    pillText: '#e0e7ff',
    dotColor: '#000652',
    isDark: true,
  },
  'planning-protection': {
    accent: '#0f766e',
    stripe: '#0f766e',
    cardBg: '#f2faf8',
    cardBorder: 'rgba(15, 118, 110, 0.22)',
    iconBg: 'rgba(15, 118, 110, 0.12)',
    iconColor: '#0f766e',
    pillBg: 'rgba(15, 118, 110, 0.11)',
    pillText: '#115e59',
    dotColor: '#0f766e',
  },
  loans: {
    accent: '#334155',
    stripe: '#475569',
    cardBg: '#f4f6f9',
    cardBorder: 'rgba(51, 65, 85, 0.2)',
    iconBg: 'rgba(51, 65, 85, 0.1)',
    iconColor: '#1e293b',
    pillBg: 'rgba(51, 65, 85, 0.1)',
    pillText: '#1e293b',
    dotColor: '#475569',
  },
};

export const productCategories: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All products' },
  { id: 'core-investments', label: 'Mutual funds and equity' },
  { id: 'fixed-income', label: 'Fixed income and P2P' },
  { id: 'uhni-global', label: 'UHNI and GIFT City' },
  { id: 'planning-protection', label: 'Insurance and protection' },
  { id: 'loans', label: 'Loans' },
];

export const products: ProductItem[] = [
  // Group 1: Core Investments (Indigo)
  {
    id: 'mutual-funds',
    name: 'Mutual Funds',
    category: 'core-investments',
    categoryLabel: 'Mutual funds and equity',
    icon: 'pie-chart',
    shortTagline: 'Diversified equity, debt, hybrid, and multi-asset funds.',
    summary:
      'Professionally managed funds executed paperlessly through FundsIndia with KYC and bank onboarding, zero demat account required, and real-time portfolio visibility.',
    whoItSuits: 'Salaried earners, long-term wealth builders, HNIs, and NRIs',
    liquidity: 'T+1 to T+3 business days',
    horizon: '3 to 10+ years',
    regulator: 'SEBI / AMFI',
    minimumIndicative: 'SIP from INR 500 per month',
    keyPoints: [
      'Invest via lump sum, SIP, Step-up SIP, STP, or systematic withdrawals (SWP)',
      'Covers large, mid, small, flexi-cap, index, debt, hybrid, and multi-asset schemes',
      'Consolidated reporting and periodic rebalancing aligned to your risk profile',
    ],
    taxNote: 'Equity and debt fund gains follow current Finance Act holding-period tax rules.',
  },
  {
    id: 'equity-shares',
    name: 'Equity Shares',
    category: 'core-investments',
    categoryLabel: 'Mutual funds and equity',
    icon: 'trending-up',
    shortTagline: 'Listed shares and selective long-term equity ideas.',
    summary:
      'Direct ownership in Indian listed businesses on NSE and BSE, structured carefully around valuation discipline, concentration limits, and multi-year compounding.',
    whoItSuits: 'Investors comfortable with market drawdowns seeking direct ownership',
    liquidity: 'T+1 exchange settlement',
    horizon: '5+ years',
    regulator: 'SEBI / NSE / BSE',
    minimumIndicative: 'From one share',
    keyPoints: [
      'Clear tracking of sector weights, dividend cash flows, and corporate actions',
      'Pairs naturally with core mutual funds and index exposure',
      'Avoids reactive short-term speculation in favor of business fundamentals',
    ],
    taxNote: 'Listed equity STCG and LTCG rates apply as per prevailing Indian income tax rules.',
  },

  // Group 2: Fixed Income & P2P (Cobalt)
  {
    id: 'fixed-income',
    name: 'Fixed Income Options',
    category: 'fixed-income',
    categoryLabel: 'Fixed income and P2P',
    icon: 'landmark',
    shortTagline: 'Bonds, debentures, NCDs, and corporate or bank FDs.',
    summary:
      'Build steady, predictable cash flow and dampen equity volatility across rated bonds, debentures, non-convertible debentures (NCDs), government securities, and fixed deposits.',
    whoItSuits: 'Capital-preservation sleeves, retirees, and predictable-income seekers',
    liquidity: 'Low to medium (issue dependent)',
    horizon: '1 to 10 years',
    regulator: 'RBI / SEBI',
    minimumIndicative: 'From INR 5,000 (FD) / INR 10,000 (bonds)',
    keyPoints: [
      'Compare credit ratings, yield-to-maturity, coupon payout schedules, and call clauses',
      'G-Secs, SDLs, and SGS carry zero TDS on coupon payouts',
      'Paperless online FD booking through FundsIndia with cumulative or periodic payouts',
    ],
    taxNote: 'Interest is typically taxed at slab rate; listed bond gains depend on holding rules.',
  },
  {
    id: 'p2p-lending',
    name: 'P2P Lending',
    category: 'fixed-income',
    categoryLabel: 'Fixed income and P2P',
    icon: 'repeat',
    shortTagline: 'Alternative fixed-income yields via NBFC-P2P platforms.',
    summary:
      'RBI-regulated peer-to-peer lending structured with trustee and escrow ring-fencing, spreading investor funds across diversified borrower pools.',
    whoItSuits: 'Informed investors allocating a modest sleeve beyond traditional deposits',
    liquidity: 'Platform tenure dependent',
    horizon: '1 to 3 years',
    regulator: 'RBI (NBFC-P2P)',
    minimumIndicative: 'No account opening fee',
    keyPoints: [
      'Trustee and escrow mechanism segregates lender and borrower funds',
      'Monthly interest credit or compounding options across diversified loans',
      'Carries borrower credit risk distinct from insured bank deposits',
    ],
    taxNote: 'Interest earned is taxable at the investor income tax slab rate.',
  },

  // Group 3: UHNI & Global GIFT City (Midnight Navy)
  {
    id: 'uhni-wealth-building',
    name: 'UHNI Wealth Building',
    category: 'uhni-global',
    categoryLabel: 'UHNI and GIFT City',
    icon: 'building',
    shortTagline: 'PMS and AIF strategies for large, tailored portfolios.',
    summary:
      'Discretionary Portfolio Management Services (focused equity portfolios) and SEBI-regulated Alternative Investment Funds spanning Category I, II, and III strategies.',
    whoItSuits: 'High-net-worth, ultra-high-net-worth, and promoter families',
    liquidity: 'Medium to locked-in',
    horizon: '5 to 10 years',
    regulator: 'SEBI (PMS & AIF Regs)',
    minimumIndicative: 'PMS INR 50L / AIF INR 1 Cr',
    keyPoints: [
      'PMS provides personalized 15 to 20 stock portfolios with transparent reporting',
      'Category I AIF (VC, infrastructure, angel) and Category II AIF (PE, private credit, debt)',
      'Category III AIF (long-short, hedge, PIPE funds) for sophisticated mandates',
    ],
    taxNote: 'Tax treatment differs across direct pass-through (Cat I/II) and fund-level (Cat III) structures.',
  },
  {
    id: 'gift-city-global',
    name: 'Global Options via GIFT City',
    category: 'uhni-global',
    categoryLabel: 'UHNI and GIFT City',
    icon: 'globe',
    shortTagline: 'Cross-border global diversification through IFSC.',
    summary:
      'Participate in global equities, international funds, and USD-denominated structures routed through India’s International Financial Services Centre at GIFT City.',
    whoItSuits: 'Resident families diversifying globally and NRIs investing across borders',
    liquidity: 'Structure dependent',
    horizon: '5 to 10+ years',
    regulator: 'IFSCA / FEMA',
    minimumIndicative: 'Scheme dependent (USD / INR)',
    keyPoints: [
      'Access international markets and USD-denominated funds inside a regulated Indian hub',
      'Streamlined currency handling for both global families and outbound Indian investors',
      'Evaluate fund domicile, reporting duties, and home-country tax treaties before entry',
    ],
    taxNote: 'Governed by IFSCA-specific tax provisions alongside applicable DTAA and LRS rules.',
    actionLabel: 'Consult on GIFT City',
    jumpSection: 'contact',
  },

  // Group 4: Protection & Loans (Teal / Cool Slate)
  {
    id: 'life-insurance',
    name: 'Life Insurance',
    category: 'planning-protection',
    categoryLabel: 'Insurance and protection',
    icon: 'shield-check',
    shortTagline: 'First and foremost step for building lasting finances.',
    summary:
      'Protect your family income and liabilities before chasing market returns. Right-sized term and protection planning forms the foundation of every sound financial plan.',
    whoItSuits: 'Every earning individual, breadwinner, and business owner',
    liquidity: 'Claim-triggered protection',
    horizon: 'Whole working life',
    regulator: 'IRDAI',
    minimumIndicative: 'Sized to income and liabilities',
    keyPoints: [
      'Term cover evaluation focused on income replacement, loans, and family goals',
      'Policy hygiene review to prevent both under-insuring and costly overlap',
      'Dedicated guidance and full claim assistance for families',
    ],
    taxNote: 'Eligible premiums and payouts follow prevailing Income Tax Act provisions.',
  },
  {
    id: 'loans-all-kinds',
    name: 'Loans of All Kinds',
    category: 'loans',
    categoryLabel: 'Loans',
    icon: 'banknote',
    shortTagline: 'Compare best-in-market loan offers across lenders for free.',
    summary:
      'Access free side-by-side comparison across home loans, personal loans, business loans, education loans, and loans against securities to secure competitive rates and terms.',
    whoItSuits: 'Homebuyers, founders, professionals, and families optimizing borrowing costs',
    liquidity: 'Disbursal upon lender approval',
    horizon: '1 to 30 years repayment',
    regulator: 'RBI-regulated banks and NBFCs',
    minimumIndicative: 'Free online comparison',
    keyPoints: [
      'Compare interest rates, processing fees, tenure, and prepayment terms across lenders',
      'Covers home, business, personal, education, and loan-against-property needs',
      'Online comparison available immediately via our lending comparison link',
    ],
    taxNote: 'Home and education loans may offer tax benefits depending on selected tax regime.',
    actionLabel: 'Compare loans free',
    actionUrl: 'https://frm.finfinity.co.in/?utm_campaign=111000',
  },
];
