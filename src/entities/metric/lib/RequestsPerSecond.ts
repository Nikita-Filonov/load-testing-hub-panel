import { RequestsPerSecond } from '@/entities/metric/types/RequestsPerSecond';

export const getDefaultRequestsPerSecond = (): RequestsPerSecond => ({
  requestsPerSecond: 0,
  failuresPerSecond: 0
});
