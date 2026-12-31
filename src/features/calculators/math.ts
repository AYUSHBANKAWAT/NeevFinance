export interface ChartPoint {
  year: number;
  primary: number;
  secondary: number;
}

export interface CalcResult {
  points: ChartPoint[];
  finalValue: number;
  metricA: number;
  metricB: number;
  horizonYears: number;
}

export function computeSip(monthly: number, ratePct: number, years: number): CalcResult {
  const r = ratePct / 100 / 12;
  let balance = 0;
  let invested = 0;
  const points: ChartPoint[] = [{ year: 0, primary: 0, secondary: 0 }];
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      balance = (balance + monthly) * (1 + r);
      invested += monthly;
    }
    points.push({ year: y, primary: balance, secondary: invested });
  }
  return {
    points,
    finalValue: balance,
    metricA: invested,
    metricB: Math.max(0, balance - invested),
    horizonYears: years,
  };
}

export function computeStepUpSip(
  monthly: number,
  stepUpPct: number,
  ratePct: number,
  years: number
): CalcResult {
  const r = ratePct / 100 / 12;
  let balance = 0;
  let invested = 0;
  let currentSip = monthly;
  const points: ChartPoint[] = [{ year: 0, primary: 0, secondary: 0 }];
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      balance = (balance + currentSip) * (1 + r);
      invested += currentSip;
    }
    points.push({ year: y, primary: balance, secondary: invested });
    currentSip *= 1 + stepUpPct / 100;
  }
  return {
    points,
    finalValue: balance,
    metricA: invested,
    metricB: Math.max(0, balance - invested),
    horizonYears: years,
  };
}

export function computeSwp(
  corpus: number,
  monthlyWithdrawal: number,
  ratePct: number,
  years: number
): CalcResult {
  const r = ratePct / 100 / 12;
  let balance = corpus;
  let totalWithdrawn = 0;
  const points: ChartPoint[] = [{ year: 0, primary: corpus, secondary: 0 }];
  for (let y = 1; y <= years; y++) {
    for (let m = 0; m < 12; m++) {
      if (balance > 0) {
        balance = balance * (1 + r) - monthlyWithdrawal;
        if (balance < 0) {
          totalWithdrawn += monthlyWithdrawal + balance;
          balance = 0;
        } else {
          totalWithdrawn += monthlyWithdrawal;
        }
      }
    }
    points.push({ year: y, primary: Math.max(0, balance), secondary: totalWithdrawn });
  }
  return {
    points,
    finalValue: Math.max(0, balance),
    metricA: totalWithdrawn,
    metricB: corpus,
    horizonYears: years,
  };
}

export function computeRetirement(
  currentAge: number,
  retireAge: number,
  monthlyExpense: number,
  inflationPct: number,
  ratePct: number
): CalcResult {
  const horizon = Math.max(1, retireAge - currentAge);
  const futureMonthly = monthlyExpense * Math.pow(1 + inflationPct / 100, horizon);
  const requiredCorpus = futureMonthly * 12 * 25;
  const r = ratePct / 100 / 12;
  const n = horizon * 12;
  const factor = r === 0 ? n : (Math.pow(1 + r, n) - 1) / r;
  const neededSip = requiredCorpus / (factor * (1 + r));
  const points: ChartPoint[] = [{ year: 0, primary: 0, secondary: requiredCorpus }];
  let bal = 0;
  for (let y = 1; y <= horizon; y++) {
    for (let m = 0; m < 12; m++) {
      bal = (bal + neededSip) * (1 + r);
    }
    points.push({ year: y, primary: bal, secondary: requiredCorpus });
  }
  return {
    points,
    finalValue: requiredCorpus,
    metricA: futureMonthly,
    metricB: neededSip,
    horizonYears: horizon,
  };
}

export const MAX_SOLVED_INPUT = 100_000_000;

