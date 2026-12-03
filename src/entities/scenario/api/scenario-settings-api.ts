import type {
  GetScenarioSettingsResponse,
  UpdateScenarioSettingsRequest
} from '@/entities/scenario/types/scenario-settings';
import { httpClient } from '@/shared/api/http';

import { getScenarioSettingsResponseSchema } from './scenario-settings-schema';

export const getScenarioSettings = (scenarioId: number, signal?: AbortSignal): Promise<GetScenarioSettingsResponse> =>
  httpClient()
    .get(`scenario-settings/${scenarioId}`, { signal })
    .json<unknown>()
    .then(getScenarioSettingsResponseSchema.parse);

export const updateScenarioSettings = (
  scenarioId: number,
  request: UpdateScenarioSettingsRequest
): Promise<GetScenarioSettingsResponse> =>
  httpClient()
    .patch(`scenario-settings/${scenarioId}`, { json: request })
    .json<unknown>()
    .then(getScenarioSettingsResponseSchema.parse);
