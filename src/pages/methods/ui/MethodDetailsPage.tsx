import { MainLayout } from '@/shared/ui/layouts/MainLayouts';
import MethodDetailsView from '@/widgets/methods/MethodDetailsView';
import MethodChartsView from '@/widgets/methods/MethodChartsView';
import { useState } from 'react';
import { getDefaultAnalyticsEndDatetime, getDefaultAnalyticsStartDatetime } from '@/entities/analytics/lib/Utils';
import { AnalyticsToolbarView } from '@/widgets/analytics/AnalyticsToolbarView';
import type { AnalyticsFilters } from '@/entities/analytics/types/ResultsAnalytics';
import { useMethodDetailsNavigation } from '@/entities/method/lib/Hooks';
import CompareMethodWithScenarioView from '@/widgets/compares/compare-method-with-scenario/CompareMethodWithScenarioView';

const MethodDetailsPage = () => {
  const { method, protocol } = useMethodDetailsNavigation();
  const [filters, setFilters] = useState<AnalyticsFilters>({
    endDatetime: getDefaultAnalyticsEndDatetime(),
    startDatetime: getDefaultAnalyticsStartDatetime()
  });

  return (
    <MainLayout>
      {method && protocol && (
        <AnalyticsToolbarView title={'Method details'} filters={filters} setFilters={setFilters} />
      )}
      {method && protocol && (
        <>
          <MethodDetailsView method={method} filters={filters} protocol={protocol} />

          <CompareMethodWithScenarioView method={method} filters={filters} protocol={protocol} />
        </>
      )}
      {method && protocol && <MethodChartsView method={method} filters={filters} protocol={protocol} />}
    </MainLayout>
  );
};

export default MethodDetailsPage;
