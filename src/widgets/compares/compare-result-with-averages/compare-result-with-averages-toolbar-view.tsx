import { FC, Fragment, useState } from 'react';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import { countNotNullValues } from '@/entities/preferences/lib/utils';
import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { AnalyticsFiltersModal } from '@/features/analytics/ui/modals/analytics-filters-modal';
import BaseLoadTestResultDetailsToolbarView from '@/widgets/results/load-test-results/base-load-test-result-details-toolbar-view';

type CompareResultWithAveragesToolbarViewProps = {
  filters: AnalyticsFilters;
  setFilters: (filters: AnalyticsFilters) => void;
};

export const CompareResultWithAveragesToolbarView: FC<CompareResultWithAveragesToolbarViewProps> = (props) => {
  const { filters, setFilters } = props;
  const [analyticsFiltersModal, setAnalyticsFiltersModal] = useState(false);

  const onAnalyticsFiltersModal = () => setAnalyticsFiltersModal(true);

  return (
    <Fragment>
      <BaseLoadTestResultDetailsToolbarView
        title={'Comparison with averages'}
        actions={[
          {
            icon: <FilterAltOutlinedIcon />,
            onClick: onAnalyticsFiltersModal,
            badgeContent: countNotNullValues(filters)
          }
        ]}
      />
      <AnalyticsFiltersModal
        modal={analyticsFiltersModal}
        setModal={setAnalyticsFiltersModal}
        filters={filters}
        setFilters={setFilters}
      />
    </Fragment>
  );
};
