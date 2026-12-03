import { FC } from 'react';
import { MethodsNumberOfRequestsAnalytics } from '@/entities/analytics/types/methods-analytics';
import { MethodsAnalyticsPieChartView } from '@/features/dashboard/ui/charts/methods-analytics-pie-chart-view';

type MethodsAnalyticsNumberOfRequestsChartViewProps = {
  title: string;
  metric: keyof Omit<MethodsNumberOfRequestsAnalytics, 'method'>;
  loading: boolean;
  analytics: MethodsNumberOfRequestsAnalytics[];
};

const MethodsAnalyticsNumberOfRequestsChartView: FC<MethodsAnalyticsNumberOfRequestsChartViewProps> = (props) => {
  const { title, metric, loading, analytics } = props;

  return <MethodsAnalyticsPieChartView data={analytics} title={title} metric={metric} loading={loading} />;
};

export default MethodsAnalyticsNumberOfRequestsChartView;
