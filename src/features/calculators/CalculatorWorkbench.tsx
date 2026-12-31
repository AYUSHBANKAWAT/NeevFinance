import { useEffect, useMemo, useRef, useState, type CSSProperties } from 'react';
import {
  ArrowUpRight,
  GraduationCap,
  Heart,
  Home,
  Pencil,
  Plane,
  Repeat,
  Sunset,
  TrendingUp,
  type LucideIcon,
} from 'lucide-react';
import { formatINR } from '../../shared/utils/format';
import {
  computeRetirement,
  computeSip,
  computeStepUpSip,
  computeSwp,
  parseInrAmount,
  solveRetirementMonthlyExpense,
  solveSipMonthly,
  solveStepUpSipMonthly,
  solveSwpWithdrawal,
  type ChartPoint,
} from './math';

type CalcMode = 'sip' | 'stepup' | 'swp' | 'retirement';

const modes: { id: CalcMode; label: string; Icon: LucideIcon }[] = [
  { id: 'sip', label: 'SIP wealth creation', Icon: TrendingUp },
  { id: 'stepup', label: 'Step-up SIP', Icon: ArrowUpRight },
  { id: 'swp', label: 'SWP income', Icon: Repeat },
  { id: 'retirement', label: 'Retirement plan', Icon: Sunset },
];

const goalPresets = [
  { label: 'Child education', monthly: 20000, rate: 12, years: 15, Icon: GraduationCap },
  { label: 'Child wedding', monthly: 15000, rate: 11, years: 18, Icon: Heart },
  { label: 'Dream home', monthly: 50000, rate: 12, years: 10, Icon: Home },
  { label: 'Dream vacation', monthly: 10000, rate: 9, years: 4, Icon: Plane },
];

interface SliderRowProps {
  id: string;
  label: string;
  value: number;
  min: number;
  max: number;
  step: number;
  displayValue: string;
  onChange: (value: number) => void;
}

function SliderRow({ id, label, value, min, max, step, displayValue, onChange }: SliderRowProps) {
  const clampedValue = Math.min(max, Math.max(min, value));
  const style = {
    '--attr-min': min,
    '--attr-max': max,
    '--control-value': clampedValue,
  } as CSSProperties;

  return (
    <div className="py-3">
      <div className="flex items-baseline justify-between gap-4">
        <label htmlFor={id} className="type-sm font-semibold" style={{ color: 'var(--ink)' }}>
          {label}
        </label>
        <span className="type-body font-bold tabular-nums" style={{ color: 'var(--accent)' }}>
          {displayValue}
        </span>
      </div>
      <input
        id={id}
        type="range"
        min={min}
        max={max}
        step={step}
        value={clampedValue}
        aria-valuetext={displayValue}
        style={style}
        className="wealth-slider mt-1"
        onChange={(e) => onChange(Number(e.target.value))}
      />
      <div className="flex justify-between type-sm tabular-nums" style={{ color: 'var(--ink-muted)' }}>
        <span>{min}</span>
        <span>{max}</span>
      </div>
    </div>
  );
}

interface EditableTargetAmountProps {
  id: string;
  label: string;
  value: number;
  displayValue: string;
  allowZero: boolean;
  helperText: string;
  feedbackText: string | null;
  onCommit: (nextAmount: number) => void;
}

