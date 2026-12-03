import { BaseTableRow } from '@/shared/ui/tables/base-table-row';
import { FC } from 'react';
import { MethodResult } from '@/entities/result/types/method-results';
import { MethodResultDetailsButton } from '@/features/result/ui/buttons/method-results/method-result-details-button';
import { RowSettings } from '@/entities/preferences/types/table-settings';

type MethodResultsStatisticsTableRowProps = {
  rows: RowSettings<MethodResult>[];
  result: MethodResult;
  onMethodResultDetails: (result: MethodResult) => void;
};

export const MethodResultsStatisticsTableRow: FC<MethodResultsStatisticsTableRowProps> = (props) => {
  const { rows, result, onMethodResultDetails } = props;

  const onDetails = () => onMethodResultDetails(result);

  return (
    <BaseTableRow
      hover
      cells={[
        { value: <MethodResultDetailsButton onDetails={onDetails} /> },
        ...rows.map((row) => ({ ...row, value: result[row.value] }))
      ]}
    />
  );
};
