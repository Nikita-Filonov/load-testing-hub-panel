import { Method, MethodDetails, ShortMethod } from '@/entities/method/types/methods';
import { getDefaultMetrics } from '@/entities/metric/lib/base';
import { getDefaultContentLength } from '@/entities/metric/lib/content-length';
import { PercentilesAnalytics } from '@/entities/analytics/types/percentiles-analytics';
import { ResponseTimesAnalytics } from '@/entities/analytics/types/response-times-analytics';
import { NumberOfRequestsAnalytics } from '@/entities/analytics/types/number-of-requests-analytics';
import { RequestsPerSecondAnalytics } from '@/entities/analytics/types/requests-per-second-analytics';
import { ProtocolType } from '@/entities/result/types/method-results';

export type MethodsInitialState = {
  methods: Method[];
  shortMethods: ShortMethod[];
  methodDetails: MethodDetails;
  methodDetailsPercentilesAnalytics: PercentilesAnalytics[];
  methodDetailsResponseTimesAnalytics: ResponseTimesAnalytics[];
  methodDetailsNumberOfRequestsAnalytics: NumberOfRequestsAnalytics[];
  methodDetailsRequestsPerSecondAnalytics: RequestsPerSecondAnalytics[];
};

export const INITIAL_METHODS: MethodsInitialState = {
  methods: [],
  shortMethods: [],
  methodDetails: {
    method: '',
    protocol: ProtocolType.GRPC,
    ...getDefaultMetrics(),
    ...getDefaultContentLength()
  },
  methodDetailsPercentilesAnalytics: [],
  methodDetailsResponseTimesAnalytics: [],
  methodDetailsNumberOfRequestsAnalytics: [],
  methodDetailsRequestsPerSecondAnalytics: []
};
