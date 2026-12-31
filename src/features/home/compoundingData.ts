export interface CompoundingScenario {
  ratePct: number;
  label: string;
  riskLabel: string;
  nominalValueCr: number;
  realValueCr: number;
  displayValueCr: number;
  gainOverPrincipalCr: number;
  diffFromPrevCr: number | null;
  prevRatePct: number | null;
  multipleOverPrev: number | null;
  multipleOverBase: number;
  multipleOverPrincipal: number;
  finalYearGainCr: number;
  doublingYears: number;
  doublingsCount: number;
  lastTenYearGainSharePct: number;
  ratioOfMax: number;
  barColor: string;
  comparisonLine: string;
  multipleLine: string;
}

export interface GrowthSeriesPoint {
  year: number;
  valuesByRate: Record<number, number>;
}

export interface DragScenario {
  ratePct: number;
  dragPct: number;
  finalValueCr: number;
  lostCr: number;
  lostPct: number;
  retainedRatio: number;
  lostRatio: number;
}

export interface DelayScenario {
  delayYears: number;
  investedYears: number;
  finalValueCr: number;
  lostCr: number;
  lostPct: number;
  retainedRatio: number;
}

export interface SummaryInsights {
  onePctDragCostCr: number;
  onePctDragPct: number;
  lastTenYearsGainSharePct: number;
  baseRealValueCr: number;
  fiveYearDelayCostCr: number;
  referenceRatePct: number;
}

export const COMPOUNDING_PRINCIPAL_CR = 1;
export const COMPOUNDING_YEARS = 25;
export const COMPOUNDING_HORIZONS = [15, 20, 25] as const;
export const COMPOUNDING_RATES = [6, 12, 18, 24] as const;
export const DEFAULT_INFLATION_PCT = 6;
export const REFERENCE_DRAG_RATE_PCT = 12;

export const RATE_BAR_COLORS: Record<number, string> = {
  6: '#94a3b8',
  12: '#4e5df0',
  18: '#242b6e',
  24: '#000652',
};

const RISK_LABELS: Record<number, string> = {
  6: 'Lower risk',
  12: 'Moderate risk',
  18: 'Higher risk',
  24: 'Very high risk',
};

export function formatCrores(valueCr: number): string {
  return `₹${valueCr.toFixed(2)} cr`;
}

