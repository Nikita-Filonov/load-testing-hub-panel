import { ResultsHistory } from '@/entities/result/types/results-history';

export type MethodResultsHistoryInitialState = {
  methodResultsHistory: ResultsHistory[];
};

export const INITIAL_METHOD_RESULTS_HISTORY: MethodResultsHistoryInitialState = {
  methodResultsHistory: []
};
