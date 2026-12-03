import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ServicesDrawer } from '@/widgets/services/ui/navigation/ServicesDrawer';

const ScenariosPage = lazy(() => import('@/pages/scenarios/ui/ScenariosPage'));

export const ScenariosRoutes = () => {
  return (
    <Routes>
      <Route element={<ServicesDrawer />}>
        <Route index element={<ScenariosPage />} />
      </Route>
    </Routes>
  );
};
