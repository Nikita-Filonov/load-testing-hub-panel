import { FC } from 'react';
import { MethodsRequestsPerSecondAnalytics } from '@/entities/analytics/types/methods-analytics';
import { MethodsAnalyticsPieChartView } from '@/features/dashboard/ui/charts/methods-analytics-pie-chart-view';

type MethodsAnalyticsRequestsPerSecondChartViewProps = {
  title: string;
  metric: keyof Omit<MethodsRequestsPerSecondAnalytics, 'method'>;
  loading: boolean;
  analytics: MethodsRequestsPerSecondAnalytics[];
};

const MethodsAnalyticsRequestsPerSecondChartView: FC<MethodsAnalyticsRequestsPerSecondChartViewProps> = (props) => {
  const { title, metric, loading, analytics } = props;

  return <MethodsAnalyticsPieChartView data={analytics} title={title} metric={metric} loading={loading} />;
};

export default MethodsAnalyticsRequestsPerSecondChartView;
