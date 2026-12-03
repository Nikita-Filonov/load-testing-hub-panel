import { FC } from 'react';
import { ShortMethod } from '@/entities/method/types/methods';
import { BaseSelect } from '@/shared/ui/selects/base-select';
import { ShortMethodSelectItem } from './short-method-select-item';

type ShortMethodSelectProps = {
  method: string;
  methods: ShortMethod[];
  onSelectMethod: (method: string) => void;
};

export const ShortMethodSelect: FC<ShortMethodSelectProps> = (props) => {
  const { method, methods, onSelectMethod } = props;

  const onSelect = (method: string | null) => method && onSelectMethod(method);

  return (
    <BaseSelect
      label={'Method'}
      value={method}
      onSelect={onSelect}
      options={methods.map((method) => ({
        value: method.method,
        title: method.method,
        content: <ShortMethodSelectItem method={method} />
      }))}
    />
  );
};
