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
