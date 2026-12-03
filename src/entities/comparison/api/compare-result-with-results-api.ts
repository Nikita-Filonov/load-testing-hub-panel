import type {
  GetCompareResultWithResultsQuery,
  GetCompareResultWithResultsResponse
} from '@/entities/comparison/types/compare-result-with-results';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getCompareResultWithResultsResponseSchema } from './compares-schema';

export const getCompareResultWithResults = (
  query: GetCompareResultWithResultsQuery,
  signal?: AbortSignal
): Promise<GetCompareResultWithResultsResponse> =>
  httpClient()
    .get('compares/compare-result-with-results', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getCompareResultWithResultsResponseSchema.parse);
