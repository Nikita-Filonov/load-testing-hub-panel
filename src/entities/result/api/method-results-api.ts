import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetMethodResultDetailsQuery,
  GetMethodResultDetailsResponse,
  GetMethodResultsQuery,
  GetMethodResultsResponse
} from '@/entities/result/types/MethodResults';

export const methodResultsApi = {
  getMethodResults(query: GetMethodResultsQuery) {
    return resourceQuery<GetMethodResultsResponse>({ url: '/method-results', query });
  },
  getMethodResultDetails(methodResultId: number, query: GetMethodResultDetailsQuery) {
    return resourceQuery<GetMethodResultDetailsResponse>({ url: `/method-results/details/${methodResultId}`, query });
  }
};
