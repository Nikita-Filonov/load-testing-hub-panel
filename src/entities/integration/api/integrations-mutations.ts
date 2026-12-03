import { useMutation, useQueryClient } from '@tanstack/react-query';
import { invalidateResources } from '@/shared/api/http/resource';
import { integrationsApi } from './integrations-api';
import { CreateIntegrationRequest, UpdateIntegrationRequest } from '@/entities/integration/types/Integrations';
import { BuildIntegrationURLRequest } from '@/entities/integration/types/IntegrationBuilders';

export function useCreateIntegration() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateIntegrationRequest) => integrationsApi.createIntegration(request),
    onSuccess: () => invalidateResources(client, 'integrations')
  });
}

export function useUpdateIntegration() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ integrationId, request }: { integrationId: number; request: UpdateIntegrationRequest }) =>
      integrationsApi.updateIntegration(integrationId, request),
    onSuccess: () => invalidateResources(client, 'integrations')
  });
}

export function useDeleteIntegration() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (integrationId: number) => integrationsApi.deleteIntegration(integrationId),
    onSuccess: () => invalidateResources(client, 'integrations')
  });
}

export function useBuildIntegrationURL() {
  return useMutation({
    mutationFn: (request: BuildIntegrationURLRequest) => integrationsApi.buildIntegrationURL(request)
  });
}
