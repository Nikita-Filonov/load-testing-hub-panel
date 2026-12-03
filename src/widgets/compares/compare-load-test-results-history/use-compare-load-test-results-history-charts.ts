import {
  useCompareLoadTestResultsHistoryNumberOfRequestsQuery,
  useCompareLoadTestResultsHistoryNumberOfUsersQuery,
  useCompareLoadTestResultsHistoryRequestsPerSecondQuery,
  useCompareLoadTestResultsHistoryResponseTimesQuery
} from '@/entities/comparison';
import { GetCompareLoadTestResultsHistoryQuery } from '@/entities/comparison/types/compare-load-test-results-history';

export function useCompareLoadTestResultsHistoryCharts(query: GetCompareLoadTestResultsHistoryQuery) {
  const enabled = query.compareWithLoadTestResults.length > 0;
  return {
    responseTimes: useCompareLoadTestResultsHistoryResponseTimesQuery(query, { enabled }),
    numberOfUsers: useCompareLoadTestResultsHistoryNumberOfUsersQuery(query, { enabled }),
    numberOfRequests: useCompareLoadTestResultsHistoryNumberOfRequestsQuery(query, { enabled }),
    requestsPerSecond: useCompareLoadTestResultsHistoryRequestsPerSecondQuery(query, { enabled })
  };
}
