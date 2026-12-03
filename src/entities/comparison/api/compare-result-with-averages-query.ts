import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetCompareResultWithAveragesQuery } from '@/entities/comparison/types/compare-result-with-averages';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getCompareResultWithAverages } from './compare-result-with-averages-api';

export const compareResultWithAveragesOptions = (query: GetCompareResultWithAveragesQuery) =>
  queryOptions({
    queryKey: resourceKey('compares/compare-result-with-averages', query),
    queryFn: ({ signal }) => getCompareResultWithAverages(query, signal)
  });

export const useCompareResultWithAveragesQuery = (query: GetCompareResultWithAveragesQuery, options?: QueryControls) =>
  useQuery({ ...compareResultWithAveragesOptions(query), ...options });
