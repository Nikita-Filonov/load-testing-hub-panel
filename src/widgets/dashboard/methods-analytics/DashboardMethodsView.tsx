import { Fragment, useState } from 'react';
import { getDefaultAnalyticsEndDatetime, getDefaultAnalyticsStartDatetime } from '@/entities/analytics/lib/Utils';
import { AnalyticsToolbarView } from '@/widgets/analytics/AnalyticsToolbarView';
import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import DashboardMethodsChartsView from './DashboardMethodsChartsView';

export const DashboardMethodsView = () => {
  const [filters, setFilters] = useState<AnalyticsFilters>({
    endDatetime: getDefaultAnalyticsEndDatetime(),
    startDatetime: getDefaultAnalyticsStartDatetime()
  });

  return (
    <Fragment>
      <AnalyticsToolbarView
        title={'Distribution by method'}
        filters={filters}
        setFilters={setFilters}
        containerSx={{ mt: 3 }}
      />
      <DashboardMethodsChartsView filters={filters} />
    </Fragment>
  );
};
