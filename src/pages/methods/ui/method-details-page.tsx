import { Navigate, useSearchParams } from 'react-router-dom';

import { AppRoutes, buildRoute } from '@/shared/routing';
import { useServiceRouteId } from '@/entities/service/lib/use-service-route-id';
import { ProtocolType } from '@/entities/result/types/method-results';
import { MainLayout } from '@/shared/ui/layouts/main-layouts';
import MethodDetailsView from '@/widgets/methods/method-details-view';
import MethodChartsView from '@/widgets/methods/method-charts-view';
import { useState } from 'react';
import { getDefaultAnalyticsEndDatetime, getDefaultAnalyticsStartDatetime } from '@/entities/analytics/lib/utils';
import { AnalyticsToolbarView } from '@/widgets/analytics/analytics-toolbar-view';
import type { AnalyticsFilters } from '@/entities/analytics/types/results-analytics';
import CompareMethodWithScenarioView from '@/widgets/compares/compare-method-with-scenario/compare-method-with-scenario-view';

const MethodDetailsPage = () => {
  const [params] = useSearchParams();
  const serviceId = useServiceRouteId();
  const method = params.get('method');
  const protocol = Object.values(ProtocolType).find((value) => value === params.get('protocol'));
  const [filters, setFilters] = useState<AnalyticsFilters>({
    endDatetime: getDefaultAnalyticsEndDatetime(),
    startDatetime: getDefaultAnalyticsStartDatetime()
  });

  if (!method || !protocol) return <Navigate to={buildRoute(AppRoutes.ServiceMethods, { serviceId })} replace />;

  return (
    <MainLayout>
      <AnalyticsToolbarView title="Method details" filters={filters} setFilters={setFilters} />
      <MethodDetailsView method={method} filters={filters} protocol={protocol} />
      <CompareMethodWithScenarioView method={method} filters={filters} protocol={protocol} />
      <MethodChartsView method={method} filters={filters} protocol={protocol} />
    </MainLayout>
  );
};

export default MethodDetailsPage;
