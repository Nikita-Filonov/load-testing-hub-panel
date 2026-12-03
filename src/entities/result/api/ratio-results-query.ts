import { queryOptions, useQuery } from '@tanstack/react-query';

import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getRatioResults } from './ratio-results-api';

export const ratioResultsOptions = (loadTestResultId: number) =>
  queryOptions({
    queryKey: resourceKey(`ratio-results/${loadTestResultId}`),
    queryFn: ({ signal }) => getRatioResults(loadTestResultId, signal)
  });

export const useRatioResultsQuery = (loadTestResultId: number, options?: QueryControls) =>
  useQuery({ ...ratioResultsOptions(loadTestResultId), ...options });
