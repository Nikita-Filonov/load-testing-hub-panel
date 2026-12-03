import * as z from 'zod/mini';

import { methodIdentity } from '@/entities/method/api/methods-schema';
import { metrics } from '@/entities/metric/api/metrics-schema';

export const getScenarioSettingsResponseSchema = z.object({
  settings: z.object({
    resultSettings: z.object({ ...metrics, numberOfUsers: z.number() }),
    methodsSettings: z.array(z.object({ ...methodIdentity, ...metrics, averageContentLength: z.number() }))
  })
});
