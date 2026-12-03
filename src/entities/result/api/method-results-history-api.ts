import type { GetMethodResultsHistoryQuery } from '@/entities/result/types/MethodResultsHistory';
import type { GetResultsHistoryResponse } from '@/entities/result/types/ResultsHistory';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getResultsHistoryResponseSchema } from './results-history-schema';

export const getMethodResultsHistory = (
  query: GetMethodResultsHistoryQuery,
  signal?: AbortSignal
): Promise<GetResultsHistoryResponse> =>
  httpClient()
    .get('method-results-history', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getResultsHistoryResponseSchema.parse);
