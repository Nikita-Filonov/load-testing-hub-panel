import {
  useMethodDetailsNumberOfRequestsAnalyticsQuery,
  useMethodDetailsPercentilesAnalyticsQuery,
  useMethodDetailsRequestsPerSecondAnalyticsQuery,
  useMethodDetailsResponseTimesAnalyticsQuery
} from '@/entities/method';
import { GetMethodDetailsAnalyticsQuery } from '@/entities/method/types/Analytics';

export function useMethodsCharts(query: GetMethodDetailsAnalyticsQuery) {
  return {
    percentiles: useMethodDetailsPercentilesAnalyticsQuery(query),
    responseTimes: useMethodDetailsResponseTimesAnalyticsQuery(query),
    numberOfRequests: useMethodDetailsNumberOfRequestsAnalyticsQuery(query),
    requestsPerSecond: useMethodDetailsRequestsPerSecondAnalyticsQuery(query)
  };
}
