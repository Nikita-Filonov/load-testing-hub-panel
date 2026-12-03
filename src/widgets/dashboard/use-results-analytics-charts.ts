import { useQuery } from '@tanstack/react-query';
import { resultsAnalyticsApi } from '@/entities/analytics/api/results-analytics-api';
import { GetResultsAnalyticsQuery } from '@/entities/analytics/types/ResultsAnalytics';

export function useResultsAnalyticsCharts(query: GetResultsAnalyticsQuery) {
  return {
    percentiles: useQuery(resultsAnalyticsApi.getPercentilesAnalytics(query)),
    responseTimes: useQuery(resultsAnalyticsApi.getResponseTimesAnalytics(query)),
    numberOfRequests: useQuery(resultsAnalyticsApi.getNumberOfRequestsAnalytics(query)),
    requestsPerSecond: useQuery(resultsAnalyticsApi.getRequestsPerSecondAnalytics(query))
  };
}
