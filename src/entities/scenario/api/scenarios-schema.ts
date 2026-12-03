import * as z from 'zod/mini';

import { getRatioResultResponseSchema } from '@/entities/result/api/ratio-results-schema';

import { ScenarioTag } from '../types/scenarios';

export const scenario = z.object({
  id: z.number(),
  name: z.string(),
  version: z.string(),
  tags: z.array(z.enum(ScenarioTag))
});
export const getScenarioResponseSchema = z.object({ scenario });
export const getScenariosResponseSchema = z.object({ scenarios: z.array(scenario) });
export const getScenarioDetailsResponseSchema = z.object({
  details: z.extend(scenario, {
    ...getRatioResultResponseSchema.shape,
    file: z.string(),
    numberOfUsers: z.number(),
    runtimeDuration: z.string()
  })
});
