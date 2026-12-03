import * as z from 'zod/mini';

import { methodIdentity } from '@/entities/method/api/methods-schema';
import { shortLoadTestResult } from '@/entities/result/api/load-test-results-schema';
import { scenario } from '@/entities/scenario/api/scenarios-schema';

import { compareSummary } from './compare-summary-schema';

const metric = z.object({ actual: z.number(), expected: z.number(), compare: z.number() });
const compare = z.extend(compareSummary, {
  minResponseTime: metric,
  maxResponseTime: metric,
  medianResponseTime: metric,
  averageResponseTime: metric,
  numberOfRequests: metric,
  numberOfFailures: metric,
  requestsPerSecond: metric,
  failuresPerSecond: metric,
  responseTimePercentile50: metric,
  responseTimePercentile60: metric,
  responseTimePercentile70: metric,
  responseTimePercentile80: metric,
  responseTimePercentile90: metric,
  responseTimePercentile95: metric,
  responseTimePercentile99: metric,
  responseTimePercentile100: metric
});
const loadTestResultCompare = z.extend(compare, { numberOfUsers: metric });
const methodResultCompare = z.extend(compare, { ...methodIdentity, averageContentLength: metric });
const summary = z.object({ loadTestResultCompare, methodResultCompares: z.array(methodResultCompare) });
export const getCompareAveragesWithScenarioResponseSchema = z.object({ compare: loadTestResultCompare });
export const getCompareMethodWithScenarioResponseSchema = z.object({ compare: methodResultCompare });
export const getCompareResultWithAveragesResponseSchema = z.object({ compare: summary });
export const getCompareResultWithScenarioResponseSchema = z.object({ compare: z.extend(summary, { scenario }) });
export const getCompareResultWithResultsResponseSchema = z.object({
  summary,
  compares: z.array(z.extend(summary, { compareWithLoadTestResult: shortLoadTestResult }))
});