function EditableTargetAmount({
  id,
  label,
  value,
  displayValue,
  allowZero,
  helperText,
  feedbackText,
  onCommit,
}: EditableTargetAmountProps) {
  const [editing, setEditing] = useState(false);
  const [draft, setDraft] = useState('');
  const [error, setError] = useState<string | null>(null);
  const skipNextBlurRef = useRef(false);

  useEffect(() => {
    setEditing(false);
    setError(null);
    skipNextBlurRef.current = false;
  }, [id]);

  const startEditing = () => {
    skipNextBlurRef.current = false;
    setDraft(String(Math.round(value)));
    setError(null);
    setEditing(true);
  };

  const commitDraft = (): boolean => {
    if (skipNextBlurRef.current) {
      skipNextBlurRef.current = false;
      return false;
    }
    if (!editing) return false;
    const parsed = parseInrAmount(draft);
    if (parsed === null || (!allowZero && parsed <= 0)) {
      setError(
        allowZero
          ? 'Enter a valid amount (e.g. 0, 1.5 cr, or 5000000).'
          : 'Enter a positive amount (e.g. 1.5 cr, 80 L, or 5000000).'
      );
      return false;
    }
    skipNextBlurRef.current = true;
    setError(null);
    setEditing(false);
    onCommit(parsed);
    return true;
  };

  const cancelEditing = () => {
    skipNextBlurRef.current = true;
    setError(null);
    setEditing(false);
  };

  const previewAmount = editing ? parseInrAmount(draft) : null;

  return (
    <div>
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <label htmlFor={id} className="type-sm font-medium" style={{ color: 'var(--ink-muted)' }}>
          {label}
        </label>
        <span className="text-xs font-semibold" style={{ color: 'var(--accent)' }}>
          Click to edit target
        </span>
      </div>

      <div className="mt-1.5 flex items-center gap-2">
        <div
          className="relative flex-1 max-w-[22rem] flex items-center rounded-lg px-3 py-1.5 transition-[border-color,box-shadow] duration-150"
          style={{
            backgroundColor: editing ? '#ffffff' : 'var(--surface-subtle)',
            border: error
              ? '1.5px solid var(--loss)'
              : editing
                ? '1.5px solid var(--accent-indigo)'
                : '1.5px solid var(--border)',
            boxShadow: editing ? '0 0 0 3px rgba(78, 93, 240, 0.14)' : 'none',
          }}
        >
          {editing && (
            <span
              aria-hidden="true"
              className="mr-1.5 text-sm font-bold shrink-0"
              style={{ color: 'var(--ink-muted)' }}
            >
              INR
            </span>
          )}
          <input
            id={id}
            type="text"
            inputMode="decimal"
            value={editing ? draft : displayValue}
            onFocus={(e) => {
              if (!editing) {
                startEditing();
                requestAnimationFrame(() => e.target.select());
              }
            }}
            onChange={(e) => {
              setDraft(e.target.value);
              if (error) setError(null);
            }}
            onBlur={commitDraft}
            onKeyDown={(e) => {
              if (e.key === 'Enter') {
                e.preventDefault();
                if (commitDraft()) {
                  e.currentTarget.blur();
                }
              } else if (e.key === 'Escape') {
                e.preventDefault();
                cancelEditing();
                e.currentTarget.blur();
              }
            }}
            aria-invalid={error ? 'true' : undefined}
            aria-describedby={`${id}-hint`}
            className="w-full min-w-0 bg-transparent border-0 outline-none type-heading tabular-nums p-0"
            style={{ color: 'var(--surface-ink)' }}
          />
          {!editing && (
            <Pencil
              size={16}
              strokeWidth={2}
              aria-hidden="true"
              className="ml-2 shrink-0 pointer-events-none"
              style={{ color: 'var(--accent)' }}
            />
          )}
        </div>
      </div>

      <p
        id={`${id}-hint`}
        className="mt-1.5 text-xs tabular-nums"
        style={{ color: error ? 'var(--loss)' : 'var(--ink-subtle)' }}
        aria-live="polite"
      >
        {error
          ? error
          : editing
            ? previewAmount !== null
              ? `= ${formatINR(previewAmount)} · Press Enter to apply (Esc to cancel)`
              : 'Supports plain numbers or shorthand like 1.5 cr, 80 L, 50k'
            : feedbackText ?? helperText}
      </p>
    </div>
  );
}

