import type {
  GetCompareResultWithScenarioQuery,
  GetCompareResultWithScenarioResponse
} from '@/entities/comparison/types/compare-result-with-scenario';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getCompareResultWithScenarioResponseSchema } from './compares-schema';

export const getCompareResultWithScenario = (
  query: GetCompareResultWithScenarioQuery,
  signal?: AbortSignal
): Promise<GetCompareResultWithScenarioResponse> =>
  httpClient()
    .get('compares/compare-result-with-scenario', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getCompareResultWithScenarioResponseSchema.parse);
