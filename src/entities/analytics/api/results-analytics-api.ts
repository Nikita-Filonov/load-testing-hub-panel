import type { GetNumberOfRequestsAnalyticsResponse } from '@/entities/analytics/types/number-of-requests-analytics';
import type { GetPercentilesAnalyticsResponse } from '@/entities/analytics/types/percentiles-analytics';
import type { GetRequestsPerSecondAnalyticsResponse } from '@/entities/analytics/types/requests-per-second-analytics';
import type { GetResponseTimesAnalyticsResponse } from '@/entities/analytics/types/response-times-analytics';
import type { GetResultsAnalyticsQuery } from '@/entities/analytics/types/results-analytics';
import { getQueryString, httpClient } from '@/shared/api/http';

import {
  getNumberOfRequestsAnalyticsResponseSchema,
  getPercentilesAnalyticsResponseSchema,
  getRequestsPerSecondAnalyticsResponseSchema,
  getResponseTimesAnalyticsResponseSchema
} from './analytics-schema';

export const getResultsPercentilesAnalytics = (
  query: GetResultsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetPercentilesAnalyticsResponse> =>
  httpClient()
    .get('results-analytics/percentiles', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getPercentilesAnalyticsResponseSchema.parse);

export const getResultsNumberOfRequestsAnalytics = (
  query: GetResultsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetNumberOfRequestsAnalyticsResponse> =>
  httpClient()
    .get('results-analytics/number-of-requests', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getNumberOfRequestsAnalyticsResponseSchema.parse);

export const getResultsRequestsPerSecondAnalytics = (
  query: GetResultsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetRequestsPerSecondAnalyticsResponse> =>
  httpClient()
    .get('results-analytics/requests-per-second', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getRequestsPerSecondAnalyticsResponseSchema.parse);

export const getResultsResponseTimesAnalytics = (
  query: GetResultsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetResponseTimesAnalyticsResponse> =>
  httpClient()
    .get('results-analytics/response-times', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getResponseTimesAnalyticsResponseSchema.parse);
