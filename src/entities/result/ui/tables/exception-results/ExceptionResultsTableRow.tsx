import { BaseTableRow } from '@/shared/ui/tables/BaseTableRow';
import { FC } from 'react';
import IconButton from '@mui/material/IconButton';
import { ExceptionResult } from '@/entities/result/types/ExceptionResults';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import { RowSettings } from '@/entities/preferences/types/TableSettings';

type ExceptionResultsTableRowProps = {
  rows: RowSettings<ExceptionResult>[];
  result: ExceptionResult;
  onViewDetails: (result: ExceptionResult) => void;
};

export const ExceptionResultsTableRow: FC<ExceptionResultsTableRowProps> = (props) => {
  const { rows, result, onViewDetails } = props;

  const onDetails = () => onViewDetails(result);

  return (
    <BaseTableRow
      hover
      cells={[
        ...rows.map((row) => ({ ...row, value: result[row.value] })),
        {
          align: 'right',
          value: (
            <IconButton onClick={onDetails}>
              <ArticleOutlinedIcon />
            </IconButton>
          )
        }
      ]}
    />
  );
};
