import type { GetCompareResultsHistoryResponse } from '@/entities/comparison/types/CompareResultsHistory';
import { CompareResultsHistoryLineChartView } from '@/entities/comparison/ui/charts/CompareHistoryResultsLineChartView';
import { msValueFormatter } from '@/entities/metric/lib/charts/Utils';
import type { NumberOfRequests } from '@/entities/metric/types/NumberOfRequests';
import type { NumberOfUsers } from '@/entities/metric/types/NumberOfUsers';
import type { RequestsPerSecond } from '@/entities/metric/types/RequestsPerSecond';
import type { ResponseTimes } from '@/entities/metric/types/ResponseTimes';
import { MetricKey } from '@/entities/metric/types/Base';
import { ChartWidgetType, type CompareResultsHistoryChartsData } from '@/entities/preferences/types/ChartSettings';
import { ChartsWidgetView } from '@/features/preferences/ui/charts/ChartsWidgetView';
import { BaseChartView } from '@/shared/ui/charts/BaseChartView';
import { QueryContent, type ContentQuery } from '@/shared/ui/views/QueryContent';

type MetricsByFamily = {
  responseTimes: ResponseTimes;
  numberOfUsers: NumberOfUsers;
  numberOfRequests: NumberOfRequests;
  requestsPerSecond: RequestsPerSecond;
};

type HistoryQueries = {
  [Family in keyof MetricsByFamily]: ContentQuery<GetCompareResultsHistoryResponse<MetricsByFamily[Family]>>;
};

const metricFamily = {
  [MetricKey.MinResponseTime]: 'responseTimes',
  [MetricKey.MaxResponseTime]: 'responseTimes',
  [MetricKey.MedianResponseTime]: 'responseTimes',
  [MetricKey.AverageResponseTime]: 'responseTimes',
  [MetricKey.NumberOfUsers]: 'numberOfUsers',
  [MetricKey.NumberOfRequests]: 'numberOfRequests',
  [MetricKey.NumberOfFailures]: 'numberOfRequests',
  [MetricKey.RequestsPerSecond]: 'requestsPerSecond',
  [MetricKey.FailuresPerSecond]: 'requestsPerSecond'
} satisfies { [Family in keyof MetricsByFamily as keyof MetricsByFamily[Family]]: Family };

type Props = {
  charts: HistoryQueries;
  title: string;
  type: ChartWidgetType;
  defaultClose?: boolean;
};

export function ComparisonHistoryCharts({ charts, title, type, defaultClose }: Props) {
  return (
    <ChartsWidgetView<CompareResultsHistoryChartsData>
      type={type}
      title={title}
      renderChart={({ key, title }) => {
        const family = metricFamily[key];
        return (
          <BaseChartView title={title}>
            <QueryContent<GetCompareResultsHistoryResponse<Partial<CompareResultsHistoryChartsData>>>
              query={charts[family]}
              label={title}
            >
              {({ compares }) => (
                <CompareResultsHistoryLineChartView
                  data={compares}
                  metric={key}
                  valueFormatter={family === 'responseTimes' ? msValueFormatter : undefined}
                />
              )}
            </QueryContent>
          </BaseChartView>
        );
      }}
      allowClose
      defaultClose={defaultClose}
    />
  );
}
