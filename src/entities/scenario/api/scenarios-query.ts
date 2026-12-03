import { queryOptions, useQuery } from '@tanstack/react-query';

import type { GetScenariosQuery } from '@/entities/scenario/types/scenarios';
import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getScenario, getScenarioDetails, getScenarios } from './scenarios-api';

export const scenarioOptions = (scenarioId: number) =>
  queryOptions({
    queryKey: resourceKey(`scenarios/${scenarioId}`),
    queryFn: ({ signal }) => getScenario(scenarioId, signal)
  });

export const useScenarioQuery = (scenarioId: number, options?: QueryControls) =>
  useQuery({ ...scenarioOptions(scenarioId), ...options });

export const scenariosOptions = (query: GetScenariosQuery) =>
  queryOptions({
    queryKey: resourceKey('scenarios', query),
    queryFn: ({ signal }) => getScenarios(query, signal)
  });

export const useScenariosQuery = (query: GetScenariosQuery, options?: QueryControls) =>
  useQuery({ ...scenariosOptions(query), ...options });

export const scenarioDetailsOptions = (scenarioId: number) =>
  queryOptions({
    queryKey: resourceKey(`scenarios/details/${scenarioId}`),
    queryFn: ({ signal }) => getScenarioDetails(scenarioId, signal)
  });

export const useScenarioDetailsQuery = (scenarioId: number, options?: QueryControls) =>
  useQuery({ ...scenarioDetailsOptions(scenarioId), ...options });
