import { cachedResponse } from '@/test/fixtures/query';
import { QueryClientProvider } from '@tanstack/react-query';
import { createAppQueryClient } from '@/app/providers/query-client';
import { afterEach, beforeEach, expect, it, vi } from 'vitest';
import { fireEvent, render, screen, waitFor } from '@testing-library/react';
import { Provider } from 'react-redux';
import { createAppStore } from '@/app/store/Store';
import { SettingsManager } from '@/shared/config/Config';
import { CompareMethodResultsHistoryChartsView } from './CompareMethodResultsHistoryChartsView';
import { mockDemoApi } from '@/test/fixtures/api';
import { ProtocolType } from '@/entities/result/types/MethodResults';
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

it('loads all method history metrics for two runs and renders the selected charts', async () => {
  const queryClient = createAppQueryClient();
  const store = createAppStore(null);
  enableAllWidgetCharts(store, ChartWidgetType.CompareMethodResultsHistoryCharts);
  render(
    <QueryClientProvider client={queryClient}>
      <Provider store={store}>
        <CompareMethodResultsHistoryChartsView
          method="GET /cart"
          protocol={ProtocolType.HTTP}
          loadTestResultId={64}
          compareWithLoadTestResults={[63]}
        />
      </Provider>
    </QueryClientProvider>
  );

  await waitFor(() => {
    expect(
      cachedResponse(queryClient, '/compares/compare-method-results-history-response-times')?.compares
    ).toHaveLength(2);
    expect(
      cachedResponse(queryClient, '/compares/compare-method-results-history-number-of-users')?.compares
    ).toHaveLength(2);
    expect(
      cachedResponse(queryClient, '/compares/compare-method-results-history-number-of-requests')?.compares
    ).toHaveLength(2);
    expect(
      cachedResponse(queryClient, '/compares/compare-method-results-history-requests-per-second')?.compares
    ).toHaveLength(2);
  });
  expect(screen.getByText('Comparison charts for GET /cart method')).toBeInTheDocument();
  const requests = vi.mocked(fetch).mock.calls.map(([url]) => new URL(url as string).pathname);
  expect(requests.filter((path) => path.startsWith('/api/v1/compares/compare-method-results-history-'))).toHaveLength(
    4
  );
  expect(screen.getByText('Average response time (ms)')).toBeInTheDocument();
  expect(screen.getByText('Min response time (ms)')).toBeInTheDocument();
  expect(screen.getByText('Number of failures')).toBeInTheDocument();
  fireEvent.click(screen.getByTestId('CloseIcon').closest('button')!);
  expect(screen.queryByText('Average response time (ms)')).not.toBeInTheDocument();
});
