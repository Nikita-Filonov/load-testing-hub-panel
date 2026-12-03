import * as z from 'zod/mini';

import { numberOfRequests, requestsPerSecond, responseTimes } from '@/entities/metric/api/metrics-schema';

function history<T extends z.ZodMiniType>(metrics: T) {
  const point = z.object({ datetime: z.string(), metrics });
  return z.object({ compares: z.array(z.object({ title: z.string(), results: z.array(point) })) });
}
export const getCompareResultsHistoryResponseTimesResponseSchema = history(z.object(responseTimes));
export const getCompareResultsHistoryNumberOfRequestsResponseSchema = history(z.object(numberOfRequests));
export const getCompareResultsHistoryRequestsPerSecondResponseSchema = history(z.object(requestsPerSecond));
export const getCompareResultsHistoryNumberOfUsersResponseSchema = history(z.object({ numberOfUsers: z.number() }));
