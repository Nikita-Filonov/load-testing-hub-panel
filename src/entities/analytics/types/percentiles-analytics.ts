import { Percentiles } from '@/entities/metric/types/percentiles';
import { Datetime } from '@/shared/types/datetime';

export interface PercentilesAnalytics extends Datetime, Percentiles {}

export interface GetPercentilesAnalyticsResponse {
  analytics: PercentilesAnalytics[];
}
