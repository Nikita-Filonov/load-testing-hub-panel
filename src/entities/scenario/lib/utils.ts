import { getDefaultMetrics } from '@/entities/metric/lib/base';
import { getDefaultContentLength } from '@/entities/metric/lib/content-length';
import { ProtocolType } from '@/entities/result/types/method-results';
import { CreateScenarioRequest, Scenario, UpdateScenarioRequest } from '@/entities/scenario/types/scenarios';
import { ScenarioMethodSettings } from '@/entities/scenario/types/scenario-settings';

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

export const getDefaultScenarioMethodSettings = (): ScenarioMethodSettings => ({
  method: '',
  protocol: ProtocolType.GRPC,
  ...getDefaultMetrics(),
  ...getDefaultContentLength()
});

export const getScenarioTitle = (scenario: Scenario): string => `#${scenario.id} ${scenario.name}`;
