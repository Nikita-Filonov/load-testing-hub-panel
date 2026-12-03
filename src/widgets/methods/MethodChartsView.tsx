import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useMethodsCharts } from './use-methods-charts';
import { FC, Fragment } from 'react';
import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { NumberOfRequestsBarChartView } from '@/features/metric/ui/charts/NumberOfRequestsBarChartView';
import { ResponseTimesBarChartView } from '@/features/metric/ui/charts/ResponseTimesBarChartView';
import { RequestsPerSecondBarChartView } from '@/features/metric/ui/charts/RequestsPerSecondBarChartView';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { PercentilesBarChartView } from '@/features/metric/ui/charts/PercentilesBarChartView';
import { getMethodLabel } from '@/entities/method/lib/Utils';
import { MetricGroup } from '@/entities/metric/types/Base';
import { ProtocolType } from '@/entities/result/types/MethodResults';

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
