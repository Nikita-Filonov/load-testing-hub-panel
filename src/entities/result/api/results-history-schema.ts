import * as z from 'zod/mini';

import { metrics } from '@/entities/metric/api/metrics-schema';

export const getResultsHistoryResponseSchema = z.object({
  results: z.array(
    z.object({ ...metrics, numberOfUsers: z.number(), averageContentLength: z.number(), datetime: z.string() })
  )
});
