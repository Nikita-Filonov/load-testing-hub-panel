import { Navigate, Outlet, type RouteObject } from 'react-router-dom';

import { AppErrorView } from '@/app/app-error-boundary';
import { NotFound } from '@/pages/not-found/ui/not-found';
import { AppRoutes } from '@/shared/routing';
import { SuspenseBackdropView } from '@/shared/ui/views/suspense-backdrop-view';

import { RouteNavigationLayout } from './route-navigation-layout';
import { serviceRoutes } from './services/service-routes';
import { ServicesRoutesEffect } from './services/services-routes-effect';

export const appRoutes: RouteObject[] = [
  {
    element: <Outlet />,
    hydrateFallbackElement: <SuspenseBackdropView />,
    errorElement: <AppErrorView />,
    children: [
      { path: AppRoutes.Root, element: <Navigate to={AppRoutes.Services} /> },
      {
        path: AppRoutes.Services,
        handle: { breadcrumb: 'Services' },
        children: [
          {
            element: (
              <ServicesRoutesEffect>
                <RouteNavigationLayout />
              </ServicesRoutesEffect>
            ),
            children: [
              {
                index: true,
                lazy: async () => ({ Component: (await import('@/pages/services/ui/services-page')).default })
              }
            ]
          },
          serviceRoutes
        ]
      },
      { path: AppRoutes.NotFound, element: <NotFound /> }
    ]
  }
];
