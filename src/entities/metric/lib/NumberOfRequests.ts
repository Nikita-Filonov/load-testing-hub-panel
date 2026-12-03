import { NumberOfRequests } from '@/entities/metric/types/NumberOfRequests';

export const getDefaultNumberOfRequests = (): NumberOfRequests => ({
  numberOfRequests: 0,
  numberOfFailures: 0
});
