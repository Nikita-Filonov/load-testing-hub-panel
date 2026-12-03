import { resourceQuery, writeResource } from '@/shared/api/http/resource';
import {
  GetLoadTestResultDetailsQuery,
  GetLoadTestResultDetailsResponse,
  GetLoadTestResultsQuery,
  GetLoadTestResultsResponse,
  UpdateLoadTestResultQuery,
  UpdateLoadTestResultRequest
} from '@/entities/result/types/LoadTestResults';

export const loadTestResultsApi = {
  getLoadTestResults(query: GetLoadTestResultsQuery) {
    return resourceQuery<GetLoadTestResultsResponse>({ url: '/load-test-results', query });
  },
  getLoadTestResultDetails(loadTestResultId: number, query: GetLoadTestResultDetailsQuery) {
    return resourceQuery<GetLoadTestResultDetailsResponse>({
      url: `/load-test-results/details/${loadTestResultId}`,
      query
    });
  },
  updateLoadTestResult(
    loadTestResultId: number,
    query: UpdateLoadTestResultQuery,
    request: UpdateLoadTestResultRequest
  ) {
    return writeResource<GetLoadTestResultDetailsResponse>('PATCH', {
      url: `/load-test-results/${loadTestResultId}`,
      body: request,
      query
    });
  },
  deleteLoadTestResult(loadTestResultId: number) {
    return writeResource<unknown>('DELETE', { url: `/load-test-results/${loadTestResultId}` });
  }
};
