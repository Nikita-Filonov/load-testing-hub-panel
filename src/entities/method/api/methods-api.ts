import {
  getNumberOfRequestsAnalyticsResponseSchema,
  getPercentilesAnalyticsResponseSchema,
  getRequestsPerSecondAnalyticsResponseSchema,
  getResponseTimesAnalyticsResponseSchema
} from '@/entities/analytics/api/analytics-schema';
import type { GetNumberOfRequestsAnalyticsResponse } from '@/entities/analytics/types/number-of-requests-analytics';
import type { GetPercentilesAnalyticsResponse } from '@/entities/analytics/types/percentiles-analytics';
import type { GetRequestsPerSecondAnalyticsResponse } from '@/entities/analytics/types/requests-per-second-analytics';
import type { GetResponseTimesAnalyticsResponse } from '@/entities/analytics/types/response-times-analytics';
import type { GetMethodDetailsAnalyticsQuery } from '@/entities/method/types/analytics';
import type {
  GetMethodDetailsQuery,
  GetMethodDetailsResponse,
  GetMethodsQuery,
  GetMethodsResponse,
  GetShortMethodsQuery,
  GetShortMethodsResponse
} from '@/entities/method/types/methods';
import { getQueryString, httpClient } from '@/shared/api/http';

import {
  getMethodDetailsResponseSchema,
  getMethodsResponseSchema,
  getShortMethodsResponseSchema
} from './methods-schema';

export const getMethods = (query: GetMethodsQuery, signal?: AbortSignal): Promise<GetMethodsResponse> =>
  httpClient()
    .get('methods', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getMethodsResponseSchema.parse);

export const getShortMethods = (query: GetShortMethodsQuery, signal?: AbortSignal): Promise<GetShortMethodsResponse> =>
  httpClient()
    .get('methods/short', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getShortMethodsResponseSchema.parse);

export const getMethodDetails = (
  query: GetMethodDetailsQuery,
  signal?: AbortSignal
): Promise<GetMethodDetailsResponse> =>
  httpClient()
    .get('methods/details', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getMethodDetailsResponseSchema.parse);

export const getMethodDetailsPercentilesAnalytics = (
  query: GetMethodDetailsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetPercentilesAnalyticsResponse> =>
  httpClient()
    .get('methods/details-percentiles-analytics', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getPercentilesAnalyticsResponseSchema.parse);

export const getMethodDetailsResponseTimesAnalytics = (
  query: GetMethodDetailsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetResponseTimesAnalyticsResponse> =>
  httpClient()
    .get('methods/details-response-times-analytics', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getResponseTimesAnalyticsResponseSchema.parse);

export const getMethodDetailsNumberOfRequestsAnalytics = (
  query: GetMethodDetailsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetNumberOfRequestsAnalyticsResponse> =>
  httpClient()
    .get('methods/details-number-of-requests-analytics', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getNumberOfRequestsAnalyticsResponseSchema.parse);

export const getMethodDetailsRequestsPerSecondAnalytics = (
  query: GetMethodDetailsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetRequestsPerSecondAnalyticsResponse> =>
  httpClient()
    .get('methods/details-requests-per-second-analytics', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getRequestsPerSecondAnalyticsResponseSchema.parse);
