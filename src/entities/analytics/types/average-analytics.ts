import { Metrics } from '@/entities/metric/types/base';
import { NumberOfUsers } from '@/entities/metric/types/number-of-users';

export interface AverageAnalytics extends Metrics, NumberOfUsers {}

export interface GetAverageAnalyticsResponse {
  analytics: AverageAnalytics;
}
