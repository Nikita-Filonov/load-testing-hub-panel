import { ResponseTimes } from '@/entities/metric/types/ResponseTimes';
import { NumberOfRequests } from '@/entities/metric/types/NumberOfRequests';
import { RequestsPerSecond } from '@/entities/metric/types/RequestsPerSecond';
import { ProtocolType } from '@/entities/result/types/MethodResults';

export interface MethodsAnalytics {
  method: string;
  protocol: ProtocolType;
}

export interface MethodsResponseTimesAnalytics extends MethodsAnalytics, ResponseTimes {}

export interface MethodsNumberOfRequestsAnalytics extends MethodsAnalytics, NumberOfRequests {}

export interface MethodsRequestsPerSecondAnalytics extends MethodsAnalytics, RequestsPerSecond {}

export interface GetMethodsResponseTimesAnalyticsResponse {
  analytics: MethodsResponseTimesAnalytics[];
}

export interface GetMethodsNumberOfRequestsAnalyticsResponse {
  analytics: MethodsNumberOfRequestsAnalytics[];
}

export interface GetMethodsRequestsPerSecondAnalyticsResponse {
  analytics: MethodsRequestsPerSecondAnalytics[];
}

export interface GetMethodsAnalyticsQuery {
  serviceId: number;
  scenarioId: number | null;
  endDatetime: string;
  startDatetime: string;
}
