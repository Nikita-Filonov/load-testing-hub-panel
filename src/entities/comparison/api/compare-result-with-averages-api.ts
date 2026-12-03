import type {
  GetCompareResultWithAveragesQuery,
  GetCompareResultWithAveragesResponse
} from '@/entities/comparison/types/compare-result-with-averages';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getCompareResultWithAveragesResponseSchema } from './compares-schema';

export const getCompareResultWithAverages = (
  query: GetCompareResultWithAveragesQuery,
  signal?: AbortSignal
): Promise<GetCompareResultWithAveragesResponse> =>
  httpClient()
    .get('compares/compare-result-with-averages', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getCompareResultWithAveragesResponseSchema.parse);
