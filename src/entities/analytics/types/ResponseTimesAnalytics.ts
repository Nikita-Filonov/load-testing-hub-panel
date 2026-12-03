import { ResponseTimes } from '@/entities/metric/types/ResponseTimes';
import { Datetime } from '@/shared/types/Datetime';

export interface ResponseTimesAnalytics extends Datetime, ResponseTimes {}

export interface GetResponseTimesAnalyticsResponse {
  analytics: ResponseTimesAnalytics[];
}
