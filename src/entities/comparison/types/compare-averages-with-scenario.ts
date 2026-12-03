import { LoadTestResultCompare } from './compares';
import { GetResultsAnalyticsQuery } from '@/entities/analytics/types/results-analytics';

export interface GetCompareAveragesWithScenarioQuery extends GetResultsAnalyticsQuery {
  scenarioId: number;
}

export interface GetCompareAveragesWithScenarioResponse {
  compare: LoadTestResultCompare;
}
