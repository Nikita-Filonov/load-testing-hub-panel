import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetExceptionResultDetailsResponse,
  GetExceptionResultsQuery,
  GetExceptionResultsResponse
} from '@/entities/result/types/ExceptionResults';

export const exceptionResultsApi = {
  getExceptionResults(query: GetExceptionResultsQuery) {
    return resourceQuery<GetExceptionResultsResponse>({ url: '/exception-results', query });
  },
  getExceptionResultDetails(exceptionResultId: number) {
    return resourceQuery<GetExceptionResultDetailsResponse>({ url: `/exception-results/details/${exceptionResultId}` });
  }
};
