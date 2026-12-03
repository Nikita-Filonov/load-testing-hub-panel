import { BaseTableHeader } from '@/entities/preferences/ui/tables/BaseTableHeader';

export const CompareMetricTableHeader = () => {
  return (
    <BaseTableHeader
      cells={[{ value: 'Metric' }, { value: 'Actual' }, { value: 'Expected' }, { value: 'Compare (%)' }]}
    />
  );
};
