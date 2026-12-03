import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetCompareResultWithScenarioQuery,
  GetCompareResultWithScenarioResponse
} from '@/entities/comparison/types/CompareResultWithScenario';

export const compareResultWithScenarioApi = {
  getCompareResultWithScenario(query: GetCompareResultWithScenarioQuery) {
    return resourceQuery<GetCompareResultWithScenarioResponse>({
      url: '/compares/compare-result-with-scenario',
      query
    });
  }
};
