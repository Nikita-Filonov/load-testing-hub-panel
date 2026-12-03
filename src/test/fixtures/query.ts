import type { QueryClient } from '@tanstack/react-query';

import { SettingsManager } from '@/shared/config';

import type responses from './api-responses.json';

export function cachedResponse<K extends keyof typeof responses>(client: QueryClient, path: K) {
  const key = [SettingsManager.apiUrl, ...path.slice(1).split('/')];
  return client
    .getQueriesData<(typeof responses)[K]>({ queryKey: key })
    .find(([queryKey, data]) => queryKey.length === key.length + 1 && data !== undefined)?.[1];
}
