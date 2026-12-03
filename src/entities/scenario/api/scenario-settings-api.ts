import { resourceQuery, writeResource } from '@/shared/api/http/resource';
import { GetScenarioSettingsResponse, UpdateScenarioSettingsRequest } from '@/entities/scenario/types/ScenarioSettings';

export const scenarioSettingsApi = {
  getScenarioSettings(scenarioId: number) {
    return resourceQuery<GetScenarioSettingsResponse>({ url: `/scenario-settings/${scenarioId}` });
  },
  updateScenarioSettings(scenarioId: number, request: UpdateScenarioSettingsRequest) {
    return writeResource<GetScenarioSettingsResponse>('PATCH', {
      url: `/scenario-settings/${scenarioId}`,
      body: request
    });
  }
};
