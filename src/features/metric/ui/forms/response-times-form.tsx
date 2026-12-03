import { ResponseTimes } from '@/entities/metric/types/response-times';
import { BoxView } from '@/shared/ui/views/box-view';
import { BaseNumberTextField } from '@/shared/ui/text-fields/base-number-text-field';
import { MetricGroup, MetricName } from '@/entities/metric/types/base';

type ResponseTimesFormProps<T extends ResponseTimes> = {
  data: T;
  setData: (data: T) => void;
};

export const ResponseTimesForm = <T extends ResponseTimes>({ data, setData }: ResponseTimesFormProps<T>) => {
  const onData = (key: keyof ResponseTimes) => (value: number) => {
    setData({ ...data, [key]: value });
  };

  return (
    <BoxView title={MetricGroup.ResponseTimes}>
      <BaseNumberTextField
        value={data.minResponseTime}
        onChange={onData('minResponseTime')}
        label={MetricName.MinResponseTime}
      />
      <BaseNumberTextField
        value={data.maxResponseTime}
        onChange={onData('maxResponseTime')}
        label={MetricName.MaxResponseTime}
      />
      <BaseNumberTextField
        value={data.medianResponseTime}
        onChange={onData('medianResponseTime')}
        label={MetricName.MedianResponseTime}
      />
      <BaseNumberTextField
        value={data.averageResponseTime}
        onChange={onData('averageResponseTime')}
        label={MetricName.AverageResponseTime}
      />
    </BoxView>
  );
};
