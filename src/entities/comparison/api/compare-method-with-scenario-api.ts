import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetCompareMethodWithScenarioQuery,
  GetCompareMethodWithScenarioResponse
} from '@/entities/comparison/types/CompareMethodWithScenario';

export const compareMethodWithScenarioApi = {
  getCompareMethodWithScenario(query: GetCompareMethodWithScenarioQuery) {
    return resourceQuery<GetCompareMethodWithScenarioResponse>({
      url: '/compares/compare-method-with-scenario',
      query
    });
  }
};
