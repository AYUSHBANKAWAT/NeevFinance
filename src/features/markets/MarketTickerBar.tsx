import { useEffect, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { tickerGroups as defaultGroups, type TickerGroup } from './data';
import { fetchMarketSnapshot } from './marketService';

function formatPrice(val: number): string {
  return `₹${val.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
}

export function MarketTickerBar({ onOpenMarkets }: { onOpenMarkets?: () => void }) {
  const [groups, setGroups] = useState<TickerGroup[]>(defaultGroups);
  const [source, setSource] = useState<'sample' | 'live'>('sample');
  const [selectedId, setSelectedId] = useState<string>(defaultGroups[0].id);

  useEffect(() => {
    let active = true;
    fetchMarketSnapshot().then((res) => {
      if (!active) return;
      setGroups(res.payload.tickerGroups);
      setSource(res.source);
      setSelectedId((prev) =>
        res.payload.tickerGroups.some((g) => g.id === prev) ? prev : res.payload.tickerGroups[0].id
      );
    });
    return () => {
      active = false;
    };
  }, []);

  const currentGroup = groups.find((g) => g.id === selectedId) ?? groups[0];
  const repeatedQuotes = [...currentGroup.quotes, ...currentGroup.quotes];

  return (
    <div className="ticker-bar" aria-label="Market updates ticker">
      <div className="mx-auto flex h-[2.9rem] max-w-[1440px] items-center gap-3 px-4 sm:px-6">
        <div className="relative flex shrink-0 items-center gap-2">
          <div className="relative">
            <label htmlFor="ticker-group-select" className="sr-only">
              Select index or sector ticker
            </label>
            <select
              id="ticker-group-select"
              value={selectedId}
              onChange={(e) => setSelectedId(e.target.value)}
              className="appearance-none cursor-pointer pr-7 pl-2.5 py-1.5 text-xs font-bold rounded-lg"
              style={{
                backgroundColor: '#ffffff',
                border: '1px solid var(--border)',
                color: 'var(--surface-ink)',
              }}
            >
              <optgroup label="Indices">
                {groups
                  .filter((g) => g.kind === 'index')
                  .map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
              </optgroup>
              <optgroup label="Sectors">
                {groups
                  .filter((g) => g.kind === 'sector')
                  .map((g) => (
                    <option key={g.id} value={g.id}>
                      {g.label}
                    </option>
                  ))}
              </optgroup>
            </select>
            <ChevronDown
              aria-hidden="true"
              size={14}
              className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2"
              style={{ color: 'var(--ink-muted)' }}
            />
          </div>

          <span
            title={
              source === 'sample'
                ? 'Illustrative sample prices for preview until a live market feed is configured'
                : 'Live market snapshot'
            }
            className="hidden sm:inline-flex items-center px-1.5 py-0.5 text-[10px] font-bold uppercase tracking-wider rounded"
            style={{
              backgroundColor: source === 'sample' ? 'rgba(78, 93, 240, 0.1)' : 'rgba(0, 107, 4, 0.1)',
              color: source === 'sample' ? 'var(--accent-navy)' : 'var(--gain)',
            }}
          >
            {source === 'sample' ? 'Sample' : 'Live'}
          </span>
        </div>

        <div className="ticker-viewport flex-1 min-w-0">
          <div className="ticker-track">
            {repeatedQuotes.map((quote, idx) => {
              const isUp = quote.change >= 0;
              const isDuplicate = idx >= currentGroup.quotes.length;
              return (
                <button
                  key={`${currentGroup.id}-${quote.symbol}-${idx}`}
                  type="button"
                  tabIndex={isDuplicate ? -1 : 0}
                  aria-hidden={isDuplicate || undefined}
                  onClick={() => onOpenMarkets?.()}
                  className="ticker-chip text-left cursor-pointer"
                >
                  <span
                    className="text-[11px] font-bold truncate"
                    style={{ color: 'var(--ink)' }}
                  >
                    {quote.name}
                  </span>
                  <span className="mt-0.5 flex items-center gap-1.5 text-[10px] font-semibold tabular-nums whitespace-nowrap">
                    <span style={{ color: 'var(--ink-muted)' }}>{formatPrice(quote.price)}</span>
                    <span style={{ color: isUp ? 'var(--gain)' : 'var(--loss)' }}>
                      {isUp ? '+' : ''}
                      {quote.change.toFixed(2)} ({isUp ? '+' : ''}
                      {quote.changePct.toFixed(2)}%) {isUp ? '▲' : '▼'}
                    </span>
                  </span>
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );
}
