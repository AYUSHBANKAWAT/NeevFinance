import { useMemo, useState, type CSSProperties } from 'react';
import { ArrowRight, CheckCircle2, Clock3, TrendingDown, TrendingUp } from 'lucide-react';
import { siteConfig } from '../../shared/config/siteConfig';
import type { SectionId } from '../../shared/types/routes';
import {
  COMPOUNDING_HORIZONS,
  COMPOUNDING_PRINCIPAL_CR,
  COMPOUNDING_RATES,
  COMPOUNDING_YEARS,
  DEFAULT_INFLATION_PCT,
  RATE_BAR_COLORS,
  REFERENCE_DRAG_RATE_PCT,
  computeCompoundingScenarios,
  computeDelayScenarios,
  computeDragScenarios,
  computeGrowthSeries,
  computeSummaryInsights,
  formatCrores,
  type CompoundingScenario,
  type GrowthSeriesPoint,
} from './compoundingData';

interface CompoundingSectionProps {
  onNavigate: (section: SectionId) => void;
}

type ChartView = 'outcomes' | 'curve' | 'drag';

const chartTabs: { id: ChartView; label: string }[] = [
  { id: 'outcomes', label: 'Outcomes' },
  { id: 'curve', label: 'Growth over time' },
  { id: 'drag', label: 'Cost of drag & delay' },
];

const whyBullets = [
  'Goal & risk-profile review before product selection',
  'Disciplined mix across mutual funds, debt & protection',
  `AMFI-registered distributor (${siteConfig.arn})`,
];

