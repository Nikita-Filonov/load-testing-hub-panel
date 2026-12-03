import { resourceQuery } from '@/shared/api/http/resource';
import { GetRatioResultResponse } from '@/entities/result/types/RatioResults';

export const ratioResultsApi = {
  getRatioResults(loadTestResultId: number) {
    return resourceQuery<GetRatioResultResponse>({ url: `/ratio-results/${loadTestResultId}` });
  }
};
