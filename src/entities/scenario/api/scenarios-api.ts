import { resourceQuery, writeResource } from '@/shared/api/http/resource';
import {
  CreateScenarioRequest,
  GetScenarioDetailsResponse,
  GetScenarioResponse,
  GetScenariosQuery,
  GetScenariosResponse,
  UpdateScenarioRequest
} from '@/entities/scenario/types/Scenarios';

export const scenariosApi = {
  getScenario(scenarioId: number) {
    return resourceQuery<GetScenarioResponse>({ url: `/scenarios/${scenarioId}` });
  },
  getScenarios(query: GetScenariosQuery) {
    return resourceQuery<GetScenariosResponse>({ url: '/scenarios', query });
  },
  createScenario(request: CreateScenarioRequest) {
    return writeResource<GetScenarioDetailsResponse>('POST', { url: '/scenarios', body: request });
  },
  updateScenario(scenarioId: number, request: UpdateScenarioRequest) {
    return writeResource<GetScenarioDetailsResponse>('PATCH', { url: `/scenarios/${scenarioId}`, body: request });
  },
  deleteScenario(scenarioId: number) {
    return writeResource<unknown>('DELETE', { url: `/scenarios/${scenarioId}` });
  },
  getScenarioDetails(scenarioId: number) {
    return resourceQuery<GetScenarioDetailsResponse>({ url: `/scenarios/details/${scenarioId}` });
  }
};
