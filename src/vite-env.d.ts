/// <reference types="vite/client" />

interface ImportMetaEnv {
  readonly VITE_APP_ENV?: string;
  readonly VITE_NOTIFICATIONS_API_URL?: string;
  readonly VITE_MARKET_DATA_API_URL?: string;
  readonly VITE_ENABLE_DEMO_PORTAL?: string;
  readonly VITE_ENABLE_DEV_BANNER?: string;
}

interface ImportMeta {
  readonly env: ImportMetaEnv;
}
