import { ResponseTimes } from '@/entities/metric/types/response-times';
import { NumberOfUsers } from '@/entities/metric/types/number-of-users';
import { NumberOfRequests } from '@/entities/metric/types/number-of-requests';
import { RequestsPerSecond } from '@/entities/metric/types/requests-per-second';
import { Datetime } from '@/shared/types/datetime';

export interface CompareResultHistory<Metrics> extends Datetime {
  metrics: Metrics;
}

export interface CompareResultsHistory<Metrics> {
  title: string;
  results: CompareResultHistory<Metrics>[];
}

export interface GetCompareResultsHistoryResponse<Metrics> {
  compares: CompareResultsHistory<Metrics>[];
}

export type CompareResultsHistoryResponseTimes = CompareResultsHistory<ResponseTimes>;

export type CompareResultsHistoryNumberOfUsers = CompareResultsHistory<NumberOfUsers>;

export type CompareResultsHistoryNumberOfRequests = CompareResultsHistory<NumberOfRequests>;

export type CompareResultsHistoryRequestsPerSecond = CompareResultsHistory<RequestsPerSecond>;

export type GetCompareResultsHistoryResponseTimesResponse = GetCompareResultsHistoryResponse<ResponseTimes>;

export type GetCompareResultsHistoryNumberOfUsersResponse = GetCompareResultsHistoryResponse<NumberOfUsers>;

export type GetCompareResultsHistoryNumberOfRequestsResponse = GetCompareResultsHistoryResponse<NumberOfRequests>;

export type GetCompareResultsHistoryRequestsPerSecondResponse = GetCompareResultsHistoryResponse<RequestsPerSecond>;
