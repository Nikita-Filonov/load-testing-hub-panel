import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetMethodResultDetailsQuery, GetMethodResultsQuery } from '@/entities/result/types/method-results';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getMethodResultDetails, getMethodResults } from './method-results-api';

export const methodResultsOptions = (query: GetMethodResultsQuery) =>
  queryOptions({
    queryKey: resourceKey('method-results', query),
    queryFn: ({ signal }) => getMethodResults(query, signal)
  });

export const useMethodResultsQuery = (query: GetMethodResultsQuery, options?: QueryControls) =>
  useQuery({ ...methodResultsOptions(query), ...options });

export const methodResultDetailsOptions = (methodResultId: number, query: GetMethodResultDetailsQuery) =>
  queryOptions({
    queryKey: resourceKey(`method-results/details/${methodResultId}`, query),
    queryFn: ({ signal }) => getMethodResultDetails(methodResultId, query, signal)
  });

export const useMethodResultDetailsQuery = (
  methodResultId: number,
  query: GetMethodResultDetailsQuery,
  options?: QueryControls
) => useQuery({ ...methodResultDetailsOptions(methodResultId, query), ...options });
