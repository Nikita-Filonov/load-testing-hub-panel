import {
  useResultsNumberOfRequestsAnalyticsQuery,
  useResultsPercentilesAnalyticsQuery,
  useResultsRequestsPerSecondAnalyticsQuery,
  useResultsResponseTimesAnalyticsQuery
} from '@/entities/analytics';
import { GetResultsAnalyticsQuery } from '@/entities/analytics/types/ResultsAnalytics';

export function useResultsAnalyticsCharts(query: GetResultsAnalyticsQuery) {
  return {
    percentiles: useResultsPercentilesAnalyticsQuery(query),
    responseTimes: useResultsResponseTimesAnalyticsQuery(query),
    numberOfRequests: useResultsNumberOfRequestsAnalyticsQuery(query),
    requestsPerSecond: useResultsRequestsPerSecondAnalyticsQuery(query)
  };
}
