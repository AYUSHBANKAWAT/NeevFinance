export type ProductCategory =
  | 'all'
  | 'core-investments'
  | 'protection'
  | 'fixed-income'
  | 'alternatives'
  | 'advisory';

export type ProductIconKey =
  | 'pie-chart'
  | 'shield-check'
  | 'building'
  | 'trending-up'
  | 'landmark'
  | 'file-text'
  | 'layout-grid'
  | 'repeat'
  | 'target'
  | 'compass'
  | 'receipt'
  | 'briefcase';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
  icon: ProductIconKey;
  summary: string;
  whoItSuits: string;
  liquidity: string;
  horizon: string;
  regulator: string;
  keyPoints: string[];
  taxNote: string;
  minimumIndicative: string;
}

export const productCategories: { id: ProductCategory; label: string }[] = [
  { id: 'all', label: 'All offerings' },
  { id: 'core-investments', label: 'Funds, equity and Smallcase' },
  { id: 'protection', label: 'Insurance' },
  { id: 'fixed-income', label: 'FDs, bonds and P2P' },
  { id: 'alternatives', label: 'PMS and AIF' },
  { id: 'advisory', label: 'Planning and tax' },
];

export const products: ProductItem[] = [
  {
    id: 'mutual-fund',
    name: 'Mutual Funds',
    category: 'core-investments',
    categoryLabel: 'Funds, equity and Smallcase',
    icon: 'pie-chart',
    summary:
      'Professionally managed equity, debt, hybrid, and multi-asset funds executed seamlessly with KYC and bank onboarding through FundzBazar without needing a demat account.',
    whoItSuits: 'Salaried professionals, families, HNIs, and NRI investors',
    liquidity: 'T+1 to T+3 business days',
    horizon: '3 to 10+ years',
    regulator: 'SEBI / AMFI',
    minimumIndicative: 'SIP from INR 500 per month',
    keyPoints: [
      'Invest via lump sum, Systematic Investment Plan (SIP), STP, or SWP',
      'Access across equity, debt, hybrid, and multi-asset fund categories',
      'Paperless onboarding, consolidated statements, and real-time portfolio tracking via FundzBazar',
    ],
    taxNote: 'Taxation follows current Finance Act equity and debt mutual fund holding-period rules. Refer to the MF Tax Reckoner in Downloads.',
  },
  {
    id: 'smallcase',
    name: 'Smallcase',
    category: 'core-investments',
    categoryLabel: 'Funds, equity and Smallcase',
    icon: 'layout-grid',
    summary:
      'Curated baskets of 2 to 50 exchange-traded stocks or ETFs built around themes and strategies, tracked from an index base of 100 with zero lock-in.',
    whoItSuits: 'Investors seeking thematic equity baskets with direct demat ownership',
    liquidity: 'High (exchange settlement)',
    horizon: '3 to 7+ years',
    regulator: 'SEBI / NSE / BSE',
    minimumIndicative: 'Varies by basket',
    keyPoints: [
      'Start a SIP or rebalance an entire basket in two clicks',
      'Direct shares held in your demat account with full transparency',
      'Standard brokerage charges apply with no lock-in period',
    ],
    taxNote: 'Equity STCG and LTCG rules apply at the individual stock or ETF level when rebalanced or exited.',
  },
  {
    id: 'direct-unlisted-equity',
    name: 'Direct and Unlisted Equity',
    category: 'core-investments',
    categoryLabel: 'Funds, equity and Smallcase',
    icon: 'trending-up',
    summary:
      'Direct equity participation alongside carefully evaluated secondary-market unlisted shares for experienced investors comfortable with longer holding horizons.',
    whoItSuits: 'High-conviction investors understanding liquidity and valuation risks',
    liquidity: 'High (listed) / Low (unlisted)',
    horizon: '5+ years',
    regulator: 'SEBI / Demat framework',
    minimumIndicative: 'Scoped per opportunity',
    keyPoints: [
      'Listed stocks provide exchange price discovery and T+1 settlement',
      'Unlisted equity carries higher diligence requirements, pricing spread, and post-listing lock-in considerations',
      'Sized conservatively as satellite allocation inside a diversified portfolio',
    ],
    taxNote: 'Listed and unlisted shares follow distinct holding-period and capital gains rules under Indian tax law.',
  },
  {
    id: 'insurance-portfolio',
    name: 'Life, Health and General Insurance',
    category: 'protection',
    categoryLabel: 'Insurance',
    icon: 'shield-check',
    summary:
      'Protect yourself, your family, and your assets against unforeseen risk first. Independent policy reviews to prevent both over-insuring and under-insuring.',
    whoItSuits: 'Every earning individual, household, and business owner',
    liquidity: 'Claim-triggered protection',
    horizon: 'Annual to whole-life review',
    regulator: 'IRDAI',
    minimumIndicative: 'Based on age and cover',
    keyPoints: [
      'Covers Life Insurance, Health Insurance (Mediclaim, cashless or reimbursement), and Critical Illness',
      'General covers including Car/Motor Insurance, Travel Insurance, and Personal Accident cover',
      'Focuses on treating insurance as risk protection, backed by full claim assistance',
    ],
    taxNote: 'Eligible premiums may qualify for deductions under applicable sections of the Income Tax Act.',
  },
  {
    id: 'fixed-deposit',
    name: 'Corporate and Bank Fixed Deposits',
    category: 'fixed-income',
    categoryLabel: 'FDs, bonds and P2P',
    icon: 'landmark',
    summary:
      'Company fixed deposits (governed under Section 58A of the Companies Act) and scheduled bank deposits offering predictable payouts via a 3-step online FundzBazar booking flow.',
    whoItSuits: 'Conservative savers, emergency reserves, and regular-income seekers',
    liquidity: 'Low (premature penalty may apply)',
    horizon: '1 to 5 years',
    regulator: 'RBI / Companies Act',
    minimumIndicative: 'From INR 5,000',
    keyPoints: [
      'Flexible monthly, quarterly, half-yearly, yearly, or cumulative payout options',
      '100% online paperless booking through FundzBazar with rating visibility',
      'Eligible investors may submit Form 15G or 15H where applicable to manage TDS',
    ],
    taxNote: 'Interest is taxed at applicable income tax slab rates, with TDS applicable above prescribed thresholds.',
  },
  {
    id: 'bonds',
    name: 'Bonds and Fixed Income',
    category: 'fixed-income',
    categoryLabel: 'FDs, bonds and P2P',
    icon: 'file-text',
    summary:
      'Corporate, government (G-Sec/SDL/SGS), municipal, and NBFC fixed-income securities helping diversify portfolios with regular scheduled coupon income.',
    whoItSuits: 'Capital-preservation sleeves and investors seeking predictable yield',
    liquidity: 'Tradable publicly (varies by issue)',
    horizon: '1 to 10 years',
    regulator: 'RBI / SEBI',
    minimumIndicative: 'From INR 10,000',
    keyPoints: [
      'Regular fixed-income payouts with competitive yields relative to plain deposits',
      'No TDS on Government Securities (G-Sec), SDLs, and SGS',
      'Diversifies equity volatility with defined credit ratings and maturity dates',
    ],
    taxNote: 'Coupon interest is taxed per income slab; capital gains depend on listing status and holding period.',
  },
  {
    id: 'liquiloans',
    name: 'LiquiLoans (P2P Lending)',
    category: 'fixed-income',
    categoryLabel: 'FDs, bonds and P2P',
    icon: 'repeat',
    summary:
      'RBI-certified NBFC peer-to-peer lending platform backed by trustee and escrow architecture, offering lump-sum and SIP-style options with monthly interest payouts.',
    whoItSuits: 'Informed investors adding alternative fixed-income diversification',
    liquidity: 'Platform tenure dependent',
    horizon: '1 to 3 years',
    regulator: 'RBI (NBFC-P2P)',
    minimumIndicative: 'No account opening fee',
    keyPoints: [
      'Trustee and escrow mechanism ring-fences investor cash flows',
      'Broadly diversified borrower allocations with monthly interest credit options',
      'Carries credit risk distinct from bank deposits; evaluate suitability before entry',
    ],
    taxNote: 'Interest earned is taxed at the investor income tax slab rate.',
  },
  {
    id: 'pms-aif',
    name: 'PMS and AIF',
    category: 'alternatives',
    categoryLabel: 'PMS and AIF',
    icon: 'building',
    summary:
      'Discretionary Portfolio Management Services (focused 15 to 20 stock portfolios) and SEBI-regulated Alternative Investment Funds across Category I, II, and III strategies.',
    whoItSuits: 'HNI, UHNI, and institutional investors seeking personalized strategies',
    liquidity: 'Medium to locked-in',
    horizon: '5 to 10 years',
    regulator: 'SEBI (PMS & AIF Regs 2012)',
    minimumIndicative: 'PMS INR 50L / AIF INR 1 Cr',
    keyPoints: [
      'PMS delivers professional management, risk control, transparency, and personalized portfolios',
      'Category I AIF (VC, Infrastructure, Social Venture, Angel) and Category II AIF (PE, Debt, FoF)',
      'Category III AIF (Hedge Funds, PIPE Funds) for sophisticated risk-managed mandates',
    ],
    taxNote: 'Pass-through and fund-level taxation differ across Category I, II, and III AIFs.',
  },
  {
    id: 'investment-portfolio',
    name: 'Investment Portfolio and Wealth Basket',
    category: 'advisory',
    categoryLabel: 'Planning and tax',
    icon: 'briefcase',
    summary:
      'Built on three foundations: risk profiling, regulated product selection, and asset allocation across equity, debt, property, gold, PMS, and AIFs.',
    whoItSuits: 'Families seeking structured net-worth growth and rebalancing',
    liquidity: 'Matched to goal buckets',
    horizon: '5 to 15+ years',
    regulator: 'AMFI / Multi-asset framework',
    minimumIndicative: 'Tailored to investor profile',
    keyPoints: [
      'Periodic risk-profile reassessment and comparison against model portfolios',
      'Diversification across poorly correlated asset classes with disciplined rebalancing',
      'Includes net-worth, cash-flow, debt, and estate coordination for HNW clients',
    ],
    taxNote: 'Post-tax efficiency reviewed across entity type and holding duration.',
  },
  {
    id: 'targeted-investment',
    name: 'Targeted Goal-Based Investing',
    category: 'advisory',
    categoryLabel: 'Planning and tax',
    icon: 'target',
    summary:
      'Dedicated investment roadmaps mapped to specific life milestones including retirement, child higher education (India or abroad), and child marriage.',
    whoItSuits: 'Parents, young professionals, and pre-retirees',
    liquidity: 'Shifted to safer assets near goal',
    horizon: '3 to 25+ years',
    regulator: 'AMFI / SEBI framework',
    minimumIndicative: 'Calculated per goal amount',
    keyPoints: [
      'Accounts for education inflation and overseas currency needs early',
      'Systematic asset-allocation glide path as each milestone draws closer',
      'Pairs directly with our interactive SIP and Goal calculators',
    ],
    taxNote: 'Phased withdrawals help manage capital gains tax impact ahead of goal dates.',
  },
  {
    id: 'tax-optimization',
    name: 'Tax Optimization',
    category: 'advisory',
    categoryLabel: 'Planning and tax',
    icon: 'receipt',
    summary:
      'Year-round tax planning focused on paying the minimum legally required tax and improving post-tax returns rather than rushed year-end purchases.',
    whoItSuits: 'Salaried individuals, professionals, and business families',
    liquidity: 'Instrument dependent',
    horizon: 'Annual financial-year cycle',
    regulator: 'Income Tax Act framework',
    minimumIndicative: 'Scoped per tax profile',
    keyPoints: [
      'Coordinates long-term wealth creation, life and health insurance, and preventive check-ups',
      'Evaluates home loan, education loan, and charitable donation provisions',
      'Aligns investment regime choice with overall retirement eligibility',
    ],
    taxNote: 'Consult a qualified chartered accountant for personal tax filing and regime selection.',
  },
  {
    id: 'financial-planning',
    name: 'Comprehensive Financial Planning',
    category: 'advisory',
    categoryLabel: 'Planning and tax',
    icon: 'compass',
    summary:
      'End-to-end roadmap combining strategy, time horizon, risk management with full claim assistance, liquidity reserves, and inflation protection.',
    whoItSuits: 'Households seeking one clear financial blueprint',
    liquidity: 'Structured reserve tiers',
    horizon: 'Lifelong financial journey',
    regulator: 'AMFI / IRDAI framework',
    minimumIndicative: 'Consultation based',
    keyPoints: [
      'Demonstrates real compounding versus inflation (e.g., 4% annual price drift over 10 years)',
      'Balances emergency liquidity needs alongside long-term equity compounding',
      'Regular review meetings to adapt goals as family life evolves',
    ],
    taxNote: 'Integrates tax efficiency across accumulation and withdrawal phases.',
  },
];
