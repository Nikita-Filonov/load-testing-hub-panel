import { BaseLineChart } from '@/shared/ui/charts/BaseLineChart';
import { BaseChartView } from '@/shared/ui/charts/BaseChartView';
import { FC } from 'react';
import { mapChartYAxisData, timeValueFormatter } from '@/entities/metric/lib/charts/Utils';
import { NumberOfUsers } from '@/entities/metric/types/NumberOfUsers';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/ChartSettingsMenu';
import { Datetime } from '@/shared/types/Datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/Hooks';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/ChartTimeRangeSlider';
import { MetricGroup } from '@/entities/metric/types/Base';

type NumberOfUsersLineChartViewProps = {
  type: ChartType.MethodResultsHistoryNumberOfUsersLineChart | ChartType.LoadTestResultsHistoryNumberOfUsersLineChart;
  data: (NumberOfUsers & Datetime)[];
  loading: boolean;
};

export const NumberOfUsersLineChartView: FC<NumberOfUsersLineChartViewProps> = ({ type, data, loading }) => {
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView
      title={MetricGroup.NumberOfUsers}
      loading={loading}
      actions={[{ content: <ChartSettingsMenu type={type} /> }]}
    >
      <BaseLineChart
        xAxis={[{ data: datetimeData, scaleType: 'time', valueFormatter: timeValueFormatter }]}
        yAxis={mapChartYAxisData<NumberOfUsers>({ data: filteredData, settings })}
      />
      <ChartTimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
