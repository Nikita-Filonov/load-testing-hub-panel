import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { useMethodsCharts } from './use-methods-charts';
import { FC, Fragment } from 'react';
import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { NumberOfRequestsBarChartView } from '@/features/metric/ui/charts/number-of-requests-bar-chart-view';
import { ResponseTimesBarChartView } from '@/features/metric/ui/charts/response-times-bar-chart-view';
import { RequestsPerSecondBarChartView } from '@/features/metric/ui/charts/requests-per-second-bar-chart-view';
import { ChartType } from '@/entities/preferences/types/chart-settings';
import { PercentilesBarChartView } from '@/features/metric/ui/charts/percentiles-bar-chart-view';
import { getMethodLabel } from '@/entities/method/lib/utils';
import { MetricGroup } from '@/entities/metric/types/base';
import { ProtocolType } from '@/entities/result/types/method-results';

type MethodChartsViewProps = {
  method: string;
  filters: AnalyticsFilters;
  protocol: ProtocolType;
};

const MethodChartsView: FC<MethodChartsViewProps> = ({ method, filters, protocol }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const charts = useMethodsCharts({
    method,
    protocol,
    ...filters,
    serviceId: service.id,
    scenarioId: scenario.id
  });

  return (
    <Fragment>
      <PercentilesBarChartView
        type={ChartType.MethodPercentilesBarChart}
        data={charts.percentiles.data?.analytics ?? []}
        title={`${MetricGroup.Percentiles} of ${getMethodLabel({ method, protocol })}`}
        loading={charts.percentiles.isFetching}
      />
      <RequestsPerSecondBarChartView
        type={ChartType.MethodRequestsPerSecondBarChart}
        data={charts.requestsPerSecond.data?.analytics ?? []}
        title={`Total requests per second of ${getMethodLabel({ method, protocol })}`}
        loading={charts.requestsPerSecond.isFetching}
      />
      <NumberOfRequestsBarChartView
        type={ChartType.MethodNumberOfRequestsBarChart}
        data={charts.numberOfRequests.data?.analytics ?? []}
        title={`Total requests of ${getMethodLabel({ method, protocol })}`}
        loading={charts.numberOfRequests.isFetching}
      />
      <ResponseTimesBarChartView
        type={ChartType.MethodResponseTimesBarChart}
        data={charts.responseTimes.data?.analytics ?? []}
        title={`${MetricGroup.ResponseTimes} of ${getMethodLabel({ method, protocol })}`}
        loading={charts.responseTimes.isFetching}
      />
    </Fragment>
  );
};

export default MethodChartsView;
