import { FC, Fragment, useState } from 'react';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import { countNotNullValues } from '@/entities/preferences/lib/Utils';
import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { AnalyticsFiltersModal } from '@/features/analytics/ui/modals/AnalyticsFiltersModal';
import BaseLoadTestResultDetailsToolbarView from '@/widgets/results/load-test-results/BaseLoadTestResultDetailsToolbarView';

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
