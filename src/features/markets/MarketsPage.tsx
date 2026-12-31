import { useEffect, useState } from 'react';
import { ArrowRight, TrendingDown, TrendingUp } from 'lucide-react';
import type { SectionId } from '../../shared/types/routes';
import {
  activityData as defaultActivityData,
  defaultAsOfLabel,
  indicesTableData as defaultIndicesTableData,
  majorIndices as defaultIndices,
  moversData as defaultMoversData,
  week52Data as defaultWeek52Data,
  type Exchange,
  type IndexSummary,
  type MarketTableRow,
  type MarketTablesPayload,
} from './data';
import { fetchMarketSnapshot } from './marketService';

interface StatCardProps {
  idPrefix: string;
  tabs: { id: string; label: string }[];
  activeTab: string;
  onTabChange: (tabId: string) => void;
  col1Label: string;
  col2Label: string;
  rows: MarketTableRow[];
  exchange?: Exchange;
  onExchangeChange?: (exchange: Exchange) => void;
}

function MarketStatCard({
  idPrefix,
  tabs,
  activeTab,
  onTabChange,
  col1Label,
  col2Label,
  rows,
  exchange,
  onExchangeChange,
}: StatCardProps) {
  return (
    <div className="sky-card p-5 sm:p-6 flex flex-col">
      <div className="flex flex-wrap items-center justify-between gap-3 pb-3 border-b" style={{ borderColor: 'var(--border)' }}>
        <div role="tablist" aria-label={`${idPrefix} view`} className="flex items-center gap-5">
          {tabs.map((tab) => {
            const isSelected = activeTab === tab.id;
            return (
              <button
                key={tab.id}
                id={`${idPrefix}-tab-${tab.id}`}
                type="button"
                role="tab"
                aria-selected={isSelected}
                onClick={() => onTabChange(tab.id)}
                className="relative pb-2 -mb-[13px] text-[15px] sm:text-base font-bold cursor-pointer transition-colors duration-150"
                style={{
                  background: 'transparent',
                  border: 0,
                  color: isSelected ? 'var(--ink)' : 'var(--ink-subtle)',
                  borderBottom: isSelected ? '2.5px solid var(--accent)' : '2.5px solid transparent',
                }}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        {exchange && onExchangeChange && (
          <div className="exchange-toggle" role="group" aria-label="Exchange">
            {(['NSE', 'BSE'] as const).map((ex) => (
              <button
                key={ex}
                type="button"
                aria-pressed={exchange === ex}
                onClick={() => onExchangeChange(ex)}
                className="exchange-pill"
              >
                {ex}
              </button>
            ))}
          </div>
        )}
      </div>

      <div className="mt-2 overflow-x-auto" role="tabpanel" aria-labelledby={`${idPrefix}-tab-${activeTab}`}>
        <table className="w-full text-sm border-collapse">
          <thead>
            <tr style={{ color: 'var(--ink-subtle)', borderBottom: '1px solid var(--border)' }}>
              <th scope="col" className="py-3 pr-2 text-left font-semibold">
                Name
              </th>
              <th scope="col" className="py-3 px-2 text-right font-semibold whitespace-nowrap">
                {col1Label}
              </th>
              <th scope="col" className="py-3 px-2 text-right font-semibold whitespace-nowrap">
                {col2Label}
              </th>
              <th scope="col" className="py-3 pl-2 text-right font-semibold whitespace-nowrap">
                Change
              </th>
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => {
              const isUp = row.change >= 0;
              return (
                <tr
                  key={row.name}
                  className="border-b last:border-b-0 transition-colors hover:bg-[#f8f9fc]"
                  style={{ borderColor: 'rgba(48, 70, 89, 0.08)' }}
                >
                  <th scope="row" className="py-3.5 pr-2 text-left font-bold" style={{ color: 'var(--ink)' }}>
                    {row.name}
                  </th>
                  <td className="py-3.5 px-2 text-right font-semibold tabular-nums whitespace-nowrap" style={{ color: 'var(--ink)' }}>
                    {row.col1}
                  </td>
                  <td className="py-3.5 px-2 text-right font-medium tabular-nums whitespace-nowrap" style={{ color: 'var(--ink-muted)' }}>
                    {row.col2}
                  </td>
                  <td
                    className="py-3.5 pl-2 text-right font-bold tabular-nums whitespace-nowrap"
                    style={{ color: isUp ? 'var(--gain)' : 'var(--loss)' }}
                  >
                    {isUp ? '+' : ''}
                    {row.changePct.toFixed(2)}% {isUp ? '▲' : '▼'}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function MarketsPage({ onNavigate }: { onNavigate?: (section: SectionId) => void }) {
  const [indices, setIndices] = useState<IndexSummary[]>(defaultIndices);
  const [tables, setTables] = useState<MarketTablesPayload>({
    movers: defaultMoversData,
    week52: defaultWeek52Data,
    indicesTable: defaultIndicesTableData,
    activity: defaultActivityData,
  });
  const [asOf, setAsOf] = useState<string>(defaultAsOfLabel);
  const [source, setSource] = useState<'sample' | 'live'>('sample');

  const [moversTab, setMoversTab] = useState<'gainers' | 'losers'>('gainers');
  const [moversEx, setMoversEx] = useState<Exchange>('NSE');

  const [w52Tab, setW52Tab] = useState<'highs' | 'lows'>('highs');
  const [w52Ex, setW52Ex] = useState<Exchange>('NSE');

  const [idxTab, setIdxTab] = useState<'indian' | 'global'>('indian');

  const [actTab, setActTab] = useState<'volume' | 'value'>('volume');
  const [actEx, setActEx] = useState<Exchange>('NSE');

  useEffect(() => {
    let active = true;
    fetchMarketSnapshot().then((res) => {
      if (!active) return;
      setIndices(res.payload.indices);
      setAsOf(res.payload.asOf);
      setSource(res.source);
      if (res.payload.tables) {
        setTables(res.payload.tables);
      }
    });
    return () => {
      active = false;
    };
  }, []);

  return (
    <div className="py-20 sm:py-24">
      <div className="mx-auto max-w-[1280px] px-5 sm:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <div className="max-w-[66ch]">
            <div className="flex flex-wrap items-center gap-2.5">
              <span
                className="inline-flex items-center gap-1.5 px-2.5 py-1 text-xs font-bold uppercase tracking-wider rounded-full"
                style={{
                  backgroundColor: source === 'sample' ? 'rgba(78, 93, 240, 0.1)' : 'rgba(0, 107, 4, 0.1)',
                  color: source === 'sample' ? 'var(--accent-navy)' : 'var(--gain)',
                }}
              >
                <span
                  aria-hidden="true"
                  className="inline-block h-1.5 w-1.5 rounded-full"
                  style={{ backgroundColor: source === 'sample' ? 'var(--accent-indigo)' : 'var(--gain)' }}
                />
                {source === 'sample' ? 'Sample snapshot · Illustrative' : `Live · ${asOf}`}
              </span>
            </div>
            <h2 className="mt-3 type-heading" style={{ color: 'var(--ink)' }}>
              Share market <span className="text-sky-gradient">pulse</span>
            </h2>
            <p className="mt-3 type-body prose-measure" style={{ color: 'var(--ink-muted)' }}>
              Major Indian indices, top movers, 52-week levels, global benchmarks, and volume activity at a glance.
              {source === 'sample'
                ? ' Displaying illustrative sample figures — live /api/markets endpoint is unreachable in this preview.'
                : ' Delayed/EOD quotes fetched via /api/markets (cached 2 min).'}
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('calculators')}
              className="btn-outline-navy self-start md:self-auto"
            >
              Plan with calculators
              <ArrowRight size={15} strokeWidth={2} />
            </button>
          )}
        </div>

        {/* Major Indices 4-card grid */}
        <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {indices.map((idx) => {
            const isUp = idx.change >= 0;
            const TrendIcon = isUp ? TrendingUp : TrendingDown;
            return (
              <article key={idx.id} className="sky-card sky-card-interactive p-4 sm:p-5 flex flex-col justify-between gap-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-sm font-bold" style={{ color: 'var(--ink)' }}>
                    {idx.name}
                  </h3>
                  <span className="text-xs font-medium" style={{ color: 'var(--ink-subtle)' }}>
                    {idx.asOf}
                  </span>
                </div>

                <div className="flex items-end justify-between gap-2">
                  <p className="text-xl font-extrabold tabular-nums" style={{ color: 'var(--ink)' }}>
                    {idx.value.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                  </p>
                  <p
                    className="inline-flex items-center gap-1 text-xs font-bold tabular-nums whitespace-nowrap"
                    style={{ color: isUp ? 'var(--gain)' : 'var(--loss)' }}
                  >
                    <TrendIcon size={14} strokeWidth={2.2} aria-hidden="true" />
                    {isUp ? '+' : ''}
                    {idx.change.toFixed(2)} ({isUp ? '+' : ''}
                    {idx.changePct.toFixed(2)}%)
                  </p>
                </div>
              </article>
            );
          })}
        </div>

        {/* 2x2 Market Statistics Card Grid */}
        <div className="mt-8 grid grid-cols-1 lg:grid-cols-2 gap-5">
          <MarketStatCard
            idPrefix="movers"
            tabs={[
              { id: 'gainers', label: 'Top Gainers' },
              { id: 'losers', label: 'Top Losers' },
            ]}
            activeTab={moversTab}
            onTabChange={(id) => setMoversTab(id as 'gainers' | 'losers')}
            col1Label="LTP"
            col2Label="Volume"
            rows={tables.movers[moversEx][moversTab]}
            exchange={moversEx}
            onExchangeChange={setMoversEx}
          />

          <MarketStatCard
            idPrefix="w52"
            tabs={[
              { id: 'highs', label: '52-Week High' },
              { id: 'lows', label: '52-Week Low' },
            ]}
            activeTab={w52Tab}
            onTabChange={(id) => setW52Tab(id as 'highs' | 'lows')}
            col1Label="LTP"
            col2Label="52W Level"
            rows={tables.week52[w52Ex][w52Tab]}
            exchange={w52Ex}
            onExchangeChange={setW52Ex}
          />

          <MarketStatCard
            idPrefix="indices"
            tabs={[
              { id: 'indian', label: 'Indian Indices' },
              { id: 'global', label: 'Global Indices' },
            ]}
            activeTab={idxTab}
            onTabChange={(id) => setIdxTab(id as 'indian' | 'global')}
            col1Label="Last"
            col2Label="Prev. Close"
            rows={tables.indicesTable[idxTab]}
          />

          <MarketStatCard
            idPrefix="activity"
            tabs={[
              { id: 'volume', label: 'Volume Shockers' },
              { id: 'value', label: 'Value Shockers' },
            ]}
            activeTab={actTab}
            onTabChange={(id) => setActTab(id as 'volume' | 'value')}
            col1Label="LTP"
            col2Label={actTab === 'volume' ? 'Volume' : 'Turnover'}
            rows={tables.activity[actEx][actTab]}
            exchange={actEx}
            onExchangeChange={setActEx}
          />
        </div>
      </div>
    </div>
  );
}

export default MarketsPage;
