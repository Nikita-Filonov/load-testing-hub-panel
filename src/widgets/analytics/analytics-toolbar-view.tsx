import { BaseToolbarView } from '@/shared/ui/toolbar/base-toolbar-view';
import { FC, Fragment, useState } from 'react';
import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import { AnalyticsFiltersModal } from '@/features/analytics/ui/modals/analytics-filters-modal';
import FilterAltOutlinedIcon from '@mui/icons-material/FilterAltOutlined';
import { SxProps, Theme } from '@mui/material';

type AnalyticsToolbarViewProps = {
  title: string;
  filters: AnalyticsFilters;
  setFilters: (filters: AnalyticsFilters) => void;
  containerSx?: SxProps<Theme>;
};

export const AnalyticsToolbarView: FC<AnalyticsToolbarViewProps> = (props) => {
  const { title, filters, setFilters, containerSx } = props;
  const [analyticsFiltersModal, setAnalyticsFiltersModal] = useState(false);

  const onAnalyticsFiltersModal = () => setAnalyticsFiltersModal(true);

  return (
    <Fragment>
      <BaseToolbarView
        title={title}
        actions={[{ icon: <FilterAltOutlinedIcon />, onClick: onAnalyticsFiltersModal, badgeContent: 2 }]}
        containerSx={containerSx}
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
