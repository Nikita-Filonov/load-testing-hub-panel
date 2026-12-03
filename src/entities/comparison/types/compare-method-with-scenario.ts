import { MethodResultCompare } from './compares';
import { GetMethodDetailsQuery } from '@/entities/method/types/methods';

export interface GetCompareMethodWithScenarioQuery extends GetMethodDetailsQuery {
  scenarioId: number;
}

export interface GetCompareMethodWithScenarioResponse {
  compare: MethodResultCompare;
}
