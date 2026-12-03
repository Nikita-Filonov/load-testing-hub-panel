import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetMethodsAnalyticsQuery } from '@/entities/analytics/types/methods-analytics';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import {
  getMethodsNumberOfRequestsAnalytics,
  getMethodsRequestsPerSecondAnalytics,
  getMethodsResponseTimesAnalytics
} from './methods-analytics-api';

export const methodsResponseTimesAnalyticsOptions = (query: GetMethodsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods-analytics/response-times', query),
    queryFn: ({ signal }) => getMethodsResponseTimesAnalytics(query, signal)
  });

export const useMethodsResponseTimesAnalyticsQuery = (query: GetMethodsAnalyticsQuery, options?: QueryControls) =>
  useQuery({ ...methodsResponseTimesAnalyticsOptions(query), ...options });

export const methodsNumberOfRequestsAnalyticsOptions = (query: GetMethodsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods-analytics/number-of-requests', query),
    queryFn: ({ signal }) => getMethodsNumberOfRequestsAnalytics(query, signal)
  });

export const useMethodsNumberOfRequestsAnalyticsQuery = (query: GetMethodsAnalyticsQuery, options?: QueryControls) =>
  useQuery({ ...methodsNumberOfRequestsAnalyticsOptions(query), ...options });

export const methodsRequestsPerSecondAnalyticsOptions = (query: GetMethodsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods-analytics/requests-per-second', query),
    queryFn: ({ signal }) => getMethodsRequestsPerSecondAnalytics(query, signal)
  });

export const useMethodsRequestsPerSecondAnalyticsQuery = (query: GetMethodsAnalyticsQuery, options?: QueryControls) =>
  useQuery({ ...methodsRequestsPerSecondAnalyticsOptions(query), ...options });
