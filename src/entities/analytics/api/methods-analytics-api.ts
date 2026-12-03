import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetMethodsAnalyticsQuery,
  GetMethodsNumberOfRequestsAnalyticsResponse,
  GetMethodsRequestsPerSecondAnalyticsResponse,
  GetMethodsResponseTimesAnalyticsResponse
} from '@/entities/analytics/types/MethodsAnalytics';

export const methodsAnalyticsApi = {
  getResponseTimesAnalytics(query: GetMethodsAnalyticsQuery) {
    return resourceQuery<GetMethodsResponseTimesAnalyticsResponse>({ url: '/methods-analytics/response-times', query });
  },
  getNumberOfRequestsAnalytics(query: GetMethodsAnalyticsQuery) {
    return resourceQuery<GetMethodsNumberOfRequestsAnalyticsResponse>({
      url: '/methods-analytics/number-of-requests',
      query
    });
  },
  getRequestsPerSecondAnalytics(query: GetMethodsAnalyticsQuery) {
    return resourceQuery<GetMethodsRequestsPerSecondAnalyticsResponse>({
      url: '/methods-analytics/requests-per-second',
      query
    });
  }
};
