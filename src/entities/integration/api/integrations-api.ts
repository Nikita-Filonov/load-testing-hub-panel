import { resourceQuery, writeResource } from '@/shared/api/http/resource';
import {
  CreateIntegrationRequest,
  GetIntegrationResponse,
  GetIntegrationsQuery,
  GetIntegrationsResponse,
  GetShortIntegrationsResponse,
  UpdateIntegrationRequest
} from '@/entities/integration/types/Integrations';
import {
  BuildIntegrationURLRequest,
  BuildIntegrationURLResponse
} from '@/entities/integration/types/IntegrationBuilders';

export const integrationsApi = {
  getIntegration(integrationId: number) {
    return resourceQuery<GetIntegrationResponse>({ url: `/integrations/${integrationId}` });
  },
  getIntegrations(query: GetIntegrationsQuery) {
    return resourceQuery<GetIntegrationsResponse>({ url: '/integrations', query });
  },
  createIntegration(request: CreateIntegrationRequest) {
    return writeResource<GetIntegrationResponse>('POST', { url: '/integrations', body: request });
  },
  updateIntegration(integrationId: number, request: UpdateIntegrationRequest) {
    return writeResource<GetIntegrationResponse>('PATCH', { url: `/integrations/${integrationId}`, body: request });
  },
  deleteIntegration(integrationId: number) {
    return writeResource<unknown>('DELETE', { url: `/integrations/${integrationId}` });
  },
  buildIntegrationURL(request: BuildIntegrationURLRequest) {
    return writeResource<BuildIntegrationURLResponse>('POST', {
      url: '/integrations/build-integration-url',
      body: request
    });
  },
  getShortIntegrations(query: GetIntegrationsQuery) {
    return resourceQuery<GetShortIntegrationsResponse>({ url: '/integrations/short', query });
  }
};
