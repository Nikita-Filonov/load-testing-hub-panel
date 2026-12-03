import { RequestsPerSecondAnalytics } from '@/entities/analytics/types/requests-per-second-analytics';
import { NumberOfRequestsAnalytics } from '@/entities/analytics/types/number-of-requests-analytics';
import { ResponseTimesAnalytics } from '@/entities/analytics/types/response-times-analytics';
import { AverageAnalytics } from '@/entities/analytics/types/average-analytics';
import { PercentilesAnalytics } from '@/entities/analytics/types/percentiles-analytics';
import { getDefaultMetrics } from '@/entities/metric/lib/base';
import { getDefaultNumberOfUsers } from '@/entities/metric/lib/number-of-users';
import {
  MethodsNumberOfRequestsAnalytics,
  MethodsRequestsPerSecondAnalytics,
  MethodsResponseTimesAnalytics
} from '@/entities/analytics/types/methods-analytics';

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
