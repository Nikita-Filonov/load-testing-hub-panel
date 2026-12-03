import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ServicesDrawer } from '@/widgets/services/ui/navigation/ServicesDrawer';

const DashboardPage = lazy(() => import('@/pages/dashboard/ui/DashboardPage'));

export const DashboardRoutes = () => {
  return (
    <Routes>
      <Route element={<ServicesDrawer />}>
        <Route index element={<DashboardPage />} />
      </Route>
    </Routes>
  );
};
