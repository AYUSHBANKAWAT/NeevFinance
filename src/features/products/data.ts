export type ProductCategory =
  | 'all'
  | 'private-wealth'
  | 'investments'
  | 'fixed-income'
  | 'alternatives'
  | 'advisory';

export interface ProductItem {
  id: string;
  name: string;
  category: Exclude<ProductCategory, 'all'>;
  categoryLabel: string;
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
  { id: 'all', label: 'All products' },
  { id: 'private-wealth', label: 'Family office' },
  { id: 'investments', label: 'Funds and equity' },
  { id: 'fixed-income', label: 'Fixed income and NPS' },
  { id: 'alternatives', label: 'Alternatives and gold' },
  { id: 'advisory', label: 'Estate and risk' },
];

export const products: ProductItem[] = [
  {
    id: 'multi-family-office',
    name: 'Multi-family office',
    category: 'private-wealth',
    categoryLabel: 'Family office',
    summary:
      'Consolidated stewardship acting as an external family CFO across liquid portfolios, business holdings, real estate, and intergenerational governance.',
    whoItSuits: 'Promoter families, founders, and multi-generational households',
    liquidity: 'Customized by asset sleeve',
    horizon: '10+ years',
    regulator: 'SEBI / Multi-asset mandate',
    minimumIndicative: 'Typical mandate from INR 25 Cr',
    keyPoints: [
      'Open-architecture manager selection with consolidated cross-custodian reporting',
      'Investment Policy Statement drafting and periodic asset allocation reviews',
      'Coordination with tax counsel, auditors, and legal trustees',
    ],
    taxNote: 'Tax efficiency evaluated per entity type including individuals, LLPs, and private trusts.',
  },
  {
    id: 'private-wealth-management',
    name: 'Private wealth management',
    category: 'private-wealth',
    categoryLabel: 'Family office',
    summary:
      'Goal-aligned strategic and tactical asset allocation across equity, debt, global funds, and alternatives with disciplined rebalancing.',
    whoItSuits: 'Affluent professionals, corporate executives, and entrepreneurs',
    liquidity: 'High to medium',
    horizon: '5+ years',
    regulator: 'SEBI / AMFI framework',
    minimumIndicative: 'Typical mandate from INR 2 Cr',
    keyPoints: [
      'Portfolio construction anchored to cash-flow needs and drawdown comfort',
      'Dedicated advisory desk paired with transparent performance benchmarking',
      'Annual tax-harvesting and portfolio drift reviews',
    ],
    taxNote: 'Gains taxed according to the underlying asset class and holding period.',
  },
  {
    id: 'mutual-funds',
    name: 'Mutual funds and SIP',
    category: 'investments',
    categoryLabel: 'Funds and equity',
    summary:
      'Diversified equity, debt, hybrid, index, and tax-saving schemes managed by regulated asset management companies across India.',
    whoItSuits: 'Retail, salaried, HNI, and NRI investors building disciplined wealth',
    liquidity: 'T+1 to T+3 business days',
    horizon: '3 to 10+ years',
    regulator: 'SEBI / AMFI',
    minimumIndicative: 'SIP from INR 500 per month',
    keyPoints: [
      'Flexible systematic investing via SIP, Step-Up SIP, STP, and SWP workflows',
      'Open access to large, mid, small, flexi-cap, passive index, and liquid funds',
      'Daily NAV transparency and standardized scheme risk disclosures',
    ],
    taxNote: 'Equity and debt mutual fund taxation follows prevailing Finance Act slabs and capital gains rules.',
  },
  {
    id: 'direct-equity-etfs',
    name: 'Direct equity and ETFs',
    category: 'investments',
    categoryLabel: 'Funds and equity',
    summary:
      'Listed shares on NSE and BSE plus low-cost exchange-traded funds tracking broad market, sectoral, bond, and commodity indices.',
    whoItSuits: 'Investors comfortable with market volatility seeking direct ownership',
    liquidity: 'T+1 exchange settlement',
    horizon: '5+ years',
    regulator: 'SEBI / NSE / BSE',
    minimumIndicative: 'One share or ETF unit',
    keyPoints: [
      'Core-satellite structures blending broad index ETFs with conviction equity baskets',
      'Corporate action visibility including dividends, splits, and buybacks',
      'Clear tracking of portfolio concentration and sector weights',
    ],
    taxNote: 'Listed equity STCG and LTCG rates apply as per prevailing Indian income tax provisions.',
  },
  {
    id: 'fixed-income-bonds',
    name: 'Bonds and fixed income',
    category: 'fixed-income',
    categoryLabel: 'Fixed income and NPS',
    summary:
      'Government securities, Treasury bills, state development loans, PSU bonds, and rated corporate non-convertible debentures.',
    whoItSuits: 'Capital-preservation sleeves and predictable income seekers',
    liquidity: 'Varies by issue and secondary depth',
    horizon: '1 to 10 years',
    regulator: 'RBI / SEBI',
    minimumIndicative: 'From INR 10,000',
    keyPoints: [
      'Credit quality screening focused on sovereign, AAA, and AA-rated issuers',
      'Duration laddering to manage interest-rate sensitivity',
      'Clear yield-to-maturity, coupon schedule, and call-option disclosures',
    ],
    taxNote: 'Coupon interest is typically taxed at slab rate; capital gains depend on listing and holding rules.',
  },
  {
    id: 'corporate-deposits',
    name: 'Corporate and bank FDs',
    category: 'fixed-income',
    categoryLabel: 'Fixed income and NPS',
    summary:
      'Fixed-tenure deposits from scheduled banks and highly rated NBFCs offering pre-defined interest payouts for short to medium goals.',
    whoItSuits: 'Conservative investors and senior citizens seeking stable cash flows',
    liquidity: 'Low (premature penalty may apply)',
    horizon: '1 to 5 years',
    regulator: 'RBI (banks / NBFC norms)',
    minimumIndicative: 'From INR 5,000',
    keyPoints: [
      'Cumulative and periodic payout schedules across monthly, quarterly, or annual cycles',
      'Compare credit ratings, issuer pedigree, and senior citizen rate differentials',
      'Useful for emergency reserves and near-term goal funding',
    ],
    taxNote: 'Interest is taxable at applicable slab rates and subject to TDS thresholds.',
  },
  {
    id: 'nps-retirement',
    name: 'National Pension System',
    category: 'fixed-income',
    categoryLabel: 'Fixed income and NPS',
    summary:
      'Low-cost, regulated retirement architecture combining equity, corporate bonds, government securities, and alternative assets.',
    whoItSuits: 'Long-term retirement savers seeking disciplined compounding and low fees',
    liquidity: 'Restricted until retirement age',
    horizon: '15+ years',
    regulator: 'PFRDA',
    minimumIndicative: 'From INR 500 per contribution',
    keyPoints: [
      'Choice of Active or Auto lifecycle allocation across Tier I and Tier II accounts',
      'Transparent fund manager performance comparisons and ultra-low expense ratios',
      'Structured lump-sum and annuity transition framework at age 60',
    ],
    taxNote: 'Dedicated deductions available under applicable old-regime sections and corporate employer contributions.',
  },
  {
    id: 'pms-aif-sif',
    name: 'PMS, AIF and SIF strategies',
    category: 'alternatives',
    categoryLabel: 'Alternatives and gold',
    summary:
      'Concentrated equity mandates, private credit, venture/growth capital funds, and specialized investment strategies for sophisticated investors.',
    whoItSuits: 'HNI and UHNI portfolios adding differentiated alpha or private-market exposure',
    liquidity: 'Medium to locked-in',
    horizon: '5 to 10 years',
    regulator: 'SEBI',
    minimumIndicative: 'SIF INR 10L / PMS INR 50L / AIF INR 1 Cr',
    keyPoints: [
      'Covers Category I, II, and III AIF structures alongside discretionary PMS',
      'Thorough diligence on fund manager track record, fee structure, and drawdowns',
      'Sized deliberately as satellite exposure within overall family net worth',
    ],
    taxNote: 'Tax treatment varies between direct pass-through (Cat I/II) and fund-level taxation (Cat III).',
  },
  {
    id: 'financial-gold',
    name: 'Gold ETFs and FoFs',
    category: 'alternatives',
    categoryLabel: 'Alternatives and gold',
    summary:
      'Paperless exposure to domestic gold prices as a currency and inflation hedge without physical storage or making charges.',
    whoItSuits: 'Portfolios allocating 5% to 15% toward defensive diversification',
    liquidity: 'High (exchange or AMC redemption)',
    horizon: '3 to 7+ years',
    regulator: 'SEBI',
    minimumIndicative: 'One ETF unit or INR 500 FoF',
    keyPoints: [
      'Backed by standardized physical bullion held by regulated custodians',
      'Eliminates purity verification, locker costs, and bid-ask spreads of retail jewelry',
      'Supports systematic accumulation during price consolidations',
    ],
    taxNote: 'Capital gains taxation follows current holding-period rules for gold ETFs and fund-of-funds.',
  },
  {
    id: 'estate-succession',
    name: 'Estate and succession planning',
    category: 'advisory',
    categoryLabel: 'Estate and risk',
    summary:
      'Structured drafting coordination for wills, private family trusts, business succession charters, and philanthropy vehicles.',
    whoItSuits: 'Families planning seamless multi-generational asset transition',
    liquidity: 'Advisory framework',
    horizon: 'Intergenerational',
    regulator: 'Indian Succession / Trust law',
    minimumIndicative: 'Scoped per family complexity',
    keyPoints: [
      'Nomination audits across demat, banking, mutual fund, and insurance accounts',
      'Family trust structuring for continuity, minor protection, and governance clarity',
      'Cross-border succession coordination for families with global assets or heirs',
    ],
    taxNote: 'Reviewed jointly with qualified legal and tax specialists to align with domestic and overseas laws.',
  },
  {
    id: 'real-estate-advisory',
    name: 'Real estate advisory',
    category: 'advisory',
    categoryLabel: 'Estate and risk',
    summary:
      'Independent assessment of commercial yields, REITs, fractional structures, residential allocation, and asset monetization.',
    whoItSuits: 'Families balancing illiquid physical property with financial assets',
    liquidity: 'Low (physical) / High (REITs)',
    horizon: '7+ years',
    regulator: 'RERA / SEBI (REITs)',
    minimumIndicative: 'REITs from 1 unit; direct advisory scoped',
    keyPoints: [
      'Yield-versus-cost-of-capital evaluation before acquiring or holding legacy property',
      'Access to listed office and retail REITs for regulated real-estate income',
      'Portfolio concentration guardrails against over-indexing in one city or asset',
    ],
    taxNote: 'Rental income and capital gains evaluated under prevailing indexation and reinvestment options.',
  },
  {
    id: 'lending-risk-continuity',
    name: 'Lending and risk advisory',
    category: 'advisory',
    categoryLabel: 'Estate and risk',
    summary:
      'Liquidity structuring against securities, business continuity assessment, and independent life, health, and liability protection review.',
    whoItSuits: 'Business owners and families safeguarding balance-sheet resilience',
    liquidity: 'Advisory and structured lines',
    horizon: 'Ongoing',
    regulator: 'RBI / IRDAI framework',
    minimumIndicative: 'Reviewed per balance sheet',
    keyPoints: [
      'Loan-against-securities and structured credit comparisons to avoid forced asset sales',
      'Gap analysis across term protection, health cover, and key-person continuity',
      'Annual policy hygiene review aligning nominees and coverage with net worth growth',
    ],
    taxNote: 'Insurance deductions and interest deductibility depend on specific tax regime eligibility.',
  },
];
