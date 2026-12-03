import { useMutation, useQueryClient } from '@tanstack/react-query';

import {
  buildIntegrationURL,
  createIntegration,
  deleteIntegration,
  updateIntegration
} from '@/entities/integration/api/integrations-api';
import { BuildIntegrationURLRequest } from '@/entities/integration/types/integration-builders';
import { CreateIntegrationRequest, UpdateIntegrationRequest } from '@/entities/integration/types/integrations';
import { invalidateResources } from '@/shared/api/query';

export function useCreateIntegration() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (request: CreateIntegrationRequest) => createIntegration(request),
    onSuccess: () => invalidateResources(client, 'integrations')
  });
}

export function useUpdateIntegration() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ integrationId, request }: { integrationId: number; request: UpdateIntegrationRequest }) =>
      updateIntegration(integrationId, request),
    onSuccess: () => invalidateResources(client, 'integrations')
  });
}

export function useDeleteIntegration() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (integrationId: number) => deleteIntegration(integrationId),
    onSuccess: () => invalidateResources(client, 'integrations')
  });
}

export function useBuildIntegrationURL() {
  return useMutation({
    mutationFn: (request: BuildIntegrationURLRequest) => buildIntegrationURL(request)
  });
}
