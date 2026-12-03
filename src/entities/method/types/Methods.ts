import { ResponseTimes } from '@/entities/metric/types/ResponseTimes';
import { NumberOfRequests } from '@/entities/metric/types/NumberOfRequests';
import { RequestsPerSecond } from '@/entities/metric/types/RequestsPerSecond';
import { Percentiles } from '@/entities/metric/types/Percentiles';
import { ContentLength } from '@/entities/metric/types/ContentLength';
import { ProtocolType } from '@/entities/result/types/MethodResults';

export interface ShortMethod {
  method: string;
  protocol: ProtocolType;
}

export interface Method extends ShortMethod, ResponseTimes, NumberOfRequests, RequestsPerSecond {}

export interface MethodDetails extends Method, Percentiles, ContentLength {}

export interface GetMethodsQuery {
  method?: string | null;
  protocol: ProtocolType | null;
  serviceId: number;
  scenarioId: number | null;
  endDatetime: string;
  startDatetime: string;
}

export interface GetMethodsResponse {
  methods: Method[];
}

export interface GetMethodDetailsQuery {
  method: string;
  protocol: ProtocolType;
  serviceId: number;
  scenarioId: number | null;
  endDatetime: string;
  startDatetime: string;
}

export interface GetMethodDetailsResponse {
  details: MethodDetails;
}

export interface GetShortMethodsQuery {
  serviceId: number;
  scenarioId: number | null;
}

export interface GetShortMethodsResponse {
  methods: ShortMethod[];
}

export type MethodsFilters = Pick<GetMethodsQuery, 'method' | 'protocol' | 'endDatetime' | 'startDatetime'>;
