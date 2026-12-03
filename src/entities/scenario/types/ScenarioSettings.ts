import { Metrics } from '@/entities/metric/types/Base';
import { NumberOfUsers } from '@/entities/metric/types/NumberOfUsers';
import { ContentLength } from '@/entities/metric/types/ContentLength';
import { ProtocolType } from '@/entities/result/types/MethodResults';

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
