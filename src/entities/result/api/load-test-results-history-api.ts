import type { GetLoadTestResultsHistoryQuery } from '@/entities/result/types/load-test-results-history';
import type { GetResultsHistoryResponse } from '@/entities/result/types/results-history';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getResultsHistoryResponseSchema } from './results-history-schema';

export const getLoadTestResultsHistory = (
  query: GetLoadTestResultsHistoryQuery,
  signal?: AbortSignal
): Promise<GetResultsHistoryResponse> =>
  httpClient()
    .get('load-test-results-history', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getResultsHistoryResponseSchema.parse);
