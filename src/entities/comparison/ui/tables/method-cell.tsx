import { FC } from 'react';
import { BaseTableCell } from '@/shared/ui/tables/base-table-cell';
import { CompareLabel } from '@/entities/comparison/ui/labels/compare-label';
import { MethodResultCompare } from '@/entities/comparison/types/compares';
import { getMethodLabel } from '@/entities/method/lib/utils';

type MethodCellProps = {
  compare: MethodResultCompare;
};

export const MethodCell: FC<MethodCellProps> = (props) => {
  const { compare } = props;

  return <BaseTableCell text={getMethodLabel(compare)} icon={<CompareLabel sx={{ ml: 1.5 }} compare={compare} />} />;
};
