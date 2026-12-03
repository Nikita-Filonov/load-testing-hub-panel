import { resourceQuery } from '@/shared/api/http/resource';
import { GetResultsAnalyticsQuery } from '@/entities/analytics/types/ResultsAnalytics';
import { GetAverageAnalyticsResponse } from '@/entities/analytics/types/AverageAnalytics';

export const averageAnalyticsApi = {
  getAverageAnalytics(query: GetResultsAnalyticsQuery) {
    return resourceQuery<GetAverageAnalyticsResponse>({ url: '/average-analytics', query });
  }
};
