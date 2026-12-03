import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetLoadTestResultDetailsQuery, GetLoadTestResultsQuery } from '@/entities/result/types/load-test-results';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getLoadTestResultDetails, getLoadTestResults } from './load-test-results-api';

export const loadTestResultsOptions = (query: GetLoadTestResultsQuery) =>
  queryOptions({
    queryKey: resourceKey('load-test-results', query),
    queryFn: ({ signal }) => getLoadTestResults(query, signal)
  });

export const useLoadTestResultsQuery = (query: GetLoadTestResultsQuery, options?: QueryControls) =>
  useQuery({ ...loadTestResultsOptions(query), ...options });

export const loadTestResultDetailsOptions = (loadTestResultId: number, query: GetLoadTestResultDetailsQuery) =>
  queryOptions({
    queryKey: resourceKey(`load-test-results/details/${loadTestResultId}`, query),
    queryFn: ({ signal }) => getLoadTestResultDetails(loadTestResultId, query, signal)
  });

export const useLoadTestResultDetailsQuery = (
  loadTestResultId: number,
  query: GetLoadTestResultDetailsQuery,
  options?: QueryControls
) => useQuery({ ...loadTestResultDetailsOptions(loadTestResultId, query), ...options });
