import { MethodResult, MethodResultDetails, ProtocolType } from '@/entities/result/types/method-results';
import { getDefaultMetrics } from '@/entities/metric/lib/base';
import { getDefaultContentLength } from '@/entities/metric/lib/content-length';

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
