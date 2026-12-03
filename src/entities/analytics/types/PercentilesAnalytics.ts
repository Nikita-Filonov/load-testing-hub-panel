import { Percentiles } from '@/entities/metric/types/Percentiles';
import { Datetime } from '@/shared/types/Datetime';

export interface PercentilesAnalytics extends Datetime, Percentiles {}

export interface GetPercentilesAnalyticsResponse {
  analytics: PercentilesAnalytics[];
}
