import { NumberOfRequests } from '@/entities/metric/types/number-of-requests';
import { Datetime } from '@/shared/types/datetime';

export interface NumberOfRequestsAnalytics extends Datetime, NumberOfRequests {}

export interface GetNumberOfRequestsAnalyticsResponse {
  analytics: NumberOfRequestsAnalytics[];
}
