import { resourceQuery } from '@/shared/api/http/resource';
import { GetMethodResultsHistoryQuery } from '@/entities/result/types/MethodResultsHistory';
import { GetResultsHistoryResponse } from '@/entities/result/types/ResultsHistory';

export const methodResultsHistoryApi = {
  getMethodResultsHistory(query: GetMethodResultsHistoryQuery) {
    return resourceQuery<GetResultsHistoryResponse>({ url: '/method-results-history', query });
  }
};
