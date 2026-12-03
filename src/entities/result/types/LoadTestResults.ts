import { PaginationQuery, PaginationResponse } from '@/shared/types/Pagination';
import { ShortService } from '@/entities/service/types/Services';
import { Scenario } from '@/entities/scenario/types/Scenarios';
import { NumberOfUsers } from '@/entities/metric/types/NumberOfUsers';
import { NumberOfRequests } from '@/entities/metric/types/NumberOfRequests';
import { RequestsPerSecond } from '@/entities/metric/types/RequestsPerSecond';
import { ResponseTimes } from '@/entities/metric/types/ResponseTimes';
import { Percentiles } from '@/entities/metric/types/Percentiles';
import { ResultCompare } from './ResultCompare';

export interface LoadTestResultSummaryCompare {
  previousId: number | null;
  compareWithAverage: ResultCompare;
  compareWithPrevious: ResultCompare;
}

export interface ShortLoadTestResult {
  id: number;
  service: ShortService;
  scenario: Scenario;
  triggerCIJobUrl: string | null;
  triggerCIPipelineUrl: string | null;
  triggerCIProjectVersion: string | null;
  loadTestsCIJobUrl: string | null;
  loadTestsCIPipelineUrl: string | null;
}

export interface LoadTestResult extends ShortLoadTestResult, NumberOfUsers, NumberOfRequests, RequestsPerSecond {
  comment: string | null;
  duration: number;
  startedAt: string;
  finishedAt: string;

  compare: LoadTestResultSummaryCompare | null;
}

export interface LoadTestResultDetails extends LoadTestResult, Percentiles, ResponseTimes {}

export interface GetLoadTestResultsQuery extends PaginationQuery {
  serviceId: number;
  startedAt: string | null;
  finishedAt: string | null;
  scenarioId: number | null;
  triggerCIProjectVersion: string | null;
}

export type GetLoadTestResultsResponse = PaginationResponse<LoadTestResult>;

export interface GetLoadTestResultDetailsQuery {
  scenarioId: number | null;
}

export interface GetLoadTestResultDetailsResponse {
  details: LoadTestResultDetails;
}

export type UpdateLoadTestResultQuery = GetLoadTestResultDetailsQuery;

export interface UpdateLoadTestResultRequest {
  comment: string | null;
}

export type LoadTestResultsFilters = Pick<
  GetLoadTestResultsQuery,
  'startedAt' | 'finishedAt' | 'triggerCIProjectVersion'
>;
