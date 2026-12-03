import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetResultsAnalyticsQuery } from '@/entities/analytics/types/results-analytics';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import {
  getResultsNumberOfRequestsAnalytics,
  getResultsPercentilesAnalytics,
  getResultsRequestsPerSecondAnalytics,
  getResultsResponseTimesAnalytics
} from './results-analytics-api';

export const resultsPercentilesAnalyticsOptions = (query: GetResultsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('results-analytics/percentiles', query),
    queryFn: ({ signal }) => getResultsPercentilesAnalytics(query, signal)
  });

export const useResultsPercentilesAnalyticsQuery = (query: GetResultsAnalyticsQuery, options?: QueryControls) =>
  useQuery({ ...resultsPercentilesAnalyticsOptions(query), ...options });

export const resultsNumberOfRequestsAnalyticsOptions = (query: GetResultsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('results-analytics/number-of-requests', query),
    queryFn: ({ signal }) => getResultsNumberOfRequestsAnalytics(query, signal)
  });

export const useResultsNumberOfRequestsAnalyticsQuery = (query: GetResultsAnalyticsQuery, options?: QueryControls) =>
  useQuery({ ...resultsNumberOfRequestsAnalyticsOptions(query), ...options });

export const resultsRequestsPerSecondAnalyticsOptions = (query: GetResultsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('results-analytics/requests-per-second', query),
    queryFn: ({ signal }) => getResultsRequestsPerSecondAnalytics(query, signal)
  });

export const useResultsRequestsPerSecondAnalyticsQuery = (query: GetResultsAnalyticsQuery, options?: QueryControls) =>
  useQuery({ ...resultsRequestsPerSecondAnalyticsOptions(query), ...options });

export const resultsResponseTimesAnalyticsOptions = (query: GetResultsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('results-analytics/response-times', query),
    queryFn: ({ signal }) => getResultsResponseTimesAnalytics(query, signal)
  });

export const useResultsResponseTimesAnalyticsQuery = (query: GetResultsAnalyticsQuery, options?: QueryControls) =>
  useQuery({ ...resultsResponseTimesAnalyticsOptions(query), ...options });