export function computeCompoundingScenarios(
  principalCr: number = COMPOUNDING_PRINCIPAL_CR,
  years: number = COMPOUNDING_YEARS,
  rates: readonly number[] = COMPOUNDING_RATES,
  adjustForInflation: boolean = false,
  inflationPct: number = DEFAULT_INFLATION_PCT
): CompoundingScenario[] {
  const safePrincipal = Math.max(0, principalCr);
  const safeYears = Math.max(1, years);
  const sortedRates = [...rates].sort((a, b) => a - b);
  const inflationFactor = adjustForInflation
    ? Math.pow(1 + inflationPct / 100, safeYears)
    : 1;
  const prevInflationFactor = adjustForInflation
    ? Math.pow(1 + inflationPct / 100, safeYears - 1)
    : 1;

  const nominalValues = sortedRates.map(
    (rate) => safePrincipal * Math.pow(1 + rate / 100, safeYears)
  );
  const realValues = sortedRates.map(
    (rate) =>
      (safePrincipal * Math.pow(1 + rate / 100, safeYears)) /
      Math.pow(1 + inflationPct / 100, safeYears)
  );
  const displayValues = nominalValues.map((v) => v / inflationFactor);
  const prevYearDisplayValues = sortedRates.map(
    (rate) =>
      (safePrincipal * Math.pow(1 + rate / 100, safeYears - 1)) / prevInflationFactor
  );
  const baseValue = displayValues[0] ?? 1;
  const maxValue = Math.max(1e-9, ...displayValues);
  const tenYearsEarlier = Math.max(0, safeYears - 10);

  return sortedRates.map((ratePct, idx) => {
    const nominalValueCr = nominalValues[idx];
    const realValueCr = realValues[idx];
    const displayValueCr = displayValues[idx];
    const prevRatePct = idx > 0 ? sortedRates[idx - 1] : null;
    const prevDisplayCr = idx > 0 ? displayValues[idx - 1] : null;
    const diffFromPrevCr = prevDisplayCr !== null ? displayValueCr - prevDisplayCr : null;
    const multipleOverPrev =
      prevDisplayCr !== null && prevDisplayCr > 0 ? displayValueCr / prevDisplayCr : null;
    const multipleOverBase = baseValue > 0 ? displayValueCr / baseValue : 0;
    const multipleOverPrincipal = safePrincipal > 0 ? displayValueCr / safePrincipal : 0;
    const gainOverPrincipalCr = displayValueCr - safePrincipal;
    const finalYearGainCr = displayValueCr - prevYearDisplayValues[idx];

    const doublingYears = ratePct > 0 ? Math.log(2) / Math.log(1 + ratePct / 100) : Infinity;
    const doublingsCount = Number.isFinite(doublingYears) ? safeYears / doublingYears : 0;

    const nominalTenYearsEarlier = safePrincipal * Math.pow(1 + ratePct / 100, tenYearsEarlier);
    const nominalTotalGain = nominalValueCr - safePrincipal;
    const lastTenYearGainSharePct =
      nominalTotalGain > 0 ? ((nominalValueCr - nominalTenYearsEarlier) / nominalTotalGain) * 100 : 0;

    const comparisonLine =
      diffFromPrevCr !== null && prevRatePct !== null
        ? `+${formatCrores(diffFromPrevCr)} over ${prevRatePct}%`
        : adjustForInflation
          ? 'Real purchasing power'
          : 'Starting point';

    const multipleLine =
      multipleOverPrev !== null && prevRatePct !== null
        ? `${multipleOverPrev.toFixed(2)}× the ${prevRatePct}% outcome`
        : adjustForInflation && Math.abs(multipleOverPrincipal - 1) < 0.01
          ? 'No real gain vs inflation'
          : `₹${safePrincipal} cr grows about ${multipleOverPrincipal.toFixed(1)}×`;

    return {
      ratePct,
      label: `${ratePct}% a year`,
      riskLabel: RISK_LABELS[ratePct] ?? 'Higher risk',
      nominalValueCr,
      realValueCr,
      displayValueCr,
      gainOverPrincipalCr,
      diffFromPrevCr,
      prevRatePct,
      multipleOverPrev,
      multipleOverBase,
      multipleOverPrincipal,
      finalYearGainCr,
      doublingYears,
      doublingsCount,
      lastTenYearGainSharePct,
      ratioOfMax: displayValueCr / maxValue,
      barColor: RATE_BAR_COLORS[ratePct] ?? '#242b6e',
      comparisonLine,
      multipleLine,
    };
  });
}

export function computeGrowthSeries(
  principalCr: number = COMPOUNDING_PRINCIPAL_CR,
  years: number = COMPOUNDING_YEARS,
  rates: readonly number[] = COMPOUNDING_RATES,
  adjustForInflation: boolean = false,
  inflationPct: number = DEFAULT_INFLATION_PCT
): GrowthSeriesPoint[] {
  const safePrincipal = Math.max(0, principalCr);
  const safeYears = Math.max(1, Math.round(years));
  const series: GrowthSeriesPoint[] = [];

  for (let yr = 0; yr <= safeYears; yr += 1) {
    const inflationFactor = adjustForInflation ? Math.pow(1 + inflationPct / 100, yr) : 1;
    const valuesByRate: Record<number, number> = {};
    for (const rate of rates) {
      valuesByRate[rate] = (safePrincipal * Math.pow(1 + rate / 100, yr)) / inflationFactor;
    }
    series.push({ year: yr, valuesByRate });
  }

  return series;
}

