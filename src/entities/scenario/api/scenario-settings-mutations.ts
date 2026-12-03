import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateScenarioSettings } from '@/entities/scenario/api/scenario-settings-api';
import { scenarioSettingsOptions } from '@/entities/scenario/api/scenario-settings-query';
import { UpdateScenarioSettingsRequest } from '@/entities/scenario/types/scenario-settings';
import { invalidateResources } from '@/shared/api/query';

export function useUpdateScenarioSettings() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ scenarioId, request }: { scenarioId: number; request: UpdateScenarioSettingsRequest }) =>
      updateScenarioSettings(scenarioId, request),
    onSuccess: async (data, { scenarioId }) => {
      client.setQueryData(scenarioSettingsOptions(scenarioId).queryKey, data);
      await invalidateResources(client, 'compares');
    }
  });
}
