import { QueryClientProvider } from '@tanstack/react-query';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';

import { createAppQueryClient } from '@/app/providers/query-client';
import { createAppStore } from '@/app/store/store';
import { ChartWidgetType } from '@/entities/preferences/types/chart-settings';
import { SettingsManager } from '@/shared/config';
import { mockDemoApi } from '@/test/fixtures/api';
import { enableAllWidgetCharts } from '@/test/fixtures/charts';
import { requestUrl } from '@/test/fixtures/http';
import { cachedResponse } from '@/test/fixtures/query';

import { CompareLoadTestResultsHistoryChartsView } from './compare-load-test-results-history-charts-view';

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

it('loads four metric series when another load test result is selected', async () => {
  const queryClient = createAppQueryClient();
  const store = createAppStore(null);
  enableAllWidgetCharts(store, ChartWidgetType.CompareLoadTestResultsHistoryCharts);
  render(
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <CompareLoadTestResultsHistoryChartsView loadTestResultId={64} compareWithLoadTestResults={[62]} />
      </Provider>
    </QueryClientProvider>
  );

  await waitFor(() => {
    expect(
      cachedResponse(queryClient, '/compares/compare-load-test-results-history-response-times')?.compares
    ).toHaveLength(2);
    expect(
      cachedResponse(queryClient, '/compares/compare-load-test-results-history-number-of-users')?.compares
    ).toHaveLength(2);
    expect(
      cachedResponse(queryClient, '/compares/compare-load-test-results-history-number-of-requests')?.compares
    ).toHaveLength(2);
    expect(
      cachedResponse(queryClient, '/compares/compare-load-test-results-history-requests-per-second')?.compares
    ).toHaveLength(2);
  });
  expect(screen.getByText('Comparison charts')).toBeInTheDocument();
  expect(
    vi
      .mocked(fetch)
      .mock.calls.filter(([url]) =>
        new URL(requestUrl(url)).pathname.startsWith('/api/v1/compares/compare-load-test-results-history-')
      )
  ).toHaveLength(4);
  expect(screen.queryByText('Average response time (ms)')).not.toBeInTheDocument();
  fireEvent.click(screen.getByTestId('AddIcon').closest('button')!);
  expect(screen.getByText('Average response time (ms)')).toBeInTheDocument();
  fireEvent.click(screen.getByTestId('CloseIcon').closest('button')!);
  expect(screen.queryByText('Average response time (ms)')).not.toBeInTheDocument();
});
