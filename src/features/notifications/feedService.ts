import { envConfig } from '../../shared/config/env';
import { notifications, type FinanceNotification, type NotificationCategory } from './data';

const VALID_CATEGORIES = new Set<Exclude<NotificationCategory, 'all'>>([
  'rbi',
  'sebi',
  'tax',
  'amfi',
  'fema',
  'markets',
]);

const REQUEST_TIMEOUT_MS = 10_000;
const DEFAULT_NOTIFICATIONS_API_PATH = '/api/notifications';

const PUBLIC_RSS_FALLBACKS = [
  {
    rssUrl: 'https://www.sebi.gov.in/sebirss.xml',
    authority: 'SEBI',
    defaultCategory: 'sebi' as const,
    referencePrefix: 'SEBI/RSS',
  },
  {
    rssUrl: 'https://www.livemint.com/rss/markets',
    authority: 'Mint',
    defaultCategory: 'markets' as const,
    referencePrefix: 'MINT/MKT',
  },
];

let inFlightRequest: Promise<{
  items: FinanceNotification[];
  source: 'demo' | 'live';
}> | null = null;

export const NOTIFICATIONS_PER_PAGE = 5;

export interface PaginationResult<T> {
  pageItems: T[];
  currentPage: number;
  totalPages: number;
  startIndex: number;
  endIndex: number;
  totalItems: number;
}

