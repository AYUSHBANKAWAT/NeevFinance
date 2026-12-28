export type AppEnv = 'development' | 'production';

export interface EnvConfig {
  appEnv: AppEnv;
  isDev: boolean;
  isProd: boolean;
  notificationsApiUrl: string | undefined;
  marketDataApiUrl: string | undefined;
  enableDemoPortal: boolean;
  enableDevBanner: boolean;
}

function parseBooleanFlag(raw: string | undefined, fallback: boolean): boolean {
  if (raw === undefined || raw.trim() === '') return fallback;
  const normalized = raw.trim().toLowerCase();
  if (normalized === 'true' || normalized === '1') return true;
  if (normalized === 'false' || normalized === '0') return false;
  return fallback;
}

export function isAllowedFeedUrl(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  // Allow same-origin relative paths (reject protocol-relative "//" URLs)
  if (trimmed.startsWith('/') && !trimmed.startsWith('//')) {
    return trimmed;
  }
  try {
    const parsed = new URL(trimmed);
    return parsed.protocol === 'https:' ? parsed.toString() : undefined;
  } catch {
    return undefined;
  }
}

export function resolveEnvConfig(
  raw: {
    VITE_APP_ENV?: string;
    VITE_NOTIFICATIONS_API_URL?: string;
    VITE_MARKET_DATA_API_URL?: string;
    VITE_ENABLE_DEMO_PORTAL?: string;
    VITE_ENABLE_DEV_BANNER?: string;
  },
  mode: string
): EnvConfig {
  const normalizedEnv = raw.VITE_APP_ENV?.trim().toLowerCase();
  const appEnv: AppEnv =
    normalizedEnv === 'production' || (normalizedEnv !== 'development' && mode === 'production')
      ? 'production'
      : 'development';
  const isProd = appEnv === 'production';

  return {
    appEnv,
    isDev: !isProd,
    isProd,
    notificationsApiUrl: isAllowedFeedUrl(raw.VITE_NOTIFICATIONS_API_URL),
    marketDataApiUrl: isAllowedFeedUrl(raw.VITE_MARKET_DATA_API_URL),
    enableDemoPortal: parseBooleanFlag(raw.VITE_ENABLE_DEMO_PORTAL, !isProd),
    enableDevBanner: parseBooleanFlag(raw.VITE_ENABLE_DEV_BANNER, !isProd),
  };
}

export const envConfig: EnvConfig = resolveEnvConfig(
  {
    VITE_APP_ENV: import.meta.env?.VITE_APP_ENV,
    VITE_NOTIFICATIONS_API_URL: import.meta.env?.VITE_NOTIFICATIONS_API_URL,
    VITE_MARKET_DATA_API_URL: import.meta.env?.VITE_MARKET_DATA_API_URL,
    VITE_ENABLE_DEMO_PORTAL: import.meta.env?.VITE_ENABLE_DEMO_PORTAL,
    VITE_ENABLE_DEV_BANNER: import.meta.env?.VITE_ENABLE_DEV_BANNER,
  },
  import.meta.env?.MODE ?? 'development'
);
