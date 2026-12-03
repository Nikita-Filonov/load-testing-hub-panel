import { ResponseTimes } from '@/entities/metric/types/ResponseTimes';

export const getDefaultResponseTimes = (): ResponseTimes => ({
  minResponseTime: 0,
  maxResponseTime: 0,
  medianResponseTime: 0,
  averageResponseTime: 0
});
