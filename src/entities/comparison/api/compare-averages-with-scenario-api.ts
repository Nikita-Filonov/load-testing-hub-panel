import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetCompareAveragesWithScenarioQuery,
  GetCompareAveragesWithScenarioResponse
} from '@/entities/comparison/types/CompareAveragesWithScenario';

export const compareAveragesWithScenarioApi = {
  getCompareAveragesWithScenario(query: GetCompareAveragesWithScenarioQuery) {
    return resourceQuery<GetCompareAveragesWithScenarioResponse>({
      url: '/compares/compare-averages-with-scenario',
      query
    });
  }
};
