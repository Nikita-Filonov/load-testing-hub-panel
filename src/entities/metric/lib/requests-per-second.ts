import { RequestsPerSecond } from '@/entities/metric/types/requests-per-second';

export const getDefaultRequestsPerSecond = (): RequestsPerSecond => ({
  requestsPerSecond: 0,
  failuresPerSecond: 0
});
