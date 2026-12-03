import { FC } from 'react';

import { useAverageAnalyticsQuery } from '@/entities/analytics';
import { INITIAL_ANALYTICS } from '@/entities/analytics/model/initial-state';
import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { MetricName } from '@/entities/metric/types/base';
import { PercentilesTable } from '@/entities/metric/ui/tables/percentiles/percentiles-table';
import { useSelectedScenario } from '@/entities/scenario/model/use-selected-scenario';
import { useSelectedService } from '@/entities/service/model/use-selected-service';
import { BaseInfoRowView } from '@/shared/ui/views/base-info-row-view';
import { WidgetInfoRowsView } from '@/shared/ui/views/widget-info-rows-view';
import { WidgetView } from '@/shared/ui/views/widget-view';

type AverageAnalyticsViewProps = {
  filters: AnalyticsFilters;
};

const AverageAnalyticsView: FC<AverageAnalyticsViewProps> = ({ filters }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const averageAnalyticsQuery = useAverageAnalyticsQuery(
    { serviceId: service.id, scenarioId: scenario.id, ...filters },
    { enabled: Boolean(service.id) }
  );
  const analytics = averageAnalyticsQuery.data?.analytics ?? INITIAL_ANALYTICS.averageAnalytics;

  return (
    <WidgetView sx={{ mt: 3 }} title={'Average numbers'} loading={averageAnalyticsQuery.isFetching}>
      <WidgetInfoRowsView>
        <BaseInfoRowView name={MetricName.NumberOfUsers} value={analytics.numberOfUsers} />
        <BaseInfoRowView name={MetricName.NumberOfRequests} value={analytics.numberOfRequests} />
        <BaseInfoRowView name={MetricName.NumberOfFailures} value={analytics.numberOfFailures} />
        <BaseInfoRowView name={MetricName.RequestsPerSecond} value={analytics.requestsPerSecond} />
        <BaseInfoRowView name={MetricName.FailuresPerSecond} value={analytics.failuresPerSecond} />
        <BaseInfoRowView name={MetricName.MaxResponseTime} value={analytics.maxResponseTime} />
        <BaseInfoRowView name={MetricName.MinResponseTime} value={analytics.minResponseTime} />
        <BaseInfoRowView name={MetricName.MedianResponseTime} value={analytics.medianResponseTime} />
        <BaseInfoRowView name={MetricName.AverageResponseTime} value={analytics.averageResponseTime} />
      </WidgetInfoRowsView>
      <PercentilesTable percentiles={analytics} />
    </WidgetView>
  );
};

export default AverageAnalyticsView;
