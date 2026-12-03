import { BaseLabel } from '@/shared/ui/labels/base-label';
import { ProtocolType } from '@/entities/result/types/method-results';
import { FC } from 'react';

type Props = {
  protocol: ProtocolType;
};

export const MethodResultProtocolLabel: FC<Props> = ({ protocol }) => {
  return <BaseLabel label={protocol} color={'info'} />;
};
