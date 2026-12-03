import * as z from 'zod/mini';

import { numberOfRequests, percentiles, requestsPerSecond, responseTimes } from '@/entities/metric/api/metrics-schema';
import { ProtocolType } from '@/entities/result/types/method-results';

export const methodIdentity = { method: z.string(), protocol: z.enum(ProtocolType) };
const method = { ...methodIdentity, ...responseTimes, ...numberOfRequests, ...requestsPerSecond };
export const getMethodsResponseSchema = z.object({ methods: z.array(z.object(method)) });
export const getShortMethodsResponseSchema = z.object({ methods: z.array(z.object(methodIdentity)) });
export const getMethodDetailsResponseSchema = z.object({
  details: z.object({ ...method, ...percentiles, averageContentLength: z.number() })
});
