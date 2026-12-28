import { envConfig } from '../../shared/config/env';
import {
  defaultAsOfLabel,
  majorIndices,
  tickerGroups,
  type IndexSummary,
  type MarketSnapshotPayload,
  type TickerGroup,
  type TickerQuote,
} from './data';

const REQUEST_TIMEOUT_MS = 8000;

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

/**
 * Fetches market indices and ticker groups from an optional HTTPS JSON endpoint
 * (VITE_MARKET_DATA_API_URL). Falls back cleanly to clearly labeled illustrative
 * sample data when unset, timed out, or malformed.
 */
export async function fetchMarketSnapshot(): Promise<{
  payload: MarketSnapshotPayload;
  source: 'sample' | 'live';
}> {
  const fallback: MarketSnapshotPayload = {
    asOf: defaultAsOfLabel,
    indices: majorIndices,
    tickerGroups,
  };

  const endpoint = envConfig.marketDataApiUrl;
  if (!endpoint) {
    return { payload: fallback, source: 'sample' };
  }

  const controller = new AbortController();
  const timer = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

  try {
    const response = await fetch(endpoint, {
      headers: { Accept: 'application/json' },
      credentials: 'omit',
      referrerPolicy: 'no-referrer',
      signal: controller.signal,
    });
    if (!response.ok) return { payload: fallback, source: 'sample' };

    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return { payload: fallback, source: 'sample' };
    }

    const raw: unknown = await response.json();
    if (!raw || typeof raw !== 'object') return { payload: fallback, source: 'sample' };

    const parsed = raw as Record<string, unknown>;
    const validIndices = Array.isArray(parsed.indices)
      ? parsed.indices.filter(isValidIndexSummary)
      : [];
    const validGroups = Array.isArray(parsed.tickerGroups)
      ? parsed.tickerGroups.filter(isValidTickerGroup)
      : [];
    const asOf = isNonEmptyString(parsed.asOf) ? parsed.asOf : 'Live';

    if (validIndices.length === 0 || validGroups.length === 0) {
      return { payload: fallback, source: 'sample' };
    }

    return {
      payload: { asOf, indices: validIndices, tickerGroups: validGroups },
      source: 'live',
    };
  } catch {
    return { payload: fallback, source: 'sample' };
  } finally {
    globalThis.clearTimeout(timer);
  }
}
