import type { ProtocolType } from '@/entities/result/types/method-results';

export interface GetCompareMethodResultsHistoryQuery {
  method: string;
  protocol?: ProtocolType;
  loadTestResultId: number;
  compareWithLoadTestResults: number[];
}
