export type NotificationCategory =
  | 'all'
  | 'rbi'
  | 'sebi'
  | 'tax'
  | 'amfi'
  | 'fema'
  | 'markets';

export interface FinanceNotification {
  id: string;
  date: string;
  sortDate: string;
  category: Exclude<NotificationCategory, 'all'>;
  authority: string;
  title: string;
  summary: string;
  impactArea: string;
  actionNote: string;
  referenceCode: string;
  sourceUrl?: string;
}

export const notificationCategories: { id: NotificationCategory; label: string }[] = [
  { id: 'all', label: 'All updates' },
  { id: 'rbi', label: 'RBI policy' },
  { id: 'sebi', label: 'SEBI circulars' },
  { id: 'tax', label: 'Budget and tax' },
  { id: 'amfi', label: 'AMFI and funds' },
  { id: 'fema', label: 'FEMA and NRI' },
  { id: 'markets', label: 'Market calendar' },
];

export const notifications: FinanceNotification[] = [
  {
    id: 'rbi-mpc-stance',
    date: '18 Dec 2026',
    sortDate: '2026-12-18',
    category: 'rbi',
    authority: 'Reserve Bank of India',
    title: 'Monetary Policy Committee liquidity and repo rate review summary',
    summary:
      'Summary note covering policy stance, CPI inflation outlook, and implications for short-duration debt funds, bank deposit rates, and floating-rate loans.',
    impactArea: 'Fixed income, deposits, lending',
    actionNote: 'Review duration laddering across Treasury bills and 3 to 5 year high-grade bond allocations.',
    referenceCode: 'RBI/MPC/2026-12 (Demo)',
  },
  {
    id: 'sebi-sif-framework',
    date: '12 Dec 2026',
    sortDate: '2026-12-12',
    category: 'sebi',
    authority: 'SEBI',
    title: 'Specialized Investment Funds disclosure and investor suitability briefing',
    summary:
      'Key operational highlights on strategy disclosures, risk-band labeling, and minimum investment criteria bridging mutual funds and PMS mandates.',
    impactArea: 'Alternatives, HNI portfolios',
    actionNote: 'Verify liquidity windows, derivative exposure caps, and benchmark comparisons before allocation.',
    referenceCode: 'SEBI/HO/IMD/2026-SIF (Demo)',
  },
  {
    id: 'tax-advance-q3',
    date: '09 Dec 2026',
    sortDate: '2026-12-09',
    category: 'tax',
    authority: 'Income Tax Department',
    title: 'Quarterly advance tax installment reminder for resident and NRI taxpayers',
    summary:
      'Third installment checkpoint covering cumulative tax liability on equity capital gains, dividends, rental receipts, and fixed-income interest.',
    impactArea: 'Tax planning, cash-flow liquidity',
    actionNote: 'Reconcile realized FY gains in AIS and Form 26AS before setting final installment outflow.',
    referenceCode: 'CBDT/AT/Q3-FY27 (Demo)',
  },
  {
    id: 'amfi-sip-flows',
    date: '04 Dec 2026',
    sortDate: '2026-12-04',
    category: 'amfi',
    authority: 'AMFI',
    title: 'Monthly mutual fund industry flows and nomination compliance reminder',
    summary:
      'Overview of equity, hybrid, and passive index inflows alongside ongoing folio nomination updates for joint and single-holder mutual fund accounts.',
    impactArea: 'Mutual funds, folio governance',
    actionNote: 'Confirm nomination choices across every active AMC folio to avoid redemption friction.',
    referenceCode: 'AMFI/CIR/2026-12 (Demo)',
  },
  {
    id: 'fema-lrs-gift',
    date: '27 Nov 2026',
    sortDate: '2026-11-27',
    category: 'fema',
    authority: 'RBI / IFSCA',
    title: 'GIFT City outbound and NRI repatriation documentation checklist',
    summary:
      'Consolidated reference covering Form 15CA/15CB workflow, NRO to NRE transfer limits, and IFSC fund participation pathways for global families.',
    impactArea: 'NRI desk, cross-border wealth',
    actionNote: 'Maintain updated tax residency certificates (TRC) prior to cross-border dividend or fund payouts.',
    referenceCode: 'IFSCA/FEMA/2026-11 (Demo)',
  },
  {
    id: 'sebi-kyc-validation',
    date: '20 Nov 2026',
    sortDate: '2026-11-20',
    category: 'sebi',
    authority: 'SEBI / KRAs',
    title: 'KYC validation status verification across demat and fund folios',
    summary:
      'Advisory checklist for keeping PAN-Aadhaar linkage, mobile number, and email verification current across registered KYC Registration Agencies.',
    impactArea: 'Onboarding, investor access',
    actionNote: 'Check KRA validated status ahead of new SIP mandates, switches, or NFO applications.',
    referenceCode: 'SEBI/KYC/2026-11 (Demo)',
  },
  {
    id: 'market-calendar-fy27',
    date: '14 Nov 2026',
    sortDate: '2026-11-14',
    category: 'markets',
    authority: 'NSE / BSE',
    title: 'Updated settlement holiday schedule and cut-off timings reference',
    summary:
      'Consolidated reference note for equity T+1 settlement windows, mutual fund NAV cut-off timings, and upcoming clearing holidays.',
    impactArea: 'Execution, treasury liquidity',
    actionNote: 'Schedule large liquid fund redemptions and bond settlements one business day ahead of bank holidays.',
    referenceCode: 'EXCH/CAL/2026-Q4 (Demo)',
  },
  {
    id: 'tax-ltcg-review',
    date: '02 Nov 2026',
    sortDate: '2026-11-02',
    category: 'tax',
    authority: 'Ministry of Finance',
    title: 'Capital gains holding-period reference across Indian asset classes',
    summary:
      'Plain-language comparison covering listed equities, equity funds, debt instruments, gold ETFs, and immovable property holding classifications.',
    impactArea: 'Asset allocation, exit planning',
    actionNote: 'Evaluate exit timing alongside holding-period cutoffs before portfolio rebalancing.',
    referenceCode: 'FIN/CG-REF/2026 (Demo)',
  },
];
