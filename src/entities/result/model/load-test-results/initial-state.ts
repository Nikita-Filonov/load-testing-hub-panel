import { LoadTestResult, LoadTestResultDetails } from '@/entities/result/types/load-test-results';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/initial-state';
import { INITIAL_SERVICES } from '@/entities/service/model/initial-state';
import { getDefaultMetrics } from '@/entities/metric/lib/base';
import { getDefaultNumberOfUsers } from '@/entities/metric/lib/number-of-users';

export type LoadTestResultsInitialState = {
  loadTestResults: LoadTestResult[];
  loadTestResultsTotal: number;
  loadTestResultDetails: LoadTestResultDetails;
};

export const INITIAL_LOAD_TEST_RESULTS: LoadTestResultsInitialState = {
  loadTestResults: [],
  loadTestResultsTotal: 0,
  loadTestResultDetails: {
    id: 0,
    service: INITIAL_SERVICES.service,
    comment: null,
    duration: 0,
    scenario: INITIAL_SCENARIOS.scenario,
    startedAt: '',
    finishedAt: '',
    triggerCIJobUrl: null,
    triggerCIPipelineUrl: null,
    triggerCIProjectVersion: null,
    loadTestsCIJobUrl: null,
    loadTestsCIPipelineUrl: null,
    compare: null,
    ...getDefaultMetrics(),
    ...getDefaultNumberOfUsers()
  }
};
