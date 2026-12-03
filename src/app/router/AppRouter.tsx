import { Suspense } from 'react';
import { Route, Routes } from 'react-router-dom';
import { NotFound } from '@/pages/not-found/ui/NotFound';
import { AppRoutes } from '@/shared/lib/navigation/Routing';
import { SuspenseBackdropView } from '@/shared/ui/views/SuspenseBackdropView';
import { ResultsRoutes } from '@/app/router/results/ResultsRoutes';
import { ServicesRoutes } from '@/app/router/services/ServicesRoutes';
import { DashboardRoutes } from '@/app/router/dashboard/DashboardRoutes';
import { MethodsRoutes } from '@/app/router/methods/MethodsRoutes';
import { ScenariosRoutes } from '@/app/router/scenarios/ScenariosRoutes';
import { ServicesRedirect } from '@/app/router/services/ServicesRedirect';
import { SettingsRoutes } from '@/app/router/settings/SettingsRoutes';
import { IntegrationsRoutes } from '@/app/router/integrations/IntegrationsRoutes';
import { ServicesRoutesLoader } from '@/app/router/services/ServicesRoutesLoader';

export const AppRouter = () => {
  return (
    <Suspense fallback={<SuspenseBackdropView />}>
      <Routes>
        <Route path={AppRoutes.Root} element={<ServicesRedirect />} />
        <Route path={`${AppRoutes.Services}/*`} element={<ServicesRoutes />} />
        <Route path={AppRoutes.ServiceDetails} element={<ServicesRoutesLoader />}>
          <Route path={AppRoutes.ServiceDetails} element={<ServicesRedirect />} />
          <Route path={`${AppRoutes.ServiceResults}/*`} element={<ResultsRoutes />} />
          <Route path={`${AppRoutes.ServiceMethods}/*`} element={<MethodsRoutes />} />
          <Route path={`${AppRoutes.ServiceSettings}/*`} element={<SettingsRoutes />} />
          <Route path={`${AppRoutes.ServiceScenarios}/*`} element={<ScenariosRoutes />} />
          <Route path={`${AppRoutes.ServiceDashboard}/*`} element={<DashboardRoutes />} />
          <Route path={`${AppRoutes.ServiceIntegrations}/*`} element={<IntegrationsRoutes />} />
        </Route>
        <Route path={AppRoutes.NotFound} element={<NotFound />} />
      </Routes>
    </Suspense>
  );
};
