import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetCompareAveragesWithScenarioQuery } from '@/entities/comparison/types/compare-averages-with-scenario';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getCompareAveragesWithScenario } from './compare-averages-with-scenario-api';

export const compareAveragesWithScenarioOptions = (query: GetCompareAveragesWithScenarioQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-averages-with-scenario', query),
    queryFn: ({ signal }) => getCompareAveragesWithScenario(query, signal)
  });

export const useCompareAveragesWithScenarioQuery = (
  query: GetCompareAveragesWithScenarioQuery,
  options?: QueryControls
) => useQuery({ ...compareAveragesWithScenarioOptions(query), ...options });
