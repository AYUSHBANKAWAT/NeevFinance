import { envConfig } from '../../shared/config/env';
import {
  defaultAsOfLabel,
  majorIndices,
  tickerGroups,
  type IndexSummary,
  type MarketSnapshotPayload,
  type MarketTableRow,
  type MarketTablesPayload,
  type TickerGroup,
  type TickerQuote,
} from './data';

const REQUEST_TIMEOUT_MS = 10_000;
const DEFAULT_MARKETS_API_PATH = '/api/markets';

let inFlightRequest: Promise<{
  payload: MarketSnapshotPayload;
  source: 'sample' | 'live';
}> | null = null;

function isFiniteNumber(value: unknown): value is number {
  return typeof value === 'number' && Number.isFinite(value);
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isValidTickerQuote(value: unknown): value is TickerQuote {
  if (!value || typeof value !== 'object') return false;
  const q = value as Record<string, unknown>;
  return (
    isNonEmptyString(q.symbol) &&
    isNonEmptyString(q.name) &&
    isFiniteNumber(q.price) &&
    isFiniteNumber(q.change) &&
    isFiniteNumber(q.changePct)
  );
}

export function isValidIndexSummary(value: unknown): value is IndexSummary {
  if (!value || typeof value !== 'object') return false;
  const idx = value as Record<string, unknown>;
  return (
    isNonEmptyString(idx.id) &&
    isNonEmptyString(idx.name) &&
    isNonEmptyString(idx.asOf) &&
    isFiniteNumber(idx.value) &&
    isFiniteNumber(idx.change) &&
    isFiniteNumber(idx.changePct)
  );
}

export function isValidTickerGroup(value: unknown): value is TickerGroup {
  if (!value || typeof value !== 'object') return false;
  const g = value as Record<string, unknown>;
  return (
    isNonEmptyString(g.id) &&
    isNonEmptyString(g.label) &&
    (g.kind === 'index' || g.kind === 'sector') &&
    Array.isArray(g.quotes) &&
    g.quotes.length > 0 &&
    g.quotes.every(isValidTickerQuote)
  );
}

function isValidTableRow(value: unknown): value is MarketTableRow {
  if (!value || typeof value !== 'object') return false;
  const r = value as Record<string, unknown>;
  return (
    isNonEmptyString(r.name) &&
    isNonEmptyString(r.col1) &&
    isNonEmptyString(r.col2) &&
    isFiniteNumber(r.change) &&
    isFiniteNumber(r.changePct)
  );
}

function isValidTableRowArray(value: unknown): value is MarketTableRow[] {
  return Array.isArray(value) && value.length > 0 && value.every(isValidTableRow);
}

function parseOptionalTables(raw: unknown): MarketTablesPayload | undefined {
  if (!raw || typeof raw !== 'object') return undefined;
  const t = raw as Record<string, unknown>;
  const movers = t.movers as Record<string, Record<string, unknown>> | undefined;
  const week52 = t.week52 as Record<string, Record<string, unknown>> | undefined;
  const indicesTable = t.indicesTable as Record<string, unknown> | undefined;
  const activity = t.activity as Record<string, Record<string, unknown>> | undefined;

  if (
    !movers?.NSE ||
    !movers?.BSE ||
    !week52?.NSE ||
    !week52?.BSE ||
    !indicesTable ||
    !activity?.NSE ||
    !activity?.BSE
  ) {
    return undefined;
  }

  if (
    !isValidTableRowArray(movers.NSE.gainers) ||
    !isValidTableRowArray(movers.NSE.losers) ||
    !isValidTableRowArray(movers.BSE.gainers) ||
    !isValidTableRowArray(movers.BSE.losers) ||
    !isValidTableRowArray(week52.NSE.highs) ||
    !isValidTableRowArray(week52.NSE.lows) ||
    !isValidTableRowArray(week52.BSE.highs) ||
    !isValidTableRowArray(week52.BSE.lows) ||
    !isValidTableRowArray(indicesTable.indian) ||
    !isValidTableRowArray(indicesTable.global) ||
    !isValidTableRowArray(activity.NSE.volume) ||
    !isValidTableRowArray(activity.NSE.value) ||
    !isValidTableRowArray(activity.BSE.volume) ||
    !isValidTableRowArray(activity.BSE.value)
  ) {
    return undefined;
  }

  return raw as MarketTablesPayload;
}

/**
 * Fetches market indices, ticker groups, and optional stat tables from
 * VITE_MARKET_DATA_API_URL (defaults to same-origin /api/markets serverless function).
 * Falls back cleanly to clearly labeled illustrative sample data on failure.
 */
export async function fetchMarketSnapshot(): Promise<{
  payload: MarketSnapshotPayload;
  source: 'sample' | 'live';
}> {
  if (inFlightRequest) {
    return inFlightRequest;
  }

  const fallback: MarketSnapshotPayload = {
    asOf: defaultAsOfLabel,
    indices: majorIndices,
    tickerGroups,
  };

  const endpoint = envConfig.marketDataApiUrl ?? DEFAULT_MARKETS_API_PATH;
  const isSameOrigin = endpoint.startsWith('/') && !endpoint.startsWith('//');

  inFlightRequest = (async () => {
    const controller = new AbortController();
    const timer = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(endpoint, {
        headers: { Accept: 'application/json' },
        credentials: isSameOrigin ? 'same-origin' : 'omit',
        referrerPolicy: 'no-referrer',
        signal: controller.signal,
      });
      if (!response.ok) return { payload: fallback, source: 'sample' };

      const contentType = response.headers.get('content-type') ?? '';
      if (!contentType.toLowerCase().includes('application/json')) {
        return { payload: fallback, source: 'sample' };
      }

      const raw: unknown = await response.json();
      if (!raw || typeof raw !== 'object') {
        return { payload: fallback, source: 'sample' };
      }

      const obj = raw as Record<string, unknown>;
      const validIndices = Array.isArray(obj.indices) ? obj.indices.filter(isValidIndexSummary) : [];
      const validGroups = Array.isArray(obj.tickerGroups) ? obj.tickerGroups.filter(isValidTickerGroup) : [];

      if (!isNonEmptyString(obj.asOf) || validIndices.length === 0 || validGroups.length === 0) {
        return { payload: fallback, source: 'sample' };
      }

      const validTables = parseOptionalTables(obj.tables);

      return {
        payload: {
          asOf: obj.asOf,
          indices: validIndices,
          tickerGroups: validGroups,
          ...(validTables ? { tables: validTables } : {}),
        },
        source: 'live',
      };
    } catch {
      return { payload: fallback, source: 'sample' };
    } finally {
      globalThis.clearTimeout(timer);
      inFlightRequest = null;
    }
  })();

  return inFlightRequest;
}
