import { BaseTableRow } from '@/shared/ui/tables/BaseTableRow';
import { FC } from 'react';
import { MethodResult } from '@/entities/result/types/MethodResults';
import { RowSettings } from '@/entities/preferences/types/TableSettings';
import { MethodResultDetailsButton } from '@/features/result/ui/buttons/MethodResults/MethodResultDetailsButton';

type MethodResultsPercentilesTableRowProps = {
  rows: RowSettings<MethodResult>[];
  result: MethodResult;
  onMethodResultDetails: (result: MethodResult) => void;
};

export const MethodResultsPercentilesTableRow: FC<MethodResultsPercentilesTableRowProps> = (props) => {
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
