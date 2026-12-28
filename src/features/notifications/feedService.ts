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

const REQUEST_TIMEOUT_MS = 8000;

export function parseSavedIds(raw: string | null): string[] {
  if (!raw) return [];
  try {
    const parsed: unknown = JSON.parse(raw);
    return Array.isArray(parsed)
      ? parsed.filter((item): item is string => typeof item === 'string' && item.length > 0)
      : [];
  } catch {
    return [];
  }
}

function isNonEmptyString(value: unknown): value is string {
  return typeof value === 'string' && value.trim().length > 0;
}

export function isValidNotification(value: unknown): value is FinanceNotification {
  if (!value || typeof value !== 'object') return false;
  const item = value as Record<string, unknown>;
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
    isNonEmptyString(item.referenceCode)
  );
}

/**
 * Data adapter for India & Finance notifications.
 * Set VITE_NOTIFICATIONS_API_URL (HTTPS or same-origin relative path) in your
 * environment to switch from bundled illustrative notices to a live JSON endpoint.
 */
export async function fetchNotifications(): Promise<{
  items: FinanceNotification[];
  source: 'demo' | 'live';
}> {
  const endpoint = envConfig.notificationsApiUrl;
  if (!endpoint) {
    return { items: notifications, source: 'demo' };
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
    if (!response.ok) {
      return { items: notifications, source: 'demo' };
    }
    const contentType = response.headers.get('content-type') ?? '';
    if (!contentType.toLowerCase().includes('application/json')) {
      return { items: notifications, source: 'demo' };
    }
    const payload: unknown = await response.json();
    if (!Array.isArray(payload)) {
      return { items: notifications, source: 'demo' };
    }
    const validItems = payload.filter(isValidNotification);
    return validItems.length > 0
      ? { items: validItems, source: 'live' }
      : { items: notifications, source: 'demo' };
  } catch {
    return { items: notifications, source: 'demo' };
  } finally {
    globalThis.clearTimeout(timer);
  }
}
