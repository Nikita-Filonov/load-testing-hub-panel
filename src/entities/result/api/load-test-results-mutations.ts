import { useMutation, useQueryClient } from '@tanstack/react-query';
import { invalidateResources } from '@/shared/api/http/resource';
import { loadTestResultsApi } from './load-test-results-api';
import { UpdateLoadTestResultQuery, UpdateLoadTestResultRequest } from '@/entities/result/types/LoadTestResults';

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
    }) => loadTestResultsApi.updateLoadTestResult(loadTestResultId, query, request),
    onSuccess: () => invalidateResources(client, 'load-test-results')
  });
}

export function useDeleteLoadTestResult() {
  const client = useQueryClient();
  return useMutation({
    mutationFn: (loadTestResultId: number) => loadTestResultsApi.deleteLoadTestResult(loadTestResultId),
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
