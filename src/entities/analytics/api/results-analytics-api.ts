import { resourceQuery } from '@/shared/api/http/resource';
import { GetRequestsPerSecondAnalyticsResponse } from '@/entities/analytics/types/RequestsPerSecondAnalytics';
import { GetNumberOfRequestsAnalyticsResponse } from '@/entities/analytics/types/NumberOfRequestsAnalytics';
import { GetResponseTimesAnalyticsResponse } from '@/entities/analytics/types/ResponseTimesAnalytics';
import { GetResultsAnalyticsQuery } from '@/entities/analytics/types/ResultsAnalytics';
import { GetPercentilesAnalyticsResponse } from '@/entities/analytics/types/PercentilesAnalytics';

export const resultsAnalyticsApi = {
  getPercentilesAnalytics(query: GetResultsAnalyticsQuery) {
    return resourceQuery<GetPercentilesAnalyticsResponse>({ url: '/results-analytics/percentiles', query });
  },
  getNumberOfRequestsAnalytics(query: GetResultsAnalyticsQuery) {
    return resourceQuery<GetNumberOfRequestsAnalyticsResponse>({ url: '/results-analytics/number-of-requests', query });
  },
  getRequestsPerSecondAnalytics(query: GetResultsAnalyticsQuery) {
    return resourceQuery<GetRequestsPerSecondAnalyticsResponse>({
      url: '/results-analytics/requests-per-second',
      query
    });
  },
  getResponseTimesAnalytics(query: GetResultsAnalyticsQuery) {
    return resourceQuery<GetResponseTimesAnalyticsResponse>({ url: '/results-analytics/response-times', query });
  }
};
