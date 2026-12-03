import { Metrics } from '@/entities/metric/types/Base';
import { ContentLength } from '@/entities/metric/types/ContentLength';
import { ResultCompare } from './ResultCompare';

export enum ProtocolType {
  HTTP = 'http',
  GRPC = 'grpc',
  KAFKA = 'kafka'
}

export interface MethodResultSummaryCompare {
  compareWithAverage: ResultCompare;
  compareWithPrevious: ResultCompare;
}

export interface MethodResult extends Metrics, ContentLength {
  id: number;
  method: string;
  protocol: ProtocolType;
}

export interface MethodResultDetails extends MethodResult {
  compare: MethodResultSummaryCompare | null;
}

export interface GetMethodResultsQuery extends Record<string, number> {
  loadTestResultId: number;
}

export interface GetMethodResultDetailsQuery {
  scenarioId: number | null;
}

export interface GetMethodResultsResponse {
  results: MethodResult[];
}

export interface GetMethodResultDetailsResponse {
  details: MethodResultDetails;
}
