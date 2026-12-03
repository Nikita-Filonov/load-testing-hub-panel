import { useQuery } from '@tanstack/react-query';
import { compareMethodResultsHistoryApi } from '@/entities/comparison/api/compare-method-results-history-api';
import { GetCompareMethodResultsHistoryQuery } from '@/entities/comparison/types/CompareMethodResultsHistory';

export function useCompareMethodResultsHistoryCharts(query: GetCompareMethodResultsHistoryQuery) {
  const enabled = query.compareWithLoadTestResults.length > 0;
  return {
    numberOfUsers: useQuery({
      ...compareMethodResultsHistoryApi.getCompareMethodResultsHistoryNumberOfUsers(query),
      enabled
    }),
    responseTimes: useQuery({
      ...compareMethodResultsHistoryApi.getCompareMethodResultsHistoryResponseTimes(query),
      enabled
    }),
    numberOfRequests: useQuery({
      ...compareMethodResultsHistoryApi.getCompareMethodResultsHistoryNumberOfRequests(query),
      enabled
    }),
    requestsPerSecond: useQuery({
      ...compareMethodResultsHistoryApi.getCompareMethodResultsHistoryRequestsPerSecond(query),
      enabled
    })
  };
}
