import { MethodResult, MethodResultDetails, ProtocolType } from '@/entities/result/types/MethodResults';
import { getDefaultMetrics } from '@/entities/metric/lib/Base';
import { getDefaultContentLength } from '@/entities/metric/lib/ContentLength';

export type MethodResultsInitialState = {
  methodResults: MethodResult[];
  methodResultDetails: MethodResultDetails;
};

export const INITIAL_METHOD_RESULTS: MethodResultsInitialState = {
  methodResults: [],
  methodResultDetails: {
    id: 0,
    method: '',
    compare: null,
    protocol: ProtocolType.GRPC,
    ...getDefaultMetrics(),
    ...getDefaultContentLength()
  }
};
