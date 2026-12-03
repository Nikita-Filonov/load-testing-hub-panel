import { queryOptions, type QueryClient } from '@tanstack/react-query';
import { SettingsManager } from '@/shared/config/Config';
import { requestJSON, type ResourceRequest } from './HTTPClient';

export function resourceQuery<T>({ url, query }: Pick<ResourceRequest, 'url' | 'query'>) {
  const baseUrl = SettingsManager.apiUrl;
  return queryOptions({
    queryKey: [baseUrl, ...url.split('/').filter(Boolean), query ?? null] as const,
    queryFn: ({ signal }) => requestJSON<T>(baseUrl, 'GET', { url, query, signal })
  });
}

export function writeResource<T>(method: 'POST' | 'PATCH' | 'DELETE', request: ResourceRequest) {
  return requestJSON<T>(SettingsManager.apiUrl, method, request);
}

export function invalidateResources(client: QueryClient, ...resources: string[]) {
  return Promise.all(
    resources.map((resource) => client.invalidateQueries({ queryKey: [SettingsManager.apiUrl, resource] }))
  );
}
