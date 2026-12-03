import * as z from 'zod/mini';

import { compareSummary } from '@/entities/comparison/api/compare-summary-schema';
import { numberOfRequests, percentiles, requestsPerSecond, responseTimes } from '@/entities/metric/api/metrics-schema';
import { scenario } from '@/entities/scenario/api/scenarios-schema';
import { shortService } from '@/entities/service/api/services-schema';

export const shortLoadTestResult = z.object({
  id: z.number(),
  service: shortService,
  scenario,
  triggerCIJobUrl: z.nullable(z.string()),
  triggerCIPipelineUrl: z.nullable(z.string()),
  triggerCIProjectVersion: z.nullable(z.string()),
  loadTestsCIJobUrl: z.nullable(z.string()),
  loadTestsCIPipelineUrl: z.nullable(z.string())
});
const result = z.extend(shortLoadTestResult, {
  ...numberOfRequests,
  ...requestsPerSecond,
  numberOfUsers: z.number(),
  startedAt: z.string(),
  finishedAt: z.string(),
  comment: z.nullable(z.string()),
  duration: z.number(),
  compare: z.nullable(
    z.object({
      previousId: z.nullable(z.number()),
      compareWithAverage: compareSummary,
      compareWithPrevious: compareSummary
    })
  )
});
export const getLoadTestResultsResponseSchema = z.object({
  total: z.number(),
  offset: z.number(),
  limit: z.number(),
  items: z.array(result)
});
export const getLoadTestResultDetailsResponseSchema = z.object({
  details: z.extend(result, { ...responseTimes, ...percentiles })
});
