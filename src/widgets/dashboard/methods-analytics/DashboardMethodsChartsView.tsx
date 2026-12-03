import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useMethodsAnalyticsCharts } from './use-methods-analytics-charts';
import { FC, type ReactNode } from 'react';
import { ChartWidgetType, DashboardMethodsChartsData } from '@/entities/preferences/types/ChartSettings';
import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { MetricKey } from '@/entities/metric/types/Base';
import MethodsAnalyticsResponseTimesChartView from './MethodsAnalyticsResponseTimesChartView';
import MethodsAnalyticsNumberOfRequestsChartView from './MethodsAnalyticsNumberOfRequestsChartView';
import MethodsAnalyticsRequestsPerSecondChartView from './MethodsAnalyticsRequestsPerSecondChartView';
import { ChartsWidgetView } from '@/features/preferences/ui/charts/ChartsWidgetView';

type Props = {
  filters: AnalyticsFilters;
};

const MAP_METRIC_KEY_TO_CHART_VIEW: Record<
  keyof DashboardMethodsChartsData,
  (props: { title: string; charts: ReturnType<typeof useMethodsAnalyticsCharts> }) => ReactNode
> = {
  [MetricKey.MinResponseTime]: (props) => (
    <MethodsAnalyticsResponseTimesChartView
      title={props.title}
      loading={props.charts.responseTimes.isFetching}
      analytics={props.charts.responseTimes.data?.analytics ?? []}
      metric={MetricKey.MinResponseTime}
    />
  ),
  [MetricKey.MaxResponseTime]: (props) => (
    <MethodsAnalyticsResponseTimesChartView
      title={props.title}
      loading={props.charts.responseTimes.isFetching}
      analytics={props.charts.responseTimes.data?.analytics ?? []}
      metric={MetricKey.MaxResponseTime}
    />
  ),
  [MetricKey.MedianResponseTime]: (props) => (
    <MethodsAnalyticsResponseTimesChartView
      title={props.title}
      loading={props.charts.responseTimes.isFetching}
      analytics={props.charts.responseTimes.data?.analytics ?? []}
      metric={MetricKey.MedianResponseTime}
    />
  ),
  [MetricKey.AverageResponseTime]: (props) => (
    <MethodsAnalyticsResponseTimesChartView
      title={props.title}
      loading={props.charts.responseTimes.isFetching}
      analytics={props.charts.responseTimes.data?.analytics ?? []}
      metric={MetricKey.AverageResponseTime}
    />
  ),
  [MetricKey.NumberOfRequests]: (props) => (
    <MethodsAnalyticsNumberOfRequestsChartView
      title={props.title}
      loading={props.charts.numberOfRequests.isFetching}
      analytics={props.charts.numberOfRequests.data?.analytics ?? []}
      metric={MetricKey.NumberOfRequests}
    />
  ),
  [MetricKey.NumberOfFailures]: (props) => (
    <MethodsAnalyticsNumberOfRequestsChartView
      title={props.title}
      loading={props.charts.numberOfRequests.isFetching}
      analytics={props.charts.numberOfRequests.data?.analytics ?? []}
      metric={MetricKey.NumberOfFailures}
    />
  ),
  [MetricKey.RequestsPerSecond]: (props) => (
    <MethodsAnalyticsRequestsPerSecondChartView
      title={props.title}
      loading={props.charts.requestsPerSecond.isFetching}
      analytics={props.charts.requestsPerSecond.data?.analytics ?? []}
      metric={MetricKey.RequestsPerSecond}
    />
  ),
  [MetricKey.FailuresPerSecond]: (props) => (
    <MethodsAnalyticsRequestsPerSecondChartView
      title={props.title}
      loading={props.charts.requestsPerSecond.isFetching}
      analytics={props.charts.requestsPerSecond.data?.analytics ?? []}
      metric={MetricKey.FailuresPerSecond}
    />
  )
};

const DashboardMethodsChartsView: FC<Props> = ({ filters }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const charts = useMethodsAnalyticsCharts({ ...filters, serviceId: service.id, scenarioId: scenario.id });

  return (
    <ChartsWidgetView<DashboardMethodsChartsData>
      type={ChartWidgetType.DashboardMethodsCharts}
      title={'Distribution by method charts'}
      renderChart={({ key, title }) => MAP_METRIC_KEY_TO_CHART_VIEW[key]({ charts, title })}
    />
  );
};

export default DashboardMethodsChartsView;
