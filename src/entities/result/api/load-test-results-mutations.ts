import { useMutation, useQueryClient } from '@tanstack/react-query';

import { deleteLoadTestResult, updateLoadTestResult } from '@/entities/result/api/load-test-results-api';
import { UpdateLoadTestResultQuery, UpdateLoadTestResultRequest } from '@/entities/result/types/load-test-results';
import { invalidateResources } from '@/shared/api/query';

export function useUpdateLoadTestResult() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({
      loadTestResultId,
      query,
      request
    }: {
      loadTestResultId: number;
      query: UpdateLoadTestResultQuery;
      request: UpdateLoadTestResultRequest;
    }) => updateLoadTestResult(loadTestResultId, query, request),
    onSuccess: () => invalidateResources(client, 'load-test-results')
  });
}

export function useDeleteLoadTestResult() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (loadTestResultId: number) => deleteLoadTestResult(loadTestResultId),
    onSuccess: () =>
      invalidateResources(
        client,
        'load-test-results',
        'services',
        'methods',
        'results-analytics',
        'methods-analytics',
        'compares',
        'average-analytics'
      )
  });
}
