import { queryOptions, useQuery } from '@tanstack/react-query';

import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getCompareSettings } from './compare-settings-api';

export const compareSettingsOptions = (serviceId: number) =>
  queryOptions({
    queryKey: resourceKey(`compare-settings/${serviceId}`),
    queryFn: ({ signal }) => getCompareSettings(serviceId, signal)
  });

export const useCompareSettingsQuery = (serviceId: number, options?: QueryControls) =>
  useQuery({ ...compareSettingsOptions(serviceId), ...options });
