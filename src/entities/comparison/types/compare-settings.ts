import { Metrics } from '@/entities/metric/types/base';
import { ContentLength } from '@/entities/metric/types/content-length';
import { NumberOfUsers } from '@/entities/metric/types/number-of-users';

export interface CompareSettingsWeights extends Metrics, ContentLength, NumberOfUsers {}

export interface CompareSettingsHighlightThreshold {
  compareWithAverage: number;
  compareWithPrevious: number;
  compareResultWithResults: number;
  compareResultWithAverages: number;
  compareResultWithScenario: number;
  compareMethodWithScenario: number;
  compareAveragesWithScenario: number;
}

export interface CompareSettings {
  serviceId: number;
  weights: CompareSettingsWeights;
  highlightThreshold: CompareSettingsHighlightThreshold;
}

export interface UpdateCompareSettingsRequest {
  weights?: CompareSettingsWeights;
  highlightThreshold?: CompareSettingsHighlightThreshold;
}

export interface GetCompareSettingsResponse {
  settings: CompareSettings;
}
