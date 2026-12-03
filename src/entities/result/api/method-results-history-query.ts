import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetMethodResultsHistoryQuery } from '@/entities/result/types/method-results-history';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getMethodResultsHistory } from './method-results-history-api';

export const methodResultsHistoryOptions = (query: GetMethodResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('method-results-history', query),
    queryFn: ({ signal }) => getMethodResultsHistory(query, signal)
  });

export const useMethodResultsHistoryQuery = (query: GetMethodResultsHistoryQuery, options?: QueryControls) =>
  useQuery({ ...methodResultsHistoryOptions(query), ...options });
