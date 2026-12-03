import { LoadTestResult, LoadTestResultDetails } from '@/entities/result/types/LoadTestResults';
import { INITIAL_SCENARIOS } from '@/entities/scenario/model/InitialState';
import { INITIAL_SERVICES } from '@/entities/service/model/InitialState';
import { getDefaultMetrics } from '@/entities/metric/lib/Base';
import { getDefaultNumberOfUsers } from '@/entities/metric/lib/NumberOfUsers';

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
