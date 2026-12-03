import { QueryClientProvider } from '@tanstack/react-query';
import { render } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createMemoryRouter, RouterProvider } from 'react-router-dom';
import { afterEach, beforeEach, vi } from 'vitest';

import { createAppQueryClient } from '@/app/providers/query-client';
import { appRoutes } from '@/app/router/app-routes';
import { createAppStore } from '@/app/store/store';
import { ChartWidgetType } from '@/entities/preferences/types/chart-settings';
import { ThemeProvider } from '@/entities/preferences/ui/theme-provider';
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
  const router = createMemoryRouter(appRoutes, { initialEntries: [path] });
  render(
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <ThemeProvider>
          <RouterProvider router={router} />
        </ThemeProvider>
      </Provider>
    </QueryClientProvider>
  );
  return { store, queryClient };
};
