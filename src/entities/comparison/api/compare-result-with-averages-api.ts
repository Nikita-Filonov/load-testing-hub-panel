import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetCompareResultWithAveragesQuery,
  GetCompareResultWithAveragesResponse
} from '@/entities/comparison/types/CompareResultWithAverages';

export const compareResultWithAveragesApi = {
  getCompareResultWithAverages(query: GetCompareResultWithAveragesQuery) {
    return resourceQuery<GetCompareResultWithAveragesResponse>({
      url: '/compares/compare-result-with-averages',
      query
    });
  }
};
