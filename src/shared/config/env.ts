export type AppEnv = 'development' | 'production';

export interface GoogleFormEnvConfig {
  actionUrl: string;
  entries: {
    name: string;
    email: string;
    mobile: string;
    topic: string;
    message: string;
  };
}

export interface EnvConfig {
  appEnv: AppEnv;
  isDev: boolean;
  isProd: boolean;
  notificationsApiUrl: string | undefined;
  marketDataApiUrl: string | undefined;
  googleForm: GoogleFormEnvConfig | undefined;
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

export function isAllowedGoogleFormUrl(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  if (!trimmed) return undefined;
  try {
    const parsed = new URL(trimmed);
    if (parsed.protocol !== 'https:' || parsed.hostname !== 'docs.google.com') {
      return undefined;
    }
    const normalizedPath = parsed.pathname.replace(/\/viewform\/?$/, '/formResponse');
    if (!/^\/forms\/d\/e\/[A-Za-z0-9_-]+\/formResponse$/.test(normalizedPath)) {
      return undefined;
    }
    return `https://docs.google.com${normalizedPath}`;
  } catch {
    return undefined;
  }
}

export function isValidGoogleFormEntryId(raw: string | undefined): string | undefined {
  if (!raw) return undefined;
  const trimmed = raw.trim();
  return /^entry\.\d+$/.test(trimmed) ? trimmed : undefined;
}

export function resolveGoogleFormConfig(raw: {
  actionUrl?: string;
  name?: string;
  email?: string;
  mobile?: string;
  topic?: string;
  message?: string;
}): GoogleFormEnvConfig | undefined {
  const actionUrl = isAllowedGoogleFormUrl(raw.actionUrl);
  const name = isValidGoogleFormEntryId(raw.name);
  const email = isValidGoogleFormEntryId(raw.email);
  const mobile = isValidGoogleFormEntryId(raw.mobile);
  const topic = isValidGoogleFormEntryId(raw.topic);
  const message = isValidGoogleFormEntryId(raw.message);

  if (!actionUrl || !name || !email || !mobile || !topic || !message) {
    return undefined;
  }

  return {
    actionUrl,
    entries: { name, email, mobile, topic, message },
  };
}

export function resolveEnvConfig(
  raw: {
    VITE_APP_ENV?: string;
    VITE_NOTIFICATIONS_API_URL?: string;
    VITE_MARKET_DATA_API_URL?: string;
    VITE_GOOGLE_FORM_ACTION_URL?: string;
    VITE_GOOGLE_FORM_ENTRY_NAME?: string;
    VITE_GOOGLE_FORM_ENTRY_EMAIL?: string;
    VITE_GOOGLE_FORM_ENTRY_MOBILE?: string;
    VITE_GOOGLE_FORM_ENTRY_TOPIC?: string;
    VITE_GOOGLE_FORM_ENTRY_MESSAGE?: string;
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
    googleForm: resolveGoogleFormConfig({
      actionUrl: raw.VITE_GOOGLE_FORM_ACTION_URL,
      name: raw.VITE_GOOGLE_FORM_ENTRY_NAME,
      email: raw.VITE_GOOGLE_FORM_ENTRY_EMAIL,
      mobile: raw.VITE_GOOGLE_FORM_ENTRY_MOBILE,
      topic: raw.VITE_GOOGLE_FORM_ENTRY_TOPIC,
      message: raw.VITE_GOOGLE_FORM_ENTRY_MESSAGE,
    }),
    enableDemoPortal: parseBooleanFlag(raw.VITE_ENABLE_DEMO_PORTAL, !isProd),
    enableDevBanner: parseBooleanFlag(raw.VITE_ENABLE_DEV_BANNER, !isProd),
  };
}

export const envConfig: EnvConfig = resolveEnvConfig(
  {
    VITE_APP_ENV: import.meta.env?.VITE_APP_ENV,
    VITE_NOTIFICATIONS_API_URL: import.meta.env?.VITE_NOTIFICATIONS_API_URL,
    VITE_MARKET_DATA_API_URL: import.meta.env?.VITE_MARKET_DATA_API_URL,
    VITE_GOOGLE_FORM_ACTION_URL: import.meta.env?.VITE_GOOGLE_FORM_ACTION_URL,
    VITE_GOOGLE_FORM_ENTRY_NAME: import.meta.env?.VITE_GOOGLE_FORM_ENTRY_NAME,
    VITE_GOOGLE_FORM_ENTRY_EMAIL: import.meta.env?.VITE_GOOGLE_FORM_ENTRY_EMAIL,
    VITE_GOOGLE_FORM_ENTRY_MOBILE: import.meta.env?.VITE_GOOGLE_FORM_ENTRY_MOBILE,
    VITE_GOOGLE_FORM_ENTRY_TOPIC: import.meta.env?.VITE_GOOGLE_FORM_ENTRY_TOPIC,
    VITE_GOOGLE_FORM_ENTRY_MESSAGE: import.meta.env?.VITE_GOOGLE_FORM_ENTRY_MESSAGE,
    VITE_ENABLE_DEMO_PORTAL: import.meta.env?.VITE_ENABLE_DEMO_PORTAL,
    VITE_ENABLE_DEV_BANNER: import.meta.env?.VITE_ENABLE_DEV_BANNER,
  },
  import.meta.env?.MODE ?? 'development'
);
