import { resourceQuery } from '@/shared/api/http/resource';
import { GetResultsHistoryResponse } from '@/entities/result/types/ResultsHistory';
import { GetLoadTestResultsHistoryQuery } from '@/entities/result/types/LoadTestResultsHistory';

export const loadTestResultsHistoryApi = {
  getLoadTestResultsHistory(query: GetLoadTestResultsHistoryQuery) {
    return resourceQuery<GetResultsHistoryResponse>({ url: '/load-test-results-history', query });
  }
};
