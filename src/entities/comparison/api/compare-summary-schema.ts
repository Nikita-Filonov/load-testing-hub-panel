import * as z from 'zod/mini';

import { MetricName } from '@/entities/metric/types/Base';

export const compareSummary = z.object({
  compare: z.number(),
  highlight: z.boolean(),
  explanation: z.object({
    formula: z.string(),
    explanations: z.array(z.object({ metric: z.enum(MetricName), weight: z.number(), compare: z.number() }))
  })
});
