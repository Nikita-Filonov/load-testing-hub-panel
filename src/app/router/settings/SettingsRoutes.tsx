import { lazy } from 'react';
import { Navigate, Route, Routes } from 'react-router-dom';
import { ServicesDrawer } from '@/widgets/services/ui/navigation/ServicesDrawer';
import { SettingsSidebar } from '@/features/settings/ui/navigation/SettingsSidebar';
import { useSettingsNavigation } from '@/entities/service/lib/settings/Hooks';

const ServiceSettingsPage = lazy(() => import('@/pages/settings/ui/ServiceSettingsPage'));
const CompareWeightsSettingsPage = lazy(() => import('@/pages/settings/ui/CompareWeightsSettingsPage'));
const CompareHighlightThresholdSettingsPage = lazy(
  () => import('@/pages/settings/ui/CompareHighlightThresholdSettingsPage')
);

export const SettingsRoutes = () => {
  const { getSettingsGeneralRoute } = useSettingsNavigation();

  return (
    <Routes>
      <Route element={<ServicesDrawer />}>
        <Route element={<SettingsSidebar />}>
          <Route index element={<Navigate to={getSettingsGeneralRoute()} />} />
          <Route path={'/general'} element={<ServiceSettingsPage />} />
          <Route path={'/compare-weights'} element={<CompareWeightsSettingsPage />} />
          <Route path={'/compare-highlight-threshold'} element={<CompareHighlightThresholdSettingsPage />} />
        </Route>
      </Route>
    </Routes>
  );
};
