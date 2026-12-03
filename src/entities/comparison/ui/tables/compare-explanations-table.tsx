import { FC } from 'react';
import { CompareExplanationsTableHeader } from './compare-explanations-table-header';
import { CompareExplanationsTableRow } from './compare-explanations-table-row';
import { CompareExplanation } from '@/entities/comparison/types/compare-explanation';
import { Table, TableBody } from '@mui/material';

type CompareExplanationsTableProps = {
  explanations: CompareExplanation[];
};

export const CompareExplanationsTable: FC<CompareExplanationsTableProps> = (props) => {
  const { explanations } = props;

  return (
    <Table size={'small'}>
      <CompareExplanationsTableHeader />
      <TableBody>
        {explanations.map((explanation, index) => (
          <CompareExplanationsTableRow key={index} explanation={explanation} />
        ))}
      </TableBody>
    </Table>
  );
};
