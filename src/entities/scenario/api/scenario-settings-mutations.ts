import { useMutation, useQueryClient } from '@tanstack/react-query';
import { invalidateResources } from '@/shared/api/http/resource';
import { scenarioSettingsApi } from './scenario-settings-api';
import { UpdateScenarioSettingsRequest } from '@/entities/scenario/types/ScenarioSettings';

export function useUpdateScenarioSettings() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ scenarioId, request }: { scenarioId: number; request: UpdateScenarioSettingsRequest }) =>
      scenarioSettingsApi.updateScenarioSettings(scenarioId, request),
    onSuccess: async (data, { scenarioId }) => {
      client.setQueryData(scenarioSettingsApi.getScenarioSettings(scenarioId).queryKey, data);
      await invalidateResources(client, 'compares');
    }
  });
}
