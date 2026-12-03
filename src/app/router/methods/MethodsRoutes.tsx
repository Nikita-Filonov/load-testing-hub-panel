import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { ServicesDrawer } from '@/widgets/services/ui/navigation/ServicesDrawer';

const MethodsPage = lazy(() => import('@/pages/methods/ui/MethodsPage'));
const MethodDetailsPage = lazy(() => import('@/pages/methods/ui/MethodDetailsPage'));

export const MethodsRoutes = () => {
  return (
    <Routes>
      <Route element={<ServicesDrawer />}>
        <Route index element={<MethodsPage />} />
        <Route path={'/details'} element={<MethodDetailsPage />} />
      </Route>
    </Routes>
  );
};
