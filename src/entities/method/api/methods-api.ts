import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetMethodDetailsQuery,
  GetMethodDetailsResponse,
  GetMethodsQuery,
  GetMethodsResponse,
  GetShortMethodsQuery,
  GetShortMethodsResponse
} from '@/entities/method/types/Methods';
import { GetMethodDetailsAnalyticsQuery } from '@/entities/method/types/Analytics';
import { GetPercentilesAnalyticsResponse } from '@/entities/analytics/types/PercentilesAnalytics';
import { GetResponseTimesAnalyticsResponse } from '@/entities/analytics/types/ResponseTimesAnalytics';
import { GetNumberOfRequestsAnalyticsResponse } from '@/entities/analytics/types/NumberOfRequestsAnalytics';
import { GetRequestsPerSecondAnalyticsResponse } from '@/entities/analytics/types/RequestsPerSecondAnalytics';

export const methodsApi = {
  getMethods(query: GetMethodsQuery) {
    return resourceQuery<GetMethodsResponse>({ url: '/methods', query });
  },
  getShortMethods(query: GetShortMethodsQuery) {
    return resourceQuery<GetShortMethodsResponse>({ url: '/methods/short', query });
  },
  getMethodDetails(query: GetMethodDetailsQuery) {
    return resourceQuery<GetMethodDetailsResponse>({ url: '/methods/details', query });
  },
  getMethodDetailsPercentilesAnalytics(query: GetMethodDetailsAnalyticsQuery) {
    return resourceQuery<GetPercentilesAnalyticsResponse>({ url: '/methods/details-percentiles-analytics', query });
  },
  getMethodDetailsResponseTimesAnalytics(query: GetMethodDetailsAnalyticsQuery) {
    return resourceQuery<GetResponseTimesAnalyticsResponse>({
      url: '/methods/details-response-times-analytics',
      query
    });
  },
  getMethodDetailsNumberOfRequestsAnalytics(query: GetMethodDetailsAnalyticsQuery) {
    return resourceQuery<GetNumberOfRequestsAnalyticsResponse>({
      url: '/methods/details-number-of-requests-analytics',
      query
    });
  },
  getMethodDetailsRequestsPerSecondAnalytics(query: GetMethodDetailsAnalyticsQuery) {
    return resourceQuery<GetRequestsPerSecondAnalyticsResponse>({
      url: '/methods/details-requests-per-second-analytics',
      query
    });
  }
};
