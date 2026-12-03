import { Metrics } from '@/entities/metric/types/Base';
import { NumberOfUsers } from '@/entities/metric/types/NumberOfUsers';

export interface AverageAnalytics extends Metrics, NumberOfUsers {}

export interface GetAverageAnalyticsResponse {
  analytics: AverageAnalytics;
}
