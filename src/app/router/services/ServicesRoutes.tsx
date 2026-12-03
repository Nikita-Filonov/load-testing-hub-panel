import { lazy } from 'react';
import { Route, Routes } from 'react-router-dom';
import { MainDrawer } from '@/widgets/navigation/main/MainDrawer';
import { ServicesRoutesEffect } from './ServicesRoutesEffect';

const ServicesPage = lazy(() => import('@/pages/services/ui/ServicesPage'));

export const ServicesRoutes = () => {
  return (
    <ServicesRoutesEffect>
      <Routes>
        <Route element={<MainDrawer />}>
          <Route index element={<ServicesPage />} />
        </Route>
      </Routes>
    </ServicesRoutesEffect>
  );
};
