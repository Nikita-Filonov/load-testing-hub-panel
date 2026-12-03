import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ServicesDrawer } from '@/widgets/services/ui/navigation/ServicesDrawer';

const IntegrationsPage = lazy(() => import('@/pages/integrations/ui/IntegrationsPage'));

export const IntegrationsRoutes = () => {
  return (
    <Routes>
      <Route element={<ServicesDrawer />}>
        <Route index element={<IntegrationsPage />} />
      </Route>
    </Routes>
  );
};
