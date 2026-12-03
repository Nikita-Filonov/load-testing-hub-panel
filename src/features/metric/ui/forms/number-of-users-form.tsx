import { BoxView } from '@/shared/ui/views/box-view';
import { BaseNumberTextField } from '@/shared/ui/text-fields/base-number-text-field';
import { MetricGroup, MetricName } from '@/entities/metric/types/base';
import { NumberOfUsers } from '@/entities/metric/types/number-of-users';

type NumberOfUsersFormProps<T extends NumberOfUsers> = {
  data: T;
  setData: (data: T) => void;
};

export const NumberOfUsersForm = <T extends NumberOfUsers>({ data, setData }: NumberOfUsersFormProps<T>) => {
  const onData = (key: keyof NumberOfUsers) => (value: number) => {
    setData({ ...data, [key]: value });
  };

  return (
    <BoxView title={MetricGroup.NumberOfUsers}>
      <BaseNumberTextField
        value={data.numberOfUsers}
        onChange={onData('numberOfUsers')}
        label={MetricName.NumberOfUsers}
      />
    </BoxView>
  );
};
