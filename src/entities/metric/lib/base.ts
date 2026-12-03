import { Metrics } from '@/entities/metric/types/base';
import { getDefaultPercentiles } from './percentiles';
import { getDefaultResponseTimes } from './response-times';
import { getDefaultNumberOfRequests } from './number-of-requests';
import { getDefaultRequestsPerSecond } from './requests-per-second';

export const getDefaultMetrics = (): Metrics => ({
  ...getDefaultPercentiles(),
  ...getDefaultResponseTimes(),
  ...getDefaultNumberOfRequests(),
  ...getDefaultRequestsPerSecond()
});
