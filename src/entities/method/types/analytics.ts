import type { ProtocolType } from '@/entities/result/types/method-results';

export interface GetMethodDetailsAnalyticsQuery {
  method: string;
  protocol?: ProtocolType;
  serviceId: number;
  scenarioId: number | null;
  endDatetime: string;
  startDatetime: string;
}
