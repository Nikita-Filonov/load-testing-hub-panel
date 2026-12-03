import { BaseTableRow, TableRowCell } from '@/shared/ui/tables/base-table-row';
import { FC } from 'react';
import { MethodResultCompare } from '@/entities/comparison/types/compares';
import { MethodCell } from '@/entities/comparison/ui/tables/method-cell';
import { MethodResultDetailsButton } from '@/features/result/ui/buttons/method-results/method-result-details-button';

type MethodResultsCompareTableRowProps = {
  compare: MethodResultCompare;
  numberOfRows: number;
  onCompareMethodResultsHistory?: (compare: MethodResultCompare) => void;
};

export const MethodResultsCompareTableRow: FC<MethodResultsCompareTableRowProps> = (props) => {
  const { compare, numberOfRows, onCompareMethodResultsHistory } = props;

  const cells: TableRowCell[] = [{ value: <MethodCell compare={compare} />, rowSpan: numberOfRows + 1 }];

  const onHistory = () => onCompareMethodResultsHistory && onCompareMethodResultsHistory(compare);

  if (onCompareMethodResultsHistory) {
    cells.unshift({
      value: <MethodResultDetailsButton onDetails={onHistory} />,
      rowSpan: numberOfRows + 1
    });
  }

  return <BaseTableRow cells={cells} />;
};
