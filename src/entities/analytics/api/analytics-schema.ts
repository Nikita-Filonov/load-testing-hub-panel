import * as z from 'zod/mini';

import { methodIdentity } from '@/entities/method/api/methods-schema';
import {
  metrics,
  numberOfRequests,
  percentiles,
  requestsPerSecond,
  responseTimes
} from '@/entities/metric/api/metrics-schema';

export const getAverageAnalyticsResponseSchema = z.object({
  analytics: z.object({ ...metrics, numberOfUsers: z.number() })
});
export const getResponseTimesAnalyticsResponseSchema = z.object({
  analytics: z.array(z.object({ datetime: z.string(), ...responseTimes }))
});
export const getMethodsResponseTimesAnalyticsResponseSchema = z.object({
  analytics: z.array(z.object({ ...methodIdentity, ...responseTimes }))
});
export const getNumberOfRequestsAnalyticsResponseSchema = z.object({
  analytics: z.array(z.object({ datetime: z.string(), ...numberOfRequests }))
});
export const getMethodsNumberOfRequestsAnalyticsResponseSchema = z.object({
  analytics: z.array(z.object({ ...methodIdentity, ...numberOfRequests }))
});
export const getRequestsPerSecondAnalyticsResponseSchema = z.object({
  analytics: z.array(z.object({ datetime: z.string(), ...requestsPerSecond }))
});
export const getMethodsRequestsPerSecondAnalyticsResponseSchema = z.object({
  analytics: z.array(z.object({ ...methodIdentity, ...requestsPerSecond }))
});
export const getPercentilesAnalyticsResponseSchema = z.object({
  analytics: z.array(z.object({ datetime: z.string(), ...percentiles }))
});
