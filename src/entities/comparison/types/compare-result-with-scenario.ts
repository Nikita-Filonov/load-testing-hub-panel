import { LoadTestResultCompare, MethodResultCompare } from './compares';
import { Scenario } from '@/entities/scenario/types/scenarios';

export interface CompareResultWithScenario {
  scenario: Scenario;
  methodResultCompares: MethodResultCompare[];
  loadTestResultCompare: LoadTestResultCompare;
}

export interface GetCompareResultWithScenarioQuery extends Record<string, number> {
  loadTestResultId: number;
}

export interface GetCompareResultWithScenarioResponse {
  compare: CompareResultWithScenario;
}
