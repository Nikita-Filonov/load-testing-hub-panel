import type {
  GetCompareAveragesWithScenarioQuery,
  GetCompareAveragesWithScenarioResponse
} from '@/entities/comparison/types/compare-averages-with-scenario';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getCompareAveragesWithScenarioResponseSchema } from './compares-schema';

export const getCompareAveragesWithScenario = (
  query: GetCompareAveragesWithScenarioQuery,
  signal?: AbortSignal
): Promise<GetCompareAveragesWithScenarioResponse> =>
  httpClient()
    .get('compares/compare-averages-with-scenario', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getCompareAveragesWithScenarioResponseSchema.parse);
