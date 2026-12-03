import type { GetCompareLoadTestResultsHistoryQuery } from '@/entities/comparison/types/compare-load-test-results-history';
import type {
  GetCompareResultsHistoryNumberOfRequestsResponse,
  GetCompareResultsHistoryNumberOfUsersResponse,
  GetCompareResultsHistoryRequestsPerSecondResponse,
  GetCompareResultsHistoryResponseTimesResponse
} from '@/entities/comparison/types/compare-results-history';
import { getQueryString, httpClient } from '@/shared/api/http';

import {
  getCompareResultsHistoryNumberOfRequestsResponseSchema,
  getCompareResultsHistoryNumberOfUsersResponseSchema,
  getCompareResultsHistoryRequestsPerSecondResponseSchema,
  getCompareResultsHistoryResponseTimesResponseSchema
} from './compare-history-schema';

export const getCompareLoadTestResultsHistoryResponseTimes = (
  query: GetCompareLoadTestResultsHistoryQuery,
  signal?: AbortSignal
): Promise<GetCompareResultsHistoryResponseTimesResponse> =>
  httpClient()
    .get('compares/compare-load-test-results-history-response-times', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getCompareResultsHistoryResponseTimesResponseSchema.parse);

export const getCompareLoadTestResultsHistoryNumberOfUsers = (
  query: GetCompareLoadTestResultsHistoryQuery,
  signal?: AbortSignal
): Promise<GetCompareResultsHistoryNumberOfUsersResponse> =>
  httpClient()
    .get('compares/compare-load-test-results-history-number-of-users', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getCompareResultsHistoryNumberOfUsersResponseSchema.parse);

export const getCompareLoadTestResultsHistoryNumberOfRequests = (
  query: GetCompareLoadTestResultsHistoryQuery,
  signal?: AbortSignal
): Promise<GetCompareResultsHistoryNumberOfRequestsResponse> =>
  httpClient()
    .get('compares/compare-load-test-results-history-number-of-requests', {
      searchParams: getQueryString(query),
      signal
    })
    .json<unknown>()
    .then(getCompareResultsHistoryNumberOfRequestsResponseSchema.parse);

export const getCompareLoadTestResultsHistoryRequestsPerSecond = (
  query: GetCompareLoadTestResultsHistoryQuery,
  signal?: AbortSignal
): Promise<GetCompareResultsHistoryRequestsPerSecondResponse> =>
  httpClient()
    .get('compares/compare-load-test-results-history-requests-per-second', {
      searchParams: getQueryString(query),
      signal
    })
    .json<unknown>()
    .then(getCompareResultsHistoryRequestsPerSecondResponseSchema.parse);
