import { NumberOfRequests } from '@/entities/metric/types/NumberOfRequests';
import { Datetime } from '@/shared/types/Datetime';

export interface NumberOfRequestsAnalytics extends Datetime, NumberOfRequests {}

export interface GetNumberOfRequestsAnalyticsResponse {
  analytics: NumberOfRequestsAnalytics[];
}
