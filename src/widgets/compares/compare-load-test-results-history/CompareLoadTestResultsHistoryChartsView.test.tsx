import { cachedResponse } from '@/test/fixtures/query';
import { QueryClientProvider } from '@tanstack/react-query';
import { createAppQueryClient } from '@/app/providers/query-client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createAppStore } from '@/app/store/Store';
import { SettingsManager } from '@/shared/config/Config';
import { CompareLoadTestResultsHistoryChartsView } from './CompareLoadTestResultsHistoryChartsView';
import { mockDemoApi } from '@/test/fixtures/api';
import { ChartWidgetType } from '@/entities/preferences/types/ChartSettings';
import { enableAllWidgetCharts } from '@/test/fixtures/charts';

beforeEach(() => {
  SettingsManager.setup({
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
  SettingsManager.setup(null);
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
        new URL(url as string).pathname.startsWith('/api/v1/compares/compare-load-test-results-history-')
      )
  ).toHaveLength(4);
  expect(screen.queryByText('Average response time (ms)')).not.toBeInTheDocument();
  fireEvent.click(screen.getByTestId('AddIcon').closest('button')!);
  expect(screen.getByText('Average response time (ms)')).toBeInTheDocument();
  fireEvent.click(screen.getByTestId('CloseIcon').closest('button')!);
  expect(screen.queryByText('Average response time (ms)')).not.toBeInTheDocument();
});
