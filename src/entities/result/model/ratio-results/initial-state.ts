import { RatioResult } from '@/entities/result/types/ratio-results';

export type RatioResultsInitialState = {
  ratioResultsTotal: RatioResult[];
  ratioResultsPerClass: RatioResult[];
};

export const INITIAL_RATIO_RESULTS: RatioResultsInitialState = {
  ratioResultsTotal: [],
  ratioResultsPerClass: []
};
