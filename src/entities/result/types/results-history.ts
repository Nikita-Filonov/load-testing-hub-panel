import { Metrics } from '@/entities/metric/types/base';
import { ContentLength } from '@/entities/metric/types/content-length';
import { NumberOfUsers } from '@/entities/metric/types/number-of-users';
import { Datetime } from '@/shared/types/datetime';

export interface ResultsHistory extends Datetime, Metrics, ContentLength, NumberOfUsers {}

export interface GetResultsHistoryResponse {
  results: ResultsHistory[];
}