export function paginateItems<T>(
  items: readonly T[],
  requestedPage: number,
  pageSize = NOTIFICATIONS_PER_PAGE
): PaginationResult<T> {
  const safeSize = Math.max(1, Math.floor(pageSize) || NOTIFICATIONS_PER_PAGE);
  const totalItems = items.length;
  if (totalItems === 0) {
    return {
      pageItems: [],
      currentPage: 1,
      totalPages: 1,
      startIndex: 0,
      endIndex: 0,
      totalItems: 0,
    };
  }
  const totalPages = Math.ceil(totalItems / safeSize);
  const rawPage = Math.floor(requestedPage);
  const currentPage = Math.min(Math.max(1, Number.isFinite(rawPage) ? rawPage : 1), totalPages);
  const offset = (currentPage - 1) * safeSize;
  const pageItems = items.slice(offset, offset + safeSize);
  return {
    pageItems,
    currentPage,
    totalPages,
    startIndex: offset + 1,
    endIndex: offset + pageItems.length,
    totalItems,
  };
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

function isSafeHttpsUrl(value: unknown): value is string {
  if (typeof value !== 'string') return false;
  try {
    return new URL(value).protocol === 'https:';
  } catch {
    return false;
  }
}

export function isValidNotification(value: unknown): value is FinanceNotification {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
  const hasValidOptionalUrl =
    item.sourceUrl === undefined || isSafeHttpsUrl(item.sourceUrl);
  return (
    isNonEmptyString(item.id) &&
    isNonEmptyString(item.date) &&
    isNonEmptyString(item.sortDate) &&
    typeof item.category === 'string' &&
    VALID_CATEGORIES.has(item.category as Exclude<NotificationCategory, 'all'>) &&
    isNonEmptyString(item.authority) &&
    isNonEmptyString(item.title) &&
    isNonEmptyString(item.summary) &&
    isNonEmptyString(item.impactArea) &&
    isNonEmptyString(item.actionNote) &&
    isNonEmptyString(item.referenceCode) &&
    hasValidOptionalUrl
  );
}

function stripTags(raw: string): string {
  return raw
    .replace(/<[^>]+>/g, ' ')
    .replace(/&nbsp;/gi, ' ')
    .replace(/&amp;/gi, '&')
    .replace(/&lt;/gi, '<')
    .replace(/&gt;/gi, '>')
    .replace(/&quot;/gi, '"')
    .replace(/&#39;/gi, "'")
    .replace(/\s+/g, ' ')
    .trim();
}

function truncateSummary(text: string, maxLen = 200): string {
  if (text.length <= maxLen) return text;
  const cut = text.slice(0, maxLen);
  const space = cut.lastIndexOf(' ');
  return `${(space > 120 ? cut.slice(0, space) : cut).trim()}…`;
}

async function fetchViaPublicRss2Json(): Promise<FinanceNotification[]> {
  const results = await Promise.allSettled(
    PUBLIC_RSS_FALLBACKS.map(async (feed) => {
      const url = `https://api.rss2json.com/v1/api.json?rss_url=${encodeURIComponent(feed.rssUrl)}`;
      const controller = new AbortController();
      const timer = globalThis.setTimeout(() => controller.abort(), 7000);
      try {
        const res = await fetch(url, {
          headers: { Accept: 'application/json' },
          credentials: 'omit',
          referrerPolicy: 'no-referrer',
          signal: controller.signal,
        });
        if (!res.ok) return [];
        const data = (await res.json()) as {
          status?: string;
          items?: Array<{ title?: string; pubDate?: string; link?: string; description?: string }>;
        };
        if (data.status !== 'ok' || !Array.isArray(data.items)) return [];
        return data.items.slice(0, 6).flatMap((entry, idx) => {
          const title = stripTags(String(entry.title ?? ''));
          if (!title) return [];
          const summary = truncateSummary(stripTags(String(entry.description ?? '')) || title);
          const rawPub = String(entry.pubDate ?? '').replace(' ', 'T');
          const parsedMs = Date.parse(rawPub.endsWith('Z') ? rawPub : `${rawPub}Z`);
          const dt = Number.isFinite(parsedMs) ? new Date(parsedMs) : new Date();
          const sortDate = dt.toLocaleDateString('en-CA', { timeZone: 'Asia/Kolkata' });
          const date = dt.toLocaleDateString('en-GB', {
            day: '2-digit',
            month: 'short',
            year: 'numeric',
            timeZone: 'Asia/Kolkata',
          });
          const sourceUrl = isSafeHttpsUrl(entry.link) ? entry.link : undefined;
          return [
            {
              id: `${feed.authority.toLowerCase()}-${sortDate}-${idx}`,
              date,
              sortDate,
              category: feed.defaultCategory,
              authority: feed.authority,
              title,
              summary,
              impactArea:
                feed.authority === 'SEBI' ? 'Capital markets & compliance' : 'Markets & economy',
              actionNote:
                feed.authority === 'SEBI'
                  ? 'Open the official SEBI release for complete wording and dates.'
                  : 'Read the full Mint story for market context.',
              referenceCode: `${feed.referencePrefix} · ${date}`,
              ...(sourceUrl ? { sourceUrl } : {}),
            },
          ];
        });
      } catch {
        return [];
      } finally {
        globalThis.clearTimeout(timer);
      }
    })
  );

  const merged: FinanceNotification[] = [];
  const seen = new Set<string>();
  for (const res of results) {
    if (res.status !== 'fulfilled') continue;
    for (const item of res.value) {
      const key = item.title.toLowerCase();
      if (seen.has(key)) continue;
      seen.add(key);
      merged.push(item);
    }
  }
  return merged.sort((a, b) => b.sortDate.localeCompare(a.sortDate)).slice(0, 12);
}

/**
 * Data adapter for India & Finance notifications.
 * Uses VITE_NOTIFICATIONS_API_URL when configured. Otherwise calls same-origin
 * /api/notifications first, falls back to CORS-enabled public api.rss2json.com
 * (SEBI & Mint RSS) on static hosts where /api is unavailable, and finally to
 * bundled illustrative notices.
 */
export async function fetchNotifications(): Promise<{
  items: FinanceNotification[];
  source: 'demo' | 'live';
}> {
  if (inFlightRequest) {
    return inFlightRequest;
  }

  const hasCustomEndpoint = Boolean(envConfig.notificationsApiUrl);
  const endpoint = envConfig.notificationsApiUrl ?? DEFAULT_NOTIFICATIONS_API_PATH;
  const isSameOrigin = endpoint.startsWith('/') && !endpoint.startsWith('//');

  const request: Promise<{
    items: FinanceNotification[];
    source: 'demo' | 'live';
  }> = (async () => {
    const controller = new AbortController();
    const timer = globalThis.setTimeout(() => controller.abort(), REQUEST_TIMEOUT_MS);

    try {
      const response = await fetch(endpoint, {
        headers: { Accept: 'application/json' },
        credentials: isSameOrigin ? 'same-origin' : 'omit',
        referrerPolicy: 'no-referrer',
        signal: controller.signal,
      });
      if (response.ok) {
        const contentType = response.headers.get('content-type') ?? '';
        if (contentType.toLowerCase().includes('application/json')) {
          const payload: unknown = await response.json();
          if (Array.isArray(payload)) {
            const validItems = payload.filter(isValidNotification);
            if (validItems.length > 0) {
              return { items: validItems, source: 'live' as const };
            }
          }
        }
      }
    } catch {
      // Fall through to public RSS fallback or bundled sample notices
    } finally {
      globalThis.clearTimeout(timer);
    }

    if (!hasCustomEndpoint) {
      const rssItems = await fetchViaPublicRss2Json();
      if (rssItems.length > 0) {
        return { items: rssItems, source: 'live' as const };
      }
    }

    return { items: notifications, source: 'demo' as const };
  })().finally(() => {
    inFlightRequest = null;
  });

  inFlightRequest = request;
  return request;
}
