import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetCompareResultWithResultsQuery } from '@/entities/comparison/types/CompareResultWithResults';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getCompareResultWithResults } from './compare-result-with-results-api';

export const compareResultWithResultsOptions = (query: GetCompareResultWithResultsQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-result-with-results', query),
    queryFn: ({ signal }) => getCompareResultWithResults(query, signal)
  });

export const useCompareResultWithResultsQuery = (query: GetCompareResultWithResultsQuery, options?: QueryControls) =>
  useQuery({ ...compareResultWithResultsOptions(query), ...options });
