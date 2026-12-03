import { BaseTableRow } from '@/shared/ui/tables/base-table-row';
import { FC } from 'react';
import { CompareMetric } from '@/entities/comparison/types/compares';
import { CompareCell } from './compare-cell';

type CompareMetricTableRowProps = {
  metric: string;
  compare: CompareMetric;
};

export const CompareMetricTableRow: FC<CompareMetricTableRowProps> = (props) => {
  const { metric, compare } = props;

  return (
    <BaseTableRow
      hover
      cells={[
        { value: metric },
        { value: compare.actual },
        { value: compare.expected },
        { value: <CompareCell compare={compare.compare} /> }
      ]}
    />
  );
};
