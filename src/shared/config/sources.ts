import { runtimeConfig, type Config } from './schema';

const STORAGE_KEY = 'load-testing-hub.runtime-config.v1';
const CONFIG_TIMEOUT_MS = 10_000;

export function buildTimeConfig(): Config {
  return {
    serverUrl: import.meta.env.VITE_SERVER_URL || '',
    apiVersion: import.meta.env.VITE_API_VERSION || '/api/v1',
    apiDateFormat: import.meta.env.VITE_API_DATE_FORMAT || 'YYYY-MM-DD',
    apiTimeFormat: import.meta.env.VITE_API_TIME_FORMAT || 'HH:mm:ss',
    durationFormat: import.meta.env.VITE_DURATION_FORMAT || 'm[m]s[s]',
    pickerDateFormat: import.meta.env.VITE_PICKER_DATE_FORMAT || 'dd.MM.yyyy',
    pickerTimeFormat: import.meta.env.VITE_PICKER_TIME_FORMAT || 'HH:mm'
  };
}

export async function fetchRuntimeConfig(): Promise<Partial<Config>> {
  const response = await fetch('/config', { cache: 'no-store', signal: AbortSignal.timeout(CONFIG_TIMEOUT_MS) });
  if (!response.ok) throw new Error('Runtime configuration is unavailable');
  return runtimeConfig.parse(await response.json());
}

export function readCachedConfig(): Partial<Config> {
  try {
    const cached = localStorage.getItem(STORAGE_KEY);
    return cached ? runtimeConfig.parse(JSON.parse(cached)) : {};
  } catch {
    return {};
  }
}

export function cacheConfig(config: Partial<Config>): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(config));
  } catch {
    // Browsers can disable storage independently of network access.
  }
}
