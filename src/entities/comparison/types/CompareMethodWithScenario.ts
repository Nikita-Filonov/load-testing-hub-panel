import { MethodResultCompare } from './Compares';
import { GetMethodDetailsQuery } from '@/entities/method/types/Methods';

export interface GetCompareMethodWithScenarioQuery extends GetMethodDetailsQuery {
  scenarioId: number;
}

export interface GetCompareMethodWithScenarioResponse {
  compare: MethodResultCompare;
}
