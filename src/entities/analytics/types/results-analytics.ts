export interface GetResultsAnalyticsQuery {
  serviceId: number;
  scenarioId: number | null;
  endDatetime: string;
  startDatetime: string;
}

export type AnalyticsFilters = Pick<GetResultsAnalyticsQuery, 'startDatetime' | 'endDatetime'>;
