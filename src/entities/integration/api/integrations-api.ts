import type {
  BuildIntegrationURLRequest,
  BuildIntegrationURLResponse
} from '@/entities/integration/types/integration-builders';
import type {
  CreateIntegrationRequest,
  GetIntegrationResponse,
  GetIntegrationsQuery,
  GetIntegrationsResponse,
  GetShortIntegrationsResponse,
  UpdateIntegrationRequest
} from '@/entities/integration/types/integrations';
import { getQueryString, httpClient } from '@/shared/api/http';

import {
  buildIntegrationURLResponseSchema,
  getIntegrationResponseSchema,
  getIntegrationsResponseSchema,
  getShortIntegrationsResponseSchema
} from './integrations-schema';

export const getIntegration = (integrationId: number, signal?: AbortSignal): Promise<GetIntegrationResponse> =>
  httpClient()
    .get(`integrations/${integrationId}`, { signal })
    .json<unknown>()
    .then(getIntegrationResponseSchema.parse);

export const getIntegrations = (query: GetIntegrationsQuery, signal?: AbortSignal): Promise<GetIntegrationsResponse> =>
  httpClient()
    .get('integrations', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getIntegrationsResponseSchema.parse);

export const createIntegration = (request: CreateIntegrationRequest): Promise<GetIntegrationResponse> =>
  httpClient().post('integrations', { json: request }).json<unknown>().then(getIntegrationResponseSchema.parse);

export const updateIntegration = (
  integrationId: number,
  request: UpdateIntegrationRequest
): Promise<GetIntegrationResponse> =>
  httpClient()
    .patch(`integrations/${integrationId}`, { json: request })
    .json<unknown>()
    .then(getIntegrationResponseSchema.parse);

export const deleteIntegration = (integrationId: number) =>
  httpClient()
    .delete(`integrations/${integrationId}`)
    .then(() => undefined);

export const buildIntegrationURL = (request: BuildIntegrationURLRequest): Promise<BuildIntegrationURLResponse> =>
  httpClient()
    .post('integrations/build-integration-url', { json: request })
    .json<unknown>()
    .then(buildIntegrationURLResponseSchema.parse);

export const getShortIntegrations = (
  query: GetIntegrationsQuery,
  signal?: AbortSignal
): Promise<GetShortIntegrationsResponse> =>
  httpClient()
    .get('integrations/short', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getShortIntegrationsResponseSchema.parse);
