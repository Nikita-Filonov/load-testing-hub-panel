import { RequestsPerSecondAnalytics } from '@/entities/analytics/types/RequestsPerSecondAnalytics';
import { NumberOfRequestsAnalytics } from '@/entities/analytics/types/NumberOfRequestsAnalytics';
import { ResponseTimesAnalytics } from '@/entities/analytics/types/ResponseTimesAnalytics';
import { AverageAnalytics } from '@/entities/analytics/types/AverageAnalytics';
import { PercentilesAnalytics } from '@/entities/analytics/types/PercentilesAnalytics';
import { getDefaultMetrics } from '@/entities/metric/lib/Base';
import { getDefaultNumberOfUsers } from '@/entities/metric/lib/NumberOfUsers';
import {
  MethodsNumberOfRequestsAnalytics,
  MethodsRequestsPerSecondAnalytics,
  MethodsResponseTimesAnalytics
} from '@/entities/analytics/types/MethodsAnalytics';

export type AnalyticsInitialState = {
  averageAnalytics: AverageAnalytics;
  methodsResponseTimesAnalytics: MethodsResponseTimesAnalytics[];
  methodsNumberOfRequestsAnalytics: MethodsNumberOfRequestsAnalytics[];
  methodsRequestsPerSecondAnalytics: MethodsRequestsPerSecondAnalytics[];
  resultsPercentilesAnalytics: PercentilesAnalytics[];
  resultsResponseTimesAnalytics: ResponseTimesAnalytics[];
  resultsNumberOfRequestsAnalytics: NumberOfRequestsAnalytics[];
  resultsRequestsPerSecondAnalytics: RequestsPerSecondAnalytics[];
};

export const INITIAL_ANALYTICS: AnalyticsInitialState = {
  averageAnalytics: {
    ...getDefaultMetrics(),
    ...getDefaultNumberOfUsers()
  },
  methodsResponseTimesAnalytics: [],
  methodsNumberOfRequestsAnalytics: [],
  methodsRequestsPerSecondAnalytics: [],
  resultsPercentilesAnalytics: [],
  resultsResponseTimesAnalytics: [],
  resultsNumberOfRequestsAnalytics: [],
  resultsRequestsPerSecondAnalytics: []
};
