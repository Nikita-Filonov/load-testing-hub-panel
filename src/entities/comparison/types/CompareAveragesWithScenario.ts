import { LoadTestResultCompare } from './Compares';
import { GetResultsAnalyticsQuery } from '@/entities/analytics/types/ResultsAnalytics';

export interface GetCompareAveragesWithScenarioQuery extends GetResultsAnalyticsQuery {
  scenarioId: number;
}

export interface GetCompareAveragesWithScenarioResponse {
  compare: LoadTestResultCompare;
}
