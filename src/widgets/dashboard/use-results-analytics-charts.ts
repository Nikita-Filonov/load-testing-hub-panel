import {
  useResultsNumberOfRequestsAnalyticsQuery,
  useResultsPercentilesAnalyticsQuery,
  useResultsRequestsPerSecondAnalyticsQuery,
  useResultsResponseTimesAnalyticsQuery
} from '@/entities/analytics';
import { GetResultsAnalyticsQuery } from '@/entities/analytics/types/results-analytics';

export function useResultsAnalyticsCharts(query: GetResultsAnalyticsQuery) {
  return {
    percentiles: useResultsPercentilesAnalyticsQuery(query),
    responseTimes: useResultsResponseTimesAnalyticsQuery(query),
    numberOfRequests: useResultsNumberOfRequestsAnalyticsQuery(query),
    requestsPerSecond: useResultsRequestsPerSecondAnalyticsQuery(query)
  };
}
