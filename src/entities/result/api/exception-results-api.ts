import type {
  GetExceptionResultDetailsResponse,
  GetExceptionResultsQuery,
  GetExceptionResultsResponse
} from '@/entities/result/types/exception-results';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getExceptionResultDetailsResponseSchema, getExceptionResultsResponseSchema } from './exception-results-schema';

export const getExceptionResults = (
  query: GetExceptionResultsQuery,
  signal?: AbortSignal
): Promise<GetExceptionResultsResponse> =>
  httpClient()
    .get('exception-results', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getExceptionResultsResponseSchema.parse);

export const getExceptionResultDetails = (
  exceptionResultId: number,
  signal?: AbortSignal
): Promise<GetExceptionResultDetailsResponse> =>
  httpClient()
    .get(`exception-results/details/${exceptionResultId}`, { signal })
    .json<unknown>()
    .then(getExceptionResultDetailsResponseSchema.parse);
