import { RequestsPerSecond } from '@/entities/metric/types/requests-per-second';
import { Datetime } from '@/shared/types/datetime';

export interface RequestsPerSecondAnalytics extends Datetime, RequestsPerSecond {}

export interface GetRequestsPerSecondAnalyticsResponse {
  analytics: RequestsPerSecondAnalytics[];
}
