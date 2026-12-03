import { ResponseTimes } from '@/entities/metric/types/response-times';
import { Datetime } from '@/shared/types/datetime';

export interface ResponseTimesAnalytics extends Datetime, ResponseTimes {}

export interface GetResponseTimesAnalyticsResponse {
  analytics: ResponseTimesAnalytics[];
}
