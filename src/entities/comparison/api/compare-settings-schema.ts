import * as z from 'zod/mini';

import { metrics } from '@/entities/metric/api/metrics-schema';

export const getCompareSettingsResponseSchema = z.object({
  settings: z.object({
    serviceId: z.number(),
    weights: z.object({ ...metrics, numberOfUsers: z.number(), averageContentLength: z.number() }),
    highlightThreshold: z.object({
      compareWithAverage: z.number(),
      compareWithPrevious: z.number(),
      compareResultWithResults: z.number(),
      compareResultWithAverages: z.number(),
      compareResultWithScenario: z.number(),
      compareMethodWithScenario: z.number(),
      compareAveragesWithScenario: z.number()
    })
  })
});
