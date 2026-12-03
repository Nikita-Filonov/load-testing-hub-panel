import type { GetRatioResultResponse } from '@/entities/result/types/ratio-results';
import { httpClient } from '@/shared/api/http';

import { getRatioResultResponseSchema } from './ratio-results-schema';

export const getRatioResults = (loadTestResultId: number, signal?: AbortSignal): Promise<GetRatioResultResponse> =>
  httpClient()
    .get(`ratio-results/${loadTestResultId}`, { signal })
    .json<unknown>()
    .then(getRatioResultResponseSchema.parse);
