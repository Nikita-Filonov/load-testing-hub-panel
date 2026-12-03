import type {
  GetMethodResultDetailsQuery,
  GetMethodResultDetailsResponse,
  GetMethodResultsQuery,
  GetMethodResultsResponse
} from '@/entities/result/types/method-results';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getMethodResultDetailsResponseSchema, getMethodResultsResponseSchema } from './method-results-schema';

export const getMethodResults = (
  query: GetMethodResultsQuery,
  signal?: AbortSignal
): Promise<GetMethodResultsResponse> =>
  httpClient()
    .get('method-results', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getMethodResultsResponseSchema.parse);

export const getMethodResultDetails = (
  methodResultId: number,
  query: GetMethodResultDetailsQuery,
  signal?: AbortSignal
): Promise<GetMethodResultDetailsResponse> =>
  httpClient()
    .get(`method-results/details/${methodResultId}`, { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getMethodResultDetailsResponseSchema.parse);
