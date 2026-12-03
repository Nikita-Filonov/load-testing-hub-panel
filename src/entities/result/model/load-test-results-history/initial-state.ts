import { ResultsHistory } from '@/entities/result/types/results-history';

export type LoadTestResultsHistoryInitialState = {
  loadTestResultsHistory: ResultsHistory[];
};

export const INITIAL_LOAD_TEST_RESULTS_HISTORY: LoadTestResultsHistoryInitialState = {
  loadTestResultsHistory: []
};
