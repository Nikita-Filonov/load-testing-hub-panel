import { act, fireEvent, screen, waitFor, within } from '@testing-library/react';
import { expect, it, vi } from 'vitest';

import { mockDemoApi } from '@/test/fixtures/api';
import demo from '@/test/fixtures/api-responses.json';
import { requestUrl } from '@/test/fixtures/http';
import { cachedResponse } from '@/test/fixtures/query';
import { renderRoute, setupRouteTests } from '@/test/fixtures/routes';

setupRouteTests();

it('compares a result with a selected run and loads its comparison charts', async () => {
  const list = demo['/load-test-results'];
  mockDemoApi({ 'GET /load-test-results': { ...list, items: [{ ...list.items[0], id: 63 }, ...list.items] } });
  const { queryClient } = renderRoute('/services/3/results/64/compare-result-with-results');
  await screen.findByText('Comparison charts', {}, { timeout: 12000 });
  await waitFor(() => expect(cachedResponse(queryClient, '/load-test-results/details/64')?.details.id).toBe(64));
  fireEvent.click(screen.getAllByTestId('FormatListBulletedIcon').at(-1)!.closest('button')!);
  const dialog = await screen.findByRole('dialog', { name: 'Select load test results' });
  const defaultRun = (await within(dialog).findByText(/#63 Load tests for/)).closest('li')!;
  expect(within(defaultRun).getByRole('checkbox')).toBeChecked();
  fireEvent.click(within(defaultRun).getByRole('checkbox'));
  expect(within(defaultRun).getByRole('checkbox')).not.toBeChecked();
  expect(await screen.findByText('There are no results to compare here')).toBeInTheDocument();

  const otherRun = (await within(dialog).findByText(/#62 Load tests for/)).closest('li')!;
  fireEvent.click(within(otherRun).getByRole('checkbox'));
  await waitFor(() => {
    const comparisons = vi
      .mocked(fetch)
      .mock.calls.map(([url]) => new URL(requestUrl(url)))
      .filter((url) => url.pathname.endsWith('/compares/compare-result-with-results'));
    expect(comparisons.at(-1)?.searchParams.getAll('compareWithLoadTestResults')).toEqual(['62']);
  });
  expect(await screen.findByText('Comparison charts')).toBeInTheDocument();
});

it.each([
  [
    '/services/3/dashboard',
    '/compares/compare-averages-with-scenario',
    /Compare average values with scenario Baseline/
  ],
  [
    '/services/3/methods/details?method=GET%20%2Fcart&protocol=http',
    '/compares/compare-method-with-scenario',
    /Compare GET \/cart method with scenario Baseline/
  ]
])('selects a scenario and loads its comparison on %s', async (path, endpoint, label) => {
  const { store } = renderRoute(path);
  fireEvent.click(await screen.findByText('Scenario not selected', {}, { timeout: 12000 }));
  const option = await screen.findByText('#5 Baseline - stable load');
  fireEvent.click(option);
  await waitFor(() => expect(store.getState().scenarios.scenario.id).toBe(5));
  expect(await screen.findByText(label)).toBeInTheDocument();
  await waitFor(() =>
    expect(
      vi.mocked(fetch).mock.calls.some(([url]) => new URL(requestUrl(url)).pathname === `/api/v1${endpoint}`)
    ).toBe(true)
  );
});

it.each([
  ['Show comparison with results', 'Comparison with results'],
  ['Show comparison with averages', 'Comparison with averages'],
  ['Show comparison with scenario', 'Comparison with scenario']
])('navigates from a result to %s', async (action, title) => {
  renderRoute('/services/3/results/64');
  await screen.findByText('Load tests result details', {}, { timeout: 12000 });
  fireEvent.click(screen.getByTestId('CompareArrowsIcon').closest('button')!);
  fireEvent.click(screen.getByRole('menuitem', { name: action }));
  expect(await screen.findByText(title, {}, { timeout: 12000 })).toBeInTheDocument();
});

it('shows an error on a failed comparison and retains real metrics if a refresh fails', async () => {
  const endpoint = 'GET /compares/compare-result-with-averages';
  const errors: Record<string, { status: number; body: unknown }> = { [endpoint]: { status: 503, body: {} } };
  mockDemoApi({}, errors);
  const { queryClient } = renderRoute('/services/3/results/64/compare-result-with-averages');
  await screen.findByText('Could not load comparison.');
  expect(screen.queryByText('Comparison of average values')).toBeNull();
  expect(screen.queryByRole('columnheader', { name: 'Expected' })).toBeNull();

  delete errors[endpoint];
  fireEvent.click(screen.getByRole('button', { name: 'Retry' }));
  await screen.findByText('Comparison of average values');
  const tables = screen.getAllByRole('table').map((table) => table.textContent);
  expect(screen.getByRole('row', { name: /Average response time \(ms\) 110.99 159.4 30.37%/ })).toBeVisible();
  errors[endpoint] = { status: 503, body: {} };
  await act(() =>
    queryClient.invalidateQueries({ predicate: (q) => q.queryKey.includes('compare-result-with-averages') })
  );
  await screen.findByText(/Could not refresh comparison\./);
  expect(screen.getAllByRole('table').map((table) => table.textContent)).toEqual(tables);
});

it('can retry an individual comparison history request without refetching successful metrics', async () => {
  const prefix = '/compares/compare-load-test-results-history-';
  const endpoint = 'GET ' + prefix + 'response-times';
  const errors: Record<string, { status: number; body: unknown }> = { [endpoint]: { status: 503, body: {} } };
  const fetch = mockDemoApi({}, errors);
  renderRoute('/services/3/results/64/compare-result-with-results');
  const heading = await screen.findByRole('heading', { name: 'Comparison charts' });
  const widget = within(heading.closest<HTMLElement>('.MuiPaper-root')!);
  fireEvent.click(widget.getByTestId('AddIcon').closest('button')!);
  expect(await widget.findByText('Could not load Average response time (ms).')).toBeVisible();
  const requests = (kind: string) => fetch.mock.calls.filter(([url]) => new URL(url).pathname.endsWith(prefix + kind));
  delete errors[endpoint];
  fireEvent.click(widget.getByRole('button', { name: 'Retry' }));
  await waitFor(() => expect(widget.queryByRole('alert')).toBeNull());
  expect(requests('response-times')).toHaveLength(2);
  expect(requests('number-of-users')).toHaveLength(1);
});