function GrowthChart({
  points,
  primaryLabel,
  secondaryLabel,
}: {
  points: ChartPoint[];
  primaryLabel: string;
  secondaryLabel: string;
}) {
  const width = 640;
  const height = 240;
  const padX = 16;
  const padTop = 20;
  const padBottom = 34;

  const maxVal = Math.max(1, ...points.map((p) => Math.max(p.primary, p.secondary)));
  const getX = (idx: number) =>
    points.length <= 1 ? padX : padX + (idx / (points.length - 1)) * (width - padX * 2);
  const getY = (val: number) =>
    height - padBottom - (val / maxVal) * (height - padTop - padBottom);

  const primaryLine = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(p.primary).toFixed(1)}`)
    .join(' ');
  const primaryArea = `${primaryLine} L ${getX(points.length - 1).toFixed(1)} ${(height - padBottom).toFixed(1)} L ${getX(0).toFixed(1)} ${(height - padBottom).toFixed(1)} Z`;
  const secondaryLine = points
    .map((p, i) => `${i === 0 ? 'M' : 'L'} ${getX(i).toFixed(1)} ${getY(p.secondary).toFixed(1)}`)
    .join(' ');

  const xTicks =
    points.length <= 5
      ? points
      : [points[0], points[Math.floor((points.length - 1) / 2)], points[points.length - 1]];

  return (
    <div className="mt-6">
      <div className="flex flex-wrap items-center gap-6 mb-3 type-sm">
        <span className="inline-flex items-center gap-2" style={{ color: 'var(--ink)' }}>
          <span className="inline-block h-2.5 w-2.5" style={{ backgroundColor: 'var(--accent)' }} />
          {primaryLabel}
        </span>
        <span className="inline-flex items-center gap-2" style={{ color: 'var(--ink-muted)' }}>
          <span className="inline-block h-2.5 w-2.5" style={{ backgroundColor: 'var(--surface-ink)' }} />
          {secondaryLabel}
        </span>
      </div>

      <svg
        viewBox={`0 0 ${width} ${height}`}
        className="w-full h-auto block"
        role="img"
        aria-label={`Projection chart comparing ${primaryLabel} and ${secondaryLabel}`}
      >
        {[0.25, 0.5, 0.75, 1].map((fraction) => {
          const y = height - padBottom - fraction * (height - padTop - padBottom);
          return <line key={fraction} x1={padX} y1={y} x2={width - padX} y2={y} stroke="#d5ddd8" strokeWidth="1" />;
        })}

        <path d={primaryArea} fill="#4e5df0" fillOpacity="0.12" />
        <path d={primaryLine} fill="none" stroke="#4e5df0" strokeWidth="2.5" />
        <path d={secondaryLine} fill="none" stroke="#000652" strokeWidth="2" strokeDasharray="4 4" />
        <line x1={padX} y1={height - padBottom} x2={width - padX} y2={height - padBottom} stroke="#cbd5e1" strokeWidth="1" />

        {xTicks.map((tick) => {
          const idx = points.indexOf(tick);
          return (
            <text
              key={tick.year}
              x={getX(idx)}
              y={height - 10}
              textAnchor={idx === 0 ? 'start' : idx === points.length - 1 ? 'end' : 'middle'}
              fill="#304659"
              fontSize="13"
              fontFamily="Manrope, sans-serif"
            >
              Year {tick.year}
            </text>
          );
        })}
      </svg>
    </div>
  );
}

export function CalculatorWorkbench({ compact = false }: { compact?: boolean }) {
  const [mode, setMode] = useState<CalcMode>('sip');
  const [activePreset, setActivePreset] = useState<string | null>(null);
  const [monthly, setMonthly] = useState(25000);
  const [rate, setRate] = useState(12);
  const [years, setYears] = useState(15);
  const [stepUp, setStepUp] = useState(10);
  const [corpus, setCorpus] = useState(15000000);
  const [withdrawal, setWithdrawal] = useState(80000);
  const [swpRate, setSwpRate] = useState(8);
  const [swpYears, setSwpYears] = useState(15);
  const [currentAge, setCurrentAge] = useState(32);
  const [retireAge, setRetireAge] = useState(60);
  const [monthlyExpense, setMonthlyExpense] = useState(100000);
  const [inflation, setInflation] = useState(6);
  const [targetFeedback, setTargetFeedback] = useState<string | null>(null);

  const applyPreset = (preset: (typeof goalPresets)[number]) => {
    setMode('sip');
    setMonthly(preset.monthly);
    setRate(preset.rate);
    setYears(preset.years);
    setActivePreset(preset.label);
    setTargetFeedback(null);
  };

  const handleTargetCommit = (targetAmount: number) => {
    if (mode === 'sip') {
      const solved = solveSipMonthly(targetAmount, rate, years);
      setMonthly(solved);
      setActivePreset(null);
      setTargetFeedback(`Monthly SIP updated to ${formatINR(solved)} to target ${formatINR(targetAmount)}.`);
      return;
    }

    if (mode === 'stepup') {
      const solved = solveStepUpSipMonthly(targetAmount, stepUp, rate, years);
      setMonthly(solved);
      setActivePreset(null);
      setTargetFeedback(
        `Starting monthly SIP updated to ${formatINR(solved)} (${stepUp}% annual step-up) to target ${formatINR(targetAmount)}.`
      );
      return;
    }

    if (mode === 'swp') {
      const solved = solveSwpWithdrawal(corpus, targetAmount, swpRate, swpYears);
      setWithdrawal(solved.withdrawal);
      if (solved.isClampedToZero) {
        setTargetFeedback(
          `Maximum balance with ${formatINR(corpus)} at ${swpRate}% for ${swpYears} yrs is ${formatINR(solved.maxPossibleBalance)} (monthly withdrawal set to INR 0).`
        );
      } else {
        setTargetFeedback(
          `Monthly withdrawal updated to ${formatINR(solved.withdrawal)} to leave ${formatINR(targetAmount)} after ${swpYears} yrs.`
        );
      }
      return;
    }

    const solvedExpense = solveRetirementMonthlyExpense(targetAmount, currentAge, retireAge, inflation);
    setMonthlyExpense(solvedExpense);
    setTargetFeedback(
      `Monthly expenses today updated to ${formatINR(solvedExpense)} to match a ${formatINR(targetAmount)} retirement target.`
    );
  };

  const calculation = useMemo(() => {
    if (mode === 'sip') {
      const res = computeSip(monthly, rate, years);
      return {
        points: res.points,
        primaryLabel: 'Projected value',
        secondaryLabel: 'Total invested',
        headlineLabel: activePreset ? `Estimated ${activePreset.toLowerCase()} corpus` : 'Estimated corpus',
        headlineValue: formatINR(res.finalValue),
        rawFinalValue: res.finalValue,
        allowZero: false,
        helperText: 'Edit to solve required monthly SIP (e.g. 2 cr, 80 L, or 5000000).',
        metricA: { label: 'Amount invested', value: formatINR(res.metricA) },
        metricB: { label: 'Estimated gains', value: formatINR(res.metricB) },
        note: 'Illustrative monthly compounding projection assuming steady returns. Actual market returns fluctuate.',
      };
    }

    if (mode === 'stepup') {
      const res = computeStepUpSip(monthly, stepUp, rate, years);
      return {
        points: res.points,
        primaryLabel: 'Step-up corpus',
        secondaryLabel: 'Total invested',
        headlineLabel: 'Estimated corpus with annual step-up',
        headlineValue: formatINR(res.finalValue),
        rawFinalValue: res.finalValue,
        allowZero: false,
        helperText: 'Edit to solve starting monthly SIP for this target (e.g. 3 cr).',
        metricA: { label: 'Amount invested', value: formatINR(res.metricA) },
        metricB: { label: 'Estimated gains', value: formatINR(res.metricB) },
        note: `Starts at ${formatINR(monthly)} per month and rises ${stepUp}% each year.`,
      };
    }

    if (mode === 'swp') {
      const res = computeSwp(corpus, withdrawal, swpRate, swpYears);
      return {
        points: res.points,
        primaryLabel: 'Remaining corpus',
        secondaryLabel: 'Cumulative withdrawn',
        headlineLabel: `Balance after ${swpYears} years`,
        headlineValue: formatINR(res.finalValue),
        rawFinalValue: res.finalValue,
        allowZero: true,
        helperText: 'Edit to solve sustainable monthly withdrawal (enter 0 to deplete corpus).',
        metricA: { label: 'Total withdrawn', value: formatINR(res.metricA) },
        metricB: { label: 'Starting corpus', value: formatINR(res.metricB) },
        note: 'Evaluate sustainable withdrawal rates relative to expected returns and post-tax cash flows.',
      };
    }

    const res = computeRetirement(currentAge, retireAge, monthlyExpense, inflation, rate);
    return {
      points: res.points,
      primaryLabel: 'Accumulation path',
      secondaryLabel: 'Target corpus (25x)',
      headlineLabel: 'Target retirement corpus',
      headlineValue: formatINR(res.finalValue),
      rawFinalValue: res.finalValue,
      allowZero: false,
      helperText: 'Edit to adjust monthly expense assumption and required SIP (e.g. 10 cr).',
      metricA: { label: `Monthly expense at age ${retireAge}`, value: formatINR(res.metricA) },
      metricB: { label: 'Indicative monthly SIP', value: formatINR(res.metricB) },
      note: `Projects ${res.horizonYears} years to retirement using a 25x annual-expense corpus rule adjusted for ${inflation}% inflation.`,
    };
  }, [mode, activePreset, monthly, rate, years, stepUp, corpus, withdrawal, swpRate, swpYears, currentAge, retireAge, monthlyExpense, inflation]);

  const handleModeChange = (nextMode: CalcMode) => {
    setMode(nextMode);
    setActivePreset(null);
    setTargetFeedback(null);
  };

  const handleTabKeyDown = (e: React.KeyboardEvent, idx: number) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const nextIdx =
        e.key === 'ArrowRight' ? (idx + 1) % modes.length : (idx - 1 + modes.length) % modes.length;
      handleModeChange(modes[nextIdx].id);
      document.getElementById(`calc-tab-${modes[nextIdx].id}`)?.focus();
    } else if (e.key === 'Home') {
      e.preventDefault();
      handleModeChange(modes[0].id);
      document.getElementById(`calc-tab-${modes[0].id}`)?.focus();
    } else if (e.key === 'End') {
      e.preventDefault();
      handleModeChange(modes[modes.length - 1].id);
      document.getElementById(`calc-tab-${modes[modes.length - 1].id}`)?.focus();
    }
  };

  return (
    <div
      style={{ backgroundColor: 'var(--surface)', border: '1.5px solid var(--border-card)', borderRadius: '12px', boxShadow: 'var(--shadow-card)' }}
      className={compact ? 'p-6 sm:p-8' : 'p-6 sm:p-10'}
    >
      <div role="tablist" aria-label="Calculator type" className="tablist-scroller">
        {modes.map(({ id, label, Icon }, idx) => (
          <button
            key={id}
            id={`calc-tab-${id}`}
            type="button"
            role="tab"
            aria-selected={mode === id}
            tabIndex={mode === id ? 0 : -1}
            onClick={() => handleModeChange(id)}
            onKeyDown={(e) => handleTabKeyDown(e, idx)}
            className="tab-btn inline-flex items-center gap-2"
          >
            <Icon size={16} strokeWidth={1.75} />
            {label}
          </button>
        ))}
      </div>

      {/* Goal presets inspired by Neev Wealth Creators calculators */}
      <div
        className="grid grid-cols-2 lg:grid-cols-4 gap-3 pt-6 pb-2"
        aria-label="Goal quick presets"
      >
        {goalPresets.map((preset) => {
          const isSelected = activePreset === preset.label && mode === 'sip';
          const Icon = preset.Icon;
          return (
            <button
              key={preset.label}
              type="button"
              onClick={() => applyPreset(preset)}
              aria-pressed={isSelected}
              className="flex items-center gap-2.5 px-3.5 py-2.5 text-left type-sm font-semibold cursor-pointer transition-[border-color,background-color,color] duration-150"
              style={{
                backgroundColor: isSelected ? 'var(--surface-ink)' : 'var(--bg)',
                color: isSelected ? 'var(--ink-on-dark)' : 'var(--ink)',
                border: isSelected ? '1px solid var(--surface-ink)' : '1px solid var(--border)',
                borderRadius: '2px',
              }}
            >
              <Icon
                size={16}
                strokeWidth={1.75}
                style={{ color: isSelected ? 'var(--accent-brass)' : 'var(--accent)' }}
              />
              <span>{preset.label}</span>
            </button>
          );
        })}
      </div>

      <div
        role="tabpanel"
        aria-labelledby={`calc-tab-${mode}`}
        className="mt-6 grid grid-cols-1 gap-10 lg:grid-cols-12"
      >
        <div className="lg:col-span-5 flex flex-col divide-y" style={{ borderColor: 'var(--border)' }}>
          {(mode === 'sip' || mode === 'stepup') && (
            <>
              <SliderRow
                id="sip-monthly"
                label="Monthly investment"
                value={monthly}
                min={5000}
                max={250000}
                step={5000}
                displayValue={formatINR(monthly)}
                onChange={(val) => {
                  setMonthly(val);
                  setTargetFeedback(null);
                }}
              />
              {mode === 'stepup' && (
                <SliderRow
                  id="sip-stepup"
                  label="Annual step-up (%)"
                  value={stepUp}
                  min={0}
                  max={25}
                  step={1}
                  displayValue={`${stepUp}%`}
                  onChange={(val) => {
                    setStepUp(val);
                    setTargetFeedback(null);
                  }}
                />
              )}
              <SliderRow
                id="sip-rate"
                label="Expected annual return (%)"
                value={rate}
                min={6}
                max={18}
                step={0.5}
                displayValue={`${rate}%`}
                onChange={(val) => {
                  setRate(val);
                  setTargetFeedback(null);
                }}
              />
              <SliderRow
                id="sip-years"
                label="Time horizon (years)"
                value={years}
                min={3}
                max={35}
                step={1}
                displayValue={`${years} yrs`}
                onChange={(val) => {
                  setYears(val);
                  setTargetFeedback(null);
                }}
              />
            </>
          )}

          {mode === 'swp' && (
            <>
              <SliderRow
                id="swp-corpus"
                label="Starting corpus"
                value={corpus}
                min={2500000}
                max={100000000}
                step={2500000}
                displayValue={formatINR(corpus)}
                onChange={(val) => {
                  setCorpus(val);
                  setTargetFeedback(null);
                }}
              />
              <SliderRow
                id="swp-withdrawal"
                label="Monthly withdrawal"
                value={withdrawal}
                min={20000}
                max={500000}
                step={10000}
                displayValue={formatINR(withdrawal)}
                onChange={(val) => {
                  setWithdrawal(val);
                  setTargetFeedback(null);
                }}
              />
              <SliderRow
                id="swp-rate"
                label="Expected annual return (%)"
                value={swpRate}
                min={4}
                max={14}
                step={0.5}
                displayValue={`${swpRate}%`}
                onChange={(val) => {
                  setSwpRate(val);
                  setTargetFeedback(null);
                }}
              />
              <SliderRow
                id="swp-years"
                label="Withdrawal period (years)"
                value={swpYears}
                min={5}
                max={30}
                step={1}
                displayValue={`${swpYears} yrs`}
                onChange={(val) => {
                  setSwpYears(val);
                  setTargetFeedback(null);
                }}
              />
            </>
          )}

          {mode === 'retirement' && (
            <>
              <SliderRow
                id="ret-age"
                label="Current age"
                value={currentAge}
                min={22}
                max={55}
                step={1}
                displayValue={`${currentAge} yrs`}
                onChange={(val) => {
                  setCurrentAge(val);
                  if (val >= retireAge) setRetireAge(Math.min(70, val + 5));
                  setTargetFeedback(null);
                }}
              />
              <SliderRow
                id="ret-target"
                label="Retirement age"
                value={retireAge}
                min={45}
                max={70}
                step={1}
                displayValue={`${retireAge} yrs`}
                onChange={(val) => {
                  setRetireAge(Math.max(currentAge + 1, val));
                  setTargetFeedback(null);
                }}
              />
              <SliderRow
                id="ret-expense"
                label="Monthly expenses today"
                value={monthlyExpense}
                min={30000}
                max={500000}
                step={10000}
                displayValue={formatINR(monthlyExpense)}
                onChange={(val) => {
                  setMonthlyExpense(val);
                  setTargetFeedback(null);
                }}
              />
              <SliderRow
                id="ret-inflation"
                label="Annual inflation (%)"
                value={inflation}
                min={3}
                max={9}
                step={0.5}
                displayValue={`${inflation}%`}
                onChange={(val) => {
                  setInflation(val);
                  setTargetFeedback(null);
                }}
              />
            </>
          )}
        </div>

        <div className="lg:col-span-7 flex flex-col justify-between">
          <div>
            <EditableTargetAmount
              id={`calc-target-${mode}`}
              label={calculation.headlineLabel}
              value={calculation.rawFinalValue}
              displayValue={calculation.headlineValue}
              allowZero={calculation.allowZero}
              helperText={calculation.helperText}
              feedbackText={targetFeedback}
              onCommit={handleTargetCommit}
            />

            <div
              className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-6 py-5"
              style={{ borderTop: '1px solid var(--border)', borderBottom: '1px solid var(--border)' }}
            >
              <div>
                <p className="type-sm" style={{ color: 'var(--ink-muted)' }}>
                  {calculation.metricA.label}
                </p>
                <p className="type-body font-bold tabular-nums mt-1" style={{ color: 'var(--ink)' }}>
                  {calculation.metricA.value}
                </p>
              </div>
              <div>
                <p className="type-sm" style={{ color: 'var(--ink-muted)' }}>
                  {calculation.metricB.label}
                </p>
                <p className="type-body font-bold tabular-nums mt-1" style={{ color: 'var(--ink)' }}>
                  {calculation.metricB.value}
                </p>
              </div>
            </div>

            <GrowthChart
              points={calculation.points}
              primaryLabel={calculation.primaryLabel}
              secondaryLabel={calculation.secondaryLabel}
            />
          </div>

          <p className="mt-6 type-sm prose-measure" style={{ color: 'var(--ink-muted)' }}>
            {calculation.note}
          </p>
        </div>
      </div>
    </div>
  );
}
