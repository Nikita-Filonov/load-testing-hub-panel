import { FC } from 'react';
import { MethodsResponseTimesAnalytics } from '@/entities/analytics/types/MethodsAnalytics';
import { MethodsAnalyticsPieChartView } from '@/features/dashboard/ui/charts/MethodsAnalyticsPieChartView';
import { msValueFormatter } from '@/entities/metric/lib/charts/Utils';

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
