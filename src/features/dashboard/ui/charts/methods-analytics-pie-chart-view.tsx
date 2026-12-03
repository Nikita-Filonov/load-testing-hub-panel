import { BaseChartView } from '@/shared/ui/charts/base-chart-view';
import { BasePieChart } from '@/shared/ui/charts/base-pie-chart';
import {
  MethodsNumberOfRequestsAnalytics,
  MethodsRequestsPerSecondAnalytics,
  MethodsResponseTimesAnalytics
} from '@/entities/analytics/types/methods-analytics';
import { PieValueType } from '@mui/x-charts';
import { getMethodLabel } from '@/entities/method/lib/utils';

type DataType = MethodsResponseTimesAnalytics | MethodsNumberOfRequestsAnalytics | MethodsRequestsPerSecondAnalytics;

type MethodsAnalyticsPieChartViewProps<Data extends DataType> = {
  data: Data[];
  title: string;
  metric: keyof Omit<Data, 'method'>;
  loading: boolean;
  valueFormatter?: (data: Omit<PieValueType, 'id'> & { id?: PieValueType['id'] }) => string | null;
};

export const MethodsAnalyticsPieChartView = <Data extends DataType>(props: MethodsAnalyticsPieChartViewProps<Data>) => {
  const { data, title, metric, loading, valueFormatter } = props;

  return (
    <BaseChartView title={title} loading={loading}>
      <BasePieChart
        series={data.map((data) => ({ label: getMethodLabel(data), value: data[metric] as number }))}
        valueFormatter={valueFormatter}
      />
    </BaseChartView>
  );
};
