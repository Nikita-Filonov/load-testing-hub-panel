import {
  useMethodsNumberOfRequestsAnalyticsQuery,
  useMethodsRequestsPerSecondAnalyticsQuery,
  useMethodsResponseTimesAnalyticsQuery
} from '@/entities/analytics';
import { GetMethodsAnalyticsQuery } from '@/entities/analytics/types/methods-analytics';

export function useMethodsAnalyticsCharts(query: GetMethodsAnalyticsQuery) {
  return {
    responseTimes: useMethodsResponseTimesAnalyticsQuery(query),
    numberOfRequests: useMethodsNumberOfRequestsAnalyticsQuery(query),
    requestsPerSecond: useMethodsRequestsPerSecondAnalyticsQuery(query)
  };
}
