import { BaseRangeSlider } from '@/shared/ui/sliders/BaseRangeSlider';
import { RangeSliderMinMaxView } from '@/shared/ui/sliders/RangeSliderMinMaxView';
import dayjs from 'dayjs';
import { SettingsManager } from '@/shared/config/Config';
import { Datetime } from '@/shared/types/Datetime';
import { getDurationFromDatetimeData } from '@/entities/metric/lib/charts/Utils';
import Box from '@mui/material/Box';

type Props<Data extends Datetime> = {
  data: Data[];
  range: number[];
  onRange: (range: number[]) => void;
};

export const ChartTimeRangeSlider = <Data extends Datetime>({ data, range, onRange }: Props<Data>) => {
  if (data.length === 0) return null;

  const { endTime, startTime, duration } = getDurationFromDatetimeData(data);

  return (
    <Box>
      <BaseRangeSlider
        max={data.length - 1}
        range={range}
        onRange={onRange}
        valueLabelFormat={(value) => dayjs(data[value].datetime).format(SettingsManager.apiTimeFormat)}
      />
      <RangeSliderMinMaxView min={startTime} max={endTime} middle={duration} />
    </Box>
  );
};
