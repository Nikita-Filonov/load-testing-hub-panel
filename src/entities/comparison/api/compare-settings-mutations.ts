import { useMutation, useQueryClient } from '@tanstack/react-query';

import { updateCompareSettings } from '@/entities/comparison/api/compare-settings-api';
import { compareSettingsOptions } from '@/entities/comparison/api/compare-settings-query';
import { UpdateCompareSettingsRequest } from '@/entities/comparison/types/compare-settings';
import { invalidateResources } from '@/shared/api/query';

export function useUpdateCompareSettings() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ serviceId, request }: { serviceId: number; request: UpdateCompareSettingsRequest }) =>
      updateCompareSettings(serviceId, request),
    onSuccess: async (data, { serviceId }) => {
      client.setQueryData(compareSettingsOptions(serviceId).queryKey, data);
      await invalidateResources(client, 'compares');
    }
  });
}