function GrowthCurvePanel({
  series,
  years,
  adjustForInflation,
}: {
  series: GrowthSeriesPoint[];
  years: number;
  adjustForInflation: boolean;
}) {
  const [focusLower, setFocusLower] = useState(false);
  const [inspectYear, setInspectYear] = useState<number>(years);

  const clampedYear = Math.min(years, Math.max(0, inspectYear));
  const visibleRates = focusLower ? ([6, 12] as const) : COMPOUNDING_RATES;
  const activePoint = series[clampedYear] ?? series[series.length - 1];
  const lowRate = visibleRates[0];
  const highRate = visibleRates[visibleRates.length - 1];
  const activeGap = activePoint.valuesByRate[highRate] - activePoint.valuesByRate[lowRate];

  const width = 680;
  const height = 270;
  const padLeft = 56;
  const padRight = 22;
  const padTop = 20;
  const padBottom = 38;
  const plotW = width - padLeft - padRight;
  const plotH = height - padTop - padBottom;

  const maxVal = Math.max(
    1,
    ...series.flatMap((pt) => visibleRates.map((r) => pt.valuesByRate[r]))
  );
  const stepUnit = maxVal > 100 ? 50 : maxVal > 20 ? 10 : maxVal > 8 ? 5 : 1;
  const niceMax = Math.ceil(maxVal / stepUnit) * stepUnit;
  const formatYTick = (tick: number) =>
    niceMax <= 8 ? `₹${tick.toFixed(tick % 1 === 0 ? 0 : 1)}cr` : `₹${Math.round(tick)}cr`;

  const getX = (yr: number) => padLeft + (yr / Math.max(1, years)) * plotW;
  const getY = (val: number) => padTop + plotH - (val / niceMax) * plotH;

  const inflectionStart = Math.max(0, years - 10);
  const inflectionX = getX(inflectionStart);
  const inspectX = getX(clampedYear);

  const highLinePath = series
    .map((pt, i) => `${i === 0 ? 'M' : 'L'} ${getX(pt.year).toFixed(1)} ${getY(pt.valuesByRate[highRate]).toFixed(1)}`)
    .join(' ');
  const lowLineReverse = [...series]
    .reverse()
    .map((pt) => `L ${getX(pt.year).toFixed(1)} ${getY(pt.valuesByRate[lowRate]).toFixed(1)}`)
    .join(' ');
  const gapAreaPath = `${highLinePath} ${lowLineReverse} Z`;

  const yTicks = [0, 0.25, 0.5, 0.75, 1].map((f) => niceMax * f);
  const xTicks = [0, 5, 10, 15, 20, 25].filter((yr) => yr <= years);
  if (xTicks[xTicks.length - 1] !== years) xTicks.push(years);

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-3 mb-3">
        <p className="text-xs sm:text-sm" style={{ color: 'var(--ink-muted)' }}>
          See how the gap looks small early on, then accelerates sharply in the final 10 years.
        </p>
        <div className="exchange-toggle" role="group" aria-label="Curve range">
          <button
            type="button"
            aria-pressed={!focusLower}
            onClick={() => setFocusLower(false)}
            className="exchange-pill"
          >
            6%–24%
          </button>
          <button
            type="button"
            aria-pressed={focusLower}
            onClick={() => setFocusLower(true)}
            className="exchange-pill"
          >
            Zoom 6% vs 12%
          </button>
        </div>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block"
        role="img"
        aria-label={`Compounding growth curves from Year 0 to Year ${years} for ${visibleRates.join('%, ')}%`}
      >
        {/* Shaded final-10-years acceleration zone */}
        <rect
          x={inflectionX}
          y={padTop}
          width={Math.max(0, width - padRight - inflectionX)}
          height={plotH}
          fill="#4e5df0"
          fillOpacity="0.05"
        />
        <line
          x1={inflectionX}
          y1={padTop}
          x2={inflectionX}
          y2={padTop + plotH}
          stroke="#4e5df0"
          strokeOpacity="0.35"
          strokeWidth="1"
          strokeDasharray="4 4"
        />
        <text
          x={inflectionX + 6}
          y={padTop + 12}
          fill="#242b6e"
          fontSize="11"
          fontWeight="700"
          fontFamily="Manrope, sans-serif"
        >
          Final 10 yrs (acceleration zone)
        </text>

        {/* Horizontal gridlines */}
        {yTicks.map((tick) => {
          const y = getY(tick);
          return (
            <g key={tick}>
              <line
                x1={padLeft}
                y1={y}
                x2={width - padRight}
                y2={y}
                stroke={tick === 0 ? '#000652' : '#d8e0eb'}
                strokeWidth={tick === 0 ? '1.5' : '1'}
              />
              <text
                x={padLeft - 8}
                y={y + 4}
                textAnchor="end"
                fill="#475569"
                fontSize="11"
                fontWeight="600"
                fontFamily="Manrope, sans-serif"
              >
                {formatYTick(tick)}
              </text>
            </g>
          );
        })}

        {/* Gap area between lowest & highest visible curves */}
        <path d={gapAreaPath} fill="#4e5df0" fillOpacity="0.09" />

        {/* Curves */}
        {visibleRates.map((rate) => {
          const d = series
            .map(
              (pt, i) =>
                `${i === 0 ? 'M' : 'L'} ${getX(pt.year).toFixed(1)} ${getY(pt.valuesByRate[rate]).toFixed(1)}`
            )
            .join(' ');
          return (
            <path
              key={rate}
              d={d}
              fill="none"
              stroke={RATE_BAR_COLORS[rate]}
              strokeWidth={rate === highRate ? '3' : '2.25'}
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          );
        })}

        {/* Interactive vertical inspection cursor */}
        <line
          x1={inspectX}
          y1={padTop}
          x2={inspectX}
          y2={padTop + plotH}
          stroke="#000652"
          strokeOpacity="0.35"
          strokeWidth="1.25"
          strokeDasharray="3 3"
        />
        {visibleRates.map((rate) => (
          <circle
            key={rate}
            cx={inspectX}
            cy={getY(activePoint.valuesByRate[rate])}
            r="4.5"
            fill={RATE_BAR_COLORS[rate]}
            stroke="#ffffff"
            strokeWidth="2"
          />
        ))}

        {/* X axis ticks */}
        {xTicks.map((yr) => (
          <text
            key={yr}
            x={getX(yr)}
            y={height - 12}
            textAnchor={yr === 0 ? 'start' : yr === years ? 'end' : 'middle'}
            fill="#304659"
            fontSize="11.5"
            fontWeight="600"
            fontFamily="Manrope, sans-serif"
          >
            Yr {yr}
          </text>
        ))}
      </svg>

      {/* Accessible year scrubber */}
      <div className="mt-3 flex flex-col gap-2 sm:flex-row sm:items-center sm:gap-4">
        <label
          htmlFor="compounding-year-scrubber"
          className="text-xs font-bold shrink-0 tabular-nums"
          style={{ color: 'var(--ink)' }}
        >
          Inspect Year {clampedYear}
        </label>
        <input
          id="compounding-year-scrubber"
          type="range"
          min={0}
          max={years}
          step={1}
          value={clampedYear}
          aria-valuetext={`Year ${clampedYear}`}
          style={
            {
              '--attr-min': 0,
              '--attr-max': years,
              '--control-value': clampedYear,
            } as CSSProperties
          }
          className="wealth-slider flex-1"
          onChange={(e) => setInspectYear(Number(e.target.value))}
        />
        <span className="text-xs font-semibold shrink-0 tabular-nums" style={{ color: 'var(--accent-navy)' }}>
          Spread: {formatCrores(activeGap)}
        </span>
      </div>

      {/* Live readout chips at inspected year */}
      <div className="mt-3 grid grid-cols-2 sm:grid-cols-4 gap-2">
        {visibleRates.map((rate) => (
          <div
            key={rate}
            className="rounded-lg px-3 py-2"
            style={{ backgroundColor: 'var(--surface-subtle)', border: '1px solid var(--border)' }}
          >
            <div className="flex items-center gap-1.5 text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
              <span
                aria-hidden="true"
                className="inline-block h-2 w-2 rounded-full shrink-0"
                style={{ backgroundColor: RATE_BAR_COLORS[rate] }}
              />
              {rate}% {adjustForInflation ? '(real)' : ''}
            </div>
            <p className="mt-0.5 text-sm font-extrabold tabular-nums" style={{ color: 'var(--surface-ink)' }}>
              {formatCrores(activePoint.valuesByRate[rate])}
            </p>
          </div>
        ))}
      </div>
    </div>
  );
}