export function solveSipMonthly(
  targetCorpus: number,
  ratePct: number,
  years: number
): number {
  const safeTarget = Math.max(0, targetCorpus);
  const unitFinal = computeSip(1, ratePct, Math.max(1, years)).finalValue;
  if (unitFinal <= 0) return 0;
  return Math.min(MAX_SOLVED_INPUT, Math.max(0, Math.round(safeTarget / unitFinal)));
}

export function solveStepUpSipMonthly(
  targetCorpus: number,
  stepUpPct: number,
  ratePct: number,
  years: number
): number {
  const safeTarget = Math.max(0, targetCorpus);
  const unitFinal = computeStepUpSip(1, stepUpPct, ratePct, Math.max(1, years)).finalValue;
  if (unitFinal <= 0) return 0;
  return Math.min(MAX_SOLVED_INPUT, Math.max(0, Math.round(safeTarget / unitFinal)));
}

export interface SwpSolveResult {
  withdrawal: number;
  maxPossibleBalance: number;
  isClampedToZero: boolean;
}

export function solveSwpWithdrawal(
  corpus: number,
  targetBalance: number,
  ratePct: number,
  years: number
): SwpSolveResult {
  const safeCorpus = Math.max(0, corpus);
  const safeTarget = Math.max(0, targetBalance);
  const r = ratePct / 100 / 12;
  const n = Math.max(1, Math.round(years)) * 12;
  const growth = r === 0 ? 1 : Math.pow(1 + r, n);
  const maxPossibleBalance = safeCorpus * growth;

  if (safeTarget >= maxPossibleBalance) {
    return {
      withdrawal: 0,
      maxPossibleBalance,
      isClampedToZero: true,
    };
  }

  const annuity = r === 0 ? n : (growth - 1) / r;
  const rawWithdrawal = (maxPossibleBalance - safeTarget) / annuity;
  return {
    withdrawal: Math.min(MAX_SOLVED_INPUT, Math.max(0, Math.round(rawWithdrawal))),
    maxPossibleBalance,
    isClampedToZero: false,
  };
}

export function solveRetirementMonthlyExpense(
  targetCorpus: number,
  currentAge: number,
  retireAge: number,
  inflationPct: number
): number {
  const safeTarget = Math.max(0, targetCorpus);
  const horizon = Math.max(1, retireAge - currentAge);
  const factor = 12 * 25 * Math.pow(1 + inflationPct / 100, horizon);
  if (factor <= 0) return 0;
  return Math.min(MAX_SOLVED_INPUT, Math.max(0, Math.round(safeTarget / factor)));
}

/**
 * Parses INR target amounts with optional commas, currency prefixes, and suffixes:
 * e.g. "15000000", "1,50,00,000", "INR 1.5 Cr", "₹85 L", "75 lakh", "50k".
 */
export function parseInrAmount(raw: string): number | null {
  const cleaned = raw
    .trim()
    .toLowerCase()
    .replace(/^(?:inr|rs\.?|₹)\s*/i, '')
    .replaceAll(',', '')
    .trim();

  if (!cleaned) return null;

  const match =
    /^((?:\d+(?:\.\d+)?|\.\d+))\s*(cr|crore|crores|l|lac|lacs|lakh|lakhs|k|thousand)?$/.exec(
      cleaned
    );
  if (!match) return null;

  const base = Number(match[1]);
  if (!Number.isFinite(base) || base < 0) return null;

  const unit = match[2];
  let multiplier = 1;
  if (unit === 'cr' || unit === 'crore' || unit === 'crores') {
    multiplier = 1e7;
  } else if (
    unit === 'l' ||
    unit === 'lac' ||
    unit === 'lacs' ||
    unit === 'lakh' ||
    unit === 'lakhs'
  ) {
    multiplier = 1e5;
  } else if (unit === 'k' || unit === 'thousand') {
    multiplier = 1e3;
  }

  const value = base * multiplier;
  if (!Number.isFinite(value)) return null;
  return Math.round(value);
}
