import { Fragment, useState } from 'react';
import { getDefaultAnalyticsEndDatetime, getDefaultAnalyticsStartDatetime } from '@/entities/analytics/lib/utils';
import { AnalyticsToolbarView } from '@/widgets/analytics/analytics-toolbar-view';
import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import DashboardMethodsChartsView from './dashboard-methods-charts-view';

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
