import { useQuery } from '@tanstack/react-query';
import { methodsAnalyticsApi } from '@/entities/analytics/api/methods-analytics-api';
import { GetMethodsAnalyticsQuery } from '@/entities/analytics/types/MethodsAnalytics';

export function useMethodsAnalyticsCharts(query: GetMethodsAnalyticsQuery) {
  return {
    responseTimes: useQuery(methodsAnalyticsApi.getResponseTimesAnalytics(query)),
    numberOfRequests: useQuery(methodsAnalyticsApi.getNumberOfRequestsAnalytics(query)),
    requestsPerSecond: useQuery(methodsAnalyticsApi.getRequestsPerSecondAnalytics(query))
  };
}
