import { BaseTableHeader, SortingTableHeaderProps } from '@/entities/preferences/ui/tables/BaseTableHeader';
import { FC } from 'react';
import { HeaderSettings } from '@/entities/preferences/types/TableSettings';

type MethodResultsStatisticsTableHeaderProps = {
  headers: HeaderSettings[];
} & SortingTableHeaderProps;

export const MethodResultsStatisticsTableHeader: FC<MethodResultsStatisticsTableHeaderProps> = (props) => {
  const { headers, orderBy, setOrderBy, orderDirection, setOrderDirection } = props;

  return (
    <BaseTableHeader
      cells={[{ value: undefined }, ...headers]}
      orderBy={orderBy}
      setOrderBy={setOrderBy}
      orderDirection={orderDirection}
      setOrderDirection={setOrderDirection}
    />
  );
};
