import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { useResultsAnalyticsCharts } from './use-results-analytics-charts';
import { Fragment, useState } from 'react';
import { AnalyticsToolbarView } from '@/widgets/analytics/analytics-toolbar-view';
import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { getDefaultAnalyticsEndDatetime, getDefaultAnalyticsStartDatetime } from '@/entities/analytics/lib/utils';
import AverageAnalyticsView from '@/widgets/analytics/average-analytics-view';
import CompareAveragesWithScenarioView from '@/widgets/compares/compare-averages-with-scenario/compare-averages-with-scenario-view';
import { NumberOfRequestsBarChartView } from '@/features/metric/ui/charts/number-of-requests-bar-chart-view';
import { ResponseTimesBarChartView } from '@/features/metric/ui/charts/response-times-bar-chart-view';
import { RequestsPerSecondBarChartView } from '@/features/metric/ui/charts/requests-per-second-bar-chart-view';
import { ChartType } from '@/entities/preferences/types/chart-settings';
import { PercentilesBarChartView } from '@/features/metric/ui/charts/percentiles-bar-chart-view';
import { MetricGroup } from '@/entities/metric/types/base';

const DashboardResultsView = () => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const [filters, setFilters] = useState<AnalyticsFilters>({
    startDatetime: getDefaultAnalyticsStartDatetime(),
    endDatetime: getDefaultAnalyticsEndDatetime()
  });

  const charts = useResultsAnalyticsCharts({ serviceId: service.id, scenarioId: scenario.id, ...filters });

  return (
    <Fragment>
      <AnalyticsToolbarView title={'Total distribution'} filters={filters} setFilters={setFilters} />
      <>
        <AverageAnalyticsView filters={filters} />

        <CompareAveragesWithScenarioView filters={filters} />
      </>
      <RequestsPerSecondBarChartView
        type={ChartType.DashboardRequestsPerSecondBarChart}
        data={charts.requestsPerSecond.data?.analytics ?? []}
        title={'Total requests per second'}
        loading={charts.requestsPerSecond.isFetching}
      />
      <NumberOfRequestsBarChartView
        type={ChartType.DashboardNumberOfRequestsBarChart}
        data={charts.numberOfRequests.data?.analytics ?? []}
        title={'Total requests'}
        loading={charts.numberOfRequests.isFetching}
      />
      <ResponseTimesBarChartView
        type={ChartType.DashboardResponseTimesBarChart}
        data={charts.responseTimes.data?.analytics ?? []}
        title={MetricGroup.ResponseTimes}
        loading={charts.responseTimes.isFetching}
      />
      <PercentilesBarChartView
        type={ChartType.DashboardPercentilesBarChart}
        data={charts.percentiles.data?.analytics ?? []}
        title={MetricGroup.Percentiles}
        loading={charts.percentiles.isFetching}
      />
    </Fragment>
  );
};

export default DashboardResultsView;
