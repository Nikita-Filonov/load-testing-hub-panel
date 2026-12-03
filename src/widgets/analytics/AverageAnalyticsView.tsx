import { useSelectedService } from '@/entities/service/model/useSelectedService';
import { useSelectedScenario } from '@/entities/scenario/model/useSelectedScenario';
import { useQuery } from '@tanstack/react-query';
import { averageAnalyticsApi } from '@/entities/analytics/api/average-analytics-api';
import { INITIAL_ANALYTICS } from '@/entities/analytics/model/InitialState';
import { FC } from 'react';
import { WidgetView } from '@/shared/ui/views/WidgetView';
import { WidgetInfoRowsView } from '@/shared/ui/views/WidgetInfoRowsView';
import { BaseInfoRowView } from '@/shared/ui/views/BaseInfoRowView';
import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { PercentilesTable } from '@/entities/metric/ui/tables/percentiles/PercentilesTable';
import { MetricName } from '@/entities/metric/types/Base';

type AverageAnalyticsViewProps = {
  filters: AnalyticsFilters;
};

const AverageAnalyticsView: FC<AverageAnalyticsViewProps> = ({ filters }) => {
  const service = useSelectedService();
  const scenario = useSelectedScenario();

  const averageAnalyticsQuery = useQuery({
    ...averageAnalyticsApi.getAverageAnalytics({ serviceId: service.id, scenarioId: scenario.id, ...filters }),
    enabled: Boolean(service.id)
  });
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
