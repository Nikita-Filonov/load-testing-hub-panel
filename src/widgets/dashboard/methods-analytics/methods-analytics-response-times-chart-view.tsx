import { FC } from 'react';
import { MethodsResponseTimesAnalytics } from '@/entities/analytics/types/methods-analytics';
import { MethodsAnalyticsPieChartView } from '@/features/dashboard/ui/charts/methods-analytics-pie-chart-view';
import { msValueFormatter } from '@/entities/metric/lib/charts/utils';

type MethodsAnalyticsResponseTimesChartViewProps = {
  title: string;
  metric: keyof Omit<MethodsResponseTimesAnalytics, 'method'>;
  loading: boolean;
  analytics: MethodsResponseTimesAnalytics[];
};

const MethodsAnalyticsResponseTimesChartView: FC<MethodsAnalyticsResponseTimesChartViewProps> = (props) => {
  const { title, metric, loading, analytics } = props;

  return (
    <MethodsAnalyticsPieChartView
      data={analytics}
      title={title}
      metric={metric}
      loading={loading}
      valueFormatter={(data) => msValueFormatter(data.value)}
    />
  );
};

export default MethodsAnalyticsResponseTimesChartView;
