import type { RouteObject } from 'react-router-dom';

import { AppRoutes } from '@/shared/routing';

export const resultsRoutes: RouteObject = {
  path: AppRoutes.ServiceResults,
  handle: { breadcrumb: 'Results' },
  children: [
    {
      index: true,
      lazy: async () => ({ Component: (await import('@/pages/results/ui/results-page')).default })
    },
    {
      path: AppRoutes.ServiceResultDetails,
      handle: { breadcrumb: 'Result details' },
      children: [
        {
          index: true,
          lazy: async () => ({ Component: (await import('@/pages/results/ui/result-details-page')).default })
        },
        {
          path: AppRoutes.ServiceCompareResultWithResults,
          handle: { breadcrumb: 'Compare with results' },
          lazy: async () => ({
            Component: (await import('@/pages/results/ui/compare-result-with-results-page')).default
          })
        },
        {
          path: AppRoutes.ServiceCompareResultWithAverages,
          handle: { breadcrumb: 'Compare with averages' },
          lazy: async () => ({
            Component: (await import('@/pages/results/ui/compare-result-with-averages-page')).default
          })
        },
        {
          path: AppRoutes.ServiceCompareResultWithScenario,
          handle: { breadcrumb: 'Compare with scenario' },
          lazy: async () => ({
            Component: (await import('@/pages/results/ui/compare-result-with-scenario-page')).default
          })
        }
      ]
    }
  ]
};
