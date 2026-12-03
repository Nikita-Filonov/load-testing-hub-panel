import { FC } from 'react';
import { CompareIcons } from '@/entities/comparison/ui/icons/compare-icons';
import { BaseTableCell } from '@/shared/ui/tables/base-table-cell';

type CompareCellProps = {
  compare: number;
};

export const CompareCell: FC<CompareCellProps> = (props) => {
  const { compare } = props;

  return <BaseTableCell text={`${compare}%`} icon={<CompareIcons compare={compare} />} />;
};
