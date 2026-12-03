import { Navigate, type RouteObject } from 'react-router-dom';

import { AppRoutes } from '@/shared/routing';

import { resultsRoutes } from '../results/results-routes';
import { RouteNavigationLayout } from '../route-navigation-layout';
import { settingsRoutes } from '../settings/settings-routes';
import { ServicesRoutesLoader } from './services-routes-loader';

export const serviceRoutes: RouteObject = {
  path: AppRoutes.ServiceDetails,
  element: <ServicesRoutesLoader />,
  children: [
    { index: true, element: <Navigate to={AppRoutes.Services} /> },
    {
      element: <RouteNavigationLayout service />,
      children: [
        {
          path: AppRoutes.ServiceDashboard,
          handle: { breadcrumb: 'Dashboard' },
          lazy: async () => ({ Component: (await import('@/pages/dashboard/ui/dashboard-page')).default })
        },
        resultsRoutes,
        {
          path: AppRoutes.ServiceMethods,
          handle: { breadcrumb: 'Methods' },
          children: [
            {
              index: true,
              lazy: async () => ({ Component: (await import('@/pages/methods/ui/methods-page')).default })
            },
            {
              path: AppRoutes.ServiceMethodDetails,
              handle: { breadcrumb: 'Method details' },
              lazy: async () => ({ Component: (await import('@/pages/methods/ui/method-details-page')).default })
            }
          ]
        },
        {
          path: AppRoutes.ServiceScenarios,
          handle: { breadcrumb: 'Scenarios' },
          lazy: async () => ({ Component: (await import('@/pages/scenarios/ui/scenarios-page')).default })
        },
        {
          path: AppRoutes.ServiceIntegrations,
          handle: { breadcrumb: 'Integrations' },
          lazy: async () => ({ Component: (await import('@/pages/integrations/ui/integrations-page')).default })
        },
        settingsRoutes
      ]
    }
  ]
};
