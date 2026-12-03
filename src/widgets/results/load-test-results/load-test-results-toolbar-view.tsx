import { BaseToolbarView } from '@/shared/ui/toolbar/base-toolbar-view';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import { FC, Fragment, useState } from 'react';
import type { LoadTestResultsFilters } from '@/entities/result/types/load-test-results';
import { LoadTestResultsFiltersModal } from '@/features/result/ui/modals/load-tests-results/load-test-results-filters-modal';
import { countNotNullValues } from '@/entities/preferences/lib/utils';

type LoadTestResultsToolbarViewProps = {
  filters: LoadTestResultsFilters;
  setFilters: (filters: LoadTestResultsFilters) => void;
};

export const LoadTestResultsToolbarView: FC<LoadTestResultsToolbarViewProps> = ({ filters, setFilters }) => {
  const [loadTestResultsFiltersModal, setLoadTestResultsFiltersModal] = useState(false);

  const onLoadTestResultsFilters = () => setLoadTestResultsFiltersModal(true);

  return (
    <Fragment>
      <BaseToolbarView
        title={'Load tests results'}
        actions={[
          {
            label: 'Filter results',
            icon: <FilterAltOutlinedIcon />,
            onClick: onLoadTestResultsFilters,
            badgeContent: countNotNullValues(filters)
          }
        ]}
      />
      <LoadTestResultsFiltersModal
        modal={loadTestResultsFiltersModal}
        setModal={setLoadTestResultsFiltersModal}
        filters={filters}
        setFilters={setFilters}
      />
    </Fragment>
  );
};
