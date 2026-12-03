import { useMutation, useQueryClient } from '@tanstack/react-query';
import { invalidateResources } from '@/shared/api/http/resource';
import { compareSettingsApi } from './compare-settings-api';
import { UpdateCompareSettingsRequest } from '@/entities/comparison/types/CompareSettings';

export function useUpdateCompareSettings() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ serviceId, request }: { serviceId: number; request: UpdateCompareSettingsRequest }) =>
      compareSettingsApi.updateCompareSettings(serviceId, request),
    onSuccess: async (data, { serviceId }) => {
      client.setQueryData(compareSettingsApi.getCompareSettings(serviceId).queryKey, data);
      await invalidateResources(client, 'compares');
    }
  });
}
