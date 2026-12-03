import { Metrics } from '@/entities/metric/types/base';
import { NumberOfUsers } from '@/entities/metric/types/number-of-users';
import { ContentLength } from '@/entities/metric/types/content-length';
import { ProtocolType } from '@/entities/result/types/method-results';

export interface ScenarioResultSettings extends Metrics, NumberOfUsers {}

export interface ScenarioMethodSettings extends Metrics, ContentLength {
  method: string;
  protocol: ProtocolType;
}

export interface ScenarioSettings {
  resultSettings: ScenarioResultSettings;
  methodsSettings: ScenarioMethodSettings[];
}

export interface UpdateScenarioSettingsRequest {
  resultSettings: ScenarioResultSettings;
  methodsSettings: ScenarioMethodSettings[];
}

export interface GetScenarioSettingsResponse {
  settings: ScenarioSettings;
}
