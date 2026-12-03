import { Metrics } from '@/entities/metric/types/Base';
import { ContentLength } from '@/entities/metric/types/ContentLength';
import { NumberOfUsers } from '@/entities/metric/types/NumberOfUsers';
import { Datetime } from '@/shared/types/Datetime';

export interface ResultsHistory extends Datetime, Metrics, ContentLength, NumberOfUsers {}

export interface GetResultsHistoryResponse {
  results: ResultsHistory[];
}
