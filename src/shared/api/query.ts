import type { QueryClient } from '@tanstack/react-query';

import { SettingsManager } from '@/shared/config';

export function resourceKey(path: string, filters?: object) {
  return [SettingsManager.apiUrl, ...path.split('/'), filters ?? null] as const;
}

export function invalidateResources(client: QueryClient, ...resources: string[]) {
  return Promise.all(
    resources.map((resource) => client.invalidateQueries({ queryKey: [SettingsManager.apiUrl, resource] }))
  );
}

export type QueryControls = { enabled?: boolean };
