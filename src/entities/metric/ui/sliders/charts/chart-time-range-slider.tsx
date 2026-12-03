import Box from '@mui/material/Box';
import dayjs from 'dayjs';

import { getDurationFromDatetimeData } from '@/entities/metric/lib/charts/utils';
import { SettingsManager } from '@/shared/config';
import { Datetime } from '@/shared/types/datetime';
import { BaseRangeSlider } from '@/shared/ui/sliders/base-range-slider';
import { RangeSliderMinMaxView } from '@/shared/ui/sliders/range-slider-min-max-view';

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
