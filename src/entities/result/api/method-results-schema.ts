import * as z from 'zod/mini';

import { compareSummary } from '@/entities/comparison/api/compare-summary-schema';
import { methodIdentity } from '@/entities/method/api/methods-schema';
import { metrics } from '@/entities/metric/api/metrics-schema';

const methodResult = z.object({ id: z.number(), ...methodIdentity, ...metrics, averageContentLength: z.number() });
export const getMethodResultsResponseSchema = z.object({ results: z.array(methodResult) });
export const getMethodResultDetailsResponseSchema = z.object({
  details: z.extend(methodResult, {
    compare: z.nullable(z.object({ compareWithAverage: compareSummary, compareWithPrevious: compareSummary }))
  })
});
