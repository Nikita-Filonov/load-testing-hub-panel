import { FC } from 'react';
import { ShortMethod } from '@/entities/method/types/Methods';
import { BaseSelectItem } from '@/shared/ui/selects/BaseSelectItem';
import { MethodResultProtocolLabel } from '@/entities/result/ui/labels/MethodResults/MethodResultProtocolLabel';

type Props = {
  method: ShortMethod;
};

export const ShortMethodSelectItem: FC<Props> = ({ method }) => {
  return <BaseSelectItem title={method.method} label={<MethodResultProtocolLabel protocol={method.protocol} />} />;
};
