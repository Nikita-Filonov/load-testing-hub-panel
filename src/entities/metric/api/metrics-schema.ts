import * as z from 'zod/mini';

export const responseTimes = {
  minResponseTime: z.number(),
  maxResponseTime: z.number(),
  medianResponseTime: z.number(),
  averageResponseTime: z.number()
};
export const numberOfRequests = { numberOfRequests: z.number(), numberOfFailures: z.number() };
export const requestsPerSecond = { requestsPerSecond: z.number(), failuresPerSecond: z.number() };
export const percentiles = {
  responseTimePercentile50: z.number(),
  responseTimePercentile60: z.number(),
  responseTimePercentile70: z.number(),
  responseTimePercentile80: z.number(),
  responseTimePercentile90: z.number(),
  responseTimePercentile95: z.number(),
  responseTimePercentile99: z.number(),
  responseTimePercentile100: z.number()
};
export const metrics = { ...responseTimes, ...numberOfRequests, ...requestsPerSecond, ...percentiles };
