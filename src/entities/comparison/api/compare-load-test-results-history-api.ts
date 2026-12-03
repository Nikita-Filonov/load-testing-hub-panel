import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetCompareResultsHistoryNumberOfRequestsResponse,
  GetCompareResultsHistoryNumberOfUsersResponse,
  GetCompareResultsHistoryRequestsPerSecondResponse,
  GetCompareResultsHistoryResponseTimesResponse
} from '@/entities/comparison/types/CompareResultsHistory';
import { GetCompareLoadTestResultsHistoryQuery } from '@/entities/comparison/types/CompareLoadTestResultsHistory';

export const compareLoadTestResultsHistoryApi = {
  getCompareLoadTestResultsHistoryResponseTimes(query: GetCompareLoadTestResultsHistoryQuery) {
    return resourceQuery<GetCompareResultsHistoryResponseTimesResponse>({
      url: '/compares/compare-load-test-results-history-response-times',
      query
    });
  },
  getCompareLoadTestResultsHistoryNumberOfUsers(query: GetCompareLoadTestResultsHistoryQuery) {
    return resourceQuery<GetCompareResultsHistoryNumberOfUsersResponse>({
      url: '/compares/compare-load-test-results-history-number-of-users',
      query
    });
  },
  getCompareLoadTestResultsHistoryNumberOfRequests(query: GetCompareLoadTestResultsHistoryQuery) {
    return resourceQuery<GetCompareResultsHistoryNumberOfRequestsResponse>({
      url: '/compares/compare-load-test-results-history-number-of-requests',
      query
    });
  },
  getCompareLoadTestResultsHistoryRequestsPerSecond(query: GetCompareLoadTestResultsHistoryQuery) {
    return resourceQuery<GetCompareResultsHistoryRequestsPerSecondResponse>({
      url: '/compares/compare-load-test-results-history-requests-per-second',
      query
    });
  }
};
