import type { Config } from './schema';
import { buildTimeConfig, cacheConfig, fetchRuntimeConfig, readCachedConfig } from './sources';

export async function loadSettings(): Promise<Config> {
  const defaults = buildTimeConfig();
  try {
    const runtime = await fetchRuntimeConfig();
    cacheConfig(runtime);
    return { ...defaults, ...runtime };
  } catch {
    return { ...defaults, ...readCachedConfig() };
  }
}
