import type {
  GetLoadTestResultDetailsQuery,
  GetLoadTestResultDetailsResponse,
  GetLoadTestResultsQuery,
  GetLoadTestResultsResponse,
  UpdateLoadTestResultQuery,
  UpdateLoadTestResultRequest
} from '@/entities/result/types/load-test-results';
import { getQueryString, httpClient } from '@/shared/api/http';

import { getLoadTestResultDetailsResponseSchema, getLoadTestResultsResponseSchema } from './load-test-results-schema';

export const getLoadTestResults = (
  query: GetLoadTestResultsQuery,
  signal?: AbortSignal
): Promise<GetLoadTestResultsResponse> =>
  httpClient()
    .get('load-test-results', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getLoadTestResultsResponseSchema.parse);

export const getLoadTestResultDetails = (
  loadTestResultId: number,
  query: GetLoadTestResultDetailsQuery,
  signal?: AbortSignal
): Promise<GetLoadTestResultDetailsResponse> =>
  httpClient()
    .get(`load-test-results/details/${loadTestResultId}`, { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getLoadTestResultDetailsResponseSchema.parse);

export const updateLoadTestResult = (
  loadTestResultId: number,
  query: UpdateLoadTestResultQuery,
  request: UpdateLoadTestResultRequest
): Promise<GetLoadTestResultDetailsResponse> =>
  httpClient()
    .patch(`load-test-results/${loadTestResultId}`, { searchParams: getQueryString(query), json: request })
    .json<unknown>()
    .then(getLoadTestResultDetailsResponseSchema.parse);

export const deleteLoadTestResult = (loadTestResultId: number) =>
  httpClient()
    .delete(`load-test-results/${loadTestResultId}`)
    .then(() => undefined);
