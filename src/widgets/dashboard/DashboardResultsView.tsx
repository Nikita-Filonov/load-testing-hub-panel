import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useResultsAnalyticsCharts } from './use-results-analytics-charts';
import { Fragment, useState } from 'react';
import { AnalyticsToolbarView } from '@/widgets/analytics/AnalyticsToolbarView';
import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { getDefaultAnalyticsEndDatetime, getDefaultAnalyticsStartDatetime } from '@/entities/analytics/lib/Utils';
import AverageAnalyticsView from '@/widgets/analytics/AverageAnalyticsView';
import CompareAveragesWithScenarioView from '@/widgets/compares/compare-averages-with-scenario/CompareAveragesWithScenarioView';
import { NumberOfRequestsBarChartView } from '@/features/metric/ui/charts/NumberOfRequestsBarChartView';
import { ResponseTimesBarChartView } from '@/features/metric/ui/charts/ResponseTimesBarChartView';
import { RequestsPerSecondBarChartView } from '@/features/metric/ui/charts/RequestsPerSecondBarChartView';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { PercentilesBarChartView } from '@/features/metric/ui/charts/PercentilesBarChartView';
import { MetricGroup } from '@/entities/metric/types/Base';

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
