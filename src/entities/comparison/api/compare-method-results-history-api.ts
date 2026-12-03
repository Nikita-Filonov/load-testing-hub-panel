import { resourceQuery } from '@/shared/api/http/resource';
import {
  GetCompareResultsHistoryNumberOfRequestsResponse,
  GetCompareResultsHistoryNumberOfUsersResponse,
  GetCompareResultsHistoryRequestsPerSecondResponse,
  GetCompareResultsHistoryResponseTimesResponse
} from '@/entities/comparison/types/CompareResultsHistory';
import { GetCompareMethodResultsHistoryQuery } from '@/entities/comparison/types/CompareMethodResultsHistory';

export const compareMethodResultsHistoryApi = {
  getCompareMethodResultsHistoryResponseTimes(query: GetCompareMethodResultsHistoryQuery) {
    return resourceQuery<GetCompareResultsHistoryResponseTimesResponse>({
      url: '/compares/compare-method-results-history-response-times',
      query
    });
  },
  getCompareMethodResultsHistoryNumberOfUsers(query: GetCompareMethodResultsHistoryQuery) {
    return resourceQuery<GetCompareResultsHistoryNumberOfUsersResponse>({
      url: '/compares/compare-method-results-history-number-of-users',
      query
    });
  },
  getCompareMethodResultsHistoryNumberOfRequests(query: GetCompareMethodResultsHistoryQuery) {
    return resourceQuery<GetCompareResultsHistoryNumberOfRequestsResponse>({
      url: '/compares/compare-method-results-history-number-of-requests',
      query
    });
  },
  getCompareMethodResultsHistoryRequestsPerSecond(query: GetCompareMethodResultsHistoryQuery) {
    return resourceQuery<GetCompareResultsHistoryRequestsPerSecondResponse>({
      url: '/compares/compare-method-results-history-requests-per-second',
      query
    });
  }
};
