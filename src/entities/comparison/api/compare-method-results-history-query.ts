import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetCompareMethodResultsHistoryQuery } from '@/entities/comparison/types/compare-method-results-history';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import {
  getCompareMethodResultsHistoryNumberOfRequests,
  getCompareMethodResultsHistoryNumberOfUsers,
  getCompareMethodResultsHistoryRequestsPerSecond,
  getCompareMethodResultsHistoryResponseTimes
} from './compare-method-results-history-api';

export const compareMethodResultsHistoryResponseTimesOptions = (query: GetCompareMethodResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-method-results-history-response-times', query),
    queryFn: ({ signal }) => getCompareMethodResultsHistoryResponseTimes(query, signal)
  });

export const useCompareMethodResultsHistoryResponseTimesQuery = (
  query: GetCompareMethodResultsHistoryQuery,
  options?: QueryControls
) => useQuery({ ...compareMethodResultsHistoryResponseTimesOptions(query), ...options });

export const compareMethodResultsHistoryNumberOfUsersOptions = (query: GetCompareMethodResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-method-results-history-number-of-users', query),
    queryFn: ({ signal }) => getCompareMethodResultsHistoryNumberOfUsers(query, signal)
  });

export const useCompareMethodResultsHistoryNumberOfUsersQuery = (
  query: GetCompareMethodResultsHistoryQuery,
  options?: QueryControls
) => useQuery({ ...compareMethodResultsHistoryNumberOfUsersOptions(query), ...options });

export const compareMethodResultsHistoryNumberOfRequestsOptions = (query: GetCompareMethodResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-method-results-history-number-of-requests', query),
    queryFn: ({ signal }) => getCompareMethodResultsHistoryNumberOfRequests(query, signal)
  });

export const useCompareMethodResultsHistoryNumberOfRequestsQuery = (
  query: GetCompareMethodResultsHistoryQuery,
  options?: QueryControls
) => useQuery({ ...compareMethodResultsHistoryNumberOfRequestsOptions(query), ...options });

export const compareMethodResultsHistoryRequestsPerSecondOptions = (query: GetCompareMethodResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-method-results-history-requests-per-second', query),
    queryFn: ({ signal }) => getCompareMethodResultsHistoryRequestsPerSecond(query, signal)
  });

export const useCompareMethodResultsHistoryRequestsPerSecondQuery = (
  query: GetCompareMethodResultsHistoryQuery,
  options?: QueryControls
) => useQuery({ ...compareMethodResultsHistoryRequestsPerSecondOptions(query), ...options });
