import { FC } from 'react';
import { BaseTableCell } from '@/shared/ui/tables/BaseTableCell';
import { CompareLabel } from '@/entities/comparison/ui/labels/CompareLabel';
import { MethodResultCompare } from '@/entities/comparison/types/Compares';
import { getMethodLabel } from '@/entities/method/lib/Utils';

type MethodCellProps = {
  compare: MethodResultCompare;
};

export const MethodCell: FC<MethodCellProps> = (props) => {
  const { compare } = props;

  return <BaseTableCell text={getMethodLabel(compare)} icon={<CompareLabel sx={{ ml: 1.5 }} compare={compare} />} />;
};
