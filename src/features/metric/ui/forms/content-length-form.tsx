import { BoxView } from '@/shared/ui/views/box-view';
import { BaseNumberTextField } from '@/shared/ui/text-fields/base-number-text-field';
import { MetricGroup, MetricName } from '@/entities/metric/types/base';
import { ContentLength } from '@/entities/metric/types/content-length';

type ContentLengthFormProps<T extends ContentLength> = {
  data: T;
  setData: (data: T) => void;
};

export const ContentLengthForm = <T extends ContentLength>({ data, setData }: ContentLengthFormProps<T>) => {
  const onData = (key: keyof ContentLength) => (value: number) => {
    setData({ ...data, [key]: value });
  };

  return (
    <BoxView title={MetricGroup.ContentLength}>
      <BaseNumberTextField
        value={data.averageContentLength}
        onChange={onData('averageContentLength')}
        label={MetricName.AverageContentLength}
      />
    </BoxView>
  );
};
