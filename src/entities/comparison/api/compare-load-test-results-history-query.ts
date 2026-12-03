import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetCompareLoadTestResultsHistoryQuery } from '@/entities/comparison/types/compare-load-test-results-history';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import {
  getCompareLoadTestResultsHistoryNumberOfRequests,
  getCompareLoadTestResultsHistoryNumberOfUsers,
  getCompareLoadTestResultsHistoryRequestsPerSecond,
  getCompareLoadTestResultsHistoryResponseTimes
} from './compare-load-test-results-history-api';

export const compareLoadTestResultsHistoryResponseTimesOptions = (query: GetCompareLoadTestResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-load-test-results-history-response-times', query),
    queryFn: ({ signal }) => getCompareLoadTestResultsHistoryResponseTimes(query, signal)
  });

export const useCompareLoadTestResultsHistoryResponseTimesQuery = (
  query: GetCompareLoadTestResultsHistoryQuery,
  options?: QueryControls
) => useQuery({ ...compareLoadTestResultsHistoryResponseTimesOptions(query), ...options });

export const compareLoadTestResultsHistoryNumberOfUsersOptions = (query: GetCompareLoadTestResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-load-test-results-history-number-of-users', query),
    queryFn: ({ signal }) => getCompareLoadTestResultsHistoryNumberOfUsers(query, signal)
  });

export const useCompareLoadTestResultsHistoryNumberOfUsersQuery = (
  query: GetCompareLoadTestResultsHistoryQuery,
  options?: QueryControls
) => useQuery({ ...compareLoadTestResultsHistoryNumberOfUsersOptions(query), ...options });

export const compareLoadTestResultsHistoryNumberOfRequestsOptions = (query: GetCompareLoadTestResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-load-test-results-history-number-of-requests', query),
    queryFn: ({ signal }) => getCompareLoadTestResultsHistoryNumberOfRequests(query, signal)
  });

export const useCompareLoadTestResultsHistoryNumberOfRequestsQuery = (
  query: GetCompareLoadTestResultsHistoryQuery,
  options?: QueryControls
) => useQuery({ ...compareLoadTestResultsHistoryNumberOfRequestsOptions(query), ...options });

export const compareLoadTestResultsHistoryRequestsPerSecondOptions = (query: GetCompareLoadTestResultsHistoryQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-load-test-results-history-requests-per-second', query),
    queryFn: ({ signal }) => getCompareLoadTestResultsHistoryRequestsPerSecond(query, signal)
  });

export const useCompareLoadTestResultsHistoryRequestsPerSecondQuery = (
  query: GetCompareLoadTestResultsHistoryQuery,
  options?: QueryControls
) => useQuery({ ...compareLoadTestResultsHistoryRequestsPerSecondOptions(query), ...options });
