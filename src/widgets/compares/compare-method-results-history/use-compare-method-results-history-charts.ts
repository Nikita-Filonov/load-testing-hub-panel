import {
  useCompareMethodResultsHistoryNumberOfRequestsQuery,
  useCompareMethodResultsHistoryNumberOfUsersQuery,
  useCompareMethodResultsHistoryRequestsPerSecondQuery,
  useCompareMethodResultsHistoryResponseTimesQuery
} from '@/entities/comparison';
import { GetCompareMethodResultsHistoryQuery } from '@/entities/comparison/types/compare-method-results-history';

export function useCompareMethodResultsHistoryCharts(query: GetCompareMethodResultsHistoryQuery) {
  const enabled = query.compareWithLoadTestResults.length > 0;
  return {
    numberOfUsers: useCompareMethodResultsHistoryNumberOfUsersQuery(query, { enabled }),
    responseTimes: useCompareMethodResultsHistoryResponseTimesQuery(query, { enabled }),
    numberOfRequests: useCompareMethodResultsHistoryNumberOfRequestsQuery(query, { enabled }),
    requestsPerSecond: useCompareMethodResultsHistoryRequestsPerSecondQuery(query, { enabled })
  };
}
