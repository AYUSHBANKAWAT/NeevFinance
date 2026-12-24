import { notifications, type FinanceNotification } from './data';

/**
 * Data adapter for India & Finance notifications.
 * Set VITE_NOTIFICATIONS_API_URL in your environment to switch from bundled
 * illustrative notices to a live JSON endpoint without changing UI code.
 */
export async function fetchNotifications(): Promise<{
  items: FinanceNotification[];
  source: 'demo' | 'live';
}> {
  const endpoint = import.meta.env.VITE_NOTIFICATIONS_API_URL as string | undefined;
  if (!endpoint) {
    return { items: notifications, source: 'demo' };
  }

  try {
    const response = await fetch(endpoint, { headers: { Accept: 'application/json' } });
    if (!response.ok) {
      return { items: notifications, source: 'demo' };
    }
    const payload = (await response.json()) as FinanceNotification[];
    return Array.isArray(payload) && payload.length > 0
      ? { items: payload, source: 'live' }
      : { items: notifications, source: 'demo' };
  } catch {
    return { items: notifications, source: 'demo' };
  }
}
