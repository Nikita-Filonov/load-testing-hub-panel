import { BoxView } from '@/shared/ui/views/BoxView';
import { BaseNumberTextField } from '@/shared/ui/text-fields/BaseNumberTextField';
import { NumberOfRequests } from '@/entities/metric/types/NumberOfRequests';
import { MetricGroup, MetricName } from '@/entities/metric/types/Base';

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
