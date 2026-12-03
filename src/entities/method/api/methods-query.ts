import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetMethodDetailsAnalyticsQuery } from '@/entities/method/types/Analytics';
import type { GetMethodDetailsQuery, GetMethodsQuery, GetShortMethodsQuery } from '@/entities/method/types/Methods';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import {
  getMethodDetails,
  getMethodDetailsNumberOfRequestsAnalytics,
  getMethodDetailsPercentilesAnalytics,
  getMethodDetailsRequestsPerSecondAnalytics,
  getMethodDetailsResponseTimesAnalytics,
  getMethods,
  getShortMethods
} from './methods-api';

export const methodsOptions = (query: GetMethodsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods', query),
    queryFn: ({ signal }) => getMethods(query, signal)
  });

export const useMethodsQuery = (query: GetMethodsQuery, options?: QueryControls) =>
  useQuery({ ...methodsOptions(query), ...options });

export const shortMethodsOptions = (query: GetShortMethodsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods/short', query),
    queryFn: ({ signal }) => getShortMethods(query, signal)
  });

export const useShortMethodsQuery = (query: GetShortMethodsQuery, options?: QueryControls) =>
  useQuery({ ...shortMethodsOptions(query), ...options });

export const methodDetailsOptions = (query: GetMethodDetailsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods/details', query),
    queryFn: ({ signal }) => getMethodDetails(query, signal)
  });

export const useMethodDetailsQuery = (query: GetMethodDetailsQuery, options?: QueryControls) =>
  useQuery({ ...methodDetailsOptions(query), ...options });

export const methodDetailsPercentilesAnalyticsOptions = (query: GetMethodDetailsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods/details-percentiles-analytics', query),
    queryFn: ({ signal }) => getMethodDetailsPercentilesAnalytics(query, signal)
  });

export const useMethodDetailsPercentilesAnalyticsQuery = (
  query: GetMethodDetailsAnalyticsQuery,
  options?: QueryControls
) => useQuery({ ...methodDetailsPercentilesAnalyticsOptions(query), ...options });

export const methodDetailsResponseTimesAnalyticsOptions = (query: GetMethodDetailsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods/details-response-times-analytics', query),
    queryFn: ({ signal }) => getMethodDetailsResponseTimesAnalytics(query, signal)
  });

export const useMethodDetailsResponseTimesAnalyticsQuery = (
  query: GetMethodDetailsAnalyticsQuery,
  options?: QueryControls
) => useQuery({ ...methodDetailsResponseTimesAnalyticsOptions(query), ...options });

export const methodDetailsNumberOfRequestsAnalyticsOptions = (query: GetMethodDetailsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods/details-number-of-requests-analytics', query),
    queryFn: ({ signal }) => getMethodDetailsNumberOfRequestsAnalytics(query, signal)
  });

export const useMethodDetailsNumberOfRequestsAnalyticsQuery = (
  query: GetMethodDetailsAnalyticsQuery,
  options?: QueryControls
) => useQuery({ ...methodDetailsNumberOfRequestsAnalyticsOptions(query), ...options });

export const methodDetailsRequestsPerSecondAnalyticsOptions = (query: GetMethodDetailsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('methods/details-requests-per-second-analytics', query),
    queryFn: ({ signal }) => getMethodDetailsRequestsPerSecondAnalytics(query, signal)
  });

export const useMethodDetailsRequestsPerSecondAnalyticsQuery = (
  query: GetMethodDetailsAnalyticsQuery,
  options?: QueryControls
) => useQuery({ ...methodDetailsRequestsPerSecondAnalyticsOptions(query), ...options });
