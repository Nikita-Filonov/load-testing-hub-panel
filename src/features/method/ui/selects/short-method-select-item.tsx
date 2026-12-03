import { FC } from 'react';
import { ShortMethod } from '@/entities/method/types/methods';
import { BaseSelectItem } from '@/shared/ui/selects/base-select-item';
import { MethodResultProtocolLabel } from '@/entities/result/ui/labels/method-results/method-result-protocol-label';

type Props = {
  method: ShortMethod;
};

export const ShortMethodSelectItem: FC<Props> = ({ method }) => {
  return <BaseSelectItem title={method.method} label={<MethodResultProtocolLabel protocol={method.protocol} />} />;
};
