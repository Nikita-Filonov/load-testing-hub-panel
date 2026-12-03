import { NumberOfRequests } from '@/entities/metric/types/number-of-requests';

export const getDefaultNumberOfRequests = (): NumberOfRequests => ({
  numberOfRequests: 0,
  numberOfFailures: 0
});
