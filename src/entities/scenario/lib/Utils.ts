import { CreateScenarioRequest, Scenario, UpdateScenarioRequest } from '@/entities/scenario/types/Scenarios';
import {
  ScenarioMethodSettings,
  ScenarioResultSettings,
  UpdateScenarioSettingsRequest
} from '@/entities/scenario/types/ScenarioSettings';
import { getDefaultMetrics } from '@/entities/metric/lib/Base';
import { getDefaultNumberOfUsers } from '@/entities/metric/lib/NumberOfUsers';
import { getDefaultContentLength } from '@/entities/metric/lib/ContentLength';
import { ProtocolType } from '@/entities/result/types/MethodResults';

export const getDefaultUpdateScenarioRequest = (): UpdateScenarioRequest => ({
  name: '',
  file: '',
  tags: [],
  version: '',
  ratioTotal: [],
  ratioPerClass: [],
  numberOfUsers: 0,
  runtimeDuration: ''
});

export const getDefaultCreateScenarioRequest = (): CreateScenarioRequest => {
  return {
    ...getDefaultUpdateScenarioRequest(),
    serviceId: 0
  };
};

export const getDefaultScenarioResultSettings = (): ScenarioResultSettings => ({
  ...getDefaultMetrics(),
  ...getDefaultNumberOfUsers()
});

export const getDefaultScenarioMethodSettings = (): ScenarioMethodSettings => ({
  method: '',
  protocol: ProtocolType.GRPC,
  ...getDefaultMetrics(),
  ...getDefaultContentLength()
});

export const getDefaultUpdateScenarioSettingsRequest = (): UpdateScenarioSettingsRequest => ({
  resultSettings: getDefaultScenarioResultSettings(),
  methodsSettings: []
});

export const getScenarioTitle = (scenario: Scenario): string => `#${scenario.id} ${scenario.name}`;
