import type { GetAverageAnalyticsResponse } from '@/entities/analytics/types/average-analytics';
import type { GetResultsAnalyticsQuery } from '@/entities/analytics/types/results-analytics';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getAverageAnalyticsResponseSchema } from './analytics-schema';

export const getAverageAnalytics = (
  query: GetResultsAnalyticsQuery,
  signal?: AbortSignal
): Promise<GetAverageAnalyticsResponse> =>
  httpClient()
    .get('average-analytics', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getAverageAnalyticsResponseSchema.parse);
