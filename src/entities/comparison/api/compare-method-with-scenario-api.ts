import type {
  GetCompareMethodWithScenarioQuery,
  GetCompareMethodWithScenarioResponse
} from '@/entities/comparison/types/compare-method-with-scenario';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getCompareMethodWithScenarioResponseSchema } from './compares-schema';

export const getCompareMethodWithScenario = (
  query: GetCompareMethodWithScenarioQuery,
  signal?: AbortSignal
): Promise<GetCompareMethodWithScenarioResponse> =>
  httpClient()
    .get('compares/compare-method-with-scenario', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getCompareMethodWithScenarioResponseSchema.parse);
