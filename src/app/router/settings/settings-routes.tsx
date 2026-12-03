import { Navigate, type RouteObject } from 'react-router-dom';

import { SettingsSidebar } from '@/features/settings/ui/navigation/settings-sidebar';
import { AppRoutes } from '@/shared/routing';

export const settingsRoutes: RouteObject = {
  path: AppRoutes.ServiceSettings,
  handle: { breadcrumb: 'Settings' },
  element: <SettingsSidebar />,
  children: [
    { index: true, element: <Navigate to="general" /> },
    {
      path: AppRoutes.ServiceSettingsGeneral,
      handle: { breadcrumb: 'General' },
      lazy: async () => ({ Component: (await import('@/pages/settings/ui/service-settings-page')).default })
    },
    {
      path: AppRoutes.ServiceSettingsCompareWeights,
      handle: { breadcrumb: 'Compare weights' },
      lazy: async () => ({ Component: (await import('@/pages/settings/ui/compare-weights-settings-page')).default })
    },
    {
      path: AppRoutes.ServiceSettingsCompareHighlightThreshold,
      handle: { breadcrumb: 'Compare highlight threshold' },
      lazy: async () => ({
        Component: (await import('@/pages/settings/ui/compare-highlight-threshold-settings-page')).default
      })
    }
  ]
};
