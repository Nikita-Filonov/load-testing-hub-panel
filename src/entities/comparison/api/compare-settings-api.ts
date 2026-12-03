import type {
  GetCompareSettingsResponse,
  UpdateCompareSettingsRequest
} from '@/entities/comparison/types/compare-settings';
import { httpClient } from '@/shared/api/http';

import { getCompareSettingsResponseSchema } from './compare-settings-schema';

export const getCompareSettings = (serviceId: number, signal?: AbortSignal): Promise<GetCompareSettingsResponse> =>
  httpClient()
    .get(`compare-settings/${serviceId}`, { signal })
    .json<unknown>()
    .then(getCompareSettingsResponseSchema.parse);

export const updateCompareSettings = (
  serviceId: number,
  request: UpdateCompareSettingsRequest
): Promise<GetCompareSettingsResponse> =>
  httpClient()
    .patch(`compare-settings/${serviceId}`, { json: request })
    .json<unknown>()
    .then(getCompareSettingsResponseSchema.parse);
