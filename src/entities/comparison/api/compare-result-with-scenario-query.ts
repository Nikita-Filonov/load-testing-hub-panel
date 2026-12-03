import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetCompareResultWithScenarioQuery } from '@/entities/comparison/types/compare-result-with-scenario';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getCompareResultWithScenario } from './compare-result-with-scenario-api';

export const compareResultWithScenarioOptions = (query: GetCompareResultWithScenarioQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-result-with-scenario', query),
    queryFn: ({ signal }) => getCompareResultWithScenario(query, signal)
  });

export const useCompareResultWithScenarioQuery = (query: GetCompareResultWithScenarioQuery, options?: QueryControls) =>
  useQuery({ ...compareResultWithScenarioOptions(query), ...options });
