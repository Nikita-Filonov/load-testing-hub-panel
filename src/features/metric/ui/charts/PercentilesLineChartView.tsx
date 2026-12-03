import { Percentiles } from '@/entities/metric/types/Percentiles';
import { BaseChartView } from '@/shared/ui/charts/BaseChartView';
import { BaseLineChart } from '@/shared/ui/charts/BaseLineChart';
import { mapChartYAxisData, msValueFormatter, timeValueFormatter } from '@/entities/metric/lib/charts/Utils';
import { FC } from 'react';
import { ChartSettingsMenu } from '@/features/preferences/ui/menus/ChartSettingsMenu';
import { ChartType } from '@/entities/preferences/types/ChartSettings';
import { useSelector } from 'react-redux';
import { ReduxState } from '@/entities/preferences/model/ReduxState';
import { Datetime } from '@/shared/types/Datetime';
import { useChartRangeData } from '@/entities/metric/lib/charts/Hooks';
import { ChartTimeRangeSlider } from '@/entities/metric/ui/sliders/charts/ChartTimeRangeSlider';

type PercentilesLineChartViewProps = {
  type: ChartType.MethodResultsHistoryPercentilesLineChart | ChartType.LoadTestResultsHistoryPercentilesLineChart;
  data: (Percentiles & Datetime)[];
  title: string;
  loading: boolean;
};

export const PercentilesLineChartView: FC<PercentilesLineChartViewProps> = ({ type, data, title, loading }) => {
  const { range, setRange, filteredData, datetimeData } = useChartRangeData({ data });

  const settings = useSelector((state: ReduxState) => state.core.chartSettings[type]);

  return (
    <BaseChartView title={title} loading={loading} actions={[{ content: <ChartSettingsMenu type={type} /> }]}>
      <BaseLineChart
        xAxis={[{ data: datetimeData, scaleType: 'time', valueFormatter: timeValueFormatter }]}
        yAxis={mapChartYAxisData<Percentiles>({ data: filteredData, settings, valueFormatter: msValueFormatter })}
      />
      <ChartTimeRangeSlider data={data} range={range} onRange={setRange} />
    </BaseChartView>
  );
};
