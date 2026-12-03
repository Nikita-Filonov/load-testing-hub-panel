import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetCompareMethodWithScenarioQuery } from '@/entities/comparison/types/compare-method-with-scenario';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getCompareMethodWithScenario } from './compare-method-with-scenario-api';

export const compareMethodWithScenarioOptions = (query: GetCompareMethodWithScenarioQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-method-with-scenario', query),
    queryFn: ({ signal }) => getCompareMethodWithScenario(query, signal)
  });

export const useCompareMethodWithScenarioQuery = (query: GetCompareMethodWithScenarioQuery, options?: QueryControls) =>
  useQuery({ ...compareMethodWithScenarioOptions(query), ...options });
