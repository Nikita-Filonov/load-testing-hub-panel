import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetExceptionResultsQuery } from '@/entities/result/types/exception-results';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getExceptionResultDetails, getExceptionResults } from './exception-results-api';

export const exceptionResultsOptions = (query: GetExceptionResultsQuery) =>
  queryOptions({
    queryKey: resourceKey('exception-results', query),
    queryFn: ({ signal }) => getExceptionResults(query, signal)
  });

export const useExceptionResultsQuery = (query: GetExceptionResultsQuery, options?: QueryControls) =>
  useQuery({ ...exceptionResultsOptions(query), ...options });

export const exceptionResultDetailsOptions = (exceptionResultId: number) =>
  queryOptions({
    queryKey: resourceKey(`exception-results/details/${exceptionResultId}`),
    queryFn: ({ signal }) => getExceptionResultDetails(exceptionResultId, signal)
  });

export const useExceptionResultDetailsQuery = (exceptionResultId: number, options?: QueryControls) =>
  useQuery({ ...exceptionResultDetailsOptions(exceptionResultId), ...options });
