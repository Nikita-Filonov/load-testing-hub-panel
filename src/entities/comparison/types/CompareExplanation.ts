import { MetricName } from '@/entities/metric/types/Base';

export interface CompareExplanation {
  metric: MetricName;
  weight: number;
  compare: number;
}

export interface CompareExplanationSummary {
  formula: string;
  explanations: CompareExplanation[];
}