export function computeDragScenarios(
  principalCr: number = COMPOUNDING_PRINCIPAL_CR,
  years: number = COMPOUNDING_YEARS,
  referenceRatePct: number = REFERENCE_DRAG_RATE_PCT,
  comparisonRates: readonly number[] = [12, 11, 10, 9, 6]
): DragScenario[] {
  const safePrincipal = Math.max(0, principalCr);
  const safeYears = Math.max(1, years);
  const refValue = Math.max(1e-9, safePrincipal * Math.pow(1 + referenceRatePct / 100, safeYears));

  return comparisonRates.map((ratePct) => {
    const finalValueCr = safePrincipal * Math.pow(1 + ratePct / 100, safeYears);
    const lostCr = Math.max(0, refValue - finalValueCr);
    const lostPct = (lostCr / refValue) * 100;
    return {
      ratePct,
      dragPct: referenceRatePct - ratePct,
      finalValueCr,
      lostCr,
      lostPct,
      retainedRatio: finalValueCr / refValue,
      lostRatio: lostCr / refValue,
    };
  });
}

export function computeDelayScenarios(
  principalCr: number = COMPOUNDING_PRINCIPAL_CR,
  totalYears: number = COMPOUNDING_YEARS,
  ratePct: number = REFERENCE_DRAG_RATE_PCT,
  delays: readonly number[] = [0, 5, 10]
): DelayScenario[] {
  const safePrincipal = Math.max(0, principalCr);
  const safeYears = Math.max(1, totalYears);
  const baseValue = Math.max(1e-9, safePrincipal * Math.pow(1 + ratePct / 100, safeYears));

  return delays.map((delayYears) => {
    const investedYears = Math.max(1, safeYears - delayYears);
    const finalValueCr = safePrincipal * Math.pow(1 + ratePct / 100, investedYears);
    const lostCr = Math.max(0, baseValue - finalValueCr);
    return {
      delayYears,
      investedYears,
      finalValueCr,
      lostCr,
      lostPct: (lostCr / baseValue) * 100,
      retainedRatio: finalValueCr / baseValue,
    };
  });
}

export function computeSummaryInsights(
  principalCr: number = COMPOUNDING_PRINCIPAL_CR,
  years: number = COMPOUNDING_YEARS,
  referenceRatePct: number = REFERENCE_DRAG_RATE_PCT,
  inflationPct: number = DEFAULT_INFLATION_PCT
): SummaryInsights {
  const refValue = principalCr * Math.pow(1 + referenceRatePct / 100, years);
  const onePctLower = principalCr * Math.pow(1 + (referenceRatePct - 1) / 100, years);
  const onePctDragCostCr = refValue - onePctLower;
  const onePctDragPct = refValue > 0 ? (onePctDragCostCr / refValue) * 100 : 0;

  const tenYearsEarlier = Math.max(0, years - 10);
  const refTenYearsEarlier = principalCr * Math.pow(1 + referenceRatePct / 100, tenYearsEarlier);
  const totalGain = refValue - principalCr;
  const lastTenYearsGainSharePct =
    totalGain > 0 ? ((refValue - refTenYearsEarlier) / totalGain) * 100 : 0;

  const baseRealValueCr =
    (principalCr * Math.pow(1 + inflationPct / 100, years)) /
    Math.pow(1 + inflationPct / 100, years);

  const delayedFiveYears = principalCr * Math.pow(1 + referenceRatePct / 100, Math.max(1, years - 5));
  const fiveYearDelayCostCr = refValue - delayedFiveYears;

  return {
    onePctDragCostCr,
    onePctDragPct,
    lastTenYearsGainSharePct,
    baseRealValueCr,
    fiveYearDelayCostCr,
    referenceRatePct,
  };
}

export const defaultCompoundingScenarios = computeCompoundingScenarios();
