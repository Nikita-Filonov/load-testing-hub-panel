import { BoxView } from '@/shared/ui/views/box-view';
import { BaseNumberTextField } from '@/shared/ui/text-fields/base-number-text-field';
import { NumberOfRequests } from '@/entities/metric/types/number-of-requests';
import { MetricGroup, MetricName } from '@/entities/metric/types/base';

type NumberOfRequestsFormProps<T extends NumberOfRequests> = {
  data: T;
  setData: (data: T) => void;
};

export const NumberOfRequestsForm = <T extends NumberOfRequests>({ data, setData }: NumberOfRequestsFormProps<T>) => {
  const onData = (key: keyof NumberOfRequests) => (value: number) => {
    setData({ ...data, [key]: value });
  };

  return (
    <BoxView title={MetricGroup.NumberOfRequests}>
      <BaseNumberTextField
        value={data.numberOfRequests}
        onChange={onData('numberOfRequests')}
        label={MetricName.NumberOfRequests}
      />
      <BaseNumberTextField
        value={data.numberOfFailures}
        onChange={onData('numberOfFailures')}
        label={MetricName.NumberOfFailures}
      />
    </BoxView>
  );
};
