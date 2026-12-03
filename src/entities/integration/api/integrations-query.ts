import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetIntegrationsQuery } from '@/entities/integration/types/Integrations';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getIntegration, getIntegrations, getShortIntegrations } from './integrations-api';

export const integrationOptions = (integrationId: number) =>
  queryOptions({
    queryKey: resourceKey(`integrations/${integrationId}`),
    queryFn: ({ signal }) => getIntegration(integrationId, signal)
  });

export const useIntegrationQuery = (integrationId: number, options?: QueryControls) =>
  useQuery({ ...integrationOptions(integrationId), ...options });

export const integrationsOptions = (query: GetIntegrationsQuery) =>
  queryOptions({
    queryKey: resourceKey('integrations', query),
    queryFn: ({ signal }) => getIntegrations(query, signal)
  });

export const useIntegrationsQuery = (query: GetIntegrationsQuery, options?: QueryControls) =>
  useQuery({ ...integrationsOptions(query), ...options });

export const shortIntegrationsOptions = (query: GetIntegrationsQuery) =>
  queryOptions({
    queryKey: resourceKey('integrations/short', query),
    queryFn: ({ signal }) => getShortIntegrations(query, signal)
  });

export const useShortIntegrationsQuery = (query: GetIntegrationsQuery, options?: QueryControls) =>
  useQuery({ ...shortIntegrationsOptions(query), ...options });
