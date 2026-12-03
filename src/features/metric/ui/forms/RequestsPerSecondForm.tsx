import { BoxView } from '@/shared/ui/views/BoxView';
import { BaseNumberTextField } from '@/shared/ui/text-fields/BaseNumberTextField';
import { MetricGroup, MetricName } from '@/entities/metric/types/Base';
import { RequestsPerSecond } from '@/entities/metric/types/RequestsPerSecond';

type RequestsPerSecondFormProps<T extends RequestsPerSecond> = {
  data: T;
  setData: (data: T) => void;
};

export const RequestsPerSecondForm = <T extends RequestsPerSecond>(props: RequestsPerSecondFormProps<T>) => {
  const { data, setData } = props;

  const onData = (key: keyof RequestsPerSecond) => (value: number) => {
    setData({ ...data, [key]: value });
  };

  return (
    <BoxView title={MetricGroup.RequestsPerSecond}>
      <BaseNumberTextField
        value={data.requestsPerSecond}
        onChange={onData('requestsPerSecond')}
        label={MetricName.RequestsPerSecond}
      />
      <BaseNumberTextField
        value={data.failuresPerSecond}
        onChange={onData('failuresPerSecond')}
        label={MetricName.FailuresPerSecond}
      />
    </BoxView>
  );
};
