import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { Suspense } from 'react';
import { Provider } from 'react-redux';
import { MemoryRouter, Route, Routes } from 'react-router-dom';
import { afterEach, beforeEach, vi } from 'vitest';

import { createAppQueryClient } from '@/app/providers/query-client';
import { DashboardRoutes } from '@/app/router/dashboard/DashboardRoutes';
import { IntegrationsRoutes } from '@/app/router/integrations/IntegrationsRoutes';
import { MethodsRoutes } from '@/app/router/methods/MethodsRoutes';
import { ResultsRoutes } from '@/app/router/results/ResultsRoutes';
import { ScenariosRoutes } from '@/app/router/scenarios/ScenariosRoutes';
import { ServicesRoutes } from '@/app/router/services/ServicesRoutes';
import { ServicesRoutesLoader } from '@/app/router/services/ServicesRoutesLoader';
import { SettingsRoutes } from '@/app/router/settings/SettingsRoutes';
import { createAppStore } from '@/app/store/Store';
import { ChartWidgetType } from '@/entities/preferences/types/ChartSettings';
import { ThemeProvider } from '@/entities/preferences/ui/ThemeProvider';
import { SettingsManager } from '@/shared/config';

import { mockDemoApi } from './api';
import { enableAllWidgetCharts } from './charts';

export const setupRouteTests = () => {
  beforeEach(() => {
    SettingsManager.configure({
      serverUrl: 'https://api.example.com',
      apiVersion: '/api/v1',
      apiDateFormat: 'YYYY-MM-DD',
      apiTimeFormat: 'HH:mm:ss',
      durationFormat: 'm[m]s[s]',
      pickerDateFormat: 'dd.MM.yyyy',
      pickerTimeFormat: 'HH:mm'
    });
    mockDemoApi();
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    SettingsManager.configure(null);
  });
};

export const renderRoute = (path: string, allDashboardCharts = false) => {
  const queryClient = createAppQueryClient();
  const store = createAppStore(null);
  if (allDashboardCharts) {
    enableAllWidgetCharts(store, ChartWidgetType.DashboardMethodsCharts);
  }
  render(
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ThemeProvider>
          <MemoryRouter initialEntries={[path]}>
            <Suspense fallback={<div>Loading page</div>}>
              <Routes>
                <Route path="/services/*" element={<ServicesRoutes />} />
                <Route path="/services/:serviceId" element={<ServicesRoutesLoader />}>
                  <Route path="results/*" element={<ResultsRoutes />} />
                  <Route path="dashboard/*" element={<DashboardRoutes />} />
                  <Route path="methods/*" element={<MethodsRoutes />} />
                  <Route path="scenarios/*" element={<ScenariosRoutes />} />
                  <Route path="integrations/*" element={<IntegrationsRoutes />} />
                  <Route path="settings/*" element={<SettingsRoutes />} />
                </Route>
              </Routes>
            </Suspense>
          </MemoryRouter>
        </ThemeProvider>
      </Provider>
    </QueryClientProvider>
  );
  return { store, queryClient };
};
