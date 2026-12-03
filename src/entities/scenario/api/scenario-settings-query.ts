import { queryOptions, useQuery } from '@tanstack/react-query';

import { resourceKey, type QueryControls } from '@/shared/api/query';

import { getScenarioSettings } from './scenario-settings-api';

export const scenarioSettingsOptions = (scenarioId: number) =>
  queryOptions({
    queryKey: resourceKey(`scenario-settings/${scenarioId}`),
    queryFn: ({ signal }) => getScenarioSettings(scenarioId, signal)
  });

export const useScenarioSettingsQuery = (scenarioId: number, options?: QueryControls) =>
  useQuery({ ...scenarioSettingsOptions(scenarioId), ...options });
