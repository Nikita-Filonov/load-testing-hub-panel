import { useQuery } from '@tanstack/react-query';
import { methodsApi } from '@/entities/method/api/methods-api';
import { GetMethodDetailsAnalyticsQuery } from '@/entities/method/types/Analytics';

export function useMethodsCharts(query: GetMethodDetailsAnalyticsQuery) {
  return {
    percentiles: useQuery(methodsApi.getMethodDetailsPercentilesAnalytics(query)),
    responseTimes: useQuery(methodsApi.getMethodDetailsResponseTimesAnalytics(query)),
    numberOfRequests: useQuery(methodsApi.getMethodDetailsNumberOfRequestsAnalytics(query)),
    requestsPerSecond: useQuery(methodsApi.getMethodDetailsRequestsPerSecondAnalytics(query))
  };
}
