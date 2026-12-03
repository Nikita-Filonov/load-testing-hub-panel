import { BaseLabel } from '@/shared/ui/labels/BaseLabel';
import { ProtocolType } from '@/entities/result/types/MethodResults';
import { FC } from 'react';

type Props = {
  protocol: ProtocolType;
};

export const MethodResultProtocolLabel: FC<Props> = ({ protocol }) => {
  return <BaseLabel label={protocol} color={'info'} />;
};
