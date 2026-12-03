import { resourceQuery, writeResource } from '@/shared/api/http/resource';
import { GetCompareSettingsResponse, UpdateCompareSettingsRequest } from '@/entities/comparison/types/CompareSettings';

export const compareSettingsApi = {
  getCompareSettings(serviceId: number) {
    return resourceQuery<GetCompareSettingsResponse>({ url: `/compare-settings/${serviceId}` });
  },
  updateCompareSettings(serviceId: number, request: UpdateCompareSettingsRequest) {
    return writeResource<GetCompareSettingsResponse>('PATCH', { url: `/compare-settings/${serviceId}`, body: request });
  }
};
