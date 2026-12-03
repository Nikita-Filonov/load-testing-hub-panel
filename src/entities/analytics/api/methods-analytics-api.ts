import type {
  GetMethodsAnalyticsQuery,
  GetMethodsNumberOfRequestsAnalyticsResponse,
  GetMethodsRequestsPerSecondAnalyticsResponse,
  GetMethodsResponseTimesAnalyticsResponse
} from '@/entities/analytics/types/methods-analytics';
import { getQueryString, httpClient } from '@/shared/api/http';

import {
  getMethodsNumberOfRequestsAnalyticsResponseSchema,
  getMethodsRequestsPerSecondAnalyticsResponseSchema,
  getMethodsResponseTimesAnalyticsResponseSchema
} from './analytics-schema';

export const getMethodsResponseTimesAnalytics = (
  query: GetMethodsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetMethodsResponseTimesAnalyticsResponse> =>
  httpClient()
    .get('methods-analytics/response-times', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getMethodsResponseTimesAnalyticsResponseSchema.parse);

export const getMethodsNumberOfRequestsAnalytics = (
  query: GetMethodsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetMethodsNumberOfRequestsAnalyticsResponse> =>
  httpClient()
    .get('methods-analytics/number-of-requests', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getMethodsNumberOfRequestsAnalyticsResponseSchema.parse);

export const getMethodsRequestsPerSecondAnalytics = (
  query: GetMethodsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetMethodsRequestsPerSecondAnalyticsResponse> =>
  httpClient()
    .get('methods-analytics/requests-per-second', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getMethodsRequestsPerSecondAnalyticsResponseSchema.parse);
