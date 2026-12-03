import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetResultsAnalyticsQuery } from '@/entities/analytics/types/results-analytics';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getAverageAnalytics } from './average-analytics-api';

export const averageAnalyticsOptions = (query: GetResultsAnalyticsQuery) =>
  queryOptions({
    queryKey: resourceKey('average-analytics', query),
    queryFn: ({ signal }) => getAverageAnalytics(query, signal)
  });

export const useAverageAnalyticsQuery = (query: GetResultsAnalyticsQuery, options?: QueryControls) =>
  useQuery({ ...averageAnalyticsOptions(query), ...options });