function DragAndDelayPanel({ years }: { years: number }) {
  const dragRows = useMemo(
    () => computeDragScenarios(COMPOUNDING_PRINCIPAL_CR, years, REFERENCE_DRAG_RATE_PCT, [12, 11, 10, 9, 6]),
    [years]
  );
  const delayRows = useMemo(
    () => computeDelayScenarios(COMPOUNDING_PRINCIPAL_CR, years, REFERENCE_DRAG_RATE_PCT, [0, 5, 10]),
    [years]
  );

  return (
    <div className="flex flex-col gap-6">
      <div>
        <div className="flex flex-wrap items-baseline justify-between gap-2 mb-3">
          <h3 className="text-sm font-extrabold" style={{ color: 'var(--ink)' }}>
            What a small annual drag costs over {years} years
          </h3>
          <span className="text-xs font-semibold" style={{ color: 'var(--ink-subtle)' }}>
            vs {REFERENCE_DRAG_RATE_PCT}% illustrative reference · ₹{COMPOUNDING_PRINCIPAL_CR} cr
          </span>
        </div>

        <ul className="list-none p-0 m-0 flex flex-col gap-3">
          {dragRows.map((row) => (
            <li key={row.ratePct}>
              <div className="flex items-baseline justify-between gap-3 text-xs sm:text-sm tabular-nums">
                <span className="font-bold" style={{ color: 'var(--ink)' }}>
                  {row.ratePct}% a year
                  {row.dragPct > 0 ? (
                    <span className="ml-1.5 font-semibold" style={{ color: 'var(--loss)' }}>
                      (−{row.dragPct}% drag)
                    </span>
                  ) : (
                    <span className="ml-1.5 font-medium" style={{ color: 'var(--ink-subtle)' }}>
                      (reference)
                    </span>
                  )}
                </span>
                <span>
                  <strong style={{ color: 'var(--surface-ink)' }}>{formatCrores(row.finalValueCr)}</strong>
                  {row.lostCr > 0.005 && (
                    <span className="ml-2 font-bold" style={{ color: 'var(--loss)' }}>
                      −{formatCrores(row.lostCr)} ({row.lostPct.toFixed(0)}% less)
                    </span>
                  )}
                </span>
              </div>

              <div
                className="mt-1.5 h-3.5 w-full rounded-full flex overflow-hidden"
                style={{ backgroundColor: '#f1f5f9' }}
                aria-hidden="true"
              >
                <div
                  style={{
                    width: `${Math.max(2, row.retainedRatio * 100)}%`,
                    backgroundColor: row.dragPct === 0 ? '#000652' : '#4e5df0',
                    transition: 'width 320ms var(--ease-out)',
                  }}
                />
                {row.lostRatio > 0 && (
                  <div
                    style={{
                      width: `${row.lostRatio * 100}%`,
                      backgroundColor: 'rgba(195, 17, 17, 0.16)',
                      borderLeft: '1px dashed rgba(195, 17, 17, 0.6)',
                      transition: 'width 320ms var(--ease-out)',
                    }}
                  />
                )}
              </div>
            </li>
          ))}
        </ul>

        <div className="mt-2.5 flex flex-wrap items-center gap-4 text-xs" style={{ color: 'var(--ink-subtle)' }}>
          <span className="inline-flex items-center gap-1.5">
            <span className="inline-block h-2.5 w-2.5 rounded-sm" style={{ backgroundColor: '#4e5df0' }} />
            Final value reached
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span
              className="inline-block h-2.5 w-2.5 rounded-sm"
              style={{ backgroundColor: 'rgba(195, 17, 17, 0.16)', border: '1px dashed rgba(195, 17, 17, 0.65)' }}
            />
            Lost compounding gap
          </span>
        </div>
      </div>

      <div className="pt-5" style={{ borderTop: '1px solid var(--border)' }}>
        <div className="flex items-baseline justify-between gap-2 mb-3">
          <h3 className="text-sm font-extrabold inline-flex items-center gap-1.5" style={{ color: 'var(--ink)' }}>
            <Clock3 size={15} strokeWidth={2} style={{ color: 'var(--accent)' }} />
            What waiting costs at {REFERENCE_DRAG_RATE_PCT}% assumed rate
          </h3>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
          {delayRows.map((row) => (
            <div
              key={row.delayYears}
              className="rounded-lg p-3.5"
              style={{
                backgroundColor: row.delayYears === 0 ? 'rgba(78, 93, 240, 0.06)' : 'var(--surface-subtle)',
                border:
                  row.delayYears === 0
                    ? '1px solid rgba(78, 93, 240, 0.3)'
                    : '1px solid var(--border)',
              }}
            >
              <p className="text-xs font-bold" style={{ color: 'var(--ink-muted)' }}>
                {row.delayYears === 0
                  ? `Start now (${row.investedYears} yrs)`
                  : `Wait ${row.delayYears} yrs (${row.investedYears} yrs)`}
              </p>
              <p className="mt-1 text-lg font-extrabold tabular-nums" style={{ color: 'var(--surface-ink)' }}>
                {formatCrores(row.finalValueCr)}
              </p>
              <p
                className="mt-0.5 text-xs font-semibold tabular-nums"
                style={{ color: row.delayYears === 0 ? 'var(--gain)' : 'var(--loss)' }}
              >
                {row.delayYears === 0
                  ? 'Full compounding window'
                  : `−${formatCrores(row.lostCr)} (${row.lostPct.toFixed(0)}% lost)`}
              </p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

function OutcomesBarPanel({
  scenarios,
  years,
  adjustForInflation,
}: {
  scenarios: CompoundingScenario[];
  years: number;
  adjustForInflation: boolean;
}) {
  const [hoveredRate, setHoveredRate] = useState<number | null>(null);
  const [pinnedRate, setPinnedRate] = useState<number | null>(null);
  const selectedRate = hoveredRate ?? pinnedRate;

  const base = scenarios[0];
  const top = scenarios[scenarios.length - 1];
  const spreadCr = top.displayValueCr - base.displayValueCr;
  const activeScenario =
    selectedRate !== null ? scenarios.find((s) => s.ratePct === selectedRate) ?? null : null;

  return (
    <div>
      {/* Takeaway banner right above the bars so the message hits instantly */}
      <div
        className="mb-5 flex flex-wrap items-center justify-between gap-2 rounded-lg px-3.5 py-2.5 text-xs sm:text-sm tabular-nums"
        style={{ backgroundColor: 'rgba(78, 93, 240, 0.06)', border: '1px solid rgba(78, 93, 240, 0.18)' }}
      >
        <span className="inline-flex items-center gap-1.5 font-bold" style={{ color: 'var(--surface-ink)' }}>
          <TrendingUp size={15} strokeWidth={2.2} style={{ color: 'var(--accent-indigo)' }} />
          {adjustForInflation
            ? `In today's money (${DEFAULT_INFLATION_PCT}% inflation): 6% leaves ${formatCrores(base.displayValueCr)} real · 24% reaches ${formatCrores(top.displayValueCr)}`
            : `6% → 24% spread over ${years} yrs: ${formatCrores(spreadCr)} (${top.multipleOverBase.toFixed(2)}×)`}
        </span>
        <span className="font-semibold" style={{ color: 'var(--ink-subtle)' }}>
          Invested: ₹{COMPOUNDING_PRINCIPAL_CR}.00 cr once
        </span>
      </div>

      {/* Responsive proportional bar chart with subtle horizontal guide gridlines */}
      <div className="relative">
        <div className="compounding-gridlines" aria-hidden="true">
          <span />
          <span />
          <span />
        </div>

        <ul
          aria-label={`Illustrative ${years}-year compounding comparison for ₹${COMPOUNDING_PRINCIPAL_CR} crore`}
          className="compounding-chart-grid relative z-10 list-none p-0 m-0"
        >
          {scenarios.map((scenario) => {
            const isSelected = selectedRate === scenario.ratePct;
            const isDimmed = selectedRate !== null && !isSelected;
            const barStyle = {
              '--bar-ratio': scenario.ratioOfMax,
              '--bar-color': scenario.barColor,
            } as CSSProperties;

            return (
              <li key={scenario.ratePct} className="min-w-0">
                <button
                  type="button"
                  aria-pressed={pinnedRate === scenario.ratePct}
                  onClick={() =>
                    setPinnedRate((prev) =>
                      prev === scenario.ratePct ? null : scenario.ratePct
                    )
                  }
                  onMouseEnter={() => setHoveredRate(scenario.ratePct)}
                  onMouseLeave={() => setHoveredRate(null)}
                  onFocus={() => setHoveredRate(scenario.ratePct)}
                  onBlur={() => setHoveredRate(null)}
                  className={`compounding-item-btn w-full text-left sm:text-center cursor-pointer ${
                    isDimmed ? 'is-dimmed' : ''
                  } ${isSelected ? 'is-selected' : ''}`}
                  style={barStyle}
                >
                  <div className="compounding-bar-track">
                    <span
                      className="compounding-value tabular-nums"
                      style={{ color: 'var(--surface-ink)' }}
                    >
                      {formatCrores(scenario.displayValueCr)}
                    </span>
                    <div className="compounding-fill-wrap" aria-hidden="true">
                      <span className="compounding-bar-fill" />
                    </div>
                  </div>

                  <div className="compounding-meta">
                    <span
                      className="block text-sm font-extrabold tabular-nums"
                      style={{ color: 'var(--ink)' }}
                    >
                      {scenario.label}
                    </span>
                    <span
                      className="block mt-0.5 text-[11px] font-bold"
                      style={{ color: scenario.ratePct >= 18 ? 'var(--accent-navy)' : 'var(--ink-subtle)' }}
                    >
                      {scenario.riskLabel}
                    </span>
                    <span
                      className="block mt-1.5 text-xs font-semibold tabular-nums"
                      style={{ color: 'var(--ink-muted)' }}
                    >
                      {scenario.comparisonLine}
                    </span>
                    <span
                      className="block mt-0.5 text-xs tabular-nums"
                      style={{ color: 'var(--ink-subtle)' }}
                    >
                      {scenario.multipleLine}
                    </span>
                    <span
                      className="block mt-1 text-[11px] font-semibold tabular-nums"
                      style={{ color: 'var(--accent)' }}
                    >
                      Doubles every {scenario.doublingYears.toFixed(1)} yrs
                    </span>
                  </div>
                </button>
              </li>
            );
          })}
        </ul>
      </div>

      {/* Live breakdown strip */}
      <div
        className="mt-4 pt-3.5 flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm tabular-nums"
        style={{ borderTop: '1px solid var(--border)', color: 'var(--ink-muted)' }}
        aria-live="polite"
      >
        {activeScenario ? (
          <>
            <p style={{ color: 'var(--ink)' }}>
              <strong>{activeScenario.label}:</strong>{' '}
              {formatCrores(activeScenario.displayValueCr)}
              {adjustForInflation ? " in today's money" : ''} ·{' '}
              {activeScenario.doublingsCount.toFixed(1)} doublings ·{' '}
              {activeScenario.lastTenYearGainSharePct.toFixed(0)}% of gain arrives in last 10 yrs
            </p>
            <p className="font-semibold" style={{ color: 'var(--accent-navy)' }}>
              Year {years} alone: +{formatCrores(activeScenario.finalYearGainCr)}
            </p>
          </>
        ) : (
          <>
            <p>
              In Year {years} alone, the {top.ratePct}% curve adds{' '}
              <strong style={{ color: 'var(--ink)' }}>+{formatCrores(top.finalYearGainCr)}</strong>{' '}
              vs +{formatCrores(base.finalYearGainCr)} at {base.ratePct}%.
            </p>
            <p style={{ color: 'var(--ink-subtle)' }}>
              Hover or select any bar for its doubling &amp; year-{years} detail.
            </p>
          </>
        )}
      </div>
    </div>
  );
}

export function CompoundingSection({ onNavigate }: CompoundingSectionProps) {
  const [years, setYears] = useState<number>(COMPOUNDING_YEARS);
  const [view, setView] = useState<ChartView>('outcomes');
  const [adjustForInflation, setAdjustForInflation] = useState(false);

  const scenarios = useMemo(
    () =>
      computeCompoundingScenarios(
        COMPOUNDING_PRINCIPAL_CR,
        years,
        COMPOUNDING_RATES,
        adjustForInflation,
        DEFAULT_INFLATION_PCT
      ),
    [years, adjustForInflation]
  );

  const series = useMemo(
    () =>
      computeGrowthSeries(
        COMPOUNDING_PRINCIPAL_CR,
        years,
        COMPOUNDING_RATES,
        adjustForInflation,
        DEFAULT_INFLATION_PCT
      ),
    [years, adjustForInflation]
  );

  const insights = useMemo(
    () =>
      computeSummaryInsights(
        COMPOUNDING_PRINCIPAL_CR,
        years,
        REFERENCE_DRAG_RATE_PCT,
        DEFAULT_INFLATION_PCT
      ),
    [years]
  );

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight'
          ? (idx + 1) % chartTabs.length
          : (idx - 1 + chartTabs.length) % chartTabs.length;
      setView(chartTabs[nextIdx].id);
      document.getElementById(`compounding-tab-${chartTabs[nextIdx].id}`)?.focus();
    }
  };

  return (
    <div
      id="why-us"
      className="sky-card p-5 sm:p-8 scroll-mt-[var(--header-height)]"
      style={{ scrollMarginTop: 'var(--header-height)' }}
    >
      {/* Top Header + Horizon selector */}
      <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
        <div className="max-w-[700px]">
          <h2 className="text-xl sm:text-2xl lg:text-[1.7rem] font-extrabold tracking-tight leading-tight" style={{ color: 'var(--ink)' }}>
            ₹{COMPOUNDING_PRINCIPAL_CR} crore,{' '}
            <span className="text-sky-gradient">{years} years:</span>{' '}
            what difference does the rate make?
          </h2>
          <p className="mt-2 type-sm prose-measure" style={{ color: 'var(--ink-muted)' }}>
            Small annual rate differences turn into very large wealth gaps over time. Explore the outcomes, growth curve, and silent cost of delay or drag.
          </p>
        </div>

        <div className="flex items-center gap-2.5 self-start lg:self-auto shrink-0">
          <span className="text-xs font-bold" style={{ color: 'var(--ink-subtle)' }}>
            Horizon
          </span>
          <div className="exchange-toggle" role="group" aria-label="Time horizon in years">
            {COMPOUNDING_HORIZONS.map((h) => (
              <button
                key={h}
                type="button"
                aria-pressed={years === h}
                onClick={() => setYears(h)}
                className="exchange-pill tabular-nums"
              >
                {h} yrs
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* View tabs + Inflation lens toggle */}
      <div
        className="mt-5 flex flex-wrap items-center justify-between gap-3 pb-0"
        style={{ borderBottom: '1px solid var(--border)' }}
      >
        <div role="tablist" aria-label="Compounding view" className="flex items-center gap-5 overflow-x-auto">
          {chartTabs.map((tab, idx) => {
            const isSelected = view === tab.id;
            return (
              <button
                key={tab.id}
                id={`compounding-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                tabIndex={isSelected ? 0 : -1}
                onClick={() => setView(tab.id)}
                onKeyDown={(e) => handleTabKeyDown(e, idx)}
                className="relative py-2.5 text-sm font-bold whitespace-nowrap cursor-pointer transition-colors duration-150"
                style={{
                  background: 'transparent',
                  border: 0,
                  color: isSelected ? 'var(--ink)' : 'var(--ink-subtle)',
                  borderBottom: isSelected ? '2.5px solid var(--accent)' : '2.5px solid transparent',
                  marginBottom: '-1px',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {view !== 'drag' && (
          <button
            type="button"
            role="switch"
            aria-checked={adjustForInflation}
            onClick={() => setAdjustForInflation((prev) => !prev)}
            className="mb-1.5 inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-bold cursor-pointer transition-colors duration-150"
            style={{
              backgroundColor: adjustForInflation ? 'var(--surface-ink)' : 'var(--surface-subtle)',
              color: adjustForInflation ? '#ffffff' : 'var(--ink-muted)',
              border: adjustForInflation ? '1px solid var(--surface-ink)' : '1px solid var(--border)',
            }}
          >
            <span
              aria-hidden="true"
              className="inline-block h-2 w-2 rounded-full"
              style={{ backgroundColor: adjustForInflation ? '#b7c2ff' : '#94a3b8' }}
            />
            Today&apos;s money ({DEFAULT_INFLATION_PCT}% inflation)
          </button>
        )}
      </div>

      {/* Main 12-column showcase: Visualization (8) + Why Choose Us Bridge (4) */}
      <div className="mt-6 grid grid-cols-1 gap-6 lg:grid-cols-12 items-start">
        <div
          className="lg:col-span-8 min-w-0"
          role="tabpanel"
          aria-labelledby={`compounding-tab-${view}`}
        >
          {view === 'outcomes' && (
            <OutcomesBarPanel
              scenarios={scenarios}
              years={years}
              adjustForInflation={adjustForInflation}
            />
          )}
          {view === 'curve' && (
            <GrowthCurvePanel
              series={series}
              years={years}
              adjustForInflation={adjustForInflation}
            />
          )}
          {view === 'drag' && <DragAndDelayPanel years={years} />}
        </div>

        {/* Right column: crisp "Why choose us" decision panel */}
        <aside
          className="lg:col-span-4 rounded-xl p-5 flex flex-col justify-between gap-5 border border-l-4"
          style={{
            backgroundColor: 'var(--surface-subtle)',
            borderColor: 'var(--border)',
            borderLeftColor: 'var(--accent-navy)',
          }}
        >
          <div>
            <h3 className="text-base sm:text-lg font-extrabold leading-snug" style={{ color: 'var(--surface-ink)' }}>
              Is your money working in line with your goals?
            </h3>
            <p className="mt-2 text-xs sm:text-sm leading-relaxed" style={{ color: 'var(--ink-muted)' }}>
              We help you review your investments, understand your risk profile and build an asset mix suited to your horizon. Higher potential returns carry higher risk, including loss of capital.
            </p>

            {/* 3 crisp data takeaways linked to selected horizon */}
            <div
              className="mt-4 py-3.5 grid grid-cols-1 gap-3"
              style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
            >
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-semibold inline-flex items-center gap-1" style={{ color: 'var(--ink-muted)' }}>
                  <TrendingDown size={13} strokeWidth={2} style={{ color: 'var(--loss)' }} />
                  Cost of 1% drag (12%→11%)
                </span>
                <span className="text-sm font-extrabold tabular-nums shrink-0" style={{ color: 'var(--loss)' }}>
                  −{formatCrores(insights.onePctDragCostCr)}
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  12% gain in last 10 yrs
                </span>
                <span className="text-sm font-extrabold tabular-nums shrink-0" style={{ color: 'var(--surface-ink)' }}>
                  {insights.lastTenYearsGainSharePct.toFixed(0)}%
                </span>
              </div>
              <div className="flex items-baseline justify-between gap-3">
                <span className="text-xs font-semibold" style={{ color: 'var(--ink-muted)' }}>
                  6% return at 6% inflation
                </span>
                <span className="text-sm font-extrabold tabular-nums shrink-0" style={{ color: 'var(--surface-ink)' }}>
                  0% real gain
                </span>
              </div>
            </div>

            {/* 3 concise value bullets */}
            <ul className="mt-4 list-none p-0 m-0 flex flex-col gap-2">
              {whyBullets.map((item) => (
                <li
                  key={item}
                  className="flex items-start gap-2 text-xs sm:text-sm font-semibold"
                  style={{ color: 'var(--ink)' }}
                >
                  <CheckCircle2
                    size={15}
                    strokeWidth={2.2}
                    className="mt-0.5 shrink-0"
                    style={{ color: 'var(--accent)' }}
                  />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col gap-2">
            <button
              type="button"
              onClick={() => onNavigate('contact')}
              className="btn-primary-light w-full"
            >
              Review my portfolio
              <ArrowRight size={16} strokeWidth={2} />
            </button>
            <button
              type="button"
              onClick={() => onNavigate('calculators')}
              className="text-xs sm:text-sm font-bold py-1.5 text-center cursor-pointer bg-transparent border-0 hover:underline"
              style={{ color: 'var(--accent)' }}
            >
              Run your own numbers in calculators
            </button>
          </div>
        </aside>
      </div>

      {/* Compliance footnote */}
      <p className="mt-5 pt-4 text-xs leading-relaxed" style={{ borderTop: '1px solid var(--border)', color: 'var(--ink-subtle)' }}>
        Illustration of compound interest only. The rates (including the {REFERENCE_DRAG_RATE_PCT}% reference in the drag &amp; delay view) are assumptions, not forecasts, indicative returns or returns of any product or scheme. No return is assured. Figures ignore taxes and costs{adjustForInflation ? `; deflated using ${DEFAULT_INFLATION_PCT}% assumed annual inflation` : ' and inflation'}. Mutual fund investments are subject to market risks; read all scheme related documents carefully.
      </p>
    </div>
  );
}

export default CompoundingSection;
