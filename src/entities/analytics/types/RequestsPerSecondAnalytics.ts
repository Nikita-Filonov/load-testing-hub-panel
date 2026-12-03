import { RequestsPerSecond } from '@/entities/metric/types/RequestsPerSecond';
import { Datetime } from '@/shared/types/Datetime';

export interface RequestsPerSecondAnalytics extends Datetime, RequestsPerSecond {}

export interface GetRequestsPerSecondAnalyticsResponse {
  analytics: RequestsPerSecondAnalytics[];
}
