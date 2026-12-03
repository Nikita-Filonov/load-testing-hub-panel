import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetCompareResultWithResultsQuery,
  GetCompareResultWithResultsResponse
} from '@/entities/comparison/types/CompareResultWithResults';

export const compareResultWithResultsApi = {
  getCompareResultWithResults(query: GetCompareResultWithResultsQuery) {
    return resourceQuery<GetCompareResultWithResultsResponse>({ url: '/compares/compare-result-with-results', query });
  }
};
