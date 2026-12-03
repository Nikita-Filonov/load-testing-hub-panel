import type {
  CreateScenarioRequest,
  GetScenarioDetailsResponse,
  GetScenarioResponse,
  GetScenariosQuery,
  GetScenariosResponse,
  UpdateScenarioRequest
} from '@/entities/scenario/types/Scenarios';
import { getQueryString, httpClient } from '@/shared/api/http';

import {
  getScenarioDetailsResponseSchema,
  getScenarioResponseSchema,
  getScenariosResponseSchema
} from './scenarios-schema';

export const getScenario = (scenarioId: number, signal?: AbortSignal): Promise<GetScenarioResponse> =>
  httpClient().get(`scenarios/${scenarioId}`, { signal }).json<unknown>().then(getScenarioResponseSchema.parse);

export const getScenarios = (query: GetScenariosQuery, signal?: AbortSignal): Promise<GetScenariosResponse> =>
  httpClient()
    .get('scenarios', { searchParams: getQueryString(query), signal })
    .json<unknown>()
    .then(getScenariosResponseSchema.parse);

export const createScenario = (request: CreateScenarioRequest): Promise<GetScenarioDetailsResponse> =>
  httpClient().post('scenarios', { json: request }).json<unknown>().then(getScenarioDetailsResponseSchema.parse);

export const updateScenario = (
  scenarioId: number,
  request: UpdateScenarioRequest
): Promise<GetScenarioDetailsResponse> =>
  httpClient()
    .patch(`scenarios/${scenarioId}`, { json: request })
    .json<unknown>()
    .then(getScenarioDetailsResponseSchema.parse);

export const deleteScenario = (scenarioId: number) =>
  httpClient()
    .delete(`scenarios/${scenarioId}`)
    .then(() => undefined);

export const getScenarioDetails = (scenarioId: number, signal?: AbortSignal): Promise<GetScenarioDetailsResponse> =>
  httpClient()
    .get(`scenarios/details/${scenarioId}`, { signal })
    .json<unknown>()
    .then(getScenarioDetailsResponseSchema.parse);
