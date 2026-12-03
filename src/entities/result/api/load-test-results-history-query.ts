import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetLoadTestResultsHistoryQuery } from '@/entities/result/types/load-test-results-history';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getLoadTestResultsHistory } from './load-test-results-history-api';

export const loadTestResultsHistoryOptions = (query: GetLoadTestResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('load-test-results-history', query),
    queryFn: ({ signal }) => getLoadTestResultsHistory(query, signal)
  });

export const useLoadTestResultsHistoryQuery = (query: GetLoadTestResultsHistoryQuery, options?: QueryControls) =>
  useQuery({ ...loadTestResultsHistoryOptions(query), ...options });
