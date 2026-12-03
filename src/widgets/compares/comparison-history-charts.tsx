import type { GetCompareResultsHistoryResponse } from '@/entities/comparison/types/compare-results-history';
import { CompareResultsHistoryLineChartView } from '@/entities/comparison/ui/charts/compare-history-results-line-chart-view';
import { msValueFormatter } from '@/entities/metric/lib/charts/utils';
import type { NumberOfRequests } from '@/entities/metric/types/number-of-requests';
import type { NumberOfUsers } from '@/entities/metric/types/number-of-users';
import type { RequestsPerSecond } from '@/entities/metric/types/requests-per-second';
import type { ResponseTimes } from '@/entities/metric/types/response-times';
import { MetricKey } from '@/entities/metric/types/base';
import { ChartWidgetType, type CompareResultsHistoryChartsData } from '@/entities/preferences/types/chart-settings';
import { ChartsWidgetView } from '@/features/preferences/ui/charts/charts-widget-view';
import { BaseChartView } from '@/shared/ui/charts/base-chart-view';
import { QueryContent, type ContentQuery } from '@/shared/ui/views/query-content';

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
