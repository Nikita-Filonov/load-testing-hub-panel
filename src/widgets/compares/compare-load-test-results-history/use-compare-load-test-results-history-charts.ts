import { useQuery } from '@tanstack/react-query';
import { compareLoadTestResultsHistoryApi } from '@/entities/comparison/api/compare-load-test-results-history-api';
import { GetCompareLoadTestResultsHistoryQuery } from '@/entities/comparison/types/CompareLoadTestResultsHistory';

export function useCompareLoadTestResultsHistoryCharts(query: GetCompareLoadTestResultsHistoryQuery) {
  const enabled = query.compareWithLoadTestResults.length > 0;
  return {
    responseTimes: useQuery({
      ...compareLoadTestResultsHistoryApi.getCompareLoadTestResultsHistoryResponseTimes(query),
      enabled
    }),
    numberOfUsers: useQuery({
      ...compareLoadTestResultsHistoryApi.getCompareLoadTestResultsHistoryNumberOfUsers(query),
      enabled
    }),
    numberOfRequests: useQuery({
      ...compareLoadTestResultsHistoryApi.getCompareLoadTestResultsHistoryNumberOfRequests(query),
      enabled
    }),
    requestsPerSecond: useQuery({
      ...compareLoadTestResultsHistoryApi.getCompareLoadTestResultsHistoryRequestsPerSecond(query),
      enabled
    })
  };
}
