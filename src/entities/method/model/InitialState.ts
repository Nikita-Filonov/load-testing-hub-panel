import { Method, MethodDetails, ShortMethod } from '@/entities/method/types/Methods';
import { getDefaultMetrics } from '@/entities/metric/lib/Base';
import { getDefaultContentLength } from '@/entities/metric/lib/ContentLength';
import { PercentilesAnalytics } from '@/entities/analytics/types/PercentilesAnalytics';
import { ResponseTimesAnalytics } from '@/entities/analytics/types/ResponseTimesAnalytics';
import { NumberOfRequestsAnalytics } from '@/entities/analytics/types/NumberOfRequestsAnalytics';
import { RequestsPerSecondAnalytics } from '@/entities/analytics/types/RequestsPerSecondAnalytics';
import { ProtocolType } from '@/entities/result/types/MethodResults';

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
